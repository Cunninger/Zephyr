import { homedir } from 'node:os'
import { join } from 'node:path'
import { beforeEach, describe, expect, it, vi } from 'vitest'

// 会话与配置换成内存假数据：只测闸门的判定逻辑，不碰磁盘。
const sessions = new Map<string, { id: string; permMode?: string }>()
vi.mock('./chat-store', () => ({ getSession: (id: string) => sessions.get(id) }))
vi.mock('./config', () => ({ getConfig: () => ({ defaultPermMode: 'acceptEdits', locale: 'zh' }) }))
vi.mock('../locale', () => ({ isEn: () => false }))

const { evaluateToolPermission, rememberSessionPermission, clearSessionPermissions, sensitiveToolTarget } =
  await import('./permissions')
const { sealedDecision } = await import('./sealed')

const HOME = homedir()
const WORKSPACE = join(HOME, 'projects', 'demo')
const ctx = { workspaceRoot: WORKSPACE, homeDir: null }

function gate(sessionId: string, toolName: string, args: unknown, c = ctx) {
  return evaluateToolPermission({ sessionId, toolName, args, ctx: c })
}

function withMode(id: string, permMode: string): string {
  sessions.set(id, { id, permMode })
  clearSessionPermissions(id)
  return id
}

describe('敏感凭据路径闸门', () => {
  beforeEach(() => sessions.clear())

  it('全自动档读 ~/.ssh 也要确认', () => {
    const r = gate(withMode('s1', 'auto'), 'read_file', { path: '~/.ssh/id_rsa' })
    expect(r.decision).toBe('ask')
    expect(r.sensitive).toBe('SSH 密钥')
    expect(r.sensitivePath).toBe(join(HOME, '.ssh', 'id_rsa'))
    expect(r.summary).toContain('敏感凭据')
  })

  it('全自动档读普通文件照常放行', () => {
    const r = gate(withMode('s2', 'auto'), 'read_file', { path: 'src/index.ts' })
    expect(r.decision).toBe('allow')
    expect(r.sensitive).toBeUndefined()
  })

  it('逐次确认档里只读工具仍免确认（行为不变）', () => {
    expect(gate(withMode('s3', 'ask'), 'grep', { pattern: 'TODO' }).decision).toBe('allow')
  })

  it('写入凭据文件要确认', () => {
    expect(gate(withMode('s4', 'acceptEdits'), 'write_file', { path: '~/.aws/credentials', content: 'x' }).decision).toBe(
      'ask'
    )
  })

  it('相对路径按工作目录解析后再判断', () => {
    const c = { workspaceRoot: HOME, homeDir: null }
    expect(gate(withMode('s5', 'auto'), 'read_file', { path: '.gnupg/secring.gpg' }, c).decision).toBe('ask')
  })

  it('glob / grep / list_dir 指向凭据目录要确认', () => {
    const id = withMode('s6', 'auto')
    expect(gate(id, 'grep', { pattern: 'BEGIN', path: '~/.ssh' }).decision).toBe('ask')
    expect(gate(id, 'glob', { pattern: '**/*', path: join(HOME, 'Library', 'Keychains') }).decision).toBe('ask')
    expect(gate(id, 'list_dir', { path: '~/.kube' }).decision).toBe('ask')
  })

  it('从主目录往下搜不算命中（遍历时会跳过凭据目录）', () => {
    const c = { workspaceRoot: HOME, homeDir: null }
    expect(gate(withMode('s7', 'auto'), 'grep', { pattern: 'x' }, c).decision).toBe('allow')
  })

  it('工作区里的 secrets.json 也拦', () => {
    expect(gate(withMode('s8', 'auto'), 'read_file', { path: 'config/secrets.json' }).decision).toBe('ask')
  })

  it('不涉及路径的工具不受影响', () => {
    expect(sensitiveToolTarget('web_fetch', { url: 'https://example.com/.ssh' }, ctx)).toBeNull()
    expect(sensitiveToolTarget('run_command', { command: 'cat ~/.ssh/id_rsa' }, ctx)).toBeNull()
  })

  it('「本会话始终允许」只记住这一个路径', () => {
    const id = withMode('s9', 'acceptEdits')
    const first = gate(id, 'read_file', { path: '~/.ssh/config' })
    expect(first.decision).toBe('ask')
    rememberSessionPermission(id, 'read_file', { path: '~/.ssh/config' }, false, first.sensitivePath)

    expect(gate(id, 'read_file', { path: '~/.ssh/config' }).decision).toBe('allow')
    expect(gate(id, 'read_file', { path: '~/.ssh/id_rsa' }).decision).toBe('ask')
  })

  it('记住敏感写入不会连带放开工作区外的普通写入', () => {
    const id = withMode('s10', 'acceptEdits')
    const g = gate(id, 'write_file', { path: '~/.aws/config', content: 'x' })
    rememberSessionPermission(id, 'write_file', { path: '~/.aws/config' }, false, g.sensitivePath)
    expect(gate(id, 'write_file', { path: '/tmp/out.txt', content: 'x' }).decision).toBe('ask')
  })
})

describe('定时任务（无人值守）', () => {
  it('命中敏感名单直接拒绝，并给出可改道的说明', () => {
    const hit = sensitiveToolTarget('read_file', { path: '~/.ssh/id_rsa' }, ctx)?.hit
    const v = sealedDecision('read_file', hit)
    expect(v.allowed).toBe(false)
    expect(v.denyContent).toContain('SSH 密钥')
  })

  it('普通读写照常放行', () => {
    expect(sealedDecision('read_file', null).allowed).toBe(true)
    expect(sealedDecision('edit_file').allowed).toBe(true)
  })
})

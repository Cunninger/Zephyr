import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterAll, describe, expect, it } from 'vitest'
import { matchSensitivePath, sensitivePathHit } from './sensitive-paths'

const HOME = '/home/u'

describe('matchSensitivePath', () => {
  it.each([
    ['/home/u/.ssh', '.ssh'],
    ['/home/u/.ssh/id_rsa', '.ssh'],
    ['/home/u/.aws/credentials', '.aws'],
    ['/home/u/.gnupg/pubring.kbx', '.gnupg'],
    ['/home/u/Library/Keychains/login.keychain-db', 'Library/Keychains'],
    ['/Library/Keychains/System.keychain', '/Library/Keychains'],
    ['/home/u/.local/share/keyrings/login.keyring', '.local/share/keyrings'],
    ['/home/u/.kube/config', '.kube'],
    ['/home/u/.docker/config.json', '.docker/config.json'],
    ['/home/u/.netrc', '.netrc'],
    ['/home/u/.config/gh/hosts.yml', '.config/gh']
  ])('%s → %s', (path, rule) => {
    expect(matchSensitivePath(path, HOME, false)?.rule).toBe(rule)
  })

  it('任意目录下的 secrets.json 都算', () => {
    expect(matchSensitivePath('/work/proj/secrets.json', HOME, false)?.rule).toBe('secrets.json')
    expect(matchSensitivePath('/home/u/.zephyr/secrets.json', HOME, false)?.label).toBe('密钥文件')
  })

  it.each([
    '/home/u/projects/app/src/index.ts',
    '/home/u/.sshfoo/key', // 只是前缀相同的目录
    '/home/u/.docker/daemon.json', // .docker 下只有 config.json 是凭据
    '/home/u/work/secrets.json.bak',
    '/home/u',
    '/etc/hosts'
  ])('普通路径不命中：%s', (path) => {
    expect(matchSensitivePath(path, HOME, false)).toBeNull()
  })

  it('不区分大小写的平台按小写比较', () => {
    expect(matchSensitivePath('/Users/U/.SSH/id_ed25519', '/Users/u', true)?.rule).toBe('.ssh')
    expect(matchSensitivePath('/Users/U/.SSH/id_ed25519', '/Users/u', false)).toBeNull()
  })

  it('兼容 Windows 路径分隔符', () => {
    expect(matchSensitivePath('C:\\Users\\u\\.ssh\\id_rsa', 'C:\\Users\\u', true)?.rule).toBe('.ssh')
    expect(
      matchSensitivePath('C:\\Users\\u\\AppData\\Roaming\\Microsoft\\Credentials\\x', 'C:\\Users\\u', true)?.label
    ).toBe('Windows 凭据')
  })

  it('主目录末尾带分隔符也能匹配', () => {
    expect(matchSensitivePath('/home/u/.aws/config', '/home/u/', false)?.rule).toBe('.aws')
  })
})

describe('sensitivePathHit（跟随符号链接）', () => {
  const root = mkdtempSync(join(tmpdir(), 'zephyr-sensitive-'))
  const home = join(root, 'home')
  const workspace = join(root, 'workspace')
  mkdirSync(join(home, '.ssh'), { recursive: true })
  mkdirSync(workspace, { recursive: true })
  writeFileSync(join(home, '.ssh', 'id_rsa'), 'secret')
  writeFileSync(join(workspace, 'notes.md'), 'hi')
  symlinkSync(join(home, '.ssh'), join(workspace, 'keys'))
  symlinkSync(join(home, '.ssh', 'id_rsa'), join(workspace, 'innocent.txt'))

  afterAll(() => rmSync(root, { recursive: true, force: true }))

  it('直接指向凭据目录', () => {
    expect(sensitivePathHit(join(home, '.ssh', 'id_rsa'), home)?.rule).toBe('.ssh')
  })

  it('经工作区里的目录链接绕过去也能识别', () => {
    expect(sensitivePathHit(join(workspace, 'keys', 'id_rsa'), home)?.rule).toBe('.ssh')
  })

  it('经文件链接绕过去也能识别', () => {
    expect(sensitivePathHit(join(workspace, 'innocent.txt'), home)?.rule).toBe('.ssh')
  })

  it('凭据目录下尚不存在的新文件（写入场景）也命中', () => {
    expect(sensitivePathHit(join(home, '.ssh', 'authorized_keys'), home)?.rule).toBe('.ssh')
  })

  it('普通工作区文件不命中', () => {
    expect(sensitivePathHit(join(workspace, 'notes.md'), home)).toBeNull()
  })
})

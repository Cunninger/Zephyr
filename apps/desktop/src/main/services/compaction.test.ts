import { describe, expect, it, vi } from 'vitest'
import type { Message } from '../providers/types'
import {
  AUTO_MARKER,
  COMPACT_MARKER,
  isGenuineUserTurn,
  lastTurnStart,
  modelMessages,
  modelRange
} from './model-view'

// pickBoundary 在 compaction.ts 里；它依赖的配置 / 会话存储与本测试无关，换成空实现。
vi.mock('./config', () => ({ getConfig: () => ({}) }))
vi.mock('./chat-store', () => ({ save: () => {} }))
vi.mock('../locale', () => ({ isEn: () => false }))
const { pickBoundary } = await import('./compaction')

const big = (n: number): string => 'x'.repeat(n)
const user = (text: string): Message => ({ role: 'user', content: text })
const asst = (text: string): Message => ({ role: 'assistant', content: text })
const asstTool = (id: string): Message => ({
  role: 'assistant',
  content: [{ type: 'tool_use', id, name: 'read_file', input: { path: 'a' } }]
})
const toolResult = (id: string, text: string): Message => ({
  role: 'user',
  content: [{ type: 'tool_result', toolUseId: id, content: text }]
})
const summary = (text = '摘要'): Message => user(`${COMPACT_MARKER}${text}`)

describe('model-view', () => {
  it('真实用户轮不含工具结果、压缩摘要与自愈引导', () => {
    expect(isGenuineUserTurn(user('hi'))).toBe(true)
    expect(isGenuineUserTurn(toolResult('t', 'ok'))).toBe(false)
    expect(isGenuineUserTurn(summary())).toBe(false)
    expect(isGenuineUserTurn(user(`${AUTO_MARKER}继续`))).toBe(false)
    expect(isGenuineUserTurn(asst('hi'))).toBe(false)
  })

  it('没压缩过：模型看到全部，返回同一个数组', () => {
    const msgs = [user('q'), asst('a')]
    expect(modelRange(msgs)).toEqual({ head: -1, start: 0 })
    expect(modelMessages(msgs)).toBe(msgs)
  })

  it('两轮之间压缩：从摘要起', () => {
    const msgs = [user('q1'), asst('a1'), summary(), user('q2'), asst('a2')]
    expect(modelRange(msgs)).toEqual({ head: -1, start: 2 })
    expect(modelMessages(msgs)).toEqual(msgs.slice(2))
  })

  it('一轮进行中压缩：带上这一轮的请求原文', () => {
    const msgs = [user('q1'), asst('a1'), user('q2'), asstTool('t1'), toolResult('t1', 'r'), summary(), asstTool('t2')]
    expect(modelRange(msgs)).toEqual({ head: 2, start: 5 })
    expect(modelMessages(msgs)).toEqual([msgs[2], msgs[5], msgs[6]])
  })

  it('以最后一条摘要为准', () => {
    const msgs = [summary('旧'), user('q1'), asst('a1'), summary('新'), user('q2')]
    expect(modelRange(msgs).start).toBe(3)
  })

  it('lastTurnStart 跳过工具结果与摘要', () => {
    expect(lastTurnStart([user('q1'), asstTool('t'), toolResult('t', 'r'), summary()])).toBe(0)
    expect(lastTurnStart([asst('a')])).toBe(-1)
  })
})

describe('pickBoundary（压缩切点）', () => {
  it('历史太短不压', () => {
    expect(pickBoundary([user(big(4000)), asst(big(4000)), user('q'), asst('a')], 10)).toBe(-1)
  })

  it('累加从未达到保留量时不压', () => {
    const msgs = [user('q1'), asst('a1'), user('q2'), asst('a2'), user('q3'), asst('a3'), user('q4'), asst('a4')]
    expect(pickBoundary(msgs, 1_000_000)).toBe(-1)
  })

  it('切点吸附到真实用户轮，绝不落在工具结果上', () => {
    const msgs: Message[] = [
      user(big(3500)),
      asst(big(3500)),
      user(big(3500)),
      asst(big(3500)),
      user('第五轮请求'), // 4
      asstTool('t1'),
      toolResult('t1', big(3500)), // 6：从末尾累加会先停在这附近
      asstTool('t2'),
      toolResult('t2', big(3500)),
      asst('第五轮收尾'),
      user('最新请求'), // 10
      asst('最新回答')
    ]
    const keep = 1500 // 约等于一条 big(3500)+少量文字的 token
    const b = pickBoundary(msgs, keep)
    expect(b).toBeGreaterThanOrEqual(4)
    expect(isGenuineUserTurn(msgs[b])).toBe(true)
    // 保留段以真实用户轮开头：tool_use / tool_result 配对不会被劈开
    expect(b).toBe(10)
  })

  it('摘要消息不会被当成切点', () => {
    const msgs: Message[] = [
      user(big(3500)),
      asst(big(3500)),
      user(big(3500)),
      asst(big(3500)),
      summary(big(3500)), // 4
      asst(big(100)),
      user('真正的请求'), // 6
      asst('回答')
    ]
    const b = pickBoundary(msgs, 1200)
    expect(b).toBe(6)
  })

  it('可压段过短（切点太靠前）时不压', () => {
    const msgs: Message[] = [user('q1'), asst('a1'), user(big(9000)), asst('x'), asst('y'), asst('z')]
    expect(pickBoundary(msgs, 100)).toBe(-1)
  })
})

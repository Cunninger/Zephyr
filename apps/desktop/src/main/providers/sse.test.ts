import { describe, expect, it, vi } from 'vitest'

vi.mock('../locale', () => ({ isEn: () => false }))
const { iterateSSE, StreamIdleError } = await import('./sse')

/** 用若干字节块拼一个流式响应（每块原样作为一次 read() 的结果）。 */
function response(chunks: (string | Uint8Array)[]): Response {
  const enc = new TextEncoder()
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      for (const c of chunks) controller.enqueue(typeof c === 'string' ? enc.encode(c) : c)
      controller.close()
    }
  })
  return new Response(stream)
}

async function events(res: Response, idleMs = 0): Promise<{ event?: string; data: string }[]> {
  const out: { event?: string; data: string }[] = []
  for await (const e of iterateSSE(res, idleMs)) out.push(e)
  return out
}

describe('iterateSSE', () => {
  it('切出多个事件，带上事件名', async () => {
    const out = await events(response(['event: ping\ndata: {}\n\nevent: delta\ndata: {"t":1}\n\n']))
    expect(out).toEqual([
      { event: 'ping', data: '{}' },
      { event: 'delta', data: '{"t":1}' }
    ])
  })

  it('同一事件的多行 data 用换行拼接', async () => {
    expect(await events(response(['data: a\ndata: b\n\n']))).toEqual([{ event: undefined, data: 'a\nb' }])
  })

  it('data: 后没有空格也认，只去掉一个前导空格', async () => {
    expect(await events(response(['data:x\n\ndata:  two\n\n']))).toEqual([
      { event: undefined, data: 'x' },
      { event: undefined, data: ' two' }
    ])
  })

  it('注释帧（心跳）与没有 data 的帧都不产出', async () => {
    expect(await events(response([': keep-alive\n\nevent: only\n\ndata: real\n\n']))).toEqual([
      { event: undefined, data: 'real' }
    ])
  })

  it('统一 \\r\\n 换行', async () => {
    expect(await events(response(['data: a\r\n\r\ndata: b\r\n\r\n']))).toEqual([
      { event: undefined, data: 'a' },
      { event: undefined, data: 'b' }
    ])
  })

  it('事件被切在任意位置，包括多字节字符中间', async () => {
    const bytes = new TextEncoder().encode('data: 你好\n\n')
    const out = await events(response([bytes.slice(0, 7), bytes.slice(7, 9), bytes.slice(9)]))
    expect(out).toEqual([{ event: undefined, data: '你好' }])
  })

  it('分帧空行被切成两块也能识别', async () => {
    expect(await events(response(['data: 1\n', '\ndata: 2\n\n']))).toEqual([
      { event: undefined, data: '1' },
      { event: undefined, data: '2' }
    ])
  })

  it('末尾没写完的帧（缺空行）不产出', async () => {
    expect(await events(response(['data: done\n\ndata: partial']))).toEqual([{ event: undefined, data: 'done' }])
  })

  it('没有响应体时什么也不产出', async () => {
    expect(await events(new Response(null))).toEqual([])
  })

  it('空闲超时抛 StreamIdleError（可被上层识别为可重连）', async () => {
    const stalled = new Response(new ReadableStream<Uint8Array>({ start() {} }))
    const err = await events(stalled, 20).catch((e: unknown) => e)
    expect(err).toBeInstanceOf(StreamIdleError)
    expect((err as Error).name).toBe('StreamIdleError')
  })
})

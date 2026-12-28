import { describe, expect, it, vi } from 'vitest'
import type { StreamEvent } from './types'

vi.mock('../locale', () => ({ isEn: () => false }))
const { parseDsmlCalls, recoverDsmlCalls } = await import('./dsml')

/** 标准写法（全角竖线）。 */
const OPEN = '<｜DSML｜'
const CLOSE = '</｜DSML｜'

function invoke(name: string, params: Record<string, string>, closed = true): string {
  const body = Object.entries(params)
    .map(([k, v]) => `${OPEN}parameter name="${k}" string="true">${v}${CLOSE}parameter>`)
    .join('\n')
  return `${OPEN}invoke name="${name}">\n${body}\n${closed ? `${CLOSE}invoke>` : ''}`
}

const wrap = (inner: string, tag = 'tool_calls'): string => `${OPEN}${tag}>\n${inner}\n${CLOSE}${tag}>`

describe('parseDsmlCalls', () => {
  it('标准写法', () => {
    expect(parseDsmlCalls(wrap(invoke('read_file', { path: 'a.txt' })))).toEqual([
      { name: 'read_file', args: { path: 'a.txt' }, closed: true, broken: false }
    ])
  })

  it('多个调用', () => {
    const calls = parseDsmlCalls(wrap(invoke('read_file', { path: 'a' }) + '\n' + invoke('glob', { pattern: '*.ts' })))
    expect(calls?.map((c) => c.name)).toEqual(['read_file', 'glob'])
  })

  it('走样写法：半角竖线、多余空格、包裹名写成 calls', () => {
    const block =
      '< | DSML | calls>\n<|DSML|invoke name="list_dir">\n<||DSML||parameter name="path" string="true">src</ | DSML | parameter>\n</|DSML|invoke>\n</|DSML|calls>'
    expect(parseDsmlCalls(block)).toEqual([{ name: 'list_dir', args: { path: 'src' }, closed: true, broken: false }])
  })

  it('没有包裹标签也认', () => {
    expect(parseDsmlCalls(invoke('read_file', { path: 'b.md' }))?.[0].args).toEqual({ path: 'b.md' })
  })

  it('漏写 </invoke> 直接收包裹：参数完整仍可执行', () => {
    const calls = parseDsmlCalls(wrap(invoke('read_file', { path: 'a' }, false)))
    expect(calls).toEqual([{ name: 'read_file', args: { path: 'a' }, closed: false, broken: false }])
  })

  it('string="false" 的值按 JSON 解析', () => {
    const block = `${OPEN}invoke name="read_file">${OPEN}parameter name="limit" string="false">20${CLOSE}parameter>${CLOSE}invoke>`
    expect(parseDsmlCalls(block)?.[0].args).toEqual({ limit: 20 })
  })

  it('string="false" 但不是合法 JSON：标为残缺', () => {
    const block = `${OPEN}invoke name="read_file">${OPEN}parameter name="limit" string="false">{oops${CLOSE}parameter>${CLOSE}invoke>`
    expect(parseDsmlCalls(block)?.[0].broken).toBe(true)
  })

  it('参数写到一半流断了：标为残缺', () => {
    const block = `${OPEN}invoke name="write_file">${OPEN}parameter name="content" string="true">half`
    expect(parseDsmlCalls(block)).toEqual([{ name: 'write_file', args: {}, closed: false, broken: true }])
  })

  it('同名参数后写的空值不覆盖前值', () => {
    const block = `${OPEN}invoke name="browser">${OPEN}parameter name="action" string="true">evaluate${CLOSE}parameter>${OPEN}parameter name="action" string="true">${CLOSE}parameter>${CLOSE}invoke>`
    expect(parseDsmlCalls(block)?.[0].args).toEqual({ action: 'evaluate' })
  })

  it.each([
    ['标记段之后还有别的文字', wrap(invoke('read_file', { path: 'a' })) + '\n以上就是调用格式。'],
    ['认不出的标签', `${OPEN}something>hello`],
    ['一个调用都没有', `${OPEN}tool_calls>\n${CLOSE}tool_calls>`]
  ])('不像完整一段时返回 null：%s', (_why, block) => {
    expect(parseDsmlCalls(block)).toBeNull()
  })
})

async function* from(events: StreamEvent[]): AsyncGenerator<StreamEvent> {
  for (const e of events) yield e
}

async function collect(events: StreamEvent[]): Promise<StreamEvent[]> {
  const out: StreamEvent[] = []
  for await (const e of recoverDsmlCalls(from(events))) out.push(e)
  return out
}

const textOf = (evs: StreamEvent[]): string =>
  evs.map((e) => (e.type === 'text_delta' ? e.text : '')).join('')

describe('recoverDsmlCalls', () => {
  it('普通正文原样透传', async () => {
    const out = await collect([
      { type: 'text_delta', text: 'Hello ' },
      { type: 'usage', input: 10, output: 2 },
      { type: 'text_delta', text: 'world' },
      { type: 'done', stopReason: 'end_turn' }
    ])
    expect(textOf(out)).toBe('Hello world')
    expect(out.some((e) => e.type === 'usage')).toBe(true)
    expect(out.at(-1)).toEqual({ type: 'done', stopReason: 'end_turn' })
  })

  it('正文末尾漏出的调用改发成工具调用，分块切在标记中间也行', async () => {
    const block = wrap(invoke('read_file', { path: 'a.txt' }))
    const cut = 4 // 切在 "<｜DS" 与 "ML｜" 之间
    const out = await collect([
      { type: 'text_delta', text: '我先看看文件。\n' + block.slice(0, cut) },
      { type: 'text_delta', text: block.slice(cut) },
      { type: 'done', stopReason: 'stop' }
    ])
    expect(textOf(out)).toBe('我先看看文件。\n')
    const call = out.find((e) => e.type === 'tool_call')
    expect(call).toMatchObject({ type: 'tool_call', name: 'read_file', args: { path: 'a.txt' } })
    expect(out.at(-1)).toEqual({ type: 'done', stopReason: 'tool_use' })
  })

  it('代码块里的标记不当成调用', async () => {
    const text = '格式示例：\n```\n' + wrap(invoke('read_file', { path: 'a' })) + '\n```\n'
    const out = await collect([
      { type: 'text_delta', text },
      { type: 'done', stopReason: 'end_turn' }
    ])
    expect(textOf(out)).toBe(text)
    expect(out.some((e) => e.type === 'tool_call')).toBe(false)
  })

  it('认不出的标记段原样放回正文', async () => {
    const text = `结论${OPEN}weird stuff`
    const out = await collect([
      { type: 'text_delta', text },
      { type: 'done', stopReason: 'end_turn' }
    ])
    expect(textOf(out)).toBe(text)
    expect(out.at(-1)).toEqual({ type: 'done', stopReason: 'end_turn' })
  })

  it('中止时丢掉标记段、不执行工具', async () => {
    const out = await collect([
      { type: 'text_delta', text: wrap(invoke('run_command', { command: 'ls' })) },
      { type: 'done', stopReason: 'aborted' }
    ])
    expect(out).toEqual([{ type: 'done', stopReason: 'aborted' }])
  })

  it('撞上输出上限且调用没写完：报残缺调用而不是执行', async () => {
    const out = await collect([
      { type: 'text_delta', text: invoke('write_file', { path: 'a' }, false) },
      { type: 'done', stopReason: 'max_tokens' }
    ])
    expect(out.some((e) => e.type === 'tool_call')).toBe(false)
    expect(out.find((e) => e.type === 'tool_call_truncated')).toMatchObject({
      name: 'write_file',
      cause: 'max_tokens'
    })
    expect(out.at(-1)).toEqual({ type: 'done', stopReason: 'max_tokens' })
  })

  it('没有 done 收尾时也不吞掉扣下的正文', async () => {
    const out = await collect([{ type: 'text_delta', text: `半截${OPEN}invoke` }])
    expect(textOf(out)).toBe(`半截${OPEN}invoke`)
  })
})

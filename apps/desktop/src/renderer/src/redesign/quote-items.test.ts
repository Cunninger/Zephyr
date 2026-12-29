import { describe, expect, it } from 'vitest'
import { createQuoteItem, formatQuotesWithBody } from './quote-items'

describe('quote-items', () => {
  it('无引用时原样返回正文', () => {
    expect(formatQuotesWithBody([], '你好')).toBe('你好')
    expect(formatQuotesWithBody([], '')).toBe('')
  })

  it('单条无评论引用与旧版格式一致', () => {
    const item = createQuoteItem('> 发光的数据流在不同模块之间移动。')
    expect(item.comment).toBeUndefined()
    expect(formatQuotesWithBody([item], '请细化这里')).toBe('> 发光的数据流在不同模块之间移动。\n\n请细化这里')
    expect(formatQuotesWithBody([item], '')).toBe('> 发光的数据流在不同模块之间移动。')
  })

  it('单条带评论引用：评论紧跟引用块，正文空一行接在后面', () => {
    const item = createQuoteItem('> 发光的数据流在不同模块之间移动。', '  改成点击触发  ')
    expect(item.comment).toBe('改成点击触发')
    expect(formatQuotesWithBody([item], '整体节奏再慢一点')).toBe(
      '> 发光的数据流在不同模块之间移动。\n改成点击触发\n\n整体节奏再慢一点'
    )
    expect(formatQuotesWithBody([item], '')).toBe('> 发光的数据流在不同模块之间移动。\n改成点击触发')
  })

  it('多条引用与评论混合拼装', () => {
    const a = createQuoteItem('> 第一段', '加一个高亮')
    const b = createQuoteItem('> 第二段', '   ')
    const c = createQuoteItem('> 第三段', '补充代码链接')
    expect(formatQuotesWithBody([a, b, c], '一起改吧')).toBe(
      '> 第一段\n加一个高亮\n\n> 第二段\n\n> 第三段\n补充代码链接\n\n一起改吧'
    )
  })
})

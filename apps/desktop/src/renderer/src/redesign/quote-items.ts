/**
 * 输入框引用与行内评论条目的数据结构和序列化（纯函数，可单测）。
 *
 * 划词浮窗里用户可以只点确认（无评论）或输入可选评论后确认，并可连续标记多处片段（1、2…）一并发送。
 * 只有单条无评论引用时与旧版 withQuote 输出逐字符一致；多条或带评论时逐条按「> 引用\n评论」分段拼装，
 * ConvMessage.tsx 里的 splitQuotes 会天然把它们渲染成交替的引用块与评论正文。
 */

export interface QuoteItem {
  id: string
  /** Markdown `> ` 格式的引用原文。 */
  quote: string
  /** 附在该引用上的可选评论（空串或 undefined 表示无评论）。 */
  comment?: string
}

let seq = 0

export function createQuoteItem(quote: string, comment?: string): QuoteItem {
  const trimmed = comment?.trim()
  return {
    id: `q_${Date.now()}_${++seq}`,
    quote,
    ...(trimmed ? { comment: trimmed } : {})
  }
}

/**
 * 将引用/评论列表与输入框正文拼成最终发送的 Markdown 文本。
 * - 无引用：原样返回 body；
 * - 单条且无评论：与 withQuote 一致（引用 + 空行 + 正文）；
 * - 带评论或多条引用：每条写成「引用\n评论」（无评论则只写引用），条间空一行，最后空一行接正文。
 */
export function formatQuotesWithBody(items: readonly QuoteItem[], body: string): string {
  const valid = items.filter((it) => it.quote.trim())
  if (valid.length === 0) return body
  const blocks = valid.map((it) => {
    const q = it.quote.trim()
    const c = it.comment?.trim()
    return c ? `${q}\n${c}` : q
  })
  const prefix = blocks.join('\n\n')
  return body.trim() ? `${prefix}\n\n${body}` : prefix
}

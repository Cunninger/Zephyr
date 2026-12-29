import { forwardRef } from 'react'
import { MessageSquareText, X } from 'lucide-react'
import { useI18n } from '../i18n/i18n'
import { quotePlain } from './ConvMessage'
import './quote-card.css'

export interface QuoteCardProps {
  /** Markdown 引用原文（`> ` 格式）。 */
  quote: string
  /** 附在该引用上的可选行内评论。 */
  comment?: string
  /** 移除引用并把焦点交还输入框。 */
  onRemove: () => void
  /** 退出卡片选中态并把光标移回输入框最开头（不删除引用）。 */
  onFocusEditorStart: () => void
  /** 侧边聊天窄盒使用的紧凑尺寸（铺满窄列）。 */
  compact?: boolean
}

/**
 * 输入框内嵌引用/评论卡片：
 * - 无评论时为单行紧凑胶囊（评论图标 + 截断的引用文本）；
 * - 带评论时为紧凑白底圆角卡片：第一行显示评论正文（视觉主层级），第二行缩进展示带引号的引用原文（弱化次层级）；
 * - 悬停或键盘聚焦时在右上角浮出圆形关闭按钮；按 Backspace / Delete 删除，ArrowDown / Escape 回到输入框开头。
 */
export const QuoteCard = forwardRef<HTMLDivElement, QuoteCardProps>(function QuoteCard(
  { quote, comment, onRemove, onFocusEditorStart, compact = false },
  ref
) {
  const { t } = useI18n()
  const fullText = quotePlain(quote, true)
  const displayText = quotePlain(quote) || fullText.replace(/\s+/g, ' ').trim()
  const removeLabel = t('cf.quoteRemove')
  const trimmedComment = comment?.trim()
  const tooltip = trimmedComment ? `${trimmedComment}\n“${fullText}”` : fullText

  return (
    <div
      ref={ref}
      role="group"
      tabIndex={0}
      className={`cf-quotecard${compact ? ' cf-quotecard--compact' : ''}${trimmedComment ? ' cf-quotecard--commented' : ''}`}
      title={tooltip}
      onClick={(e) => {
        if (!(e.target instanceof Element && e.target.closest('.cf-quotecard__x'))) {
          e.currentTarget.focus({ preventScroll: true })
        }
      }}
      onKeyDown={(e) => {
        if (e.nativeEvent.isComposing || e.keyCode === 229) return
        const plain = !e.shiftKey && !e.ctrlKey && !e.altKey && !e.metaKey
        if (plain && (e.key === 'Backspace' || e.key === 'Delete')) {
          e.preventDefault()
          e.stopPropagation()
          onRemove()
          return
        }
        if (plain && (e.key === 'ArrowDown' || e.key === 'Escape')) {
          e.preventDefault()
          e.stopPropagation()
          onFocusEditorStart()
        }
      }}
    >
      <div className="cf-quotecard__head">
        <span className="cf-quotecard__mark" aria-hidden="true">
          <MessageSquareText size={compact ? 13 : 14} strokeWidth={1.85} />
        </span>
        {trimmedComment ? (
          <span className="cf-quotecard__comment">{trimmedComment}</span>
        ) : (
          <span className="cf-quotecard__text">{displayText}</span>
        )}
      </div>
      {trimmedComment && (
        <div className="cf-quotecard__excerpt">
          <span className="cf-quotecard__excerpt-inner">{`“${displayText}”`}</span>
        </div>
      )}
      <button
        type="button"
        tabIndex={-1}
        className="cf-quotecard__x"
        title={removeLabel}
        aria-label={removeLabel}
        onMouseDown={(e) => e.preventDefault()}
        onClick={(e) => {
          e.stopPropagation()
          onRemove()
        }}
      >
        <X size={11} strokeWidth={2.4} />
      </button>
    </div>
  )
})

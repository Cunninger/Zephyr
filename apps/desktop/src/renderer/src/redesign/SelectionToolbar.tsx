import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Check, MessageSquareText } from 'lucide-react'
import { useI18n } from '../i18n/i18n'
import { quoteOf } from './ConvMessage'
import './side-chat.css'

/**
 * 主对话消息流划词悬浮评论与操作条：
 * 用户在消息正文/代码块中划选非空文本后，于选区正上方弹出圆角胶囊：
 * - 左侧「添加可选评论...」输入框 + 圆形确认按钮（✓）：不填直接点 ✓ 等同快速引用，填了则附带评论一并加入输入框；
 * - 聚焦评论框时在选区原位保留蓝色高亮遮罩与编号角标（1、2…），避免焦点移入输入框后原生选区消失；
 * - 鼠标抬起时不主动抢焦点，保证 Cmd/Ctrl+C 原生复制不受影响；
 * - 右侧保留「侧边提问」按钮，一键打开右侧侧边追问面板。
 */

const BAR_GAP = 10
const FLIP_TOP_MARGIN = 52
const EDGE_PAD = 10

const EXCLUDED_SELECTOR =
  'textarea, input, [contenteditable="true"], button, .cf-selbar, .select-menu, .ask:not(.is-answered)'

interface LocalRect {
  left: number
  top: number
  width: number
  height: number
}

interface SelectionBarState {
  quote: string
  anchorX: number
  topY: number
  bottomY: number
  boundsLeft: number
  boundsRight: number
  boundsTop: number
  /** 相对于滚动容器内容坐标的选区矩形，用于输入评论时保持蓝色高亮与编号角标。 */
  rects: LocalRect[]
  /** 编号角标位置（选区第一行右上角，容器内容坐标）。 */
  badge: { left: number; top: number }
}

function nodeElement(node: Node | null): Element | null {
  return node instanceof Element ? node : (node?.parentElement ?? null)
}

function readValidSelection(container: HTMLElement | null): SelectionBarState | null {
  if (!container) return null
  const sel = window.getSelection()
  if (!sel || sel.isCollapsed || sel.rangeCount === 0) return null
  if (!sel.toString().trim()) return null

  const anchorEl = nodeElement(sel.anchorNode)
  const focusEl = nodeElement(sel.focusNode)
  if (!anchorEl || !focusEl) return null
  if (!container.contains(anchorEl) || !container.contains(focusEl)) return null
  if (anchorEl.closest(EXCLUDED_SELECTOR) || focusEl.closest(EXCLUDED_SELECTOR)) return null

  const range = sel.getRangeAt(0)
  const commonEl = nodeElement(range.commonAncestorContainer)
  if (!commonEl || !container.contains(commonEl)) return null

  const quote = quoteOf(sel)
  if (!quote) return null

  const rawRects = Array.from(range.getClientRects()).filter((r) => r.width > 0 && r.height > 0)
  const box = range.getBoundingClientRect()
  if (rawRects.length === 0 && box.width === 0 && box.height === 0) return null

  const first = rawRects[0] ?? box
  const last = rawRects[rawRects.length - 1] ?? box
  const containerBox = container.getBoundingClientRect()
  const scrollLeft = container.scrollLeft
  const scrollTop = container.scrollTop

  const rects: LocalRect[] = (rawRects.length ? rawRects : [box]).map((r) => ({
    left: r.left - containerBox.left + scrollLeft,
    top: r.top - containerBox.top + scrollTop,
    width: r.width,
    height: r.height
  }))

  // 单行选区按该行水平居中；跨多行按整体选区框水平居中。
  const anchorX =
    rawRects.length === 1 ? first.left + first.width / 2 : box.left + box.width / 2

  return {
    quote,
    anchorX,
    topY: first.top,
    bottomY: last.bottom,
    boundsLeft: containerBox.left,
    boundsRight: containerBox.right,
    boundsTop: Math.max(0, containerBox.top),
    rects,
    badge: {
      left: first.right - containerBox.left + scrollLeft,
      top: first.top - containerBox.top + scrollTop
    }
  }
}

export function SelectionToolbar({
  containerRef,
  sessionId,
  disabled,
  nextIndex = 1,
  onAddToChat,
  onAskSideChat
}: {
  containerRef: React.RefObject<HTMLElement | null>
  sessionId: string
  disabled?: boolean
  /** 当前即将添加的引用/评论序号（1 起），用于展示在选区右上角的蓝色编号角标。 */
  nextIndex?: number
  onAddToChat: (quote: string, comment?: string) => void
  onAskSideChat: (quote: string) => void
}): React.JSX.Element | null {
  const { t } = useI18n()
  const [bar, setBar] = useState<SelectionBarState | null>(null)
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null)
  const [comment, setComment] = useState('')
  const [editing, setEditing] = useState(false)
  const barRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const editingRef = useRef(false)
  editingRef.current = editing

  const hide = useCallback(() => {
    setBar((prev) => (prev ? null : prev))
    setPos((prev) => (prev ? null : prev))
    setComment('')
    setEditing(false)
  }, [])

  const evaluate = useCallback(() => {
    if (disabled) {
      hide()
      return
    }
    const next = readValidSelection(containerRef.current)
    if (!next) {
      hide()
      return
    }
    setBar(next)
    setComment('')
    setEditing(false)
  }, [containerRef, disabled, hide])

  useEffect(() => {
    hide()
  }, [sessionId, disabled, hide])

  useEffect(() => {
    if (disabled) return
    let raf = 0

    const onMouseDown = (e: MouseEvent): void => {
      if (!editingRef.current) return
      if (barRef.current && e.target instanceof Node && barRef.current.contains(e.target)) return
      hide()
    }

    const onMouseUp = (e: MouseEvent): void => {
      if (e.button !== 0) return
      if (barRef.current && e.target instanceof Node && barRef.current.contains(e.target)) return
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(evaluate)
    }

    const onKeyUp = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') {
        hide()
        return
      }
      if (editingRef.current) return
      if (e.shiftKey || e.key.startsWith('Arrow')) {
        cancelAnimationFrame(raf)
        raf = requestAnimationFrame(evaluate)
      }
    }

    const onKeyDown = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') hide()
    }

    const onSelectionChange = (): void => {
      // 评论输入框获得焦点时会清空页面原生选区，此时保持浮窗与高亮遮罩不关闭。
      if (editingRef.current) return
      const sel = window.getSelection()
      if (!sel || sel.isCollapsed || !sel.toString().trim()) {
        hide()
        return
      }
      const container = containerRef.current
      const anchorEl = nodeElement(sel.anchorNode)
      if (!container || !anchorEl || !container.contains(anchorEl)) hide()
    }

    const onScroll = (): void => {
      hide()
    }

    const container = containerRef.current
    document.addEventListener('mousedown', onMouseDown)
    document.addEventListener('mouseup', onMouseUp)
    document.addEventListener('keyup', onKeyUp)
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('selectionchange', onSelectionChange)
    window.addEventListener('resize', hide)
    container?.addEventListener('scroll', onScroll, { passive: true })
    container?.addEventListener('contextmenu', hide)

    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('mousedown', onMouseDown)
      document.removeEventListener('mouseup', onMouseUp)
      document.removeEventListener('keyup', onKeyUp)
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('selectionchange', onSelectionChange)
      window.removeEventListener('resize', hide)
      container?.removeEventListener('scroll', onScroll)
      container?.removeEventListener('contextmenu', hide)
    }
  }, [containerRef, disabled, evaluate, hide])

  useLayoutEffect(() => {
    if (!bar) return
    const el = barRef.current
    const width = el?.offsetWidth ?? 340
    const height = el?.offsetHeight ?? 42
    const half = width / 2
    const minX = bar.boundsLeft + EDGE_PAD + half
    const maxX = Math.max(minX, bar.boundsRight - EDGE_PAD - half)
    const left = Math.min(Math.max(bar.anchorX, minX), maxX)
    const placeBelow = bar.topY - bar.boundsTop < height + BAR_GAP + 8 || bar.topY < FLIP_TOP_MARGIN
    const top = placeBelow ? bar.bottomY + BAR_GAP : bar.topY - height - BAR_GAP
    setPos({ left: Math.round(left), top: Math.round(top) })
  }, [bar])

  if (!bar || disabled) return null

  const submitComment = (): void => {
    const q = bar.quote
    const c = comment.trim() || undefined
    window.getSelection()?.removeAllRanges()
    hide()
    onAddToChat(q, c)
  }

  const openSideChat = (): void => {
    const q = bar.quote
    window.getSelection()?.removeAllRanges()
    hide()
    onAskSideChat(q)
  }

  const containerEl = containerRef.current

  return (
    <>
      {/* 聚焦评论输入框时保留蓝色选区高亮，同时在选区右上角显示编号角标（1、2…） */}
      {containerEl &&
        createPortal(
          <div className="cf-selmark" aria-hidden="true">
            {editing &&
              bar.rects.map((r, i) => (
                <span
                  key={i}
                  className="cf-selmark__rect"
                  style={{
                    left: `${r.left}px`,
                    top: `${r.top}px`,
                    width: `${r.width}px`,
                    height: `${r.height}px`
                  }}
                />
              ))}
            <span
              className="cf-selmark__badge"
              style={{
                left: `${bar.badge.left}px`,
                top: `${bar.badge.top}px`
              }}
            >
              {nextIndex}
            </span>
          </div>,
          containerEl
        )}
      {createPortal(
        <div
          ref={barRef}
          className={`cf-selbar${editing ? ' is-editing' : ''}`}
          role="toolbar"
          style={
            pos
              ? { left: `${pos.left}px`, top: `${pos.top}px` }
              : {
                  left: `${Math.round(bar.anchorX)}px`,
                  top: `${Math.round(bar.topY - 50)}px`,
                  visibility: 'hidden'
                }
          }
          onMouseDown={(e) => {
            // 点击输入框本身允许获得焦点，点击按钮/背景区域则不打断原生选区。
            if (e.target instanceof HTMLInputElement) {
              editingRef.current = true
              setEditing(true)
              e.stopPropagation()
              return
            }
            e.preventDefault()
            e.stopPropagation()
          }}
        >
          <input
            ref={inputRef}
            type="text"
            className="cf-selbar__input"
            value={comment}
            placeholder={t('cf.selectionCommentPlaceholder')}
            aria-label={t('cf.selectionCommentPlaceholder')}
            onFocus={() => {
              editingRef.current = true
              setEditing(true)
            }}
            onChange={(e) => setComment(e.target.value)}
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing || e.keyCode === 229) return
              if (e.key === 'Enter') {
                e.preventDefault()
                e.stopPropagation()
                submitComment()
              } else if (e.key === 'Escape') {
                e.preventDefault()
                e.stopPropagation()
                hide()
              }
            }}
          />
          <button
            type="button"
            className="cf-selbar__confirm"
            title={t('cf.selectionConfirm')}
            aria-label={t('cf.selectionConfirm')}
            onClick={submitComment}
          >
            <Check size={14} strokeWidth={2.5} />
          </button>
          <span className="cf-selbar__sep" aria-hidden="true" />
          <button
            type="button"
            className="cf-selbar__btn"
            title={t('cf.selectionAskSide')}
            onClick={openSideChat}
          >
            <MessageSquareText size={13} aria-hidden="true" />
            <span>{t('cf.selectionAskSideShort')}</span>
          </button>
        </div>,
        document.body
      )}
    </>
  )
}

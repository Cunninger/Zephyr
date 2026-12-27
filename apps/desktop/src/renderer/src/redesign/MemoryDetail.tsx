import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import type {
  MemoryEntry,
  MemoryErrorCode,
  MemoryScopeArg,
  MemorySnapshot,
  MemoryType
} from '../../../preload'
import { useI18n } from '../i18n/i18n'
import { useDialog } from '../components/DialogProvider'
import { useToast } from '../components/ToastProvider'
import { MEMORY_TYPE_ORDER } from './memory-context'
import { fill } from './memory-editor'
import './memory-detail.css'

/**
 * 记忆详情 / 新建编辑页（个人资料面板、角色资料页、对话微胶囊弹窗与设置页记忆中心共用）：
 * 类型选择、标题、正文（撑满剩余高度），底部左「删除」（仅编辑态，二次确认）、右「取消 / 保存」。
 * 与模型的 memory_* 工具同一套校验。
 */
export function MemoryDetail({
  entry,
  defaultType = 'feedback',
  scope,
  limits,
  onClose,
  onChanged
}: {
  /** 省略 = 新建一条记忆；传入 = 编辑已有记忆。 */
  entry?: MemoryEntry
  /** 新建时的默认类型。 */
  defaultType?: MemoryType
  /** 记忆所在的层：省略 = 全局；字符串 = 项目工作区；`{ personaId }` = 角色记忆。 */
  scope?: MemoryScopeArg
  /** 当前层的容量限制（用于错误提示文案）。 */
  limits?: { maxEntries: number; budget: number }
  onClose: () => void
  /** 改动或删除之后：带最新快照；省略 = 列表需要重新读取（如条目已被别处删掉）。 */
  onChanged: (snapshot?: MemorySnapshot) => void
}): React.JSX.Element {
  const { t } = useI18n()
  const dialog = useDialog()
  const toast = useToast()
  const [type, setType] = useState<MemoryType>(entry?.type ?? defaultType)
  const [title, setTitle] = useState(entry?.title ?? '')
  const [body, setBody] = useState(entry?.body ?? '')
  const [error, setError] = useState<MemoryErrorCode | null>(null)
  const [pending, setPending] = useState(false)

  const maxEntries = limits?.maxEntries ?? 100
  const budget = limits?.budget ?? 4000
  const structuredBody = type === 'feedback' || type === 'project'

  // 写操作统一收口：成功交回快照并关闭；条目已被别处删掉则提示并让列表重读；其余错误显示在按钮上方。
  const run = async (
    op: () => Promise<{ ok: true; snapshot: MemorySnapshot } | { ok: false; code: MemoryErrorCode }>
  ): Promise<void> => {
    if (pending) return
    setPending(true)
    try {
      const r = await op()
      if (r.ok) {
        onChanged(r.snapshot)
        onClose()
      } else if (r.code === 'notFound') {
        toast.show({ title: t('cf.profile.err.notFound'), variant: 'error' })
        onChanged()
        onClose()
      } else setError(r.code)
    } catch {
      toast.show({ title: t('cf.profile.err.failed'), variant: 'error' })
    } finally {
      setPending(false)
    }
  }

  const save = (): void => {
    if (entry && type === entry.type && title.trim() === entry.title && body.trim() === entry.body) {
      onClose()
      return
    }
    void run(() => window.deva.memory.write({ type, title, body }, entry?.id, scope))
  }

  const remove = async (): Promise<void> => {
    if (!entry) return
    const ok = await dialog.confirm({
      title: t('cf.profile.memDelete'),
      message: fill(t('cf.profile.memDeleteConfirm'), { content: entry.title }),
      confirmText: t('cf.profile.memDelete'),
      variant: 'danger'
    })
    if (ok) void run(() => window.deva.memory.remove(entry.id, scope))
  }

  return (
    <div className="cf-editor cf-memdetail">
      <div className="cf-memdetail__types" role="radiogroup" aria-label={t('cf.memTypeLabel')}>
        {MEMORY_TYPE_ORDER.map((k) => {
          const active = type === k
          return (
            <button
              key={k}
              type="button"
              role="radio"
              aria-checked={active}
              className={`cf-memtype cf-memtype--${k} is-selectable${active ? ' is-active' : ''}`}
              onClick={() => {
                setType(k)
                setError(null)
              }}
            >
              {t(`cf.memType.${k}`)}
            </button>
          )
        })}
      </div>
      <input
        className="cf-input"
        value={title}
        maxLength={60}
        placeholder={t('cf.memTitle')}
        aria-label={t('cf.memTitle')}
        onChange={(e) => {
          setTitle(e.target.value)
          setError(null)
        }}
      />
      <textarea
        className="cf-memdetail__body"
        value={body}
        maxLength={1500}
        placeholder={structuredBody ? t('cf.memBodyStructured') : t('cf.memBody')}
        aria-label={t('cf.memBody')}
        onChange={(e) => {
          setBody(e.target.value)
          setError(null)
        }}
      />
      {error && (
        <div className="cf-me__err">
          {fill(t(`cf.profile.err.${error}`), { max: 60, entries: maxEntries, budget })}
        </div>
      )}
      <div className="cf-editor__actions">
        {entry && (
          <button
            type="button"
            className="cf-memdetail__del"
            disabled={pending}
            onClick={() => void remove()}
          >
            <Trash2 size={14} />
            {t('cf.profile.memDelete')}
          </button>
        )}
        <button type="button" className="cf-btn" onClick={onClose}>
          {t('cf.cancel')}
        </button>
        <button
          type="button"
          className="cf-btn is-primary"
          disabled={pending || !title.trim()}
          onClick={save}
        >
          {t('cf.save')}
        </button>
      </div>
    </div>
  )
}

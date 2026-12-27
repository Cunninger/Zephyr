import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, Pencil, Sparkles, Trash2, Undo2, X } from 'lucide-react'
import type { MemoryEntry, MemoryScopeArg, MemoryType } from '../../../preload'
import type { ChatBlock } from '../store/chat'
import { useI18n } from '../i18n/i18n'
import { useToast } from '../components/ToastProvider'
import { MEMORY_TYPE_ORDER, scopeKindFromId, useMemoryUi } from './memory-context'
import { MemoryDetail } from './MemoryDetail'
import { basename } from './shell-common'
import './memory-settings.css'

type ScopeKind = 'global' | 'role' | 'project'

interface MemoryOp {
  key: string
  kind: 'write' | 'delete'
  scopeKind: ScopeKind
  entryId?: string
  type?: MemoryType
  title?: string
  body?: string
  isUpdate: boolean
}

function isMemoryType(v: unknown): v is MemoryType {
  return typeof v === 'string' && (MEMORY_TYPE_ORDER as readonly string[]).includes(v)
}

function isScopeKind(v: unknown): v is ScopeKind {
  return v === 'global' || v === 'role' || v === 'project'
}

/** 从本条助手消息里抽取成功的 memory_write / memory_delete 操作（同主题去重保留最后一次）。 */
function extractMemoryOps(blocks: ChatBlock[]): MemoryOp[] {
  const ops: MemoryOp[] = []
  const idxByKey = new Map<string, number>()

  for (const b of blocks) {
    if (b.kind !== 'tool' || b.status !== 'ok') continue
    if (b.name !== 'memory_write' && b.name !== 'memory_delete') continue
    const args = (b.args && typeof b.args === 'object' ? b.args : {}) as Record<string, unknown>
    const entryId = typeof args.id === 'string' && args.id.trim() ? args.id.trim() : undefined

    if (b.name === 'memory_delete') {
      if (!entryId) continue
      const scopeKind = scopeKindFromId(entryId)
      const key = `del:${scopeKind}:${entryId}`
      const op: MemoryOp = { key, kind: 'delete', scopeKind, entryId, isUpdate: false }
      const prev = idxByKey.get(key)
      if (prev !== undefined) ops[prev] = op
      else {
        idxByKey.set(key, ops.length)
        ops.push(op)
      }
      continue
    }

    const scopeKind: ScopeKind = isScopeKind(args.scope)
      ? args.scope
      : entryId
        ? scopeKindFromId(entryId)
        : 'global'
    const title = typeof args.title === 'string' ? args.title.trim() : undefined
    const body = typeof args.body === 'string' ? args.body.trim() : undefined
    const type = isMemoryType(args.type) ? args.type : undefined
    if (!title && !entryId) continue
    const dedup = `w:${scopeKind}:${entryId || (title ?? '').toLowerCase()}`
    const isUpdate = Boolean(entryId) || Boolean(b.summary?.includes('更新'))
    const op: MemoryOp = { key: dedup, kind: 'write', scopeKind, entryId, type, title, body, isUpdate }
    const prev = idxByKey.get(dedup)
    if (prev !== undefined) ops[prev] = op
    else {
      idxByKey.set(dedup, ops.length)
      ops.push(op)
    }
  }
  return ops
}

/** 对话流内的 P1 极简记忆微胶囊：露在折叠步骤外，悬停看摘要，点击弹出编辑/一键撤销气泡。 */
export function MemoryPills({
  blocks,
  speakerPersonaId,
  speakerPersonaName
}: {
  blocks: ChatBlock[]
  speakerPersonaId?: string
  speakerPersonaName?: string
}): React.JSX.Element | null {
  const ops = useMemo(() => extractMemoryOps(blocks), [blocks])
  if (!ops.length) return null
  return (
    <div className="cf-mempills">
      {ops.map((op) => (
        <MemoryPillItem
          key={op.key}
          op={op}
          speakerPersonaId={speakerPersonaId}
          speakerPersonaName={speakerPersonaName}
        />
      ))}
    </div>
  )
}

function MemoryPillItem({
  op,
  speakerPersonaId,
  speakerPersonaName
}: {
  op: MemoryOp
  speakerPersonaId?: string
  speakerPersonaName?: string
}): React.JSX.Element {
  const { t } = useI18n()
  const toast = useToast()
  const memUi = useMemoryUi()
  const wrapRef = useRef<HTMLDivElement>(null)

  const [popOpen, setPopOpen] = useState(false)
  const [liveEntry, setLiveEntry] = useState<MemoryEntry | null>(null)
  const [loading, setLoading] = useState(false)
  const [busy, setBusy] = useState(false)
  const [editing, setEditing] = useState(false)
  const [undoneSnap, setUndoneSnap] = useState<{
    type: MemoryType
    title: string
    body: string
  } | null>(null)

  const personaId = speakerPersonaId ?? memUi?.personaId ?? null
  const personaName = speakerPersonaName ?? memUi?.personaName ?? null
  const workspaceRoot = memUi?.workspaceRoot ?? null

  const scopeArg: MemoryScopeArg | undefined =
    op.scopeKind === 'global'
      ? undefined
      : op.scopeKind === 'project'
        ? workspaceRoot ?? undefined
        : personaId
          ? { personaId }
          : undefined

  const canQueryScope =
    op.scopeKind === 'global' ||
    (op.scopeKind === 'project' && Boolean(workspaceRoot)) ||
    (op.scopeKind === 'role' && Boolean(personaId))

  const scopeShort =
    op.scopeKind === 'global'
      ? t('cf.memPill.scopeGlobal')
      : op.scopeKind === 'project'
        ? t('cf.memPill.scopeProject')
        : t('cf.memPill.scopeRole')

  const scopeFull =
    op.scopeKind === 'project' && workspaceRoot
      ? `${scopeShort} · ${basename(workspaceRoot)}`
      : op.scopeKind === 'role' && personaName
        ? `${scopeShort} · ${personaName}`
        : scopeShort

  const openCenter = (): void => {
    setPopOpen(false)
    memUi?.openMemorySettings({
      scope: op.scopeKind,
      workspaceRoot: workspaceRoot ?? undefined,
      personaId: personaId ?? undefined
    })
  }

  useEffect(() => {
    if (!popOpen) return
    const onDocClick = (e: MouseEvent): void => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setPopOpen(false)
    }
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') setPopOpen(false)
    }
    document.addEventListener('mousedown', onDocClick)
    window.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDocClick)
      window.removeEventListener('keydown', onKey)
    }
  }, [popOpen])

  useEffect(() => {
    if (!popOpen || op.kind !== 'write' || !canQueryScope) return
    let alive = true
    setLoading(true)
    void window.deva.memory
      .list(scopeArg)
      .then((snap) => {
        if (!alive) return
        const byId = op.entryId ? snap.entries.find((e) => e.id === op.entryId) : undefined
        const needle = op.title?.trim().toLowerCase()
        const byTitle =
          !byId && needle ? snap.entries.find((e) => e.title.trim().toLowerCase() === needle) : undefined
        setLiveEntry(byId ?? byTitle ?? null)
      })
      .catch(() => {
        if (alive) setLiveEntry(null)
      })
      .finally(() => {
        if (alive) setLoading(false)
      })
    return () => {
      alive = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [popOpen, op.kind, op.entryId, op.title, op.scopeKind, workspaceRoot, personaId])

  const handleUndo = async (): Promise<void> => {
    if (!liveEntry || busy) return
    setBusy(true)
    try {
      const res = await window.deva.memory.remove(liveEntry.id, scopeArg)
      if (res.ok) {
        setUndoneSnap({ type: liveEntry.type, title: liveEntry.title, body: liveEntry.body })
        setLiveEntry(null)
        setPopOpen(false)
        toast.show({ message: t('cf.memPill.undoneToast'), variant: 'success' })
      } else {
        toast.show({ message: t('cf.profile.err.failed'), variant: 'error' })
      }
    } catch {
      toast.show({ message: t('cf.profile.err.failed'), variant: 'error' })
    } finally {
      setBusy(false)
    }
  }

  const handleRestore = async (): Promise<void> => {
    if (!undoneSnap || busy) return
    setBusy(true)
    try {
      const res = await window.deva.memory.write(undoneSnap, undefined, scopeArg)
      if (res.ok) {
        setUndoneSnap(null)
        toast.show({ message: t('cf.memPill.restored'), variant: 'success' })
      } else {
        toast.show({ message: t('cf.profile.err.failed'), variant: 'error' })
      }
    } catch {
      toast.show({ message: t('cf.profile.err.failed'), variant: 'error' })
    } finally {
      setBusy(false)
    }
  }

  if (op.kind === 'delete') {
    return (
      <div className="cf-mempill-wrap">
        <button type="button" className="cf-mempill is-muted" onClick={openCenter}>
          <Sparkles size={12} className="cf-mempill__ico" />
          <span className="cf-mempill__verb">{t('cf.memPill.deleted')}</span>
          <span className="cf-mempill__meta">{scopeShort}</span>
          {op.entryId && <span className="cf-mempill__title">{op.entryId}</span>}
        </button>
      </div>
    )
  }

  if (undoneSnap) {
    return (
      <div className="cf-mempill-wrap">
        <div className="cf-mempill is-muted">
          <Undo2 size={12} className="cf-mempill__ico" />
          <span className="cf-mempill__verb">{t('cf.memPill.undone')}</span>
          <span className="cf-mempill__title">{undoneSnap.title}</span>
          <button
            type="button"
            className="cf-mempill__restore"
            disabled={busy}
            onClick={() => void handleRestore()}
          >
            {t('cf.memPill.restore')}
          </button>
        </div>
      </div>
    )
  }

  const displayType = liveEntry?.type ?? op.type
  const displayTitle = liveEntry?.title ?? op.title ?? op.entryId ?? ''
  const displayBody = liveEntry?.body ?? op.body ?? ''
  const metaParts = [scopeShort, displayType ? t(`cf.memType.${displayType}`) : ''].filter(Boolean)
  const hoverText = displayBody ? `${displayTitle}\n${displayBody}` : displayTitle
  const limits = op.scopeKind === 'project' ? { maxEntries: 60, budget: 3000 } : { maxEntries: 100, budget: 4000 }

  return (
    <div ref={wrapRef} className="cf-mempill-wrap">
      <button
        type="button"
        className="cf-mempill"
        title={hoverText}
        aria-expanded={popOpen}
        onClick={() => setPopOpen((v) => !v)}
      >
        <Sparkles size={12} className="cf-mempill__ico" />
        <span className="cf-mempill__verb">
          {op.isUpdate ? t('cf.memPill.updated') : t('cf.memPill.added')}
        </span>
        {metaParts.length > 0 && <span className="cf-mempill__meta">{metaParts.join(' · ')}</span>}
        {displayTitle && <span className="cf-mempill__title">：{displayTitle}</span>}
      </button>

      {popOpen && (
        <div className="cf-mempop" role="dialog" aria-label={displayTitle}>
          <div className="cf-mempop__head">
            <div className="cf-mempop__badges">
              {displayType && (
                <span className={`cf-memtype cf-memtype--${displayType}`}>
                  {t(`cf.memType.${displayType}`)}
                </span>
              )}
              <span className="cf-mempop__scope">{scopeFull}</span>
            </div>
            <button
              type="button"
              className="cf-mempop__close"
              aria-label={t('cf.close')}
              onClick={() => setPopOpen(false)}
            >
              <X size={13} />
            </button>
          </div>
          <div className="cf-mempop__title">{displayTitle}</div>
          <p className="cf-mempop__body">
            {loading
              ? '…'
              : displayBody || (!liveEntry && !op.body ? t('cf.memPill.missingHint') : t('cf.memPill.noBody'))}
          </p>
          <div className="cf-mempop__actions">
            {liveEntry ? (
              <button
                type="button"
                className="cf-mempop__btn is-danger"
                disabled={busy}
                onClick={() => void handleUndo()}
              >
                <Trash2 size={12} />
                {t('cf.memPill.undoBtn')}
              </button>
            ) : (
              <span />
            )}
            <div className="cf-mempop__right">
              {liveEntry && (
                <button
                  type="button"
                  className="cf-mempop__btn"
                  onClick={() => {
                    setPopOpen(false)
                    setEditing(true)
                  }}
                >
                  <Pencil size={12} />
                  {t('cf.memPill.editBtn')}
                </button>
              )}
              <button type="button" className="cf-mempop__link" onClick={openCenter}>
                {t('cf.memPill.openCenter')}
                <ArrowRight size={12} />
              </button>
            </div>
          </div>
        </div>
      )}

      {editing && liveEntry && (
        <div className="cf-modal__backdrop" onClick={() => setEditing(false)}>
          <div
            className="cf-modal is-editor cf-memmodal"
            role="dialog"
            aria-label={t('settings.memory.editTitle')}
            onClick={(ev) => ev.stopPropagation()}
          >
            <div className="cf-modal__head">
              <span className="cf-modal__title">{t('settings.memory.editTitle')}</span>
              <button className="cf-modal__close" title={t('cf.cancel')} onClick={() => setEditing(false)}>
                ✕
              </button>
            </div>
            <MemoryDetail
              key={liveEntry.id}
              entry={liveEntry}
              scope={scopeArg}
              limits={limits}
              onClose={() => setEditing(false)}
              onChanged={(snap) => {
                if (snap) {
                  setLiveEntry(snap.entries.find((e) => e.id === liveEntry.id) ?? null)
                }
              }}
            />
          </div>
        </div>
      )}
    </div>
  )
}

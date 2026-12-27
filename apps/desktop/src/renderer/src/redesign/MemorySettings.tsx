import { useCallback, useEffect, useMemo, useState } from 'react'
import { ChevronRight, Folder, Plus, Search, Trash2, X } from 'lucide-react'
import type {
  MemoryEntry,
  MemoryScopeArg,
  MemorySnapshot,
  MemoryType,
  ProjectMemorySummary
} from '../../../preload'
import { useI18n } from '../i18n/i18n'
import { useDialog } from '../components/DialogProvider'
import { useToast } from '../components/ToastProvider'
import { PersonaFace, parseAvatarSpec } from '../components/humation'
import { useExtensions } from '../store/extensions'
import { MEMORY_TYPE_ORDER, type MemorySettingsFocus, useMemoryUi } from './memory-context'
import { MemoryDetail } from './MemoryDetail'
import { fill } from './memory-editor'
import { basename, useRelativeTime } from './shell-common'
import './memory-settings.css'

type ScopeKind = 'global' | 'project' | 'role'

/** 空状态多层几何风翼星轨 SVG（自适应深浅主题，无外部资源）。 */
function MemoryEmptyConstellation(): React.JSX.Element {
  return (
    <svg width="116" height="96" viewBox="0 0 116 96" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="zpMemRibbon" x1="16" y1="68" x2="100" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.08" />
          <stop offset="50%" stopColor="var(--accent)" stopOpacity="0.52" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.14" />
        </linearGradient>
        <linearGradient id="zpMemArc" x1="18" y1="24" x2="98" y2="74" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--fg-muted)" stopOpacity="0.04" />
          <stop offset="55%" stopColor="var(--fg-muted)" stopOpacity="0.30" />
          <stop offset="100%" stopColor="var(--fg-muted)" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      <ellipse
        cx="58"
        cy="48"
        rx="44"
        ry="20"
        transform="rotate(-14 58 48)"
        stroke="url(#zpMemArc)"
        strokeWidth="1.1"
        strokeDasharray="3 4"
      />
      <ellipse
        cx="58"
        cy="48"
        rx="31"
        ry="13"
        transform="rotate(18 58 48)"
        stroke="url(#zpMemArc)"
        strokeWidth="1"
      />
      <path
        d="M18 62C34 59 42 36 58 34C74 32 82 48 98 28"
        stroke="url(#zpMemRibbon)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M26 70C42 64 52 49 66 49C78 49 86 57 96 44"
        stroke="var(--accent)"
        strokeOpacity="0.22"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="58" cy="34" r="4.5" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.8" />
      <circle cx="58" cy="34" r="9.5" stroke="var(--accent)" strokeOpacity="0.18" strokeWidth="1" />
      <circle cx="32" cy="52" r="2.6" fill="var(--accent)" fillOpacity="0.6" />
      <circle cx="80" cy="42" r="3" fill="var(--accent)" fillOpacity="0.72" />
      <circle cx="46" cy="63" r="1.9" fill="var(--fg-muted)" fillOpacity="0.45" />
      <circle cx="94" cy="28" r="2.2" fill="var(--accent)" fillOpacity="0.45" />
      <path
        d="M74 20L75.1 22.9L78 24L75.1 25.1L74 28L72.9 25.1L70 24L72.9 22.9Z"
        fill="var(--accent)"
        fillOpacity="0.55"
      />
    </svg>
  )
}

/** 合并已存项目记忆与会话里挂载过的工作区列表，去重并保留计数。 */
function mergeWorkspaces(
  saved: ProjectMemorySummary[],
  known: string[],
  active: string | null
): Array<{ root: string; count: number }> {
  const map = new Map<string, number>()
  for (const s of saved) map.set(s.root, s.count)
  if (active && !map.has(active)) map.set(active, 0)
  for (const root of known) {
    if (root && !map.has(root)) map.set(root, 0)
  }
  return [...map.entries()].map(([root, count]) => ({ root, count }))
}

/** 设置页 M1：Devin 分组卡片风格的三层统一记忆中心（全局 / 项目工作区 / 角色）。 */
export function MemorySettings({
  initialFocus
}: {
  initialFocus?: MemorySettingsFocus | null
}): React.JSX.Element {
  const { t } = useI18n()
  const dialog = useDialog()
  const toast = useToast()
  const rel = useRelativeTime()
  const memUi = useMemoryUi()
  const { personas } = useExtensions()

  const [scope, setScope] = useState<ScopeKind>(initialFocus?.scope ?? 'global')
  const [projects, setProjects] = useState<ProjectMemorySummary[]>([])
  const [selectedWs, setSelectedWs] = useState<string>(
    initialFocus?.workspaceRoot ?? memUi?.workspaceRoot ?? ''
  )
  const [selectedRole, setSelectedRole] = useState<string>(
    initialFocus?.personaId ?? memUi?.personaId ?? ''
  )
  const [snap, setSnap] = useState<MemorySnapshot | null>(null)
  const [query, setQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState<'all' | MemoryType>('all')
  const [modal, setModal] = useState<{ mode: 'new' } | { mode: 'edit'; entry: MemoryEntry } | null>(null)
  const [clearing, setClearing] = useState(false)

  // 当从微胶囊或星轨面板再次带 focus 跳入时同步目标层
  useEffect(() => {
    if (!initialFocus) return
    if (initialFocus.scope) setScope(initialFocus.scope)
    if (initialFocus.workspaceRoot) setSelectedWs(initialFocus.workspaceRoot)
    if (initialFocus.personaId) setSelectedRole(initialFocus.personaId)
    setTypeFilter('all')
    setQuery('')
  }, [initialFocus])

  const workspaces = useMemo(
    () => mergeWorkspaces(projects, memUi?.knownWorkspaces ?? [], memUi?.workspaceRoot ?? null),
    [projects, memUi?.knownWorkspaces, memUi?.workspaceRoot]
  )

  const activeWs = useMemo(() => {
    if (selectedWs && workspaces.some((w) => w.root === selectedWs)) return selectedWs
    return workspaces[0]?.root ?? ''
  }, [selectedWs, workspaces])

  const activeRoleId = useMemo(() => {
    if (selectedRole && personas.some((p) => p.id === selectedRole)) return selectedRole
    return personas[0]?.id ?? ''
  }, [selectedRole, personas])

  const scopeArg: MemoryScopeArg | undefined = useMemo(() => {
    if (scope === 'global') return undefined
    if (scope === 'project') return activeWs || undefined
    return activeRoleId ? { personaId: activeRoleId } : undefined
  }, [scope, activeWs, activeRoleId])

  const scopeReady =
    scope === 'global' || (scope === 'project' ? Boolean(activeWs) : Boolean(activeRoleId))

  const loadProjects = useCallback((): void => {
    void window.deva.memory
      .projects()
      .then((list) => setProjects(list))
      .catch(() => {
        /* 保持原列表 */
      })
  }, [])

  const loadSnap = useCallback((): void => {
    if (!scopeReady) {
      setSnap(null)
      return
    }
    void window.deva.memory
      .list(scopeArg)
      .then((next) => setSnap(next))
      .catch(() => {
        /* 保持原列表 */
      })
  }, [scopeReady, scopeArg])

  useEffect(() => {
    loadProjects()
    return window.deva.chat.onEvent((p) => {
      if (p.event.type === 'done') {
        loadProjects()
        loadSnap()
      }
    })
  }, [loadProjects, loadSnap])

  useEffect(() => {
    loadSnap()
  }, [loadSnap])

  const entries = useMemo(
    () => [...(snap?.entries ?? [])].sort((a, b) => b.updatedAt - a.updatedAt),
    [snap?.entries]
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return entries.filter((e) => {
      if (typeFilter !== 'all' && e.type !== typeFilter) return false
      if (!q) return true
      return e.title.toLowerCase().includes(q) || e.body.toLowerCase().includes(q)
    })
  }, [entries, query, typeFilter])

  const limits = {
    maxEntries: snap?.maxEntries ?? (scope === 'project' ? 60 : 100),
    budget: snap?.budget ?? (scope === 'project' ? 3000 : 4000)
  }
  const used = snap?.used ?? 0
  const capPct = Math.min(100, Math.round((used / limits.budget) * 100))

  const activeScopeName =
    scope === 'global'
      ? t('settings.memory.scopeGlobal')
      : scope === 'project'
        ? activeWs
          ? basename(activeWs)
          : t('settings.memory.scopeProject')
        : personas.find((p) => p.id === activeRoleId)?.name ?? t('settings.memory.scopeRole')

  const handleChanged = (next?: MemorySnapshot): void => {
    if (next) setSnap(next)
    else loadSnap()
    loadProjects()
  }

  const handleClearScope = async (): Promise<void> => {
    if (!scopeReady || !entries.length || clearing) return
    const ok = await dialog.confirm({
      title: t('settings.memory.clearScope'),
      message: fill(t('settings.memory.clearScopeConfirm'), { scope: activeScopeName }),
      confirmText: t('settings.memory.clearScope'),
      variant: 'danger'
    })
    if (!ok) return
    setClearing(true)
    try {
      const res = await window.deva.memory.clear(scopeArg)
      if (res.ok) handleChanged(res.snapshot)
      else toast.show({ message: t('cf.profile.err.failed'), variant: 'error' })
    } catch {
      toast.show({ message: t('cf.profile.err.failed'), variant: 'error' })
    } finally {
      setClearing(false)
    }
  }

  return (
    <div className="dv-mem">
      <div className="dv-mem__head">
        <div>
          <h2 className="dv-settings__heading">{t('settings.memoryNav')}</h2>
          <p className="dv-settings__sub">{t('settings.memory.sub')}</p>
        </div>
        <button
          type="button"
          className="btn btn--primary btn--sm dv-mem__newbtn"
          disabled={!scopeReady}
          onClick={() => setModal({ mode: 'new' })}
        >
          <Plus size={13} />
          {t('settings.memory.newBtn')}
        </button>
      </div>

      <div className="dv-mem__scopebar">
        <div className="dv-mem__tabs" role="tablist">
          {(['global', 'project', 'role'] as const).map((k) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={scope === k}
              className={`dv-mem__tab${scope === k ? ' is-active' : ''}`}
              onClick={() => {
                setScope(k)
                setTypeFilter('all')
              }}
            >
              {k === 'global'
                ? t('settings.memory.scopeGlobal')
                : k === 'project'
                  ? t('settings.memory.scopeProject')
                  : t('settings.memory.scopeRole')}
            </button>
          ))}
        </div>
        {scopeReady && (
          <div className="dv-mem__cap">
            <span>{fill(t('settings.memory.capacityEntries'), { n: entries.length, max: limits.maxEntries })}</span>
            <div className="dv-mem__capbar">
              <div
                className={`dv-mem__capfill${capPct >= 85 ? ' is-warn' : ''}`}
                style={{ width: `${capPct}%` }}
              />
            </div>
            <span className="dv-mem__capmono">
              {fill(t('settings.memory.capacityChars'), { used, budget: limits.budget })}
            </span>
          </div>
        )}
      </div>

      {scope === 'project' && workspaces.length > 0 && (
        <div className="dv-mem__subpicker">
          <span className="dv-mem__sublabel">{t('settings.memory.workspaceLabel')}</span>
          {workspaces.map((w) => (
            <button
              key={w.root}
              type="button"
              title={w.root}
              className={`dv-mem__subpill${activeWs === w.root ? ' is-active' : ''}`}
              onClick={() => setSelectedWs(w.root)}
            >
              <Folder size={12} />
              <span>{basename(w.root)}</span>
              {w.count > 0 && <span>({w.count})</span>}
            </button>
          ))}
        </div>
      )}

      {scope === 'role' && personas.length > 0 && (
        <div className="dv-mem__subpicker">
          <span className="dv-mem__sublabel">{t('settings.memory.roleLabel')}</span>
          {personas.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`dv-mem__subpill${activeRoleId === p.id ? ' is-active' : ''}`}
              onClick={() => setSelectedRole(p.id)}
            >
              <span className="dv-mem__subface">
                <PersonaFace seed={p.id} spec={parseAvatarSpec(p.avatar)} image={p.avatarImage} />
              </span>
              <span>{p.name}</span>
            </button>
          ))}
        </div>
      )}

      <div className="dv-mem__filters">
        <div className="dv-mem__search">
          <Search size={13} className="dv-mem__searchico" />
          <input
            type="text"
            className="dv-mem__searchin"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('settings.memory.searchPlaceholder')}
          />
          {query && (
            <button
              type="button"
              className="dv-mem__searchclear"
              aria-label={t('cf.clearSearch')}
              onClick={() => setQuery('')}
            >
              <X size={12} />
            </button>
          )}
        </div>
        <div className="dv-mem__chips">
          <button
            type="button"
            className={`dv-mem__chip${typeFilter === 'all' ? ' is-active' : ''}`}
            onClick={() => setTypeFilter('all')}
          >
            {t('settings.memory.filterAll')}
          </button>
          {MEMORY_TYPE_ORDER.map((k) => (
            <button
              key={k}
              type="button"
              className={`dv-mem__chip${typeFilter === k ? ' is-active' : ''}`}
              onClick={() => setTypeFilter(k)}
            >
              {t(`cf.memType.${k}`)}
            </button>
          ))}
        </div>
      </div>

      {!scopeReady ? (
        <div className="dv-mem__empty">
          <MemoryEmptyConstellation />
          <p className="dv-mem__emptydesc">{t('settings.memory.noWorkspaceHint')}</p>
        </div>
      ) : entries.length === 0 ? (
        <div className="dv-mem__empty">
          <MemoryEmptyConstellation />
          <div className="dv-mem__emptytitle">
            {fill(t('settings.memory.emptyTitle'), { scope: activeScopeName })}
          </div>
          <p className="dv-mem__emptydesc">{t('settings.memory.emptyDesc')}</p>
          <button
            type="button"
            className="btn btn--primary btn--sm dv-mem__newbtn"
            onClick={() => setModal({ mode: 'new' })}
          >
            <Plus size={13} />
            {t('settings.memory.newBtn')}
          </button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="dv-mem__empty">
          <p className="dv-mem__emptydesc">{t('settings.memory.filterEmpty')}</p>
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() => {
              setQuery('')
              setTypeFilter('all')
            }}
          >
            {t('settings.memory.clearFilters')}
          </button>
        </div>
      ) : (
        <div className="dv-settings__card dv-mem__list">
          {filtered.map((e) => (
            <button
              key={e.id}
              type="button"
              className="dv-mem__row"
              onClick={() => setModal({ mode: 'edit', entry: e })}
            >
              <div className="dv-mem__rowmain">
                <div className="dv-mem__rowtop">
                  <span className={`cf-memtype cf-memtype--${e.type}`}>
                    {t(`cf.memType.${e.type}`)}
                  </span>
                  <span className="dv-mem__rowtitle">{e.title}</span>
                </div>
                {e.body && <span className="dv-mem__rowbody">{e.body.split('\n')[0]}</span>}
              </div>
              <div className="dv-mem__rowmeta">
                <span>{rel(e.updatedAt)}</span>
                <ChevronRight size={13} />
              </div>
            </button>
          ))}
        </div>
      )}

      {scopeReady && entries.length > 0 && (
        <div className="dv-mem__foot">
          <button
            type="button"
            className="dv-mem__clear"
            disabled={clearing}
            onClick={() => void handleClearScope()}
          >
            <Trash2 size={13} />
            {t('settings.memory.clearScope')}
          </button>
        </div>
      )}

      {modal && (
        <div className="cf-modal__backdrop" onClick={() => setModal(null)}>
          <div
            className="cf-modal is-editor cf-memmodal"
            role="dialog"
            aria-label={modal.mode === 'new' ? t('settings.memory.newTitle') : t('settings.memory.editTitle')}
            onClick={(ev) => ev.stopPropagation()}
          >
            <div className="cf-modal__head">
              <span className="cf-modal__title">
                {modal.mode === 'new' ? t('settings.memory.newTitle') : t('settings.memory.editTitle')}
              </span>
              <button className="cf-modal__close" title={t('cf.cancel')} onClick={() => setModal(null)}>
                ✕
              </button>
            </div>
            <MemoryDetail
              key={modal.mode === 'edit' ? modal.entry.id : 'new'}
              entry={modal.mode === 'edit' ? modal.entry : undefined}
              defaultType={typeFilter !== 'all' ? typeFilter : 'feedback'}
              scope={scopeArg}
              limits={limits}
              onClose={() => setModal(null)}
              onChanged={handleChanged}
            />
          </div>
        </div>
      )}
    </div>
  )
}

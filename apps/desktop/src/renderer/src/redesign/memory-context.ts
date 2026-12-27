import { createContext, useContext } from 'react'
import type { MemoryType } from '../../../preload'

/** 记忆类型在筛选条与编辑器中的展示顺序。 */
export const MEMORY_TYPE_ORDER: readonly MemoryType[] = ['feedback', 'user', 'project', 'reference']

/** 根据记忆 id 前缀推断作用域层级。 */
export function scopeKindFromId(id: string): 'global' | 'role' | 'project' {
  return id.startsWith('p_') ? 'project' : id.startsWith('r_') ? 'role' : 'global'
}

export interface MemorySettingsFocus {
  scope?: 'global' | 'project' | 'role'
  workspaceRoot?: string
  personaId?: string
}

export interface MemoryUiContextValue {
  workspaceRoot: string | null
  personaId: string | null
  personaName: string | null
  knownWorkspaces: string[]
  openMemorySettings: (focus?: MemorySettingsFocus) => void
}

export const MemoryUiContext = createContext<MemoryUiContextValue | null>(null)

export function useMemoryUi(): MemoryUiContextValue | null {
  return useContext(MemoryUiContext)
}

/**
 * 敏感凭据路径名单（纯函数，不依赖 electron，可单测）。
 *
 * 文件工具本身不限路径（见 tools.ts 的 resolvePath），只读类工具在任何权限档位下又都免确认——被网页或仓库里的
 * 提示词注入时，模型可以悄悄读走 ~/.ssh 之类的密钥再用 web_fetch 外带。这里列出凭据与密钥的常见落点：
 * 权限闸门命中即强制逐次确认（全自动档也不例外），定时任务无人值守时直接拒绝，目录遍历（glob / grep）
 * 从上层目录搜下来时直接跳过，见 permissions.ts / sealed.ts / tools.ts 的 walkFiles。
 */
import { homedir } from 'node:os'
import { basename, resolve } from 'node:path'
import { realResolve } from './fs-guard'

export interface SensitiveHit {
  /** 命中的名单条目（相对主目录或绝对路径，posix 写法），供日志与测试断言。 */
  rule: string
  /** 中文说明。 */
  label: string
  /** 英文说明。 */
  labelEn: string
}

interface Rule {
  path: string
  label: string
  labelEn: string
}

/** 相对用户主目录的凭据位置（目录或文件，posix 写法）。 */
const HOME_RULES: Rule[] = [
  { path: '.ssh', label: 'SSH 密钥', labelEn: 'SSH keys' },
  { path: '.aws', label: 'AWS 凭据', labelEn: 'AWS credentials' },
  { path: '.gnupg', label: 'GPG 密钥', labelEn: 'GPG keys' },
  { path: 'Library/Keychains', label: '钥匙串', labelEn: 'Keychain' },
  { path: '.local/share/keyrings', label: '系统密钥环', labelEn: 'Keyring' },
  { path: 'AppData/Roaming/Microsoft/Credentials', label: 'Windows 凭据', labelEn: 'Windows credentials' },
  { path: 'AppData/Local/Microsoft/Credentials', label: 'Windows 凭据', labelEn: 'Windows credentials' },
  { path: 'AppData/Roaming/Microsoft/Protect', label: 'Windows 数据保护密钥', labelEn: 'Windows DPAPI keys' },
  { path: '.kube', label: 'Kubernetes 凭据', labelEn: 'Kubernetes credentials' },
  { path: '.docker/config.json', label: 'Docker 登录凭据', labelEn: 'Docker credentials' },
  { path: '.netrc', label: '.netrc 登录凭据', labelEn: '.netrc credentials' },
  { path: '.config/gcloud', label: 'Google Cloud 凭据', labelEn: 'Google Cloud credentials' },
  { path: '.azure', label: 'Azure 凭据', labelEn: 'Azure credentials' },
  { path: '.config/gh', label: 'GitHub CLI 凭据', labelEn: 'GitHub CLI credentials' }
]

/** 与主目录无关的绝对位置。 */
const ABS_RULES: Rule[] = [{ path: '/Library/Keychains', label: '钥匙串', labelEn: 'Keychain' }]

/** 任意目录下按文件名命中（本应用的密钥库就叫 secrets.json）。 */
const FILE_NAME_RULES: Rule[] = [{ path: 'secrets.json', label: '密钥文件', labelEn: 'secrets file' }]

/** 统一成 posix 分隔、去掉末尾分隔符；不区分大小写的平台再转小写。 */
function norm(p: string, fold: boolean): string {
  const s = p.replace(/\\/g, '/').replace(/\/+$/, '') || '/'
  return fold ? s.toLowerCase() : s
}

function within(target: string, base: string): boolean {
  return target === base || target.startsWith(base.endsWith('/') ? base : `${base}/`)
}

function hit(r: Rule): SensitiveHit {
  return { rule: r.path, label: r.label, labelEn: r.labelEn }
}

/**
 * 只按字面路径判断 absPath 是否落在名单内（不访问文件系统，供目录遍历逐项快速判断）。
 * foldCase 缺省按平台：macOS / Windows 文件系统默认不区分大小写。
 */
export function matchSensitivePath(
  absPath: string,
  home: string = homedir(),
  foldCase: boolean = process.platform === 'darwin' || process.platform === 'win32'
): SensitiveHit | null {
  const target = norm(absPath, foldCase)
  const homeN = norm(home, foldCase)
  for (const r of HOME_RULES) if (within(target, norm(`${homeN}/${r.path}`, foldCase))) return hit(r)
  for (const r of ABS_RULES) if (within(target, norm(r.path, foldCase))) return hit(r)
  const name = norm(basename(absPath), foldCase)
  for (const r of FILE_NAME_RULES) if (name === norm(r.path, foldCase)) return hit(r)
  return null
}

/**
 * absPath 是否落在名单内：字面路径与跟随符号链接后的真实路径各判一次——堵住「工作区里放一个指向 ~/.ssh
 * 的链接再去读它」。目标尚不存在时按最近的存在祖先解析（同 fs-guard）。
 */
export function sensitivePathHit(absPath: string, home: string = homedir()): SensitiveHit | null {
  const literal = resolve(absPath)
  const direct = matchSensitivePath(literal, home)
  if (direct) return direct
  let real: string
  try {
    real = realResolve(literal)
  } catch {
    return null
  }
  if (real === literal) return null
  // 主目录本身也可能是链接（如 /home → /System/Volumes/Data/home），按真实主目录再比一次。
  let realHome = home
  try {
    realHome = realResolve(home)
  } catch {
    /* 解析不了就用字面主目录 */
  }
  return matchSensitivePath(real, home) ?? matchSensitivePath(real, realHome)
}

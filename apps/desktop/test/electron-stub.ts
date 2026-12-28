/**
 * 单测里的 electron 替身（vitest.config.ts 把 'electron' 指到这里）。只提供被测模块在导入期与调用期
 * 会碰到的最小接口；任何需要真实 Electron 的能力都直接抛错，免得测试悄悄走了假路径。
 * app.getPath 一律指向本次测试独占的临时目录：配置、对话等落盘逻辑绝不会碰到真实主目录。
 */
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const sandbox = mkdtempSync(join(tmpdir(), 'zephyr-test-'))
const noop = (): void => {}
const unsupported = (name: string) => (): never => {
  throw new Error(`electron stub: ${name} is not available in unit tests`)
}

export const app = {
  getPath: (_name?: string): string => sandbox,
  getVersion: (): string => '0.0.0-test',
  getName: (): string => 'Zephyr',
  getLocale: (): string => 'zh-CN',
  isPackaged: false,
  runningUnderARM64Translation: false,
  on: noop,
  once: noop,
  whenReady: (): Promise<void> => Promise.resolve()
}

export const ipcMain = { handle: noop, on: noop, once: noop, removeHandler: noop, removeAllListeners: noop }
export const net = { fetch: unsupported('net.fetch'), request: unsupported('net.request') }
export const shell = { openExternal: async (): Promise<void> => {}, openPath: async (): Promise<string> => '' }
export const safeStorage = {
  isEncryptionAvailable: (): boolean => false,
  encryptString: (s: string): Buffer => Buffer.from(s),
  decryptString: (b: Buffer): string => b.toString()
}
export const session = { defaultSession: { fetch: unsupported('session.fetch') }, fromPartition: () => ({}) }
export const utilityProcess = { fork: unsupported('utilityProcess.fork') }
export const nativeImage = {
  createEmpty: () => ({ isEmpty: () => true }),
  createFromPath: () => ({ isEmpty: () => true }),
  createFromBuffer: () => ({ isEmpty: () => true })
}
export const nativeTheme = { on: noop, shouldUseDarkColors: false, themeSource: 'system' }
export const Menu = { buildFromTemplate: () => ({}), setApplicationMenu: noop, getApplicationMenu: () => null }
export const powerMonitor = { on: noop }
export const clipboard = { readText: () => '', writeText: noop }
export const dialog = { showOpenDialog: unsupported('dialog.showOpenDialog') }
export const protocol = { handle: noop, registerSchemesAsPrivileged: noop }
export const webContents = { getAllWebContents: () => [] }
export const screen = { getPrimaryDisplay: () => ({ workAreaSize: { width: 1440, height: 900 } }) }
export const globalShortcut = { register: () => false, unregisterAll: noop }
export const systemPreferences = { getMediaAccessStatus: () => 'granted' }

export class BrowserWindow {
  static getAllWindows(): BrowserWindow[] {
    return []
  }
  static getFocusedWindow(): BrowserWindow | null {
    return null
  }
}
export class Notification {
  static isSupported(): boolean {
    return false
  }
  show(): void {}
  on(): void {}
}
export class Tray {
  setToolTip(): void {}
  setContextMenu(): void {}
  on(): void {}
}
export class WebContentsView {}
export class MessageChannelMain {}

export default {
  app,
  ipcMain,
  net,
  shell,
  safeStorage,
  session,
  utilityProcess,
  nativeImage,
  nativeTheme,
  Menu,
  powerMonitor,
  clipboard,
  dialog,
  protocol,
  webContents,
  screen,
  globalShortcut,
  systemPreferences,
  BrowserWindow,
  Notification,
  Tray,
  WebContentsView,
  MessageChannelMain
}

import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

/**
 * 主进程纯逻辑单测。electron 只在 Electron 运行时里存在，测试里换成 test/electron-stub.ts：
 * app.getPath 指向一次性临时目录，测试绝不会读写真实的 ~/.zephyr / ~/.deva。
 */
export default defineConfig({
  resolve: {
    alias: {
      electron: fileURLToPath(new URL('./test/electron-stub.ts', import.meta.url))
    }
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
    restoreMocks: true,
    // 这些依赖自己 import 了 electron：交给 vitest 转换（别名才会生效），而不是由 Node 原生加载真 electron。
    server: { deps: { inline: ['@electron-toolkit/utils'] } }
  }
})

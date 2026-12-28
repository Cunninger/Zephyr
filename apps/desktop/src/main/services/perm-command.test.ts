import { describe, expect, it } from 'vitest'
import { deriveCommandPrefix, splitShellSegments } from './perm-command'

describe('splitShellSegments', () => {
  it.each([
    ['git status', ['git status']],
    ['git status && pnpm test', ['git status', 'pnpm test']],
    ['a | b ; c || d', ['a', 'b', 'c', 'd']],
    ['ls |& head', ['ls', 'head']],
    ['echo "a && b"', ['echo "a && b"']],
    ["echo 'x | y; z'", ["echo 'x | y; z'"]],
    ['echo a\\;b', ['echo a\\;b']]
  ])('%s', (cmd, expected) => {
    expect(splitShellSegments(cmd)).toEqual(expected)
  })

  it.each([
    ['', '空命令'],
    ['ls > out.txt', '重定向'],
    ['cat < in.txt', '输入重定向'],
    ['echo $(whoami)', '命令替换'],
    ['echo `id`', '反引号'],
    ['echo ${HOME}', '参数展开'],
    ['git status\nrm -rf /', '换行'],
    ['(cd x && ls)', '子 Shell'],
    ['echo "abc', '未闭合引号'],
    ['&& ls', '开头就是连接符'],
    ['ls &&', '结尾悬空连接符'],
    ['sleep 1 &', '后台执行'],
    ['echo \\', '末尾孤立反斜杠']
  ])('保守返回 null：%s（%s）', (cmd) => {
    expect(splitShellSegments(cmd)).toBeNull()
  })
})

describe('deriveCommandPrefix', () => {
  it.each([
    ['git status -s', 'git status'],
    ['pnpm typecheck', 'pnpm typecheck'],
    ['"git" status', 'git status'],
    ['ls -la', 'ls'],
    ['FOO=1 ls', 'ls'],
    ['Cat README.md', 'cat']
  ])('%s → %s', (seg, prefix) => {
    expect(deriveCommandPrefix(seg)).toBe(prefix)
  })

  it.each([
    ['rm -rf dist', '高危动词'],
    ['sudo ls', '提权'],
    ['curl https://x', '远程传输'],
    ['bash -c "ls"', '解释器'],
    ['git', '多子命令 CLI 缺子命令'],
    ['git --no-pager log', '子命令位置是选项'],
    ['python3 -c "print(1)"', '解释器带内联脚本'],
    ['npx ./local-bin', '子命令是路径'],
    ['/bin/ls', '绝对路径可执行文件'],
    ['./run.sh', '相对脚本'],
    ['~/bin/tool', '主目录脚本'],
    ['NODE_OPTIONS=--require=x node a.js', '危险环境变量'],
    ['LD_PRELOAD=evil.so ls', '动态库劫持'],
    ['GIT_DIR=/tmp git status', 'git 钩子环境变量'],
    ['FOO=1', '只有赋值']
  ])('拒绝记住：%s（%s）', (seg) => {
    expect(deriveCommandPrefix(seg)).toBeNull()
  })
})

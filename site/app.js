(() => {
  const I18N = {
    zh: {
      pageTitle: 'Zephyr 风 — 一个对话，带起一支本机 AI 团队',
      navPlatform: '桌面端',
      navOverview: '总览',
      navFeatures: '风起四章',
      navShortcuts: '快捷键',
      navInstall: '下载',
      navFaq: '常见问题',
      navDownload: '下载 v0.2',
      navGithub: 'GitHub',
      heroSubtitle: '一个对话，带起一支运行在本机的 AI 团队。从调研、分工、同屏审阅到记忆沉淀，交代目标即可安心交付。',
      metaLicense: 'MIT 开源免费',
      metaOs: 'macOS / Windows / Linux',
      metaTeam: '多成员并行协作',
      metaMemory: '三层长期记忆',
      metaLocal: '数据全留本机',
      heroPrimaryCta: '免费下载安装',
      heroSecondaryCta: '浏览 GitHub 源码',
      sbItem1: '重构工作台外壳',
      sbItem2: '接入三层记忆中心',
      sbItem3: '分包资源复测',
      composerHint: '继续交代目标，或输入 @ 邀请成员、/ 调用技能…',
      tabTeam: '协作',
      tabDiff: '审阅',
      tabMemory: '记忆',
      tabPalette: '命令',
      tabArmor: '双角',
      featuresTitle: '风起四章',
      featuresLede: '每项能力都长在同一个桌面工作台里，克制而完整，只在需要的一刻现身。',
      f1Tag: '第一章 · 同席成军',
      f1Title: '多成员并行与角色分工',
      f1Li1: '主角色按需拆分任务并添加成员，各自持有独立上下文与绑定文件夹',
      f1Li2: '内置 5 类子智能体（General、Explore、Research、Plan、fork）后台并发跑通调研',
      f1Li3: '双内置角色开箱即用：全能助手 Zephyr 与专精逆向/红队的小码酱',
      f1Li4: '输入 @ 随时请角色协助或新建成员，完成后以本人身份向主对话汇总回报',
      f2Tag: '第二章 · 案头明镜',
      f2Title: '同屏变更审阅与实时预览',
      f2Li1: 'Devin 式 6px 内收双层输入框，下方直接汇总本轮变更文件与增删行数',
      f2Li2: '右栏同屏只读 Git Diff 审阅与交付物列表，无需切出窗口也能看清每一行',
      f2Li3: 'HTML、Mermaid 与 SVG 代码块经 deva-preview 隔离沙箱对话内嵌与侧栏实时渲染',
      f2Li4: '支持划词「在侧边聊天中提问」无损追问，以及从任意轮次创建分支对话',
      f3Tag: '第三章 · 风过留痕',
      f3Title: '三层记忆与零缓存破坏',
      f3Li1: '全局（关于你）、角色、项目工作区三层物理隔离，子智能体与定时任务严格只读',
      f3Li2: '系统提示词只留规则，条目随消息增量下发，增删记忆绝不破坏长对话 Prompt Cache',
      f3Li3: '对话流 P1 微胶囊实时提示记忆变更，悬停预览、弹窗编辑与一键撤销/恢复',
      f3Li4: '设置页三层统一记忆中心补齐项目记忆管理，写满前自动备份并由 AI 归纳瘦身',
      f4Tag: '第四章 · 守界如磐',
      f4Title: '可控权限与本机全托管',
      f4Li1: '分级权限模式开关（只读 / 自动编辑 / 询问执行 / 全自动）按对话独立记忆',
      f4Li2: '/rewind 检查点支持分别回退代码与对话，且回退本身可再次撤销',
      f4Li3: 'API 与 MCP 密钥经系统 safeStorage 加密落盘，导出备份严格排除 secrets.json',
      f4Li4: '内置 ⌘K 命令面板、双语菜单、代理热切换、联网搜索与飞书/Telegram 远程续聊',
      bannerTitle: '原生桌面打磨，数据始终掌握在你手里',
      bannerDesc: '自带密钥直连 Anthropic、OpenAI、Gemini、DeepSeek、Kimi、智谱、千问与 Ollama，免云端中转；所有对话、角色与记忆均保存于本机目录。',
      bp1: '零云端中转',
      bp2: 'Prompt Cache 友好',
      bp3: '代理免重启热切换',
      bp4: '无密钥安全备份',
      bp5: '定时任务无人值守',
      scTitle: '常用快捷键与命令',
      scLede: '双手留在键盘上，新建、检索、回退与协作都在一瞬之间。',
      sc1: '打开命令面板（快捷操作 / 角色 / 会话）',
      sc2: '新建对话',
      sc3: '展开 / 收起会话侧栏',
      sc4: '打开偏好设置',
      sc5: '发送消息（可在设置中切换）',
      sc6: '回退至指定轮次与文件检查点',
      sc7: '立即压缩较早对话上下文',
      sc8: '邀请角色协作或新建分工成员',
      sc8Key: '@角色 / @新建成员',
      installEyebrow: 'MIT 开源免费 · 持续更新',
      installTitle: '下载 Zephyr 桌面端',
      installSub: '从 GitHub Releases 直接获取全平台安装包，或克隆仓库以源码运行开发模式。',
      installBtnReleases: '前往 Releases 下载',
      installBtnSource: '查看从源码构建说明',
      chk1: 'MIT 开源免费',
      chk2: '三平台原生打包',
      chk3: 'safeStorage 密钥加密',
      chk4: '中英双语界面与菜单',
      chk5: '支持 MCP 与 SKILL.md',
      chk6: '自带模型密钥即用',
      repoDesc: '基于 Electron 33、React 18、TypeScript、electron-vite 与 pnpm workspace 构建，CI 自动产出 Windows、macOS（arm64/x64）与 Linux 全平台安装包。',
      issuesTitle: '反馈与交流',
      issuesDesc: '遇到兼容问题、打包异常或有新的工作流想法，欢迎在 GitHub 提交 Issue 或 Pull Request 一起打磨 Zephyr。',
      faqTitle: '你会关心的事',
      faq1Q: '支持哪些大模型服务商和自定义网关？',
      faq1A: '预置 Anthropic、OpenAI、Google Gemini、DeepSeek、Kimi、智谱 GLM、通义千问、OpenCode Go 与本地 Ollama；也支持填写自定义 Base URL 并选用 Anthropic Messages、OpenAI Chat Completions 或 OpenAI Responses 协议接入中转与自建网关。',
      faq2Q: '我的对话记录和 API 密钥存放在哪里，安全吗？',
      faq2A: '配置、对话、记忆、技能与 MCP 配置均保存在本机（新环境 ~/.zephyr，存在历史目录则复用 ~/.deva，也可用 ZEPHYR_HOME / DEVA_HOME 自定义）。API 密钥经系统 safeStorage 加密后仅在主进程解密使用，导出配置备份时绝不会包含 secrets.json。',
      faq3Q: '「成员协作」和「子智能体」有什么区别？',
      faq3A: '子智能体适合一次性的检索、调研与封闭子任务，跑完即回；分工成员则拥有持久的独立会话、独立文件夹与可选模型，适合前端、后端、部署这类会在对话里持续推进的模块。每个主对话最多可添加 10 位成员。',
      faq4Q: '长期记忆为什么不采用本地向量数据库（RAG）？',
      faq4A: '对于桌面工作台常见的几十到两百条核心记忆，向量检索反而容易漏召回关键行为准则。Zephyr 采用三层物理隔离 + 增量索引（绝不破坏 Prompt Cache）+ 做事方式正文常驻 + 写满自动备份并由 AI 归纳，更轻快也更可靠。',
      faq5Q: '担心 AI 改错代码或误执行命令怎么办？',
      faq5A: '可在输入框按对话切换分级权限模式（只读 / 自动编辑 / 询问执行 / 全自动），复杂任务默认先只读调研并提交计划。同时可用 /rewind 或连按两次 Esc 回退到指定轮次，代码与对话可分别恢复，且回退操作本身也能撤销。',
      faq6Q: 'macOS 首次打开提示「无法验证开发者」或「已损坏」？',
      faq6A: '目前安装包使用免费的 ad-hoc 签名，未购入 Apple 开发者证书。前往「系统设置 → 隐私与安全性」点击「仍要打开」即可；若仍提示已损坏，在终端运行一次 xattr -cr /Applications/Zephyr.app 即可正常启动。',
      footerTagline: '一个对话，带起一支本机 AI 团队',
      footerCopy: '© 2026 Cunninger · 以 MIT 协议开源发布',
      footerHost: 'zep.codeme.asia',
      captions: {
        team: '风起成阵，各司其职而不乱',
        diff: '改了哪一行，同屏一望即知',
        memory: '教过一次的规矩，此后不必重提',
        palette: '指尖一按 ⌘K，万事皆在手边',
        armor: '双角并立，既善营造亦通逆向'
      },
      permModes: ['只读模式', '自动编辑', '询问执行', '全自动'],
      copy: '复制',
      copied: '已复制',
      osData: {
        mac: {
          assets: ['Zephyr-x.y.z-arm64.dmg', 'Zephyr-x.y.z-x64.dmg'],
          cmd: 'xattr -cr /Applications/Zephyr.app',
          note: '若首次打开提示「已损坏」（ad-hoc 签名），执行一次上方命令即可放行；Apple Silicon 请下载 arm64 包。'
        },
        win: {
          assets: ['Zephyr-x.y.z-setup.exe', 'Zephyr-x.y.z-portable.zip'],
          cmd: 'pnpm install && pnpm dev',
          note: '安装版支持应用内自动检查更新与静默覆盖；便携版解压即用，无需管理员权限。'
        },
        linux: {
          assets: ['Zephyr-x.y.z-x86_64.AppImage', 'Zephyr-x.y.z-amd64.deb'],
          cmd: 'chmod +x Zephyr-*-x86_64.AppImage && ./Zephyr-*-x86_64.AppImage',
          note: '启动脚本已内置 Wayland 与输入法参数；deb 包附带 Ubuntu 24+ AppArmor 配置。'
        }
      },
      demo: {
        teamPrompt: '帮我把三层记忆中心、对话微胶囊和无密钥备份并行做完并验收。',
        teamReply: '已派出 3 位分工成员并行推进，点击下方胶囊查看各自独立会话回报：',
        members: [
          {
            id: 'fe',
            name: '前端 · UI',
            badge: '已完成',
            dir: 'renderer/redesign',
            out: '新增 MemoryPills 微胶囊与 M1 三层记忆中心，补充中英文词条与星轨空状态 SVG。'
          },
          {
            id: 'be',
            name: '后端 · IPC',
            badge: '已完成',
            dir: 'main/services',
            out: '统一改用 writeFileAtomic() 落盘，暴露 memory:projects 并把项目记忆纳入无密钥备份。'
          },
          {
            id: 'qa',
            name: '验收 · QA',
            badge: '通过',
            dir: 'typecheck & build',
            out: '主进程与渲染层构建零报错，确认 secrets.json 未被读取或导出，词条零重复。'
          }
        ],
        teamBarLeft: '3 位成员已回报 · 主角色已汇总',
        diffBarLeft: '3 files changed  +142  -18',
        diffTabDiff: 'Git Diff',
        diffTabPreview: '实时预览',
        diffPrompt: '按 AGENTS.md 调整好提交信息格式检查，顺便画一张发版流程预览。',
        diffReply: '已更新 3 个文件，点击右栏文件查看增删行，或切换到「实时预览」查看渲染结果。',
        diffFiles: [
          {
            name: 'release.yml',
            stat: '+36 -8',
            lines: [
              { t: 'ctx', s: 'concurrency:' },
              { t: 'del', s: '-  cancel-in-progress: true' },
              { t: 'add', s: '+  cancel-in-progress: false' },
              { t: 'add', s: '+  group: release' }
            ]
          },
          {
            name: 'memory.ts',
            stat: '+44 -4',
            lines: [
              { t: 'del', s: '-  writeFileSync(tmp, data)' },
              { t: 'add', s: '+  writeFileAtomic(p, data)' },
              { t: 'add', s: '+export function listProjectMemories()' }
            ]
          }
        ],
        previewTitle: 'Mermaid · 发布流水线',
        memPrompt: '以后 commit 信息统一写中英双语，顺便记进这个项目。',
        memPillAdded: '已记住',
        memPillMeta: '项目 · 做事方式',
        memPillTitle: '提交信息使用中英双语格式',
        memColon: '：',
        memPillBody: '标题采用 <type>(<scope>): <中文说明> / <English description>。\n原因：便于自动生成双语 Release Notes。',
        memUndo: '撤销删除',
        memUndone: '已撤销该条记忆写入',
        memRestore: '恢复',
        memTogglePop: '收起',
        memReply: '已写入项目记忆（不影响 Prompt Cache 前缀），点上方胶囊可预览或一键撤销：',
        memScopes: [
          { id: 'global', label: '关于你 · 14', note: '偏好克制的 Devin 风格界面 · 干活边做边说' },
          { id: 'project', label: '项目 deva · 6', note: '提交信息中英双语 · 备份排除 secrets.json' },
          { id: 'role', label: '角色 小码酱 · 4', note: '逆向分析先列关键字符串与导入表摘要' }
        ],
        memBarLeft: '增量索引已同步 · Prompt Cache 零失效',
        palPlaceholder: '输入命令、角色或对话…',
        palBarLeft: '试试在搜索框输入 "记忆" 或 "diff"',
        palEmpty: '没有匹配的命令或会话',
        palItems: [
          { label: '新建对话', keys: '⌘N', cat: '操作' },
          { label: '打开三层记忆中心', keys: '设置', cat: '操作' },
          { label: '切换明暗主题', keys: '外观', cat: '操作' },
          { label: '小码酱 · 逆向/安全助手', keys: '角色', cat: '角色' },
          { label: '重构工作台外壳 · deva', keys: '2m', cat: '会话' }
        ],
        armorPersonaZephyr: 'Zephyr · 全能',
        armorPersonaXm: '小码酱 · 破甲',
        armorZephyrReplyPrefix: '已定位关键路径：',
        armorSnippetZephyr: 'writeFileAtomic() 保障配置原子写盘',
        armorZephyrReplySuffix: '（点击蓝色划线片段发起侧边追问）。',
        armorXmReplyPrefix: '静态分析完成：',
        armorSnippetXm: 'CHECK_FN 位于 0x1042A8，返回 0 跳过校验',
        armorXmReplySuffix: '（点击划线片段可在侧栏追问细节）。',
        sideTitle: '侧边追问（不污染主对话）',
        sideAnswerZephyr: '先写同目录临时文件再执行原子 rename，避免断电或并发写入导致 JSON 半截损坏。',
        sideAnswerXm: '建议先保留原二进制回滚副本，确认偏移与重签名校验通过后再做本地验证。',
        sideHint: '点击左侧虚线高亮片段可切换追问引用',
        armorBarLeft: '划词追问独立于主对话上下文'
      }
    },
    en: {
      pageTitle: 'Zephyr — One Conversation, A Local AI Team',
      navPlatform: 'Desktop',
      navOverview: 'Overview',
      navFeatures: 'Chapters',
      navShortcuts: 'Shortcuts',
      navInstall: 'Download',
      navFaq: 'FAQ',
      navDownload: 'Get v0.2',
      navGithub: 'GitHub',
      heroSubtitle: 'One conversation brings a local AI team to life. Delegate research, split parallel work, review diffs side-by-side, and keep lasting memory on your machine.',
      metaLicense: 'MIT Open Source',
      metaOs: 'macOS / Windows / Linux',
      metaTeam: 'Parallel Members',
      metaMemory: '3-Layer Memory',
      metaLocal: 'Local-First Data',
      heroPrimaryCta: 'Download Free',
      heroSecondaryCta: 'View on GitHub',
      sbItem1: 'Shell overhaul',
      sbItem2: '3-layer memory',
      sbItem3: 'Bundle re-check',
      composerHint: 'Describe a goal, @ mention a member, or / run a skill…',
      tabTeam: 'Team',
      tabDiff: 'Review',
      tabMemory: 'Memory',
      tabPalette: 'Palette',
      tabArmor: 'Personas',
      featuresTitle: 'Four Chapters',
      featuresLede: 'Every workflow lives inside one calm desktop workbench—quiet by default, ready on cue.',
      f1Tag: 'Chapter I · Formation',
      f1Title: 'Parallel Members & Roles',
      f1Li1: 'Lead personas split ongoing tracks into members with isolated context and folders',
      f1Li2: '5 built-in subagents (General, Explore, Research, Plan, fork) run concurrently in background',
      f1Li3: 'Two built-in personas out of the box: all-round Zephyr and security/RE specialist Xiaomajiang',
      f1Li4: '@ mention roles to assist or spawn members; results report back under their own identity',
      f2Tag: 'Chapter II · Clarity',
      f2Title: 'Inline Diff & Live Previews',
      f2Li1: 'Devin-inspired 6px inset two-tier composer summarizes changed files and +/- counts',
      f2Li2: 'Read-only Git Diff review and deliverable cards live right in the side dock',
      f2Li3: 'HTML, Mermaid, and SVG render live inside isolated deva-preview sandboxes',
      f2Li4: 'Select text to ask in Side Chat without cluttering main history, or fork from any turn',
      f3Tag: 'Chapter III · Recall',
      f3Title: '3-Layer Cache-Safe Memory',
      f3Li1: 'Global, Persona, and Project scopes stay isolated; subagents and cron runs are read-only',
      f3Li2: 'System prompt keeps rules only; entries stream as deltas so Prompt Cache stays warm',
      f3Li3: 'Inline P1 micro-pills surface writes outside collapsed steps with edit and 1-click undo',
      f3Li4: 'Unified Settings Memory Center exposes project memories with backup and AI consolidation',
      f4Tag: 'Chapter IV · Trust',
      f4Title: 'Guardrails & Local Control',
      f4Li1: 'Per-chat 4-tier permission switch (Read-only, Auto-edit, Ask, Full-auto)',
      f4Li2: '/rewind checkpoints restore code and conversation independently, and undo is reversible',
      f4Li3: 'API & MCP keys use OS safeStorage encryption; backups strictly exclude secrets.json',
      f4Li4: '⌘K Command Palette, bilingual menus, live proxy switching, web search & IM bots',
      bannerTitle: 'Crafted natively. Your data stays yours.',
      bannerDesc: 'Bring your own keys for Anthropic, OpenAI, Gemini, DeepSeek, Kimi, GLM, Qwen, or local Ollama—no cloud relay required. Every chat and memory stays on disk.',
      bp1: 'Zero cloud relay',
      bp2: 'Prompt Cache safe',
      bp3: 'Hot proxy reload',
      bp4: 'Secret-free backups',
      bp5: 'Scheduled tasks',
      scTitle: 'Shortcuts & Commands',
      scLede: 'Keep your hands on the keyboard to jump, rewind, compact, and delegate in an instant.',
      sc1: 'Open Command Palette (actions, personas, chats)',
      sc2: 'New conversation',
      sc3: 'Toggle sessions sidebar',
      sc4: 'Open preferences',
      sc5: 'Send message (configurable)',
      sc6: 'Rewind to any turn and file checkpoint',
      sc7: 'Compact earlier chat context now',
      sc8: 'Invite a persona or create a member',
      sc8Key: '@role / @new member',
      installEyebrow: 'MIT Open Source · Actively Updated',
      installTitle: 'Download Zephyr Desktop',
      installSub: 'Grab installers from GitHub Releases, or clone the repo to run from source.',
      installBtnReleases: 'Open GitHub Releases',
      installBtnSource: 'Build from Source',
      chk1: 'MIT open source',
      chk2: 'macOS / Win / Linux',
      chk3: 'safeStorage encryption',
      chk4: 'Bilingual UI & menus',
      chk5: 'MCP & SKILL.md ready',
      chk6: 'Bring your own keys',
      repoDesc: 'Built with Electron 33, React 18, TypeScript, electron-vite, and pnpm workspace. GitHub Actions builds Windows, macOS (arm64/x64), and Linux packages.',
      issuesTitle: 'Feedback & Issues',
      issuesDesc: 'Found a compatibility issue or have a workflow idea? Open an Issue or Pull Request on GitHub to shape Zephyr together.',
      faqTitle: 'Frequently Asked Questions',
      faq1Q: 'Which model providers and custom endpoints are supported?',
      faq1A: 'Presets include Anthropic, OpenAI, Google Gemini, DeepSeek, Kimi, Zhipu GLM, Qwen, OpenCode Go, and local Ollama. Custom Base URLs support Anthropic Messages, OpenAI Chat Completions, and OpenAI Responses protocols.',
      faq2Q: 'Where are conversations and API keys stored?',
      faq2A: 'Configs, chats, memories, skills, and MCP files stay locally (~/.zephyr on fresh installs, ~/.deva for existing setups, or ZEPHYR_HOME / DEVA_HOME). API keys are encrypted via OS safeStorage and never included in exported backups.',
      faq3Q: 'How do Members differ from Subagents?',
      faq3A: 'Subagents handle one-off searches, research, and bounded subtasks. Members keep persistent isolated sessions, folders, and model choices for ongoing tracks like frontend, backend, or deployment—up to 10 per main chat.',
      faq4Q: 'Why not use a local vector database (RAG) for memory?',
      faq4A: 'For the 30–200 core memories of a desktop workbench, vector similarity often misses critical rules. Zephyr uses 3-layer isolation, delta indexing (preserving Prompt Cache), always-on feedback details, and auto-consolidation.',
      faq5Q: 'What if the agent edits the wrong file or runs a risky command?',
      faq5A: 'Switch permission tiers per chat (Read-only, Auto-edit, Ask, Full-auto), or press Esc twice / run /rewind to roll back code and conversation independently—and even undo the rewind itself.',
      faq6Q: 'macOS warns “unverified developer” or “damaged” on first launch?',
      faq6A: 'Builds use free ad-hoc signing without an Apple Developer ID. Allow it in System Settings → Privacy & Security, or run xattr -cr /Applications/Zephyr.app once in Terminal.',
      footerTagline: 'One conversation, a local AI team',
      footerCopy: '© 2026 Cunninger · Released under the MIT License',
      footerHost: 'zep.codeme.asia',
      captions: {
        team: 'Many hands, one calm thread',
        diff: 'Every changed line, reviewed side by side',
        memory: 'Teach a rule once; it stays remembered',
        palette: 'Press ⌘K and reach everything at once',
        armor: 'Two personas—build swiftly, analyze deeply'
      },
      permModes: ['Read-only', 'Auto-edit', 'Ask exec', 'Full-auto'],
      copy: 'Copy',
      copied: 'Copied',
      osData: {
        mac: {
          assets: ['Zephyr-x.y.z-arm64.dmg', 'Zephyr-x.y.z-x64.dmg'],
          cmd: 'xattr -cr /Applications/Zephyr.app',
          note: 'Builds use ad-hoc signing. Run the command above once if Gatekeeper reports the app as damaged; pick arm64 for Apple Silicon.'
        },
        win: {
          assets: ['Zephyr-x.y.z-setup.exe', 'Zephyr-x.y.z-portable.zip'],
          cmd: 'pnpm install && pnpm dev',
          note: 'The NSIS installer supports in-app update checks and silent upgrades; the portable zip runs without admin rights.'
        },
        linux: {
          assets: ['Zephyr-x.y.z-x86_64.AppImage', 'Zephyr-x.y.z-amd64.deb'],
          cmd: 'chmod +x Zephyr-*-x86_64.AppImage && ./Zephyr-*-x86_64.AppImage',
          note: 'Includes native Wayland & IME launcher flags plus AppArmor profile support for Ubuntu 24+.'
        }
      },
      demo: {
        teamPrompt: 'Build the 3-layer memory center, inline pills, and secret-free backup in parallel.',
        teamReply: '3 members finished in parallel. Click any pill to inspect its isolated report:',
        members: [
          {
            id: 'fe',
            name: 'Frontend · UI',
            badge: 'Done',
            dir: 'renderer/redesign',
            out: 'Added MemoryPills micro-pills, M1 3-layer memory hub, bilingual copy, and constellation SVG.'
          },
          {
            id: 'be',
            name: 'Backend · IPC',
            badge: 'Done',
            dir: 'main/services',
            out: 'Unified writes on writeFileAtomic(), exposed memory:projects, and backed up project memories.'
          },
          {
            id: 'qa',
            name: 'Verify · QA',
            badge: 'Passed',
            dir: 'typecheck & build',
            out: 'Typecheck and production build green. secrets.json strictly excluded; zero duplicate keys.'
          }
        ],
        teamBarLeft: '3 members reported · summarized by lead',
        diffBarLeft: '3 files changed  +142  -18',
        diffTabDiff: 'Git Diff',
        diffTabPreview: 'Preview',
        diffPrompt: 'Update the release pipeline concurrency and show a quick flow preview.',
        diffReply: 'Updated 3 files. Inspect unified diffs on the right or switch to live Preview.',
        diffFiles: [
          {
            name: 'release.yml',
            stat: '+36 -8',
            lines: [
              { t: 'ctx', s: 'concurrency:' },
              { t: 'del', s: '-  cancel-in-progress: true' },
              { t: 'add', s: '+  cancel-in-progress: false' },
              { t: 'add', s: '+  group: release' }
            ]
          },
          {
            name: 'memory.ts',
            stat: '+44 -4',
            lines: [
              { t: 'del', s: '-  writeFileSync(tmp, data)' },
              { t: 'add', s: '+  writeFileAtomic(p, data)' },
              { t: 'add', s: '+export function listProjectMemories()' }
            ]
          }
        ],
        previewTitle: 'Mermaid · Release Flow',
        memPrompt: 'Use bilingual commit messages from now on and remember this for deva.',
        memPillAdded: 'Remembered',
        memPillMeta: 'Project · Feedback',
        memPillTitle: 'Use bilingual commit format',
        memColon: ': ',
        memPillBody: 'Title: <type>(<scope>): <中文> / <English>.\nWhy: keeps auto-generated release notes clear.',
        memUndo: 'Undo delete',
        memUndone: 'Undid memory write',
        memRestore: 'Restore',
        memTogglePop: 'Close',
        memReply: 'Saved to project memory without busting Prompt Cache. Click the pill to preview or undo:',
        memScopes: [
          { id: 'global', label: 'About you · 14', note: 'Prefers calm Devin-style UI · concise updates' },
          { id: 'project', label: 'Project deva · 6', note: 'Bilingual commits · exclude secrets.json' },
          { id: 'role', label: 'Persona XM · 4', note: 'Summarize strings & imports before pseudocode' }
        ],
        memBarLeft: 'Delta index synced · Prompt Cache intact',
        palPlaceholder: 'Search commands, chats…',
        palBarLeft: 'Try typing "memory" or "theme" above',
        palEmpty: 'No matching actions or chats',
        palItems: [
          { label: 'New conversation', keys: '⌘N', cat: 'Action' },
          { label: 'Open 3-layer memory center', keys: 'Prefs', cat: 'Action' },
          { label: 'Toggle light / dark theme', keys: 'Theme', cat: 'Action' },
          { label: 'Xiaomajiang · Security / RE', keys: 'Role', cat: 'Persona' },
          { label: 'Workbench shell overhaul · deva', keys: '2m', cat: 'Chat' }
        ],
        armorPersonaZephyr: 'Zephyr · General',
        armorPersonaXm: 'Xiaomajiang · RE',
        armorZephyrReplyPrefix: 'Key safeguard located: ',
        armorSnippetZephyr: 'writeFileAtomic() ensures atomic JSON saves',
        armorZephyrReplySuffix: ' (click highlight for Side Chat).',
        armorXmReplyPrefix: 'Static check ready: ',
        armorSnippetXm: 'CHECK_FN at 0x1042A8 returns 0 to skip check',
        armorXmReplySuffix: ' (click highlight to ask in Side Chat).',
        sideTitle: 'Side Chat (isolated thread)',
        sideAnswerZephyr: 'Writes a sibling temp file then atomically renames it so crashes or races never corrupt config JSON.',
        sideAnswerXm: 'Keep a rollback copy of the original binary before patching offsets and re-signing locally.',
        sideHint: 'Click the dashed highlight on the left to open Side Chat',
        armorBarLeft: 'Side Chat never pollutes main history'
      }
    }
  };

  const state = {
    lang: 'zh',
    showcase: 'team',
    memberId: 'fe',
    diffTab: 'diff',
    diffFileIdx: 0,
    memPopOpen: true,
    memUndone: false,
    memScope: 'project',
    paletteQuery: '',
    persona: 'zephyr',
    sideOpen: false,
    permIdx: 1,
    os: 'mac'
  };

  const esc = (s) =>
    String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const tr = () => I18N[state.lang];

  function applyStaticI18n() {
    const dict = tr();
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    document.title = dict.pageTitle;
    document.getElementById('lang-label').textContent = state.lang === 'zh' ? 'EN' : '中文';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });
  }

  function renderShowcase() {
    const dict = tr();
    const d = dict.demo;
    const canvas = document.getElementById('zp-canvas');
    const bar = document.getElementById('zp-composer-bar');
    const permBtn = document.getElementById('zp-perm-btn');
    const topTitle = document.getElementById('zp-top-title');
    const caption = document.getElementById('showcase-caption');

    caption.textContent = dict.captions[state.showcase];
    permBtn.textContent = `⛨ ${dict.permModes[state.permIdx]}`;

    document.querySelectorAll('[data-showcase]').forEach((btn) => {
      const active = btn.dataset.showcase === state.showcase;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    if (state.showcase === 'team') {
      topTitle.textContent = 'Zephyr · deva';
      const active = d.members.find((m) => m.id === state.memberId) || d.members[0];
      canvas.innerHTML = `
        <div class="zp-user-bubble">${esc(d.teamPrompt)}</div>
        <div class="zp-assistant-text"><p>${esc(d.teamReply)}</p></div>
        <div class="zp-member-pills">
          ${d.members
            .map(
              (m) => `
            <button type="button" class="zp-pill-chip${m.id === active.id ? ' active' : ''}" data-member="${m.id}">
              <span>●</span><span>${esc(m.name)}</span>
            </button>`
            )
            .join('')}
        </div>
        <div class="zp-card-box">
          <div class="zp-card-box-head">
            <span>${esc(active.name)} · <span class="zp-inline-code">${esc(active.dir)}</span></span>
            <span class="zp-badge green">${esc(active.badge)}</span>
          </div>
          <div>${esc(active.out)}</div>
        </div>
      `;
      bar.innerHTML = `<span>${esc(d.teamBarLeft)}</span><span>@ · /</span>`;
      return;
    }

    if (state.showcase === 'diff') {
      topTitle.textContent = 'Review · deva';
      const file = d.diffFiles[state.diffFileIdx] || d.diffFiles[0];
      canvas.innerHTML = `
        <div class="zp-canvas-row">
          <div class="zp-col-chat">
            <div class="zp-user-bubble">${esc(d.diffPrompt)}</div>
            <div class="zp-assistant-text"><p>${esc(d.diffReply)}</p></div>
            <div class="zp-member-pills">
              <button type="button" class="zp-pill-chip${state.diffTab === 'diff' ? ' active' : ''}" data-difftab="diff">${esc(d.diffTabDiff)}</button>
              <button type="button" class="zp-pill-chip${state.diffTab === 'preview' ? ' active' : ''}" data-difftab="preview">${esc(d.diffTabPreview)}</button>
            </div>
          </div>
          <div class="zp-col-dock">
            ${
              state.diffTab === 'diff'
                ? `
              <div class="zp-member-pills">
                ${d.diffFiles
                  .map(
                    (f, i) => `
                  <button type="button" class="zp-btn-mini${i === state.diffFileIdx ? ' primary' : ''}" data-dfile="${i}">
                    ${esc(f.name)}
                  </button>`
                  )
                  .join('')}
              </div>
              <div class="zp-card-box-head" style="margin:2px 0">
                <span>${esc(file.name)}</span>
                <span class="zp-badge muted">${esc(file.stat)}</span>
              </div>
              <div class="zp-diff-box">
                ${file.lines.map((l) => `<div class="zp-diff-line ${l.t}">${esc(l.s)}</div>`).join('')}
              </div>
            `
                : `
              <div class="zp-card-box-head" style="margin:0">
                <span>${esc(d.previewTitle)}</span>
                <span class="zp-badge">Sandbox</span>
              </div>
              <svg viewBox="0 0 248 128" width="100%" aria-hidden="true" style="background:#fff;border:1px solid #e1e5ec;border-radius:8px;padding:6px">
                <rect x="8" y="14" width="66" height="28" rx="6" fill="#ecf3fa" stroke="#144a74" stroke-width="1.3"/>
                <text x="41" y="32" text-anchor="middle" font-size="10" fill="#144a74">push main</text>
                <line x1="74" y1="28" x2="90" y2="28" stroke="#144a74" stroke-width="1.3"/>
                <rect x="90" y="14" width="64" height="28" rx="6" fill="#fefdfb" stroke="#3d3d3a" stroke-width="1.2"/>
                <text x="122" y="32" text-anchor="middle" font-size="10" fill="#3d3d3a">typecheck</text>
                <line x1="154" y1="28" x2="170" y2="28" stroke="#144a74" stroke-width="1.3"/>
                <rect x="170" y="14" width="70" height="28" rx="6" fill="#e8f6ee" stroke="#197a42" stroke-width="1.2"/>
                <text x="205" y="32" text-anchor="middle" font-size="10" fill="#197a42">4 OS build</text>
                <path d="M205 42 L205 66 L124 66 L124 80" fill="none" stroke="#144a74" stroke-width="1.3" stroke-dasharray="3 2"/>
                <rect x="54" y="80" width="140" height="32" rx="16" fill="#144a74"/>
                <text x="124" y="100" text-anchor="middle" font-size="10.5" fill="#ffffff">Publish Release</text>
              </svg>
            `
            }
          </div>
        </div>
      `;
      bar.innerHTML = `<span style="color:#197a42;font-weight:500">${esc(d.diffBarLeft)}</span><span>${esc(d.diffTabDiff)} · ${esc(d.diffTabPreview)}</span>`;
      return;
    }

    if (state.showcase === 'memory') {
      topTitle.textContent = 'Memory v2 · deva';
      const activeScope = d.memScopes.find((s) => s.id === state.memScope) || d.memScopes[1];
      canvas.innerHTML = `
        <div class="zp-user-bubble">${esc(d.memPrompt)}</div>
        <div class="zp-assistant-text"><p>${esc(d.memReply)}</p></div>
        <div>
          ${
            state.memUndone
              ? `<span class="zp-mem-pill undone">
                  <strong>↺</strong>
                  <span>${esc(d.memUndone)}</span>
                  <button type="button" class="zp-btn-mini primary" data-mem="restore">${esc(d.memRestore)}</button>
                </span>`
              : `<button type="button" class="zp-mem-pill" data-mem="toggle-pop">
                  <strong>✦ ${esc(d.memPillAdded)}</strong>
                  <span style="color:#5b6270">${esc(d.memPillMeta)}</span>
                  <span>${esc(d.memColon)}${esc(d.memPillTitle)}</span>
                </button>`
          }
        </div>
        ${
          !state.memUndone && state.memPopOpen
            ? `<div class="zp-mem-pop">
                <div style="white-space:pre-line;color:#3f4552">${esc(d.memPillBody)}</div>
                <div class="zp-mem-pop-foot">
                  <button type="button" class="zp-btn-mini danger" data-mem="undo">${esc(d.memUndo)}</button>
                  <button type="button" class="zp-btn-mini" data-mem="toggle-pop">${esc(d.memTogglePop)}</button>
                </div>
              </div>`
            : ''
        }
        <div class="zp-member-pills">
          ${d.memScopes
            .map(
              (s) =>
                `<button type="button" class="zp-pill-chip${s.id === activeScope.id ? ' active' : ''}" data-mscope="${s.id}">${esc(s.label)}</button>`
            )
            .join('')}
        </div>
        <div class="zp-card-box" style="color:#4b515e">${esc(activeScope.note)}</div>
      `;
      bar.innerHTML = `<span>${esc(d.memBarLeft)}</span><span>P1 · M1</span>`;
      return;
    }

    if (state.showcase === 'palette') {
      topTitle.textContent = 'Command Palette · ⌘K';
      const renderPalList = (query) => {
        const q = query.trim().toLowerCase();
        const matched = d.palItems.filter(
          (it) => !q || it.label.toLowerCase().includes(q) || it.cat.toLowerCase().includes(q)
        );
        return matched.length
          ? matched
              .map(
                (it, idx) => `
                  <button type="button" class="zp-palette-item${idx === 0 ? ' active' : ''}" data-pal-pick="${esc(it.label)}">
                    <span>${esc(it.label)}</span>
                    <span class="zp-kbd">${esc(it.keys)}</span>
                  </button>`
              )
              .join('')
          : `<div style="padding:12px;text-align:center;font-size:12px;color:#7c8391">${esc(d.palEmpty)}</div>`;
      };
      canvas.innerHTML = `
        <div class="zp-palette">
          <div class="zp-palette-search">
            <span style="color:#7c8391">⌕</span>
            <input id="zp-pal-input" type="text" value="${esc(state.paletteQuery)}" placeholder="${esc(d.palPlaceholder)}" aria-label="${esc(d.palPlaceholder)}" />
            <span class="zp-kbd">Esc</span>
          </div>
          <div class="zp-palette-list" id="zp-pal-list">${renderPalList(state.paletteQuery)}</div>
        </div>
      `;
      bar.innerHTML = `<span>${esc(d.palBarLeft)}</span><span>⌘K</span>`;
      const input = document.getElementById('zp-pal-input');
      const listEl = document.getElementById('zp-pal-list');
      if (input && listEl) {
        input.addEventListener('input', (e) => {
          state.paletteQuery = e.target.value;
          listEl.innerHTML = renderPalList(state.paletteQuery);
        });
      }
      return;
    }

    // Persona & Side Chat mode
    const isXm = state.persona === 'xm';
    topTitle.textContent = isXm ? d.armorPersonaXm : d.armorPersonaZephyr;
    canvas.innerHTML = `
      <div class="zp-canvas-row">
        <div class="zp-col-chat">
          <div class="zp-member-pills">
            <button type="button" class="zp-pill-chip${!isXm ? ' active' : ''}" data-persona="zephyr">${esc(d.armorPersonaZephyr)}</button>
            <button type="button" class="zp-pill-chip${isXm ? ' active' : ''}" data-persona="xm">${esc(d.armorPersonaXm)}</button>
          </div>
          <div class="zp-card-box">
            <div class="zp-card-box-head">
              <span>${esc(isXm ? d.armorPersonaXm : d.armorPersonaZephyr)}</span>
              <span class="zp-badge${isXm ? ' amber' : ''}">${isXm ? 'RE / Red Team' : 'Built-in'}</span>
            </div>
            <p style="margin:0;line-height:1.6">
              ${esc(isXm ? d.armorXmReplyPrefix : d.armorZephyrReplyPrefix)}<button type="button" class="zp-selectable" data-side="toggle">${esc(isXm ? d.armorSnippetXm : d.armorSnippetZephyr)}</button>${esc(isXm ? d.armorXmReplySuffix : d.armorZephyrReplySuffix)}
            </p>
          </div>
          <div style="font-size:11px;color:#6c7382">${esc(d.sideHint)}</div>
        </div>
        ${
          state.sideOpen
            ? `<div class="zp-col-dock">
                <div class="zp-card-box-head" style="margin:0">
                  <span>${esc(d.sideTitle)}</span>
                  <button type="button" class="zp-btn-mini" data-side="toggle">×</button>
                </div>
                <div class="zp-badge" style="align-self:flex-start">${esc(isXm ? '0x1042A8' : 'writeFileAtomic')}</div>
                <div class="zp-card-box" style="font-size:11.5px;line-height:1.58">
                  ${esc(isXm ? d.sideAnswerXm : d.sideAnswerZephyr)}
                </div>
              </div>`
            : ''
        }
      </div>
    `;
    bar.innerHTML = `<span>${esc(d.armorBarLeft)}</span><span>Side Chat</span>`;
  }

  function renderOsPanel() {
    const dict = tr();
    const data = dict.osData[state.os];
    document.querySelectorAll('[data-os]').forEach((btn) => {
      const active = btn.dataset.os === state.os;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    const panel = document.getElementById('os-panel');
    panel.innerHTML = `
      <div class="asset-list">
        ${data.assets.map((a) => `<span class="asset-chip">${esc(a)}</span>`).join('')}
      </div>
      <div class="cmd-box">
        <code>${esc(data.cmd)}</code>
        <button type="button" class="copy-btn" data-copy="${esc(data.cmd)}">${esc(dict.copy)}</button>
      </div>
      <p class="os-note">${esc(data.note)}</p>
    `;
  }

  function renderAll() {
    applyStaticI18n();
    renderShowcase();
    renderOsPanel();
  }

  // Event listeners
  document.getElementById('lang-btn').addEventListener('click', () => {
    state.lang = state.lang === 'zh' ? 'en' : 'zh';
    renderAll();
  });

  document.querySelectorAll('[data-showcase]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.showcase = btn.dataset.showcase;
      renderShowcase();
    });
  });

  document.getElementById('zp-perm-btn').addEventListener('click', () => {
    state.permIdx = (state.permIdx + 1) % 4;
    renderShowcase();
  });

  document.getElementById('zp-canvas').addEventListener('click', (e) => {
    const el = e.target.closest('button');
    if (!el) return;
    if (el.dataset.member) {
      state.memberId = el.dataset.member;
      renderShowcase();
    } else if (el.dataset.difftab) {
      state.diffTab = el.dataset.difftab;
      renderShowcase();
    } else if (el.dataset.dfile !== undefined) {
      state.diffFileIdx = Number(el.dataset.dfile);
      renderShowcase();
    } else if (el.dataset.mem === 'toggle-pop') {
      state.memPopOpen = !state.memPopOpen;
      renderShowcase();
    } else if (el.dataset.mem === 'undo') {
      state.memUndone = true;
      state.memPopOpen = false;
      renderShowcase();
    } else if (el.dataset.mem === 'restore') {
      state.memUndone = false;
      state.memPopOpen = true;
      renderShowcase();
    } else if (el.dataset.mscope) {
      state.memScope = el.dataset.mscope;
      renderShowcase();
    } else if (el.dataset.persona) {
      state.persona = el.dataset.persona;
      renderShowcase();
    } else if (el.dataset.side === 'toggle') {
      state.sideOpen = !state.sideOpen;
      renderShowcase();
    } else if (el.dataset.palPick) {
      state.paletteQuery = el.dataset.palPick;
      renderShowcase();
    }
  });

  document.querySelectorAll('[data-os]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.os = btn.dataset.os;
      renderOsPanel();
    });
  });

  document.getElementById('os-panel').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    const text = btn.dataset.copy;
    navigator.clipboard?.writeText(text).catch(() => {});
    btn.textContent = tr().copied;
    setTimeout(() => {
      btn.textContent = tr().copy;
    }, 1600);
  });

  const navWrap = document.getElementById('nav-wrap');
  const onScroll = () => {
    navWrap.classList.toggle('is-scrolled', window.scrollY > 120);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  renderAll();
})();

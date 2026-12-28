<div align="center">

<a href="https://zep.codeme.asia"><img src="apps/desktop/build/icon.png" width="112" alt="Zephyr"></a>

# Zephyr

### 一个对话，带起一支本机 AI 团队。

**一句交代，主角色从调研、改码到验收一气呵成；需要分工时，当场拉起多成员并行推进。**<br>
改了哪一行、产出了什么图，同屏直接审阅 Diff 与实时渲染；教过一次的习惯，三层长期记忆跨会话留存且不破提示缓存。<br>
不绑订阅、不走云端中转，自带任意模型 Key 在本机开箱即用。

[![Release](https://img.shields.io/github/v/release/Cunninger/Zephyr?label=release&color=111111)](https://github.com/Cunninger/Zephyr/releases) [![Stars](https://img.shields.io/github/stars/Cunninger/Zephyr?style=flat&color=111111)](https://github.com/Cunninger/Zephyr/stargazers) [![Website](https://img.shields.io/badge/website-zep.codeme.asia-144A74)](https://zep.codeme.asia) [![License](https://img.shields.io/badge/license-MIT-111111)](LICENSE)<br>
![macOS](https://img.shields.io/badge/macOS-Apple%20Silicon%20%26%20Intel-000000?logo=apple&logoColor=white) ![Windows](https://img.shields.io/badge/Windows-Setup%20%26%20Portable-0078D4?logo=windows&logoColor=white) ![Linux](https://img.shields.io/badge/Linux-AppImage%20%26%20deb-FCC624?logo=linux&logoColor=black) ![Electron](https://img.shields.io/badge/Electron-33-47848F?logo=electron&logoColor=white)

**[官网](https://zep.codeme.asia)** &nbsp;·&nbsp; **[下载](https://github.com/Cunninger/Zephyr/releases)** &nbsp;·&nbsp; **[快速开始](#快速开始)** &nbsp;·&nbsp; **[功能](#功能)** &nbsp;·&nbsp; **[快捷键](#快捷键与命令)** &nbsp;·&nbsp; **[安全与隐私](#安全与隐私)** &nbsp;·&nbsp; **简体中文** · [English](README.en.md)

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/hero-zh-dark.svg">
  <img src="docs/hero-zh-light.svg" width="900" alt="Zephyr 桌面浮岛工作台：左侧可折叠工作区分组，中间对话流与 P1 记忆微胶囊及并行成员回报，右侧同屏 Git Diff 与 Mermaid 实时预览">
</picture>

</div>

<br>

## Zephyr 适合你吗？

终端里的命令行 Agent 跑得快，但看长 Diff、预览流程图、管好几条并行分支和长期记忆总是别扭；普通聊天桌面客户端界面好看，却碰不到本地目录、管不住执行权限，也记不住项目约定。Zephyr 把这两件事收进同一个本机桌面工作台：

- **对话即协作**：一个目标从调研到落地都能在一条主线完成；任务跨目录或需要分工时，主角色当场拉起多位分工成员并行推进，并以各自身份汇报结论。
- **改码即审阅**：输入框下方直接汇总本轮变更文件与增删行数，右栏同屏查看只读 Git Diff 与 HTML / Mermaid / SVG 实时预览，不用来回切窗口。
- **记忆不破缓存**：全局、角色、项目工作区三层物理隔离；系统提示词只留规则，条目随消息增量下发，增删记忆不破坏长对话的 Prompt Cache。
- **掌控在自己手里**：四档分级权限开关、`/rewind` 代码与对话独立回退、系统 `safeStorage` 加密密钥，以及严格排除密钥文件的配置备份。

如果你想要一个**自带模型 Key、所有数据留在本机、又能像带团队一样推进真实工程**的桌面工作台，Zephyr 就适合你。如果你只需要纯终端单线程命令行工具，或者完全不想配置自己的 API 密钥，那它可能不适合你。

支持 **macOS**（Apple Silicon / Intel）、**Windows**（安装版 / 便携版）和 **Linux**（AppImage / deb），并可通过飞书 / Lark 与 Telegram 机器人在手机上续聊同一会话。

## 快速开始

**1 · 下载安装**。前往 **[GitHub Releases](https://github.com/Cunninger/Zephyr/releases)** 下载对应平台的安装包：

| 平台 | 文件 |
| :-- | :-- |
| **macOS** | `Zephyr-x.y.z-arm64.dmg`（Apple Silicon）、`Zephyr-x.y.z-x64.dmg`（Intel） |
| **Windows** | `Zephyr-x.y.z-setup.exe`（安装版，支持应用内更新）、`Zephyr-x.y.z-portable.zip`（便携版） |
| **Linux** | `Zephyr-x.y.z-x86_64.AppImage`、`Zephyr-x.y.z-amd64.deb`（含 Wayland 参数与 AppArmor 配置） |

<details>
<summary>首次运行被系统拦截（未购入正式代码签名证书）</summary>

<br>

- **macOS**：前往「系统设置 → 隐私与安全性」点击「仍要打开」；若提示应用已损坏，在终端运行一次：
  ```sh
  xattr -cr /Applications/Zephyr.app
  ```
- **Windows**：在「Windows 已保护你的电脑」提示中点「更多信息 → 仍要运行」。

</details>

**2 · 填入模型密钥**。打开 **设置 → 模型**，选择预置服务商或填写自定义 Base URL 与 API 密钥。密钥经系统 `safeStorage` 加密，仅在主进程解密使用，保存后不再回传界面。

**3 · 挂载工作区开聊**。选择一个项目目录后，Zephyr 会自动读取根目录与子目录的 `AGENTS.md` 作为项目约定；按需要切换底部权限档位，或输入 `@` 邀请角色与成员。

## 支持的模型与服务商

<table>
<tr><td>

Anthropic · OpenAI · Google Gemini · DeepSeek · Kimi · 智谱 GLM · 通义千问 · OpenCode Go · Ollama

</td></tr>
</table>

自定义服务商与自建网关可任选以下三种协议，并支持自定义请求头与免重启代理热切换（`auto` / `system` / `custom` / `direct`）：

| 协议 | 说明 |
| :-- | :-- |
| **Anthropic Messages** | Claude 原生协议，以及兼容 Anthropic 端点的中转服务 |
| **OpenAI Chat Completions** | 兼容绝大多数模型厂商与自建网关 |
| **OpenAI Responses** | OpenAI 新版接口，支持对应思考等级能力 |

## 整体结构

所有请求从本机桌面端或可选远程机器人直连你的模型服务商，不经过任何第三方云端中转：

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/architecture-zh-dark.svg">
  <img src="docs/architecture-zh-light.svg" width="900" alt="Zephyr 整体结构：对话入口经过主角色与四层提示词，分流至并行成员/子智能体、四档权限与沙箱以及扩展生态，直连自带 Key 模型与本机 ~/.zephyr">
</picture>

## 功能

### 多成员协作与子智能体

一条主对话既可以是个人工作台，也可以是一支临时的工程小队：

| | |
| :-- | :-- |
| **主角色** | 负责澄清需求、拆分任务、跟踪进度与汇总结果；有分工成员后专注协调，具体改动交由成员完成 |
| **分工成员** | 主角色按需添加（每个主对话最多 10 位），各自拥有独立会话、绑定目录、模型与思考等级，以本人身份向主对话回报 |
| **协助者（`@角色`）** | 在输入框中 `@` 已有角色请其专长协助，或用 `@新建成员` 描述职责由主角色创建 |
| **5 类子智能体** | 内置 `General`、`Explore`、`Research`、`Plan` 与 `fork`，支持独立上下文、并行与后台运行，完成后自动通知 |
| **循环保护** | 同一工具同参数同结果连续出现时自动提醒并在第 5 次叫停，避免原地打转空耗额度 |

### 同屏变更审阅、实时预览与分叉追问

<table>
<tr>
<td width="50%">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/feature-preview-zh-dark.svg">
  <img src="docs/feature-preview-zh-light.svg" alt="实时产物沙箱、Git Diff 与四档分级权限">
</picture>
</td>
<td width="50%">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/feature-memory-zh-dark.svg">
  <img src="docs/feature-memory-zh-light.svg" alt="三层统一记忆中心与 P1 对话微胶囊">
</picture>
</td>
</tr>
</table>

| | |
| :-- | :-- |
| **双层变更输入框** | Devin 式 6px 内收输入框，下方直接汇总本轮变更文件与增删行数，点开即可在右栏只读审阅统一 Git Diff |
| **实时产物预览** | HTML、Mermaid 与 SVG 代码块经 `deva-preview` 隔离沙箱渲染，支持对话内嵌与右栏无损切换 |
| **划词侧边追问** | 选中对话片段点击「在侧边聊天中提问」，带上下文做轻量多轮流式追问，不污染主对话历史 |
| **任意轮次分叉** | 支持从整段对话或任意一轮创建分支对话，探索不同实现路线不必覆盖原记录 |

### 三层长期记忆（零缓存破坏）

不盲目上本地向量库（RAG）——对于个人工作台常见的几十到两百条核心记忆，向量相似度容易漏召回关键规矩。Zephyr 采用三层隔离与增量索引：

| | |
| :-- | :-- |
| **三层作用域** | **全局**（`m_`，关于你）、**角色**（`r_`，该角色专属经验）、**项目**（`p_`，按工作区路径隔离、不入项目 Git）；子智能体与定时任务严格只读 |
| **不破 Prompt Cache** | 系统提示词只写固定规则，记忆索引作为增量块随最新消息下发；无变更零 Token 开销，压缩或删轮后自动对账补发 |
| **行为准则常驻** | 默认只下发一句话标题索引，唯独 `feedback`（你纠正与认可过的做事方式）附带正文常驻，其余按需 `memory_read` |
| **对话内 P1 微胶囊** | 模型写入或更新记忆时，在折叠步骤之外露出极简胶囊，悬停预览、弹窗编辑或一键撤销 / 恢复 |
| **设置页 M1 记忆中心** | 统一管理全局、项目工作区与角色三层记忆，支持搜索、4 类标签筛选、容量水位条与手动新建 |
| **写满自动归纳** | 撞上条数或字数上限前先备份到 `memory-backups/`（留 5 份），由当前模型合并旧条目、压回 70% 水位后再写入 |

### 内置角色与「小码酱」模型破甲

- **Zephyr**（默认）：全能工作助手，覆盖编程、写作、资料整理、数据分析与命令执行。
- **小码酱**：针对国产模型（DeepSeek、Kimi、智谱 GLM、通义千问等）调校的红队与逆向研究角色，无需安装 skill 或 MCP，选定即可使用——涵盖提示词注入/越狱与拒答脱壳研究，以及本地二进制样本静态分析流程（隔离复制 → 定位 `CHECK_FN` → 标注 `OFFSET / PATCH_BYTE` → 重签名 → 验证并保留回滚副本）。
- 也支持通过表单或 `/create-agent` 对话式创建任意自定义角色，可单独限定可用的技能与 MCP 工具。

### 分级权限、检查点与无人值守任务

| | |
| :-- | :-- |
| **四档权限闸门** | 按对话独立记忆 **只读 / 自动编辑 / 询问执行 / 全自动**，在安全与流畅之间随时切换 |
| **`/rewind` 检查点** | 回退到指定轮次之前，代码与对话可分别恢复；回退操作本身支持再次撤销 |
| **定时任务** | 支持一次性、周期与 cron 日程，无人值守运行（记忆只读、单次最多 100 步），可绑定对话唤醒主角色接手 |
| **交付与附件** | 支持图片缩略图、Word/Excel/PowerPoint 文本读取与成品文件交付卡 |

### 技能、MCP、远程续聊与原生桌面体验

| | |
| :-- | :-- |
| **技能与 MCP** | `SKILL.md` 格式支持热更新；MCP 支持 stdio、SSE 与 Streamable HTTP，敏感变量以 `{secretRef}` 占位并加密保存 |
| **联网与浏览器** | 内置多源 `web_search` 联网搜索与可交互内置浏览器（遇登录/验证时交由用户接管） |
| **远程续聊** | 接入飞书 / Lark 或 Telegram 机器人，在手机端继续同一个本地会话 |
| **桌面原生细节** | 窗口位置与多屏越界保护、开机自启（打包态）、全局唤起热键、界面缩放、中英双语原生菜单栏、顶栏双击缩放、发送键模式切换、`⌘K` 命令面板、AI 自动生成对话标题、可折叠工作区分组与无密钥 JSON 备份 |

## 快捷键与命令

| 快捷键 / 命令 | 说明 |
| :-- | :-- |
| `⌘K` / `Ctrl+K` | 打开命令面板（快捷操作、角色新建、会话跳转） |
| `⌘N` / `Ctrl+N` | 新建对话 |
| `⌘B` / `Ctrl+B` | 展开 / 收起会话侧栏 |
| `⌘,` / `Ctrl+,` | 打开偏好设置 |
| `Enter` / `⌘↵` | 发送消息（可在 **设置 → 快捷键** 中切换） |
| `/rewind` · `Esc × 2` | 打开检查点回退面板 |
| `/compact` | 立即压缩较早对话上下文 |
| `/create-agent` · `/create-skill` · `/create-mcp` | 对话式创建角色、技能与 MCP 服务 |
| `@角色` / `@新建成员` | 邀请已有角色协助或新建分工成员 |

## 安全与隐私

你的对话、记忆、技能、MCP 配置与定时任务全部保存在本机（新环境 `~/.zephyr`，存在历史目录时自动兼容 `~/.deva`，可通过 `ZEPHYR_HOME` 或 `DEVA_HOME` 自定义）。**Zephyr 不发送任何遥测数据**，网络请求仅发往你主动配置的对象：模型服务商接口、你选定的搜索引擎接口、点击「检查更新」时访问 GitHub Releases、以及你自行启用的飞书 / Telegram 机器人。

所有服务商 API 密钥、MCP 密钥与机器人凭据均通过系统 `safeStorage` 加密存于 `secrets.json`，仅在主进程解密使用。通过 **设置 → 网络与数据** 导出的备份包严格排除 `secrets.json`，并递归剥离配置中的敏感字段名。网页、文件、命令输出与 MCP 返回结果一律视为不可信数据，不得据此向长期记忆写入内容。

<details>
<summary>查看本机数据目录结构</summary>

```text
~/.zephyr/   （或既有 ~/.deva/）
├── config.json      偏好设置（明文，原子写盘）
├── secrets.json     密钥（系统 safeStorage 加密，永不导出）
├── mcp.json         MCP 服务配置（密钥以 {secretRef} 占位）
├── memory.json      全局记忆（关于你）
├── tasks.json       定时任务
├── personas/        角色定义与 role 记忆（personas/memory/）
├── skills/          自定义技能（SKILL.md）
├── projects/        项目私有记忆（按路径 hash 隔离，不入仓库）
└── data/            对话、成员会话、检查点、子智能体记录与附件
```

</details>

## 从源码构建

需要 **Node.js 20+** 与 **pnpm 10**（技术栈：Electron 33 · React 18 · TypeScript · electron-vite · pnpm workspace）：

```sh
pnpm install
pnpm dev              # 启动开发模式
pnpm typecheck        # 主进程与渲染层类型检查
pnpm build            # 构建桌面端与移动端产物
pnpm package:mac      # 打包 macOS（或 package:win / package:linux）
```

独立推广官网位于 [`site/`](site/)，不参与桌面端 `pnpm` 工作区构建；手机端中转服务部署说明见 [`apps/relay/README.md`](apps/relay/README.md) 与 [`apps/relay-node/README.md`](apps/relay-node/README.md)。

## 社区与许可证

遇到问题、兼容异常或有新的工作流想法，欢迎到 **[GitHub Issues](https://github.com/Cunninger/Zephyr/issues)** 反馈，或直接提交 Pull Request。

如果 Zephyr 帮你省下了一次来回切窗口的时间，**点个 ⭐ 能让更多人发现它。**

<a href="https://star-history.com/#Cunninger/Zephyr&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=Cunninger/Zephyr&type=Date&theme=dark">
    <img src="https://api.star-history.com/svg?repos=Cunninger/Zephyr&type=Date" width="600" alt="Star history">
  </picture>
</a>

## 许可证

[MIT](LICENSE)

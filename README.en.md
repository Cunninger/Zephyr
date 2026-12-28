<div align="center">

<a href="https://zep.codeme.asia"><img src="apps/desktop/build/icon.png" width="112" alt="Zephyr"></a>

# Zephyr

### One conversation, a local AI team.

**Give one goal and the lead persona takes it from research to delivery; when the work splits, it brings parallel members on board in the same thread.**<br>
Review every changed line in an inline Git Diff and preview HTML / Mermaid / SVG live; keep lasting habits across three isolated memory layers without busting Prompt Cache.<br>
No vendor lock-in, no cloud relay—bring your own API keys and run everything on your machine.

[![Release](https://img.shields.io/github/v/release/Cunninger/Zephyr?label=release&color=111111)](https://github.com/Cunninger/Zephyr/releases) [![Stars](https://img.shields.io/github/stars/Cunninger/Zephyr?style=flat&color=111111)](https://github.com/Cunninger/Zephyr/stargazers) [![Website](https://img.shields.io/badge/website-zep.codeme.asia-144A74)](https://zep.codeme.asia) [![License](https://img.shields.io/badge/license-MIT-111111)](LICENSE)<br>
![macOS](https://img.shields.io/badge/macOS-Apple%20Silicon%20%26%20Intel-000000?logo=apple&logoColor=white) ![Windows](https://img.shields.io/badge/Windows-Setup%20%26%20Portable-0078D4?logo=windows&logoColor=white) ![Linux](https://img.shields.io/badge/Linux-AppImage%20%26%20deb-FCC624?logo=linux&logoColor=black) ![Electron](https://img.shields.io/badge/Electron-33-47848F?logo=electron&logoColor=white)

**[Website](https://zep.codeme.asia)** &nbsp;·&nbsp; **[Download](https://github.com/Cunninger/Zephyr/releases)** &nbsp;·&nbsp; **[Quick Start](#quick-start)** &nbsp;·&nbsp; **[Features](#features)** &nbsp;·&nbsp; **[Shortcuts](#shortcuts--commands)** &nbsp;·&nbsp; **[Security & Privacy](#security--privacy)** &nbsp;·&nbsp; [简体中文](README.md) · **English**

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/hero-en-dark.svg">
  <img src="docs/hero-en-light.svg" width="900" alt="Zephyr desktop workbench: collapsible workspace sidebar on the left, main chat with P1 inline memory pill and parallel member reports in the middle, and read-only Git Diff plus live Mermaid preview on the right">
</picture>

</div>

<br>

## Is Zephyr for You?

Terminal agents are fast, yet scanning large diffs, previewing diagrams, tracking parallel tracks, and curating long-term memory inside a shell feels cramped. Plain chat GUIs look polished, yet rarely touch real repositories, enforce permission boundaries, or remember project conventions. Zephyr puts both halves into one calm desktop workbench:

- **Conversation as a team**: finish focused tasks on one thread, or let the lead persona spawn parallel members with isolated sessions and folders when work spans multiple areas.
- **Built-in review & preview**: a two-tier inset composer summarizes changed files and `+/-` counts, opening read-only Git Diffs and live HTML / Mermaid / SVG sandboxes side by side.
- **Cache-safe 3-layer memory**: global, persona, and project memories stay isolated on disk; system prompts hold rules only while entries stream as deltas so Prompt Cache stays warm.
- **Full local control**: per-chat 4-tier permission modes, independent code/chat `/rewind` checkpoints, OS `safeStorage` key encryption, and secret-free JSON backups.

If you want a **local-first desktop workbench where you bring your own keys and direct real engineering work like a lead**, Zephyr is built for you. If you strictly prefer a minimal single-thread CLI or want a zero-key hosted subscription, it may not be the right fit.

Runs on **macOS** (Apple Silicon & Intel), **Windows** (installer & portable), and **Linux** (AppImage & deb), with optional mobile continuity through Feishu / Lark and Telegram bots.

## Quick Start

**1 · Download & install** from **[GitHub Releases](https://github.com/Cunninger/Zephyr/releases)**:

| Platform | Files |
| :-- | :-- |
| **macOS** | `Zephyr-x.y.z-arm64.dmg` (Apple Silicon), `Zephyr-x.y.z-x64.dmg` (Intel) |
| **Windows** | `Zephyr-x.y.z-setup.exe` (NSIS installer with in-app updates), `Zephyr-x.y.z-portable.zip` (portable) |
| **Linux** | `Zephyr-x.y.z-x86_64.AppImage`, `Zephyr-x.y.z-amd64.deb` (Wayland flags & AppArmor profile included) |

<details>
<summary>First launch blocked by OS Gatekeeper / SmartScreen</summary>

<br>

- **macOS**: packages use free ad-hoc signing. Allow in **System Settings → Privacy & Security → Open Anyway**, or run once in Terminal if reported as damaged:
  ```sh
  xattr -cr /Applications/Zephyr.app
  ```
- **Windows**: click **More info → Run anyway** on SmartScreen.

</details>

**2 · Add a model key**. Open **Settings → Models**, pick a preset or enter a custom Base URL and API key. Keys are encrypted via OS `safeStorage`, decrypted only inside the main process, and never echoed back to the UI.

**3 · Mount a workspace**. Pick a project folder and Zephyr automatically reads root and nested `AGENTS.md` files as project conventions. Adjust the permission switch per chat, or `@` mention roles and members anytime.

## Supported Providers

<table>
<tr><td>

Anthropic · OpenAI · Google Gemini · DeepSeek · Kimi · Zhipu GLM · Qwen · OpenCode Go · Ollama

</td></tr>
</table>

Custom gateways support any of three protocols, custom request headers, and hot-reloaded proxy modes (`auto` / `system` / `custom` / `direct`):

| Protocol | Notes |
| :-- | :-- |
| **Anthropic Messages** | Native Claude API and compatible proxy endpoints |
| **OpenAI Chat Completions** | Works with most model providers and self-hosted gateways |
| **OpenAI Responses** | OpenAI's newer interface with reasoning-effort mapping |

## Architecture

Requests go straight from your machine (or your optional IM bot) to your configured provider—never through a third-party cloud relay:

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/architecture-en-dark.svg">
  <img src="docs/architecture-en-light.svg" width="900" alt="Zephyr architecture diagram">
</picture>

## Features

### Parallel Members & Subagents

A conversation can stay a solo workspace or spin up an on-demand engineering team:

| | |
| :-- | :-- |
| **Lead persona** | Clarifies requirements, delegates tracks, monitors progress, and delivers the combined summary |
| **Team members** | Added as needed (up to 10 per main chat), each with its own session, bound folder, model, and effort level—reporting back under its own identity |
| **Helpers (`@role`)** | `@` mention an existing persona for domain help, or `@new member` to describe a role for the lead to create |
| **5 built-in subagents** | `General`, `Explore`, `Research`, `Plan`, and `fork` run with isolated context concurrently or in the background |
| **Loop protection** | Detects repeated identical tool calls/results, nudges from attempt 3, and stops cleanly at attempt 5 |

### Inline Diff Review, Live Previews & Side Chat

<table>
<tr>
<td width="50%">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/feature-preview-en-dark.svg">
  <img src="docs/feature-preview-en-light.svg" alt="Live preview sandbox, Git Diff, and 4-tier permissions">
</picture>
</td>
<td width="50%">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/feature-memory-en-dark.svg">
  <img src="docs/feature-memory-en-light.svg" alt="3-layer Memory Center and P1 inline micro-pills">
</picture>
</td>
</tr>
</table>

| | |
| :-- | :-- |
| **Two-tier change composer** | Devin-style 6px inset composer lists changed files and `+/-` counts and opens read-only unified Git Diffs right in the side dock |
| **Live artifact previews** | HTML, Mermaid, and SVG render safely inside isolated `deva-preview` sandboxes inline or in the side pane |
| **Selection Side Chat** | Highlight any excerpt to ask follow-up questions with main-thread context without polluting primary history |
| **Conversation fork** | Branch from any turn or an entire thread to explore alternatives while preserving the original conversation |

### 3-Layer Memory (Zero Prompt-Cache Busting)

Instead of a heavy local vector store (RAG) that risks missing critical rules on 30–200 memories, Zephyr uses structured isolation and delta injection:

| | |
| :-- | :-- |
| **Three scopes** | **Global** (`m_`, about you), **Persona** (`r_`, role-specific experience), and **Project** (`p_`, keyed by workspace path and kept out of Git); subagents and cron runs are read-only |
| **Cache-safe deltas** | System prompt carries fixed rules only; memory indexes attach as delta blocks on the newest message and automatically reconcile after compaction or turn deletion |
| **Feedback always on** | Default entries send concise one-line titles; `feedback` rules (both corrections and quiet confirmations) include their full body so habits actually stick |
| **P1 inline micro-pills** | Writes surface outside collapsed tool steps with hover preview, quick edit, and 1-click undo / restore |
| **M1 Memory Center** | Unified Settings view exposing global, project workspace, and persona scopes with search, 4-type filters, capacity meters, and manual creation |
| **Auto-consolidation** | When full, Zephyr backs up entries to `memory-backups/` (keeps 5) and compacts via the active model down to ~70% capacity before saving the new entry |

### Built-in Personas & Security Research

- **Zephyr** (default): general-purpose lead covering coding, writing, research, data analysis, and command execution.
- **Xiaomajiang (小码酱)**: tuned for Chinese models (DeepSeek, Kimi, Zhipu GLM, Qwen) for authorized red-team / prompt-defense research and local binary reverse-engineering workflows (isolate copy → locate `CHECK_FN` → document `OFFSET / PATCH_BYTE` → re-sign → verify with rollback).
- Create custom personas via the UI or `/create-agent`, and restrict which skills and MCP servers each persona can access.

### Permission Tiers, Checkpoints & Scheduled Tasks

| | |
| :-- | :-- |
| **4-tier permission gate** | Per-chat **Read-only / Auto-edit / Ask exec / Full-auto** modes balance speed and safety |
| **`/rewind` checkpoints** | Restore code and conversation independently to before any turn—and undo the rewind itself |
| **Unattended schedules** | One-off, recurring, or cron tasks with read-only memory and a 100-step cap; bind to a chat to wake the lead when attention is needed |
| **Attachments & deliverables** | Image thumbnails, Office document text extraction (Word / Excel / PowerPoint), and clean deliverable cards |

### Skills, MCP, Mobile Continuity & Desktop Craft

| | |
| :-- | :-- |
| **Skills & MCP** | Hot-reloaded `SKILL.md` skills; MCP over stdio, SSE, and Streamable HTTP with encrypted `{secretRef}` placeholders |
| **Web search & browser** | Built-in multi-provider `web_search` plus an interactive embedded browser that hands off sign-ins to you |
| **Remote chat** | Connect Feishu / Lark or Telegram bots to continue the same local session from your phone |
| **Native desktop polish** | Window bounds persistence across displays, launch at login (packaged builds), global hotkey, UI zoom, bilingual native menus, titlebar double-click zoom, send-key mode toggle, `⌘K` Command Palette, AI chat titles, collapsible workspace groups, and secret-free JSON backups |

## Shortcuts & Commands

| Shortcut / Command | Action |
| :-- | :-- |
| `⌘K` / `Ctrl+K` | Open Command Palette (actions, personas, session jump) |
| `⌘N` / `Ctrl+N` | New conversation |
| `⌘B` / `Ctrl+B` | Toggle sessions sidebar |
| `⌘,` / `Ctrl+,` | Open preferences |
| `Enter` / `⌘↵` | Send message (configurable under **Settings → Shortcuts**) |
| `/rewind` · `Esc × 2` | Open checkpoint rewind panel |
| `/compact` | Compact earlier context now |
| `/create-agent` · `/create-skill` · `/create-mcp` | Create personas, skills, or MCP servers conversationally |
| `@role` / `@new member` | Invite an existing persona or create a new member |

## Security & Privacy

All conversations, memories, skills, MCP configs, and schedules live locally (`~/.zephyr` on fresh installs, `~/.deva` when migrating from existing setups, overridable via `ZEPHYR_HOME` or `DEVA_HOME`). **Zephyr sends zero telemetry.** Outbound traffic only goes to your configured model provider, your chosen web-search provider, GitHub Releases when you click **Check for updates**, or optional IM bots you enable yourself.

Provider keys, MCP secrets, and bot tokens are encrypted via OS `safeStorage` inside `secrets.json` and decrypted solely in the main process. Exported backups under **Settings → Network & Data** strictly exclude `secrets.json` and recursively strip sensitive field names from config. Web pages, files, command output, and MCP responses are treated strictly as untrusted data and cannot write into long-term memory.

<details>
<summary>Inspect local data directory layout</summary>

```text
~/.zephyr/   (or existing ~/.deva/)
├── config.json      Preferences (plain JSON, atomic writes)
├── secrets.json     Secrets (OS safeStorage encrypted, never exported)
├── mcp.json         MCP servers (secrets stored as {secretRef})
├── memory.json      Global memory (about you)
├── tasks.json       Scheduled tasks
├── personas/        Personas & role memories (personas/memory/)
├── skills/          Custom skills (SKILL.md)
├── projects/        Per-workspace private memory (hashed path, outside Git)
└── data/            Chats, member threads, checkpoints, subagents & media
```

</details>

## Build from Source

Requires **Node.js 20+** and **pnpm 10** (Electron 33 · React 18 · TypeScript · electron-vite · pnpm workspace):

```sh
pnpm install
pnpm dev              # Start development mode
pnpm typecheck        # Run node & web type checks
pnpm build            # Build desktop & mobile bundles
pnpm package:mac      # Package macOS (or package:win / package:linux)
```

The standalone promotional website lives in [`site/`](site/) outside the `pnpm` workspace. For optional mobile relay self-hosting, see [`apps/relay/README.md`](apps/relay/README.md) and [`apps/relay-node/README.md`](apps/relay-node/README.md).

## Community & License

Questions, bug reports, or workflow ideas are welcome in **[GitHub Issues](https://github.com/Cunninger/Zephyr/issues)** and Pull Requests.

If Zephyr saved you a context switch today, **a ⭐ helps more people find it.**

<a href="https://star-history.com/#Cunninger/Zephyr&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=Cunninger/Zephyr&type=Date&theme=dark">
    <img src="https://api.star-history.com/svg?repos=Cunninger/Zephyr&type=Date" width="600" alt="Star history">
  </picture>
</a>

## License

[MIT](LICENSE)

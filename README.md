<div align="center">

<img src="assets/showcase/github-banner.png" alt="ChampLens Public Beta — Local USB scrcpy Battle Cockpit & Android Overlay" width="100%" />

# ChampLens

**100% Local-Only Turn-Based Strategy Battle Cockpit (`scrcpy 5.1` USB) & Android Floating Overlay**  
**纯本地运行的双端策略数据计算工具箱 —— Windows USB `scrcpy` 双侧栏战术舱 & Android 悬浮窗**

[![Windows Pre-release](https://img.shields.io/badge/Windows-v1.7.0--rc2-2be4b8?style=flat-square)](https://github.com/HQY0502/champlens/releases/tag/v1.7.0-rc2)
[![Android](https://img.shields.io/badge/Android-v1.7.2.1%20Debug-38bdf8?style=flat-square)](https://github.com/HQY0502/champlens/releases/tag/android-v1.7.2.1)
[![Platform](https://img.shields.io/badge/Platform-Windows%2010%2F11%20%7C%20Android%2010--16-38bdf8?style=flat-square)](#-downloads--校验值--downloads--checksums)
[![Privacy](https://img.shields.io/badge/Privacy-100%25%20Local%20RAM-22c55e?style=flat-square)](#-privacy--compliance--隐私与合规)
[![Discord](https://img.shields.io/badge/Discord-ChampLens%20Official-5865F2?style=flat-square&logo=discord&logoColor=white)](https://discord.gg/hz6tmyxzg)
[![Website](https://img.shields.io/badge/Website-Live%20Preview-f5b841?style=flat-square)](https://hqy0502.github.io/champlens/)

**[🌐 官网与交互预览 / Live Website](https://hqy0502.github.io/champlens/)** ·
**[🪟 Windows 版 (`v1.7.0-rc2`)](https://github.com/HQY0502/champlens/releases/tag/v1.7.0-rc2)** ·
**[📱 Android 版 (`v1.7.2.1`)](https://github.com/HQY0502/champlens/releases/tag/android-v1.7.2.1)** ·
**[🐧 QQ 交流群：`1139679839`](https://hqy0502.github.io/champlens/#community)** ·
**[💬 Discord 官方群](https://discord.gg/hz6tmyxzg)** ·
**[🐛 Bug 反馈 / Issues](https://github.com/HQY0502/champlens/issues)**

[English](#-english) · [简体中文](#-简体中文)

</div>

---

## 📸 Real-Device Screenshots / 真机实拍画面

All frames below are captured directly from real devices — **Android Floating HUD** (on-device `MediaProjection`) and **Windows Desktop** (USB `scrcpy 5.1` auto-docked dual side panels with **WGC** / **PrintWindow**). Zero mockups, zero cloud uploads.

以下 8 张画面全部直接截取自真实设备录屏（**Android 真机悬浮窗** + **Windows USB `scrcpy 5.1` 贴边双侧栏**），零模拟图、零云端上传。

### 📱 Android Floating Overlay (Real Device) / Android 悬浮窗实机画面

#### 1. Team Preview — Lineup Advisor, Matrix & Speed Ladder / 选人建议、抗性矩阵与速度阶梯
![ChampLens Android Team Preview Lineup Advisor](assets/showcase/shot-android-01-preview.webp)
> **EN:** Touch-passthrough `6-pick-3` lineup advisor on the left, all 6 verified opponent weakness/resistance rows in the center, and the 12-unit speed ladder on the right.  
> **中文：** 同屏展示左侧触摸穿透「选人建议 · 6选3」、对方 6 槽已核对属性弱点抗性矩阵与右侧 12 单位速度阶梯。

#### 2. 1-Second Candidate Check & Search / 1 秒候选项核对与多语搜索
![ChampLens Android Quick Verify Card](assets/showcase/shot-android-02-verify.webp)
> **EN:** Tap any slot to confirm or correct an opponent via Chinese, English, or Dex ID search and one-tap candidate chips without leaving the match.  
> **中文：** 点击任意槽位弹出核对卡，支持中文名、英文 ID 或图鉴编号搜索及一键候选修正，无需切出游戏。

#### 3. Mega Toggle, 4-Move Damage Rolls & Threat Alert / Mega 切换、四招试算与先制预警
![ChampLens Android Mega Damage Rolls](assets/showcase/shot-android-03-mega-damage.webp)
> **EN:** Computes Mega 4-move damage ranges and KO odds right beside the game buttons, flags opponent priority threats, and tracks live speed order.  
> **中文：** 紧贴原生招式与超级进化按钮计算 Mega 四招伤害区间与确1/乱1提示，联动敌方突袭威胁与实时速度线。

#### 4. `160ms` Battle-Text Auto-Sync & `[Undo]` / `160ms` 对战文本自动同步与撤销
![ChampLens Android Live OCR Auto-Sync Toast](assets/showcase/shot-android-04-live-sync.webp)
> **EN:** Automatically recognizes on-screen move announcements to sync revealed moves, updates KO thresholds in real time, and offers a one-tap `[Undo]` toast.  
> **中文：** 实时识别画面招式播报并自动同步已亮招式、刷新斩杀线，顶部提供一键「撤销」提示条防误判。

---

### 🪟 Windows Desktop (USB `scrcpy 5.1`) / Windows 桌面端实机画面

#### 1. Team Preview — TOP 3 Lead & Lineup Recommendations (`WGC`) / 选阵 TOP 3 首发推荐
![ChampLens Team Preview TOP 3](assets/showcase/shot-01-preview-top3.webp)
> **EN:** Auto-recognizes all 6 opponent slots from team preview, estimates archetype threats, and ranks scored lead & backline combinations matched against your imported team.  
> **中文：** 选阵画面按 `F2` 自动识别对方 6 槽阵容，结合已导入的我方队伍评估体系威胁，输出评分排序的 TOP 3 首发与后排出战建议。

#### 2. Type Weakness & Resistance Matrix (`PrintWindow`) / 实时弱点与抗性倍率矩阵
![ChampLens Weakness and Resistance Matrix](assets/showcase/shot-02-weakness-matrix.webp)
> **EN:** Displays stacked `4x / 2x / 0.5x / 0x` multipliers for every opponent slot alongside the synced 6-slot tracker and one-click candidate confirmation.  
> **中文：** 逐槽呈现 `4x / 2x / 免疫` 属性倍率，联动右侧 6 槽对手记牌列表，黄字候选项点击即可 1 秒快速核对。

#### 3. Live Speed-Tier Ladder & Field Toggles (`PrintWindow`) / 实时速度线阶梯与控速切换
![ChampLens Live Speed-Tier Ladder](assets/showcase/shot-03-speed-tiers.webp)
> **EN:** Compares your team against estimated opponent speed ranges with one-click **Base / Tailwind / Opponent Tailwind / Trick Room** toggles.  
> **中文：** 直观比较我方实速与对手常见速度区间，支持**常态 / 我方顺风 / 敌方顺风 / 戏法空间**一键切换。

#### 4. Live Battle — Damage Rolls, Build Inference & AI Coach (`WGC`) / 实战伤害试算、配置推断与 AI 教练
![ChampLens Live Battle Cockpit](assets/showcase/shot-04-live-battle.webp)
> **EN:** Left panel tracks remaining HP, KO odds, end-of-turn recovery, incoming threats & optional **`F3` AI Coach**; right panel tracks revealed moves (`0/4`), damage back-calculations & inferred opponent **items / `0–32 SP` spreads**.  
> **中文：** 左栏追踪血量、乱数击倒率、受击预警与可选 **`F3` 问 AI 战术教练**；右栏记录已亮招式（`0/4`）、伤害反推及对手道具与 **`0–32 SP`** 努力值推断。

---

## 📦 Downloads & Checksums / 下载与校验值

> **100% Free Forever — zero subscriptions, paywalls, or activation keys.**  
> **永久完全免费 —— 免注册、免绑卡、免激活码、无任何付费墙。**  
> **⚠️ Anti-Resale / 防倒卖提示：** ChampLens has **never authorized** anyone to sell, rent, or charge for this tool (e.g. on Xianyu/闲鱼, Taobao/淘宝, or third-party sites). If you paid for it anywhere, demand an immediate refund and report the seller.

| Platform / 平台 | File / 安装包 | Size | SHA-256 | Status / 说明 |
| :--- | :--- | ---: | :--- | :--- |
| **Windows 10/11 (x64)** ⭐ | [`ChampLens-1.7.0-rc2-win-x64-scrcpy.zip`](https://github.com/HQY0502/champlens/releases/download/v1.7.0-rc2/ChampLens-1.7.0-rc2-win-x64-scrcpy.zip) | 105.4 MiB | `3CD42E74FB40AC2926F1CA5AF3769B6411C620971FD7C0EBA31E3A8D653ABA27` | **`v1.7.0-rc2` (Pre-release)** · Rebranded `ChampLens.exe` + `scrcpy`, safe `%APPDATA%\RotomDesktop\` migration, shield-vs-pivot strategy, `160ms` 3-zone live OCR + `[Undo]`. |
| Windows Source Archive | [`ChampLens-1.7.0-rc2-source.zip`](https://github.com/HQY0502/champlens/releases/download/v1.7.0-rc2/ChampLens-1.7.0-rc2-source.zip) | 43.3 MiB | `16B6F1574A46A117A075FF1757DA9730358FC36DDC9171ED3C2E510E8F3368A5` | Optional source archive (`196` entries) on `v1.7.0-rc2`. |
| **Android 10–16 (`arm64-v8a`)** | [`ChampLens-1.7.2.1-android-debug.apk`](https://github.com/HQY0502/champlens/releases/download/android-v1.7.2.1/ChampLens-1.7.2.1-android-debug.apk) | 58.9 MiB | `6E786DD315217F27F4FE6FD6B96EE1CA78851638665E89ABB75AEB65C887444E` | **`v1.7.2.1` Debug 测试版 (`com.kiwi.champlens`, `versionCode=8`, v2 signed)** · Non-Chinese/nickname 3-layer fallback, Team Preview lineup advisor, `HudStageEditor`, first-strike threat HP & Kiwi Pokéball icon. *Same v2 key as `1.7.0–1.7.2` (direct overwrite); physical-device QA pending.* |
| Android Verification Log | [`checks-1.7.2.1.txt`](https://github.com/HQY0502/champlens/releases/download/android-v1.7.2.1/checks-1.7.2.1.txt) · [`SHA256SUMS.txt`](https://github.com/HQY0502/champlens/releases/download/android-v1.7.2.1/SHA256SUMS.txt) | 3.1 KB | — | Full `v1.7.2.1` verification report (`ChampLensTest 36/36`, `DecisionSweep` 8,280 cases, M-9 P95 `3.9359 ms`, v2 signer SHA-256). |

---

## 🌍 English

### Key Features

| Module | What It Does |
| :--- | :--- |
| **One-Click USB `scrcpy 5.1` Auto-Dock** | Plug in an Android phone with USB Debugging enabled and click Launch — dual sidebars snap automatically beside the mirrored window (supports **WGC** & **PrintWindow** capture, screenshot import, and UVC/HDMI feeds). |
| **Team Import & Presets** | Import/paste your own 6-slot team so matchup matrices, speed tiers, and TOP 3 lead recommendations reflect your exact roster. |
| **Team Preview Recognition (`F2`)** | Local visual detection for all 6 opponent slots, TOP 3 lead combinations, stacked resistance matrix, and live speed-tier ladder. |
| **Live Battle & Opponent Tracker** | Tracks HP, revealed moves (`0/4`), damage rolls & KO odds, incoming threats, end-of-turn recovery, damage back-calculation, and inferred opponent items + `0–32 SP` spreads. |
| **Optional AI Tactical Coach (`F3`)** | Press `F3` to query your configured AI endpoint with the current battle state for turn-by-turn reasoning. **Completely optional** — local rule-based turn simulation always runs offline without AI. |
| **Post-Match Review & QoL** | Adaptive UI scaling (`A- / 100% / A+`), view lock, hide sidebars (`F9`), undo (`Ctrl+Shift+Z`), and local match review timeline. |
| **Android Floating Overlay (`v1.7.2.1` Debug)** | 3-layer closed-set non-Chinese/nickname recognition (avatar hash + KR/DE/IT `+2,056` terms + quick-assign), touch-passthrough Team Preview lineup advisor, `HudStageEditor` (`manualTurnLocks`), enemy first-strike threat damage (`%` + exact HP + focus-fire / partner KO warning), Kiwi Pokéball icon & `160ms` live OCR + `[Undo]`. *(Debug test build; physical-device QA pending.)* |

### Quick Start (Windows Desktop)

1. **Extract cleanly:** Unzip `ChampLens-1.7.0-rc2-win-x64-scrcpy.zip` into a normal local folder (e.g., `D:\ChampLens`) to avoid WGC `0x80070005` in restricted directories (or switch capture mode to `PrintWindow` in Settings). On first launch, legacy `%APPDATA%\RotomDesktop\` data is safely migrated one-way into `%APPDATA%\ChampLens\` (original folder kept).
2. **Connect phone:** Enable **Developer Options → USB Debugging** on your Android device and plug it into your PC via USB cable.
3. **Launch:** Run `ChampLens.exe` *(if Windows SmartScreen prompts because this is an unsigned indie beta, click **More info → Run anyway** after verifying the SHA-256 hash above)*.
4. **Mirror & scan:** Click **Launch `scrcpy`** to auto-dock both sidebars, import your team (`Team`), and press **`F2`** during Team Preview or live turns.

### Hotkey Reference

| Key | Action |
| :--- | :--- |
| `F2` | Capture & locally analyze the current frame |
| `F3` | Ask optional AI Tactical Coach (uses current matchup state) |
| `F9` | Show / hide side panels |
| `Ctrl + Shift + Z` | Undo last state update |

---

## 🇨🇳 简体中文

### 核心功能一览

| 功能模块 | 说明 |
| :--- | :--- |
| **一键 USB `scrcpy 5.1` 投屏贴边** | 手机开启「USB 调试」插线即连，两侧战术面板自动贴边停靠（内置 `scrcpy 5.1`，支持 **WGC / PrintWindow** 捕获、导入截图及采集卡画面）。 |
| **队伍导入与预设** | 快速导入我方 6 槽队伍配置，选阵推荐、属性联防矩阵与伤害试算自动按你的真实队伍联动计算。 |
| **选阵阶段识别（`F2`）** | 本地视觉识别对方 6 槽阵容，输出 **TOP 3 首发与出战推荐**、**弱点抗性矩阵** 与 **实时速度线阶梯**（常态 / 顺风 / 空间一键切换）。 |
| **实战推演与对手记牌** | 追踪双方剩余血量与已亮招式（`0/4`），计算**伤害区间 / 乱数击倒率 / 受击预警**；右栏推断对手**道具、`0–32 SP` 努力值配置与预测招式**，支持伤害反推。 |
| **AI 战术教练（`F3` 问 AI，可选）** | 在设置中填写你的 AI 接口后，按 `F3` 可结合当前局面生成回合决策分析；**不配置 AI 时，本地推演照常完全离线运行**。 |
| **复盘与实用快捷操作** | 支持自适应缩放（`A- / 100% / A+`）、锁定视图、一键隐藏侧栏（`F9`）、状态撤销（`Ctrl+Shift+Z`）与本地对局复盘。 |
| **Android 悬浮窗版（`v1.7.2.1` Debug 测试版）** | 非中文名/昵称对手三层闭集识别兜底（头像指纹 + 韩/德/意 `+2,056` 词表 + 快捷指认）、选队左侧触摸穿透选人建议、对战 HUD `HudStageEditor` 能力等级修改（协同 `manualTurnLocks`）、敌方先手威胁（百分比 + 扣血 HP + 集火/副槽斩杀警告）、奇异果精灵球图标与 `160ms` 实时 OCR + `[撤销]`。*（Debug 测试构建，实体机真机验收待补充。）* |

### 快速上手（Windows 桌面版）

1. **完整解压：** 将 `ChampLens-1.7.0-rc2-win-x64-scrcpy.zip` 完整解压至普通本地目录（如 `D:\ChampLens`），避免低权限目录引发 **WGC `0x80070005`**（必要时可在设置中切回 `PrintWindow`）。首次启动会自动安全单向迁移旧版 `%APPDATA%\RotomDesktop\` 数据至 `%APPDATA%\ChampLens\`（保留原目录）。
2. **连接手机：** 安卓手机打开「开发者选项 → **USB 调试**」，使用数据线连接电脑并允许调试授权。
3. **启动程序：** 运行 `ChampLens.exe` *（公测版暂未购买商业代码签名证书，首次启动如遇 Windows SmartScreen 提示，核对上方 SHA-256 无误后点击「更多信息 → 仍要运行」即可）*。
4. **投屏与识别：** 点击 **启动 `scrcpy`** 自动贴边停靠双侧栏，点击「队伍」导入我方阵容，在选阵或对战画面按 **`F2`** 即可开始本地识别分析。

### 常用快捷键

| 快捷键 | 功能 |
| :--- | :--- |
| `F2` | 捕获当前画面并执行纯本地识别 |
| `F3` | 唤起可选 AI 战术教练分析当前局面 |
| `F9` | 显示 / 隐藏双侧战术面板 |
| `Ctrl + Shift + Z` | 撤销上一步状态变更 |

---

## ⚠️ Disclaimer / 免责声明

- **Independent Free Utility / 永久免费非官方工具：** ChampLens is permanently free and unaffiliated with, unendorsed by, or unsponsored by Nintendo, Creatures Inc., GAME FREAK inc., or The Pokémon Company. All referenced creature, move, and item names belong to their respective owners.
- **Strictly Visual Boundary / 纯视觉边界：** Reads only your `scrcpy` mirror window, imported screenshots, or user-tapped Android `MediaProjection` frames in local RAM. **Zero memory reading, zero packet sniffing, zero game file modification, zero automated inputs.**
- **Rule Compliance & AS-IS / 赛事合规与按现状提供：** Do **not** use ChampLens in any official tournament or environment prohibiting external calculation tools. Provided **AS IS**; calculation outputs and optional `F3` AI suggestions are reference only. Full bilingual terms: **[免责声明 / Disclaimer](disclaimer.html)**.

---

## 🔒 Privacy & Compliance / 隐私与合规

- **100% Local RAM Processing / 纯本地内存处理：** Visual frames are analyzed inside volatile RAM and discarded immediately. Zero screenshots or match videos are ever uploaded to any cloud server.
- **Strictly Visual / 严格纯视觉边界：** Reads only your `scrcpy` mirror window (or user-initiated Android `MediaProjection` frame / imported screenshot). **Zero memory reading, zero packet sniffing, zero game file modification, zero automated input injection.**
- **Legal Policies / 相关政策：** [免责声明 / Disclaimer](disclaimer.html) · [Privacy Policy](privacy.html) · [Terms of Use](terms.html) · [Supporter Policy](refund.html)

---

## 💬 Feedback & Community / 交流与反馈

- **QQ 交流群 / QQ Group:** `1139679839` *(Scan QR on [官网社区板块](https://hqy0502.github.io/champlens/#community) / scan in QQ)*
- **Discord Official Server:** https://discord.gg/hz6tmyxzg (`#announcements`, `#beta-downloads`, `#bug-reports`, `#general-en`, `#中文交流`)
- **Bug Reports & Feature Requests:** [GitHub Issues](https://github.com/HQY0502/champlens/issues)
- **Email:** `jpkiwihe5611@gmail.com`

<sub>*Disclaimer: ChampLens is an independent, unofficial strategy calculation and visualization utility. It is not affiliated with, endorsed, sponsored, or approved by Nintendo, Creatures Inc., GAME FREAK inc., or The Pokémon Company. All referenced creature, move, and item names belong to their respective owners.*</sub>

# 回到案发现场 · Back to the Scene

<p align="center">
  <img src="01_前半段_案发现场_Bodycam2126/hi3d-intro-p2.jpg" width="760" alt="回到案发现场 · 2126 森林公路现场">
</p>

**中文** | [English](#english)

**《回到案发现场》** 是一款 **3D 探案叙事小游戏**（基于 Three.js 构建的网页端 3D 互动叙事体验）。

作品以未来考古与第一人称记录仪（Bodycam）视角重返 **2126 年森林公路事故现场**，玩家可以在三维场景中自由勘查散落的现场物证（破损手机、准考证、家庭合照、外卖单据等 3D 模型），通过扫描昏迷考古学家的视神经无缝进入《他的一生 · 记忆回溯：人生遗物》互动章节，并在终幕将 2026 普通人的一生封存进「二向箔拼豆记忆芯片」。

## 作品结构

- **`index.html`**：完整串联版总入口（片头动画 → 第一幕案发现场 → 第二幕他的一生 → 终幕芯片封存与 2126 全息展播）
- **`01_前半段_案发现场_Bodycam2126/`**：沉浸式电影级序章片头（`hi3d-intro.html`）+ 基于 Three.js 的第一人称 3D 现场取证主场景（`hi3d-game.html`）
- **`02_后半段_他的一生_MemoryRelics/`**：《他的一生 · 人生遗物》3D 互动记忆回溯章节（`hi3d-index.html`，支持空格/点击及底部年龄节点跳转）
- **`03_独立视频与高模原件/`**：终幕串联的「二向箔拼豆记忆芯片」与「2126 全息投影展播」高清视频片段
- **`04_剧本与设定文档/`**：《回到案发现场》世界观、完整分场剧本与人生遗物设定稿

## 本地运行预览

由于浏览器安全策略限制直接通过 `file://` 加载本地 `.glb` 3D 模型，请在仓库根目录启动本地服务后访问（macOS 用户可直接双击 **`双击启动预览.command`** 一键开启）：

```sh
git clone https://github.com/bymayrian/back-to-the-scene.git
cd back-to-the-scene
node server.js
# 若未安装 Node.js，也可运行：python3 -m http.server 8126
```

随后在浏览器打开 `http://127.0.0.1:8126` 即可体验完整串联流程（详细改名对照与目录说明见 [README_项目目录说明.md](README_项目目录说明.md)）。

---

<a id="english"></a>

## English

**Back to the Scene (回到案发现场)** is a **3D mystery & narrative mini-game** for the web (built with Three.js).

Set on an overgrown forest highway in **2126**, you step into a bodycam perspective to inspect a crash site in 3D—uncovering scattered personal artifacts (a cracked phone, admission ticket, family photo, delivery slip, and takeout report), performing an ocular neural scan on the unconscious archaeologist to seamlessly enter the companion chapter ***Memory Relics (他的一生 · 人生遗物)***, and archiving a 2026 human life into a dual-vector foil memory chip.

### Project Structure

- **`index.html`** — Unified full-story entry point (Intro → Act I Crash Site → Act II Memory Relics → Finale Memory Chip & 2126 Hologram Showcase)
- **`01_前半段_案发现场_Bodycam2126/`** — Cinematic multi-shot intro (`hi3d-intro.html`) & 3D crash-site evidence investigation (`hi3d-game.html`)
- **`02_后半段_他的一生_MemoryRelics/`** — *Memory Relics* 3D interactive visual story chapter (`Space` / click or timeline bar to navigate)
- **`03_独立视频与高模原件/`** — Finale memory-chip & 2126 hologram broadcast video sequences
- **`04_剧本与设定文档/`** — Original screenplay & narrative design documents

### Running Locally

Serve the repository from the project root so `.glb` 3D assets and cross-chapter transitions load properly:

```sh
git clone https://github.com/bymayrian/back-to-the-scene.git
cd back-to-the-scene
node server.js
```

Open `http://127.0.0.1:8126` in a modern desktop browser.

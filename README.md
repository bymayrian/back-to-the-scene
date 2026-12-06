# 回到案发现场 · Back to the Scene

<p align="center">
  <img src="hi3d-shot2.png" width="760" alt="回到案发现场 · 2126 森林公路现场">
</p>

**中文** | [English](#english)

**《回到案发现场》** 是一款 **3D 探案叙事小游戏**（基于 Three.js 构建的网页端 3D 互动游戏）。

作品以未来考古与第一人称记录仪（Bodycam）视角重返 **2126 年森林公路事故现场**，玩家可以在三维场景中自由勘查散落的现场物证（破损手机、准考证、家庭合照、外卖单据等 3D 模型），并串联《记忆回溯：人生遗物》叙事章节，拼凑出事故背后的人物轨迹。

## 作品结构

- **`index.html` / `hi3d-intro.html`**：沉浸式序章片头与世界观引入
- **`hi3d-game.html`**：基于 Three.js + GLTF 模型的 3D 现场勘查与物证收集主场景
- **`memory-relics/`**：《记忆回溯：人生遗物》互动叙事支线章节（按 `空格` 推进片段）

## 本地运行预览

由于浏览器安全策略限制直接通过 `file://` 加载本地 `.glb` 3D 模型，请在仓库根目录启动任意本地静态服务器后访问：

```sh
git clone https://github.com/bymayrian/back-to-the-scene.git
cd back-to-the-scene
python3 -m http.server 8000
```

随后在浏览器打开 `http://localhost:8000` 即可从片头进入体验（单独体验《记忆回溯：人生遗物》可访问 `http://localhost:8000/memory-relics/`）。

---

<a id="english"></a>

## English

**Back to the Scene (回到案发现场)** is a **3D mystery & narrative mini-game** for the web (built with Three.js).

Set on an overgrown forest highway in **2126**, you step into a bodycam archaeological perspective to inspect a crash site in 3D—uncovering scattered personal artifacts (a cracked phone, admission ticket, family photo, delivery slip, and more) and unlocking the companion narrative chapter ***Memory Relics (记忆回溯：人生遗物)*** to piece together a life story.

### Project Structure

- **`index.html` / `hi3d-intro.html`** — Cinematic intro sequence
- **`hi3d-game.html`** — 3D crash-site exploration & GLTF evidence inspection
- **`memory-relics/`** — *Memory Relics* interactive visual story chapter (`Space` to advance)

### Running Locally

Serve the repository over a local HTTP server so `.glb` 3D assets load properly:

```sh
git clone https://github.com/bymayrian/back-to-the-scene.git
cd back-to-the-scene
python3 -m http.server 8000
```

Open `http://localhost:8000` in a modern desktop browser.

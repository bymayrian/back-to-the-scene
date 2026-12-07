# 回到案发现场 · BODYCAM 2126

片头动画（约 12 秒）+ 第一人称执法记录仪 3D 交互游戏，纯静态网页。

## 本地运行
需通过 HTTP 访问（不能直接双击打开）：

    python3 -m http.server 8000
    # 浏览器打开 http://localhost:8000/

## 部署到 GitHub Pages
1. 将本目录全部文件推送到仓库根目录（包含 `.nojekyll`）。
2. 仓库 Settings → Pages → Source 选 `Deploy from a branch`，分支 `main`，目录 `/ (root)`。
3. 访问 `https://<用户名>.github.io/<仓库名>/`。

## 结构
- `index.html`：入口，跳转到片头
- `hi3d-intro.html`：片头 + 背景音乐，结束后在页内加载游戏
- `hi3d-game.html`：3D 交互游戏
- `models/`：GLB 模型；`lib/`：three.js
- `hi3d-bgm.mp3`：背景音乐（贝多芬《月光奏鸣曲》，公开发布前请确认录音版权）

## 已知
- 第二幕视频 `hi3d-programmer-a.mp4` 未包含，游戏内会显示占位提示。

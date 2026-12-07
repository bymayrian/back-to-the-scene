#!/bin/zsh
cd "$(dirname "$0")"
export PATH="/usr/local/bin:/opt/homebrew/bin:$PATH"
PORT=8126
if ! lsof -iTCP:$PORT -sTCP:LISTEN >/dev/null 2>&1; then
  echo "正在启动《回到案发现场》极速预览服务：http://127.0.0.1:$PORT"
  (sleep 0.4 && open "http://127.0.0.1:$PORT") &
  if command -v node >/dev/null 2>&1; then
    node server.js
  else
    python3 -m http.server $PORT --bind 127.0.0.1
  fi
else
  echo "预览服务已在运行，正在打开浏览器：http://127.0.0.1:$PORT"
  open "http://127.0.0.1:$PORT"
fi

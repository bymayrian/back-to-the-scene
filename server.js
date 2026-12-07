#!/usr/bin/env node
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = parseInt(process.env.PORT || '8126', 10);
const ROOT = __dirname;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js':   'application/javascript; charset=utf-8',
  '.mjs':  'application/javascript; charset=utf-8',
  '.css':  'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg':  'image/svg+xml',
  '.glb':  'model/gltf-binary',
  '.mp3':  'audio/mpeg',
  '.mp4':  'video/mp4',
  '.md':   'text/markdown; charset=utf-8',
};

const server = http.createServer((req, res) => {
  try {
    const rawUrl = decodeURIComponent((req.url || '/').split('?')[0]);
    if (rawUrl === '/favicon.ico') {
      res.writeHead(204);
      return res.end();
    }
    const relPath = rawUrl.endsWith('/') ? path.join(rawUrl, 'index.html') : rawUrl;
    const safePath = path.normalize(path.join(ROOT, relPath));
    if (!safePath.startsWith(ROOT)) {
      res.writeHead(403);
      return res.end('Forbidden');
    }

    fs.stat(safePath, (err, stat) => {
      if (err || !stat.isFile()) {
        res.writeHead(404);
        return res.end('Not Found');
      }

      const ext = path.extname(safePath).toLowerCase();
      const contentType = MIME[ext] || 'application/octet-stream';
      const etag = `"${stat.size.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`;
      // HTML/JS 即时协商缓存保证热更新；大体积 GLB/音视频强缓存避免重复传输
      const cacheHeader = (ext === '.glb' || ext === '.mp3' || ext === '.mp4' || ext === '.png' || ext === '.jpg')
        ? 'public, max-age=3600'
        : 'no-cache';

      if (req.headers['if-none-match'] === etag) {
        res.writeHead(304, { ETag: etag, 'Cache-Control': cacheHeader });
        return res.end();
      }

      const baseHeaders = {
        'Content-Type': contentType,
        'Accept-Ranges': 'bytes',
        'ETag': etag,
        'Cache-Control': cacheHeader,
      };

      if (req.method === 'HEAD') {
        res.writeHead(200, { ...baseHeaders, 'Content-Length': stat.size });
        return res.end();
      }

      const range = req.headers.range;
      if (range) {
        const m = /bytes=(\d*)-(\d*)/.exec(range);
        if (m) {
          const start = m[1] ? parseInt(m[1], 10) : 0;
          const end = m[2] ? Math.min(parseInt(m[2], 10), stat.size - 1) : stat.size - 1;
          if (start <= end && start < stat.size) {
            res.writeHead(206, {
              ...baseHeaders,
              'Content-Range': `bytes ${start}-${end}/${stat.size}`,
              'Content-Length': end - start + 1,
            });
            const s = fs.createReadStream(safePath, { start, end, highWaterMark: 256 * 1024 });
            s.on('error', () => res.destroy());
            res.on('close', () => s.destroy());
            return s.pipe(res);
          }
        }
      }

      res.writeHead(200, { ...baseHeaders, 'Content-Length': stat.size });
      const s = fs.createReadStream(safePath, { highWaterMark: 256 * 1024 });
      s.on('error', () => res.destroy());
      res.on('close', () => s.destroy());
      s.pipe(res);
    });
  } catch (e) {
    res.writeHead(500);
    res.end('Internal Error');
  }
});

server.keepAliveTimeout = 65000;
server.listen(PORT, '127.0.0.1', () => {
  console.log(`Fast preview server listening on http://127.0.0.1:${PORT}`);
});

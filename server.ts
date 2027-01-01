import { getRequestListener } from '@hono/node-server';
import http from 'node:http';
import path from 'node:path';
// import { createServer as createViteServer } from 'vite';
import { apiApp, warmApiCaches } from './src/server/api';
import { getDatabase, warmDatabaseSnapshot } from './src/server/db';
import { warmFuriganaTokenizer } from './src/server/furigana';

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

// Initialize Bun SQLite database, warm in-memory snapshot & pre-compressed API caches on boot
getDatabase();
const snapshot = warmDatabaseSnapshot();
warmApiCaches();

// Pre-warm Japanese furigana morphological dictionary + all 670 university names in background
void warmFuriganaTokenizer(snapshot.universities.map((u) => u.name.ja)).catch((err) => {
  console.warn('[Gakuin Atlas] Furigana dictionary warmup deferred:', err);
});

const COMPRESSIBLE_EXT = /\.(?:js|css|html|json|svg|txt|xml)$/i;

if (isProd) {
  const distDir = path.resolve(process.cwd(), 'dist');

  Bun.serve({
    port: PORT,
    hostname: '0.0.0.0',
    async fetch(req) {
      const url = new URL(req.url);
      if (url.pathname.startsWith('/api/')) {
        return apiApp.fetch(req);
      }

      const relPath = url.pathname === '/' ? 'index.html' : url.pathname.replace(/^\/+/, '');
      const candidate = path.resolve(distDir, relPath);
      const isHashedAsset = url.pathname.startsWith('/assets/');
      const cacheControl = isHashedAsset
        ? 'public, max-age=31536000, immutable'
        : relPath === 'index.html'
          ? 'no-cache'
          : 'public, max-age=86400';

      if (candidate.startsWith(distDir)) {
        const file = Bun.file(candidate);
        if (await file.exists()) {
          const acceptsGzip = (req.headers.get('accept-encoding') || '').includes('gzip');
          if (acceptsGzip && COMPRESSIBLE_EXT.test(candidate) && file.size >= 1024) {
            const raw = new Uint8Array(await file.arrayBuffer());
            const compressed = Bun.gzipSync(raw);
            return new Response(compressed, {
              headers: {
                'Content-Type': file.type,
                'Content-Encoding': 'gzip',
                'Cache-Control': cacheControl,
                Vary: 'Accept-Encoding',
              },
            });
          }
          return new Response(file, {
            headers: {
              'Cache-Control': cacheControl,
            },
          });
        }
      }

      return new Response(Bun.file(path.join(distDir, 'index.html')), {
        headers: { 'Cache-Control': 'no-cache' },
      });
    },
  });

  console.log(`[Gakuin Atlas] Bun production server listening on http://0.0.0.0:${PORT}`);
} else {
  const apiListener = getRequestListener(apiApp.fetch);
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
        watch: process.env.DISABLE_HMR === 'true' ? null : {},
      },
      appType: 'spa',
    });
    const server = http.createServer((req, res) => {
      if (req.url && req.url.startsWith('/api/')) {
        apiListener(req, res);
        return;
      }
      vite.middlewares(req, res);
    });
    server.listen(PORT, '0.0.0.0', () => {
      console.log(`[Gakuin Atlas] Bun + Hono + Vite dev server listening on http://0.0.0.0:${PORT}`);
    });
  }
}

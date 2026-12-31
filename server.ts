import { getRequestListener } from '@hono/node-server';
import http from 'node:http';
import path from 'node:path';
import { createServer as createViteServer } from 'vite';
import { apiApp } from './src/server/api';
import { getDatabase } from './src/server/db';

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

// Initialize Bun SQLite database & seed data on boot
getDatabase();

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
      if (candidate.startsWith(distDir)) {
        const file = Bun.file(candidate);
        if (await file.exists()) {
          return new Response(file);
        }
      }

      return new Response(Bun.file(path.join(distDir, 'index.html')));
    },
  });

  console.log(`[Teidai Atlas] Bun production server listening on http://0.0.0.0:${PORT}`);
} else {
  const apiListener = getRequestListener(apiApp.fetch);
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
    console.log(`[Teidai Atlas] Bun + Hono + Vite dev server listening on http://0.0.0.0:${PORT}`);
  });
}

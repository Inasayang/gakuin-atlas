import { apiApp } from './src/server/api';
import { getDatabase } from './src/server/db';

const PORT = Number(process.env.PORT) || 3000;

getDatabase();

Bun.serve({
  port: PORT,
  hostname: '0.0.0.0',
  fetch(req) {
    const url = new URL(req.url);
    if (url.pathname.startsWith('/api/')) {
      return apiApp.fetch(req);
    }
    return new Response('Not Found', { status: 404 });
  },
});

console.log(`[Gakuin Atlas] API listening on http://0.0.0.0:${PORT}`);
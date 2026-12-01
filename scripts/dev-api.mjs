/**
 * Runs the Netlify functions on this computer for testing: http://localhost:8888/api/…
 * Vite (dev and preview) forwards /api to it (see vite.config.js).
 *
 *   JUDGE_URL=http://localhost:2358 node scripts/dev-api.mjs
 */
import { createServer } from 'node:http';

const routes = { '/api/judge': (await import('../netlify/functions/judge.mjs')).default };

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost:8888');
  const fn = routes[url.pathname];
  if (!fn) { res.writeHead(404); return res.end('not found'); }
  let body = ''; for await (const c of req) body += c;
  const request = new Request(url, { method: req.method, headers: req.headers, body: ['GET', 'HEAD'].includes(req.method) ? undefined : body });
  const out = await fn(request);
  res.writeHead(out.status, Object.fromEntries(out.headers));
  res.end(Buffer.from(await out.arrayBuffer()));
}).listen(8888, '127.0.0.1', () => console.log(`dev api on http://localhost:8888 (judge: ${process.env.JUDGE_URL || 'not set'})`));

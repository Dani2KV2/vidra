// Server de fișiere pentru teste; csp adaugă un antet Content-Security-Policy la un fișier.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
export const root = fileURLToPath(new URL('../public/', import.meta.url));
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8' };
export const serve = async (csp = {}) => {
  const srv = http.createServer((q, r) => {
    const rel = path.normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)).replace(/\/$/, '/index.html');
    const f = path.join(root, rel);
    if (!f.startsWith(root) || !fs.existsSync(f)) return r.writeHead(404).end();
    r.writeHead(200, { 'content-type': mime[path.extname(f)] || 'application/octet-stream', ...csp[rel] && { 'content-security-policy': csp[rel] } });
    r.end(fs.readFileSync(f));
  });
  await new Promise(ok => srv.listen(0, '127.0.0.1', ok));
  return { url: `http://127.0.0.1:${srv.address().port}/`, stop: () => { srv.closeAllConnections(); srv.close() } };
};
// CHROME=/cale/chrome folosește un browser deja instalat; altfel: npx playwright install chromium
export const browser = () => chromium.launch({ executablePath: process.env.CHROME || undefined, args: process.getuid?.() === 0 ? ['--no-sandbox'] : [] });

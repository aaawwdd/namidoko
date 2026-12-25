// 見た目の確認用。2026年12月25日5時の予報を返す。
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, normalize } from 'node:path';
import { AREAS, TIDES } from '../public/js/beaches.js';
import { parseForecast, parseWarnings } from '../src/jma.js';
import { FORECAST, WARNING } from '../test/sample.js';

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const hours = Array.from({ length: 25 }, (_, h) => Math.round(90 + 50 * Math.cos((h - 5) / 12.4 * 2 * Math.PI) + 18 * Math.cos((h - 17) / 24.8 * 2 * Math.PI)));
const events = [['満潮', '5:12', 137], ['干潮', '10:35', 30], ['満潮', '17:26', 152], ['干潮', '23:10', 44]].map(([kind, time, cm]) => ({ kind, time, cm }));
const data = {
  updated: '2026-12-25T05:30:00+09:00',
  areas: Object.fromEntries(Object.entries(AREAS).map(([id, a]) => { const f = parseForecast(FORECAST[a.office], a.name); return [id, { ...f, warnings: parseWarnings(WARNING, f.code) }]; })),
  tides: Object.fromEntries(Object.keys(TIDES).map((c) => [c, { '2026-12-25': { hours, events }, '2026-12-26': { hours, events } }]))
};
createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://x');
  if (pathname === '/api/forecast') return res.writeHead(200, { 'Content-Type': 'application/json' }).end(JSON.stringify(data));
  const path = normalize(pathname.endsWith('/') ? `${pathname}index.html` : pathname);
  try { res.writeHead(200, { 'Content-Type': TYPES[extname(path)] ?? 'text/plain' }).end(await readFile(new URL(`../public${path}`, import.meta.url))); }
  catch { res.writeHead(404, { 'Content-Type': TYPES['.html'] }).end(await readFile(new URL('../public/404.html', import.meta.url))); }
}).listen(8788, () => console.log('http://localhost:8788'));

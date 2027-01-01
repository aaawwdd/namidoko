// 見た目の確認用。2026年12月25日5時の予報を返す。
import { createServer } from 'node:http';
import { brotliCompressSync, constants } from 'node:zlib';
import { readFile } from 'node:fs/promises';
import { extname, normalize } from 'node:path';
import { AREAS, TIDES } from '../public/js/beaches.js';
import { parseForecast, parseWarnings } from '../src/jma.js';
import { FORECAST, WARNING } from '../test/sample.js';

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const tide = (d) => { const k = 1 - d * .12, hhmm = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
  const hours = Array.from({ length: 25 }, (_, h) => Math.round(90 + k * 50 * Math.cos((h - 5) / 12.4 * 2 * Math.PI) + 18 * Math.cos((h - 17) / 24.8 * 2 * Math.PI)));
  const events = [['満潮', 312, 137], ['干潮', 635, 30], ['満潮', 1046, 152], ['干潮', 1390, 44]].map(([kind, m, cm]) => ({ kind, time: hhmm(m + d * 48), cm: Math.round(90 + (cm - 90) * k) })).filter((e) => Number(e.time.split(':')[0]) < 24);
  return { hours, events }; };
const data = {
  updated: '2026-12-25T05:30:00+09:00',
  areas: Object.fromEntries(Object.entries(AREAS).map(([id, a]) => { const f = parseForecast(FORECAST[a.office], a.name); return [id, { ...f, warnings: parseWarnings(WARNING, f.code) }]; })),
  tides: Object.fromEntries(Object.keys(TIDES).map((c) => [c, Object.fromEntries(Array.from({ length: 7 }, (_, d) => [`2026-12-${25 + d}`, tide(d)]))]))
};
createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://x');
  if (pathname === '/api/forecast') return res.writeHead(200, { 'Content-Type': 'application/json' }).end(JSON.stringify(data));
  const path = normalize(pathname.endsWith('/') ? `${pathname}index.html` : pathname);
  try { // 本番と同じように、文字のファイルは小さくして返す
    const body = await readFile(new URL(`../public${path}`, import.meta.url)), br = /html|css|js/.test(extname(path)) && /br/.test(req.headers['accept-encoding'] ?? '');
    res.writeHead(200, { 'Content-Type': TYPES[extname(path)] ?? 'text/plain', ...(br && { 'Content-Encoding': 'br' }) }).end(br ? brotliCompressSync(body, { params: { [constants.BROTLI_PARAM_QUALITY]: 4 } }) : body);
  }
  catch { res.writeHead(404, { 'Content-Type': TYPES['.html'] }).end(await readFile(new URL('../public/404.html', import.meta.url))); }
}).listen(8788, () => console.log('http://localhost:8788'));

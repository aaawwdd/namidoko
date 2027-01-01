// ページのHTMLを作る。`npm run build` で public/ に、日本語・韓国語（/ko/）・英語（/en/）の3つを書き出す。
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { LANGS, T, lang, to, use } from '../public/js/lang.js';
import { KEY, OPEN, ORIGIN, pages, put, read, site, write } from './parts.mjs';
import { about, lost } from './pages/about.mjs';
import area from './pages/area.mjs';
import beaches from './pages/beach.mjs';
import { osaka, tokyo } from './pages/city.mjs';
import first from './pages/first.mjs';
import { guide, prep } from './pages/guide.mjs';
import home from './pages/home.mjs';
import list from './pages/list.mjs';
import { book, check, quiz, size } from './pages/play.mjs';
import { season, start, tide, wind } from './pages/read.mjs';

LANGS.forEach((_, i) => {
  use(i);
  for (const make of [home, list, area, beaches, start, first, season, wind, tide, tokyo, osaka, guide, prep, check, size, quiz, book, about, lost]) make();
  put('manifest.webmanifest', JSON.stringify({
    name: site(), short_name: site(), description: T('レベルに合うサーフィンの海を見つける', '내 레벨에 맞는 서핑 바다 찾기', 'Find a surf beach that fits your level'), lang: lang(), start_url: to('/'), display: 'standalone', background_color: '#0E7A9B', theme_color: '#0A506E',
    icons: [192, 512].map((n) => ({ src: `/img/icon-${n}.png`, sizes: `${n}x${n}`, type: 'image/png', purpose: 'any maskable' }))
  }, null, 2));
});
write('css/site.css', read('site.css'));
// 検索エンジンに、どんなページがあるかを知らせる。中身の文が変わったページだけ、日付と印を新しくする（src/pages.js）。
const url = (l, p) => `${ORIGIN}${l === 'ja' ? '' : `/${l}`}${p}`;
const RECORD = new URL('../src/pages.js', import.meta.url), old = existsSync(RECORD) ? (await import(RECORD)).PAGES : {}, today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10), PAGES = {};
for (const l of LANGS) for (const p of pages) {
  const at = url(l, p).slice(ORIGIN.length), html = readFileSync(new URL(`../public${at}index.html`, import.meta.url), 'utf8');
  const words = html.replace(/<footer[\s\S]*<\/footer>|<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').match(/<title>[\s\S]*/)[0].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  const mark = createHash('sha256').update(words).digest('hex').slice(0, 8);
  PAGES[at] = old[at]?.[0] === mark ? old[at] : [mark, today];
}
writeFileSync(RECORD, `// scripts/build.mjs が書く。ページの場所 → [中身の印, 変わった日]\nexport const KEY = '${KEY}';\nexport const ORIGIN = '${ORIGIN}';\nexport const PAGES = ${JSON.stringify(PAGES, null, 1)};\n`);
write(`${KEY}.txt`, KEY); // IndexNow の確認用
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${LANGS.flatMap((l) => pages.map((p) => `<url><loc>${url(l, p)}</loc><lastmod>${PAGES[url(l, p).slice(ORIGIN.length)][1]}</lastmod>${LANGS.map((o) => `<xhtml:link rel="alternate" hreflang="${o}" href="${url(o, p)}"/>`).join('')}</url>`)).join('\n')}
</urlset>
`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);
// 検索に出すかどうかは parts.mjs の OPEN だけで決まるように、_headers もここで作る。
write('_headers', `/*
${OPEN ? '' : '  X-Robots-Tag: noindex\n'}  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
/img/*
  Cache-Control: public, max-age=31536000, immutable
/font/*
  Cache-Control: public, max-age=31536000, immutable
`);
console.log('built');

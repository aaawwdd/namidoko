// ページのHTMLを作る。`npm run build` で public/ に、日本語・韓国語（/ko/）・英語（/en/）の3つを書き出す。
import { LANGS, T, lang, to, use } from '../public/js/lang.js';
import { OPEN, ORIGIN, pages, put, read, site, write } from './parts.mjs';
import { about, lost } from './pages/about.mjs';
import beaches from './pages/beach.mjs';
import first from './pages/first.mjs';
import { guide, prep } from './pages/guide.mjs';
import home from './pages/home.mjs';
import list from './pages/list.mjs';
import { book, check, quiz, size } from './pages/play.mjs';

LANGS.forEach((_, i) => {
  use(i);
  for (const make of [home, list, beaches, first, guide, prep, check, size, quiz, book, about, lost]) make();
  put('manifest.webmanifest', JSON.stringify({
    name: site(), short_name: site(), description: T('レベルに合うサーフィンの海を見つける', '내 레벨에 맞는 서핑 바다 찾기', 'Find a surf beach that fits your level'), lang: lang(), start_url: to('/'), display: 'standalone', background_color: '#0E7A9B', theme_color: '#0A506E',
    icons: [192, 512].map((n) => ({ src: `/img/icon-${n}.png`, sizes: `${n}x${n}`, type: 'image/png', purpose: 'any maskable' }))
  }, null, 2));
});
write('css/site.css', read('site.css'));
// 検索エンジンに、どんなページがあるかを知らせる。
const url = (l, p) => `${ORIGIN}${l === 'ja' ? '' : `/${l}`}${p}`;
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${LANGS.flatMap((l) => pages.map((p) => `<url><loc>${url(l, p)}</loc>${LANGS.map((o) => `<xhtml:link rel="alternate" hreflang="${o}" href="${url(o, p)}"/>`).join('')}</url>`)).join('\n')}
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

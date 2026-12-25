// ページのHTMLを作る。`npm run build` で public/ に、日本語・韓国語（/ko/）・英語（/en/）の3つを書き出す。
import { LANGS, T, lang, to, use } from '../public/js/lang.js';
import { put, read, site, write } from './parts.mjs';
import { about, lost } from './pages/about.mjs';
import beaches from './pages/beach.mjs';
import { guide, prep } from './pages/guide.mjs';
import home from './pages/home.mjs';
import list from './pages/list.mjs';
import { book, check, quiz, size } from './pages/play.mjs';

LANGS.forEach((_, i) => {
  use(i);
  for (const make of [home, list, beaches, guide, prep, check, size, quiz, book, about, lost]) make();
  put('manifest.webmanifest', JSON.stringify({
    name: site(), short_name: site(), description: T('レベルに合うサーフィンの海を見つける', '내 레벨에 맞는 서핑 바다 찾기', 'Find a surf beach that fits your level'), lang: lang(), start_url: to('/'), display: 'standalone', background_color: '#0E7A9B', theme_color: '#0A506E',
    icons: [192, 512].map((n) => ({ src: `/img/icon-${n}.png`, sizes: `${n}x${n}`, type: 'image/png', purpose: 'any maskable' }))
  }, null, 2));
});
write('css/site.css', read('site.css'));
console.log('built');

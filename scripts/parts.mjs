// どのページでも使う部品。文は T('日本語', '한국어', 'English') で書く。
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { LEVELS } from '../public/js/beaches.js';
import { L, LANGS, T, lang, to } from '../public/js/lang.js';

export const ORIGIN = 'https://namidoko.tkssbj95.workers.dev'; // ドメインを取ったら、ここを直す。
export const OPEN = true; // 検索に出す。やめるときは false にする
const GOOGLE = 'h9dxIL6CYkyCijYq3JRAWAyu7rNrtxnz6HGQavrhYhY'; // Google Search Console の確認用の文字（google-site-verification の content）
const STATS = '54c776e222ff4ebf8d379d3bcab33662'; // 訪問の数をかぞえる Cloudflare Web Analytics の番号（クッキーなし）
export const site = () => T('ナミドコ', '나미도코', 'Namidoko'); // サイト名を変えるときは、ここと scripts/logo.svg を直す。

const PUBLIC = new URL('../public/', import.meta.url);
export const read = (f) => readFileSync(new URL(f, import.meta.url), 'utf8');
// 画像と書体のURLに中身の印（?v=…）を付ける。差しかえると、見ている人にもすぐ届く。
const marks = {};
const mark = (file) => (marks[file] ??= createHash('sha256').update(readFileSync(new URL(file, PUBLIC))).digest('hex').slice(0, 8));
const stamp = (body) => body.replace(/\/((?:img|font)\/[\w-]+\.(?:webp|png|jpg|woff2))/g, (_, file) => `/${file}?v=${mark(file)}`);
export const write = (path, body) => { const f = new URL(path, PUBLIC); mkdirSync(new URL('.', f), { recursive: true }); writeFileSync(f, stamp(body)); };
export const put = (file, body) => write(to(`/${file}`).slice(1), body); // いまのことばの場所へ

const LOGO = read('logo.svg').trim().replace('role="img" aria-label="ナミドコ"', 'aria-hidden="true"'); // 名前はリンクのほうに付ける
export const px = (n) => Math.round(n * 10) / 10;
export const icon = (d, size = 20) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"></path></svg>`;
export const RIGHT = 'M7.5 4l6 6l-6 6';
export const HEART = '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24"><path d="M12 20.5C5.5 16 3 12.8 3 9.2A4.7 4.7 0 0 1 7.7 4.5C9.5 4.5 11.1 5.4 12 7C12.9 5.4 14.5 4.5 16.3 4.5A4.7 4.7 0 0 1 21 9.2C21 12.8 18.5 16 12 20.5Z"></path></svg>';
export const PIN = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 21C7 15.4 5 12.4 5 9.3A7 7 0 0 1 19 9.3C19 12.4 17 15.4 12 21Z"></path><circle cx="12" cy="9.5" r="2.4"></circle></svg>';
export const SHARE = '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24"><path d="M12 15V4M8 7.5L12 3.5L16 7.5M6 11H5V20H19V11H18"></path></svg>';
const GLOBE = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"></circle><path d="M3.5 12H20.5M12 3C8 7.5 8 16.5 12 21C16 16.5 16 7.5 12 3Z"></path></svg>';
// レベルごとの波。だんだん高くなる。
const WAVES = ['M3 14c4-2.6 7-2.6 10 0s6 2.6 10 0 7-2.6 10 0', 'M3 15c4-6.5 8.5-6.5 12-1s6 3.5 9 0 6-4 9 1', 'M2 17C8 17 9.5 5 19 5c5.5 0 9 3 9 6.5-3-3.5-8-2.5-8 1.2 0 3.3 5 4.3 14 4.3', 'M1.5 18C8 18 7.5 2 20 2c7.5 0 12 5 11 10-3.5-5.5-11-4.5-11 1.5 0 3.5 6 4.5 14.5 4.5'];
export const wave = (i) => `<svg aria-hidden="true" viewBox="0 0 36 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="${WAVES[i]}"></path></svg>`;
const RANGES = ['〜0.5m', '〜1m', '1〜2m', '1.5m〜'], LATIN = ['≤0.5m', '≤1m', '1–2m', '1.5m+'];

export const days = () => `<div class="seg day" style="--n:3" role="group" aria-label="${T('日にち', '날짜', 'Day')}"><i aria-hidden="true"></i>${[T('きょう', '오늘', 'Today'), T('あした', '내일', 'Tomorrow'), T('あさって', '모레', 'In 2 days')].map((d) => `<button type="button" aria-pressed="false">${d}<small></small></button>`).join('')}</div>`;
export const levels = () => `<div class="seg lv" style="--n:4" role="group" aria-label="${T('レベル', '레벨', 'Level')}"><i aria-hidden="true"></i>${LEVELS.map((l, i) => `<button type="button" aria-pressed="false">${wave(i)}${L(l)}<small>${T(RANGES[i], LATIN[i], LATIN[i])}</small></button>`).join('')}</div>`;
export const gauge = () => `<dl class="gauge num"><div><dt>${T('風', '바람', 'Wind')}</dt><dd id="wind">−</dd></div><div><dt>${T('波', '파도', 'Waves')}</dt><dd><span id="wave">−</span><small>m</small></dd></div><div><dt>${T('満潮', '만조', 'High tide')}</dt><dd id="tide">−</dd></div></dl>`;
export const FORECAST = '<link rel="preload" href="/api/forecast" as="fetch" crossorigin>\n';
export const link = (href, t) => `<a href="${href}" rel="noopener">${t}</a>`;

// ---- 上の帯と、ことばの切りかえ
const NAV = () => [['/umi/', T('一覧', '목록', 'Beaches')], ['/guide/', T('ガイド', '가이드', 'Guide')], ['/junbi/', T('準備', '준비', 'Prep')], ['/stamp/', T('スタンプ', '스탬프', 'Stamps')]];
export const bar = (here = '') => `<header class="bar"><a class="home-link" href="${to('/')}" aria-label="${T('ナミドコ トップ', '나미도코 첫 화면', 'Namidoko home')}">${LOGO}</a><nav aria-label="${T('ページ', '페이지', 'Pages')}">${NAV().map(([href, t]) => `<a href="${to(href)}"${href === here ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav></header>`;
const LANG_NAMES = ['日本語', '한국어', 'English'];
let path = '/'; // いま作っているページ（ことばをのぞいた場所）
export const langs = () => `<details class="lang"><summary aria-label="Language: ${T(...LANG_NAMES)}">${GLOBE}<span>${T(...LANG_NAMES)}</span></summary><div>${LANGS.map((l, i) => `<a href="${i ? `/${l}` : ''}${path}" lang="${l}" hreflang="${l}" data-lang="${l}"${l === lang() ? ' aria-current="true"' : ''}>${LANG_NAMES[i]}</a>`).join('')}</div></details>`;
export const head = (t) => `<div class="head"><h1>${t}</h1>${langs()}</div>`;
// えらんだことばを覚える。トップを開いたときだけ、覚えたことばのページへ送る。
const REMEMBER = `(function(){var k='lang',s=null;try{s=localStorage.getItem(k)}catch(e){}if(location.pathname==='/'&&(s==='ko'||s==='en')&&document.referrer.indexOf(location.origin)!==0)location.replace('/'+s+'/'+location.search);document.addEventListener('click',function(e){var a=e.target.closest('[data-lang]');if(a)try{localStorage.setItem(k,a.dataset.lang)}catch(x){}document.querySelectorAll('.lang[open]').forEach(function(d){if(!d.contains(e.target))d.open=false})})})()`;

// 名前の幅（円にそって並べる文字の大きさを決める）
const wide = (s) => [...s].reduce((n, c) => n + (c < '\u0250' ? 0.62 : 1), 0);
// 行った海のスタンプ
export const stampArt = (b) => {
  const name = T(L(b.name), L(b.short), L(b.short).toUpperCase()), size = Math.min(23, Math.round(150 / wide(name)));
  return `<svg viewBox="0 0 200 200" aria-hidden="true"><defs><path id="arc-${b.slug}" d="M33 100A67 67 0 0 1 167 100"></path></defs><circle cx="100" cy="100" r="94" fill="none" stroke="currentColor" stroke-width="6"></circle><circle cx="100" cy="100" r="56" fill="currentColor" fill-opacity=".14" stroke="currentColor" stroke-width="2.5" stroke-dasharray="3 7" stroke-linecap="round"></circle><text font-size="${size}" font-weight="900" fill="currentColor" letter-spacing="${wide(name) > 5 ? 1 : 3}"><textPath href="#arc-${b.slug}" startOffset="50%" text-anchor="middle">${name}</textPath></text><image href="/img/mini-${b.pose}.webp" x="52" y="50" width="96" height="96"></image><text class="when" x="100" y="180" text-anchor="middle" font-size="16" font-weight="700" fill="currentColor"></text></svg>`;
};

const json = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
export const pages = []; // 検索向けの一覧（sitemap.xml）に入れる場所
const page = ({ title, description, tone = '#0C627C', body, attrs = '', script, preload = '', share = 'home', data }) => `<!doctype html>
<html lang="${lang()}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="robots" content="${OPEN && path !== '/404.html' ? 'index,follow,max-image-preview:large' : 'noindex'}">
${GOOGLE ? `<meta name="google-site-verification" content="${GOOGLE}">\n` : ''}<meta name="theme-color" content="${tone}">
<link rel="canonical" href="${ORIGIN}${to(path)}">
${LANGS.map((l, i) => `<link rel="alternate" hreflang="${l}" href="${ORIGIN}${i ? `/${l}` : ''}${path}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${ORIGIN}${path}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${site()}">
<meta property="og:locale" content="${T('ja_JP', 'ko_KR', 'en_US')}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${ORIGIN}${to(path)}">
<meta property="og:image" content="${ORIGIN}/img/share-${share}-${lang()}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
${data ? `${json(data)}\n` : ''}<script>${REMEMBER}</script>
<link rel="manifest" href="${to('/manifest.webmanifest')}">
<link rel="icon" href="/img/icon-192.png">
<link rel="apple-touch-icon" href="/img/icon-192.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Zen+Maru+Gothic:wght@500;700;900&amp;display=swap">
<link rel="stylesheet" href="/css/site.css">
${preload}${script ? `${['lang', 'beaches', 'jma-words', 'rules', 'data'].map((f) => `<link rel="modulepreload" href="/js/${f}.js">`).join('')}
<script type="module" src="/js/${script}.js"></script>
` : ''}${STATS ? `<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token":"${STATS}"}'></script>
` : ''}</head>
<body${attrs}>
${body}
</body>
</html>
`;

// ページを1つ作る。p はことばをのぞいた場所（/umi/ など）。
export const make = (p, build) => { path = p; if (p !== '/404.html' && !pages.includes(p)) pages.push(p); put(`${p.slice(1)}${p.endsWith('/') ? 'index.html' : ''}`, page(build())); };

// ページのHTMLを作る。`npm run build` で public/ に書き出す。
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { AREAS, BEACHES, HAS, LEVELS, REGIONS, TIDES } from '../public/js/beaches.js';

const SITE = 'ナミドコ'; // サイト名を変えるときは、ここと scripts/logo.svg を直す。
const PUBLIC = new URL('../public/', import.meta.url);
const read = (f) => readFileSync(new URL(f, import.meta.url), 'utf8');
// 画像のURLに中身の印（?v=…）を付ける。絵を差しかえると、見ている人にもすぐ届く。
const marks = {};
const mark = (file) => (marks[file] ??= createHash('sha256').update(readFileSync(new URL(`img/${file}`, PUBLIC))).digest('hex').slice(0, 8));
const stamp = (body) => body.replace(/\/img\/([\w-]+\.(?:webp|png))/g, (_, file) => `/img/${file}?v=${mark(file)}`);
const put = (path, body) => { const f = new URL(path, PUBLIC); mkdirSync(new URL('.', f), { recursive: true }); writeFileSync(f, stamp(body)); };
const LOGO = read('logo.svg').trim(), COAST = JSON.parse(read('coast.json'));

const icon = (d, size = 20) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"></path></svg>`;
const RIGHT = 'M7.5 4l6 6l-6 6';
const HEART = '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24"><path d="M12 20.5C5.5 16 3 12.8 3 9.2A4.7 4.7 0 0 1 7.7 4.5C9.5 4.5 11.1 5.4 12 7C12.9 5.4 14.5 4.5 16.3 4.5A4.7 4.7 0 0 1 21 9.2C21 12.8 18.5 16 12 20.5Z"></path></svg>';
const PIN = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 21C7 15.4 5 12.4 5 9.300A7 7 0 0 1 19 9.300C19 12.400 17 15.400 12 21Z"></path><circle cx="12" cy="9.500" r="2.400"></circle></svg>'.replaceAll('00', '');
const SHARE = '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24"><path d="M12 15V4M8 7.5L12 3.5L16 7.5M6 11H5V20H19V11H18"></path></svg>';
// レベルごとの波。だんだん高くなる。
const WAVES = ['M3 14c4-2.6 7-2.6 10 0s6 2.6 10 0 7-2.6 10 0', 'M3 15c4-6.5 8.5-6.5 12-1s6 3.5 9 0 6-4 9 1', 'M2 17C8 17 9.5 5 19 5c5.5 0 9 3 9 6.5-3-3.5-8-2.5-8 1.2 0 3.3 5 4.3 14 4.3', 'M1.5 18C8 18 7.5 2 20 2c7.5 0 12 5 11 10-3.5-5.5-11-4.5-11 1.5 0 3.5 6 4.5 14.5 4.5'];
const wave = (i) => `<svg aria-hidden="true" viewBox="0 0 36 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="${WAVES[i]}"></path></svg>`;
const RANGES = ['〜0.5m', '〜1m', '1〜2m', '1.5m〜'];

const days = `<div class="seg day" style="--n:3" role="group" aria-label="日にち"><i aria-hidden="true"></i>${['きょう', 'あした', 'あさって'].map((d) => `<button type="button" aria-pressed="false">${d}<small></small></button>`).join('')}</div>`;
const levels = `<div class="seg lv" style="--n:4" role="group" aria-label="レベル"><i aria-hidden="true"></i>${LEVELS.map((l, i) => `<button type="button" aria-pressed="false">${wave(i)}${l}<small>${RANGES[i]}</small></button>`).join('')}</div>`;
const gauge = '<dl class="gauge num"><div><dt>風</dt><dd id="wind">−</dd></div><div><dt>波</dt><dd><span id="wave">−</span><small>m</small></dd></div><div><dt>満潮</dt><dd id="tide">−</dd></div></dl>';
const NAV = [['/umi/', '一覧'], ['/guide/', 'ガイド'], ['/junbi/', '準備'], ['/stamp/', 'スタンプ']];
const bar = (here = '') => `<header class="bar"><a class="home-link" href="/" aria-label="${SITE} トップ">${LOGO}</a><nav aria-label="ページ">${NAV.map(([href, t]) => `<a href="${href}"${href === here ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav></header>`;
const FORECAST = '<link rel="preload" href="/api/forecast" as="fetch" crossorigin>\n';

// 行った海のスタンプ。名前は円にそって並べる。
const stampArt = (b) => `<svg viewBox="0 0 200 200" aria-hidden="true"><defs><path id="arc-${b.slug}" d="M33 100A67 67 0 0 1 167 100"></path></defs><circle cx="100" cy="100" r="94" fill="none" stroke="currentColor" stroke-width="6"></circle><circle cx="100" cy="100" r="56" fill="currentColor" fill-opacity=".14" stroke="currentColor" stroke-width="2.500" stroke-dasharray="3 7" stroke-linecap="round"></circle><text font-size="${b.name.length > 5 ? 18 : 22}" font-weight="900" fill="currentColor" letter-spacing="${b.name.length > 5 ? 1 : 3}"><textPath href="#arc-${b.slug}" startOffset="50%" text-anchor="middle">${b.name}</textPath></text><image href="/img/mini-${b.pose}.webp" x="52" y="50" width="96" height="96"></image><text class="when" x="100" y="180" text-anchor="middle" font-size="16" font-weight="700" fill="currentColor"></text></svg>`.replace('2.500', '2.5');

const page = ({ title, description, tone = '#0C627C', body, attrs = '', script, preload = '' }) => `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="${tone}">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="icon" href="/img/icon-192.png">
<link rel="apple-touch-icon" href="/img/icon-192.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Zen+Maru+Gothic:wght@500;700;900&amp;display=swap">
<link rel="stylesheet" href="/css/site.css">
${preload}${script ? `<link rel="modulepreload" href="/js/beaches.js"><link rel="modulepreload" href="/js/rules.js"><link rel="modulepreload" href="/js/data.js">
<script type="module" src="/js/${script}.js"></script>
` : ''}</head>
<body${attrs}>
${body}
</body>
</html>
`;

const link = (href, t) => `<a href="${href}" rel="noopener">${t}</a>`;

// ---- トップ（地図）
const LABELS = { // 地図の名札: 名前、位置（%）、ラッコが立つ側
  ajigaura: ['阿字ヶ浦', 78, 13], oarai: ['大洗', 78, 23], hirai: ['平井', 80, 33], hasaki: ['波崎', 82, 43], katakai: ['片貝', 78, 53], ichinomiya: ['一宮', 78, 63], tsurigasaki: ['釣ヶ崎', 78, 73], onjuku: ['御宿', 78, 83],
  kugenuma: ['鵠沼', 54, 77], tsujido: ['辻堂', 54, 87], shirahama: ['白浜', 34, 82], tatadohama: ['多々戸', 31, 92], shizunami: ['静波', 3, 82, 'r']
};
const spot = ([lat, lon]) => [(lon - COAST.lon[0]) / (COAST.lon[1] - COAST.lon[0]) * COAST.width, (COAST.lat[1] - lat) / (COAST.lat[1] - COAST.lat[0]) * COAST.height];
const px = (n) => Math.round(n * 10) / 10;
const leaders = BEACHES.map((b) => { const [x, y] = spot(b.at), [, lx, ly] = LABELS[b.slug]; return `<path d="M${px(x)} ${px(y)}L${px((lx + 2) / 100 * COAST.width)} ${px(ly / 100 * COAST.height)}"></path>`; }).join('');
const dots = BEACHES.map((b) => { const [x, y] = spot(b.at); return `<circle cx="${px(x)}" cy="${px(y)}" r="9"></circle>`; }).join('');
const prefs = [['茨城', 590, 185], ['千葉', 592, 425], ['東京', 432, 385], ['神奈川', 330, 445], ['静岡', 140, 545]].map(([t, x, y]) => `<text x="${x}" y="${y}">${t}</text>`).join('');
const box = `viewBox="0 0 ${COAST.width} ${COAST.height}" aria-hidden="true"`;
put('index.html', page({
  title: `${SITE}｜きょうの海、どこがいい？`,
  description: '気象庁の予報をもとに、レベルに合うサーフィンの海を地図で見つけるサイト。',
  tone: '#0A506E', script: 'home', preload: FORECAST,
  body: `<div class="home" data-level="2" data-sky="wait">
<section class="chart" aria-label="海の地図">
<picture class="pan"><source media="(max-width:700px)" srcset="/img/sea-m.webp"><img src="/img/sea.webp" alt="" fetchpriority="high"></picture>
<div class="shine" aria-hidden="true"><b></b><b></b></div>
<div class="core">
<svg class="foam" ${box}><defs><path id="coast" d="${COAST.path}"></path></defs><use href="#coast" fill="none" stroke="#fff" stroke-width="30" stroke-linejoin="round"></use></svg>
<svg class="land" ${box}><defs><linearGradient id="sand" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FAF3E5"></stop><stop offset="1" stop-color="#EADCC2"></stop></linearGradient></defs><use href="#coast" fill="url(#sand)" stroke="#fff" stroke-width="8" stroke-linejoin="round" paint-order="stroke"></use><g class="prefs">${prefs}</g></svg>
<div class="gloom" aria-hidden="true"></div>
<svg class="lines" ${box}><g stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85">${leaders}</g><g fill="#D8452E" stroke="#fff" stroke-width="4">${dots}</g></svg>
<img class="nap" src="/img/otter-suya.webp" alt="砂浜のタオルで昼寝するラッコ" loading="lazy">
<div class="stop" role="status"><strong id="stop"></strong><span id="stop-sub"></span></div>
${BEACHES.map((b) => { const [name, x, y, side] = LABELS[b.slug]; return `<button type="button" class="pin${side ? ' right' : ''}" data-beach="${b.slug}" aria-pressed="false" style="left:${x}%;top:${y}%">${name}<i aria-hidden="true"></i></button>`; }).join('\n')}
</div>
<div class="rain" aria-hidden="true"></div>
<div class="over">${bar()}</div>
<div class="trial"><a href="/shindan/">レベル診断</a>試験公開中</div>
</section>
<section class="sheet" aria-label="海をえらぶ">
${days}
${levels}
<div class="pick" aria-live="polite"><div><div class="lead" id="lead">予報を読みこみ中</div><h1 class="name" id="name">海をさがす</h1><div class="why" id="why">気象庁の予報を確かめています。</div></div>
<button type="button" class="next" id="next" aria-label="次の候補を見る" style="visibility:hidden">${icon(RIGHT)}<span id="count"></span></button></div>
${gauge}
<div class="acts"><button type="button" class="go" id="sub" hidden></button><a class="go" id="go" href="/umi/">一覧を見る</a><button type="button" class="heart" id="like" aria-pressed="false" aria-label="お気に入り" hidden>${HEART}</button></div>
<div class="small foot"><span id="source">気象庁の予報</span><a href="/about/">見かた</a></div>
</section>
</div>`
}));

// ---- 一覧
const row = (b) => `<li data-beach="${b.slug}"><a href="/umi/${b.slug}/"><span><strong>${b.name}</strong><em>${b.city}</em></span><span class="tag">−</span></a><button type="button" class="heart">${HEART}</button></li>`;
put('umi/index.html', page({
  title: `海の一覧｜${SITE}`, description: '茨城・千葉・湘南・静岡の海を、一覧からえらぶ。', script: 'list', preload: FORECAST,
  body: `${bar('/umi/')}
<main class="page plain">
<div class="head"><h1>海の一覧</h1></div>
<section class="card first" aria-label="日にちとレベル">
${days}
${levels}
<h2 id="sum" aria-live="polite">予報を読みこみ中</h2>
<p class="small"><span id="source">気象庁の予報</span>・<a href="/about/">見かた</a></p>
</section>
<section class="card"><h2>条件でさがす</h2>
<div class="chips" role="group" aria-label="条件"><button type="button" data-has="fit" aria-pressed="false">合う海だけ</button>${Object.entries(HAS).map(([id, t]) => `<button type="button" data-has="${id}" aria-pressed="false">${t}</button>`).join('')}</div>
<button type="button" class="sort" id="sort" aria-pressed="false">${PIN}いる場所から近い順</button>
<p class="small" id="note" role="status"></p></section>
<p class="none" id="none" hidden>この条件に合う海は、まだありません。</p>
<section class="card" hidden><h2>近い順</h2><ul class="rows" id="near"></ul></section>
<section class="card" id="liked-card" hidden><h2>お気に入り</h2><ul class="rows" id="liked"></ul></section>
<div class="lists">
${REGIONS.map((name) => `<section class="card"><h2>${name}</h2><ul class="rows">${BEACHES.filter((b) => b.region === name).map(row).join('')}</ul></section>`).join('\n')}
</div>
</main>`
}));

// ---- 海のページ。陸と海の絵は、海の向きに合わせて回す。
const land = (facing) => {
  const [dx, dy] = [Math.sin(facing * Math.PI / 180), -Math.cos(facing * Math.PI / 180)];
  const coast = 'M-260 -34C-228 -24 -206 -40 -172 -32C-138 -24 -118 -42 -84 -34C-52 -26 -30 -42 4 -34C40 -25 62 -42 96 -33C130 -24 152 -40 188 -32C216 -26 238 -40 262 -34V-320H-262Z';
  const label = (s, fill, t) => { const k = s * Math.min(132 / Math.max(Math.abs(dx), 0.01), 66 / Math.max(Math.abs(dy), 0.01), 118); return `<text x="${px(160 + dx * k)}" y="${px(96 + dy * k)}" text-anchor="middle" font-size="16" font-weight="700" fill="${fill}">${t}</text>`; };
  return `<g transform="translate(160 90) rotate(${facing - 180})"><path d="${coast}" fill="none" stroke="#fff" stroke-width="14" stroke-linejoin="round" opacity=".5"></path><path d="${coast}" fill="#EFE5D2"></path></g>${label(-1, '#0B2430', '陸')}${label(1, '#fff', '海')}`;
};
const VIEWS = [['50% 30%', '60% 26%'], ['30% 34%', '36% 30%'], ['70% 22%', '72% 18%'], ['50% 8%', '45% 8%'], ['40% 26%', '28% 22%']];
const ARROW = 'M-44 0H34M16 -18L36 0L16 18';
const km = (p, q) => Math.hypot((p[0] - q[0]) * 111, (p[1] - q[1]) * 111 * Math.cos(p[0] * Math.PI / 180));

BEACHES.forEach((b, i) => {
  const [pos, org] = VIEWS[i % VIEWS.length], label = AREAS[b.area].label;
  const near = BEACHES.filter((o) => o !== b).map((o) => [km(b.at, o.at), o]).sort((p, q) => p[0] - q[0]).filter(([d], k) => !k || d < 70).slice(0, 3);
  put(`umi/${b.slug}/index.html`, page({
    title: `${b.name}｜${SITE}`, description: `${b.city}の${b.name}。気象庁の予報と潮の時刻、だれに合う日かを見る。`, tone: b.tone, script: 'beach', preload: FORECAST,
    attrs: ` data-beach="${b.slug}" style="--tone:${b.tone}"`,
    body: `<div class="cover">
<img src="/img/sea-m.webp" alt="空から見た青い海" style="object-position:${pos};transform-origin:${org}">
<div class="in"><img class="word" src="/img/word-${b.pose}.webp" alt=""><img class="otter" src="/img/otter-${b.pose}-s.webp" alt="" width="330" height="330">
<div class="place"><p>${b.city}</p><h1${b.name.length > 5 ? ' class="long"' : ''}>${b.name}</h1><div><button type="button" class="glass" id="like" aria-pressed="false">${HEART}お気に入り</button><button type="button" class="glass" id="went" aria-pressed="false"><span>行った！</span></button><button type="button" class="glass" id="share">${SHARE}<span>共有</span></button></div></div><div class="stamp" id="stamp" hidden>${stampArt(b)}</div></div>
<div class="over">${bar()}</div>
</div>
<main class="page">
<section class="card first" aria-live="polite">
${days}
${gauge}
<ul class="alerts" id="alerts" aria-label="発表中の警報・注意報" hidden></ul>
<dl class="words-jma"><div><dt>風</dt><dd id="wind-jma">−</dd></div><div><dt>波</dt><dd id="wave-jma">−</dd></div></dl>
<a class="how" id="how" href="/nami/" hidden>${wave(2)}<span></span>${icon(RIGHT)}</a>
<p class="small">気象庁の予報・${label}<span id="issued"></span><br>${label}の沿岸全体の予報です。この海の波とは、ちがうことがあります。</p>
</section>
<section class="card">
<h2>だれに合う日？</h2>
<ul class="fits">${LEVELS.map((l, k) => `<li>${wave(k)}${l}<span>−</span></li>`).join('')}</ul>
<p class="small" id="stopped" hidden>気象庁の新しい予報を読みこめていないため、判定を止めています。</p>
</section>
<div class="grid">
<section class="card">
<h2>風と海の向き</h2>
<svg class="pic" role="img" aria-label="${b.name}は${b.facingWord}向きの海" viewBox="0 0 320 180"><rect width="320" height="180" fill="#1287A8"></rect>${land(b.facing)}<g id="arrow" style="display:none" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${ARROW}" stroke="#0B2430" stroke-width="14"></path><path d="${ARROW}" stroke="#fff" stroke-width="7"></path></g></svg>
<p id="wind-text">風の予報を読みこみ中。</p>
</section>
<section class="card">
<h2>潮と明るい時間</h2>
<svg class="pic" id="tide-pic" role="img" aria-label="潮の動き" viewBox="0 0 320 180"></svg>
<p id="tide-none" hidden>潮の時刻を読みこめていません。</p>
<dl class="gauge num" style="grid-template-columns:1fr 1fr"><div><dt>日の出</dt><dd id="sunrise">−</dd></div><div><dt>日の入</dt><dd id="sunset">−</dd></div></dl>
<p class="small">潮は気象庁の潮位表・<span id="station"></span>。日の出と日の入は計算した時刻。</p>
</section>
</div>
<section class="card">
<h2>1週間の潮</h2>
<table class="week num"><thead><tr><th>日</th><th>満潮</th><th>干潮</th><th>潮の差</th></tr></thead><tbody id="week"></tbody></table>
<p class="small">気象庁の潮位表・${TIDES[b.tide]}。差が大きい日ほど、流れも強くなりやすい。</p>
</section>
<div class="grid">
<section class="card">
<h2>この海のこと</h2>
<dl class="about">${b.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
</section>
<section class="card">
<h2>沖へ流されたら</h2>
<ol class="steps3"><li><b>1</b><span>まず落ち着く。まわりの人に大きな声で知らせる。</span></li><li><b>2</b><span>岸へ向かわず、岸と平行に泳ぐ。</span></li><li><b>3</b><span>流れが弱くなったら、岸へ向かう。自信がなければ、浮いて助けを待つ。</span></li></ol>
<p class="sos">海の事故は <strong>118</strong>（海上保安庁）へ。</p>
</section>
</div>
<section class="card">
<h2>近くの海</h2>
<ul class="near">${near.map(([d, o]) => `<li><a href="/umi/${o.slug}/"><strong>${o.name}</strong><span>直線で約${Math.max(1, Math.round(d))}km</span>${icon(RIGHT)}</a></li>`).join('')}</ul>
</section>
<a class="banner" href="/junbi/"><img src="/img/guide-53.webp" alt="" width="112" height="86" loading="lazy"><span><strong>行く前の準備</strong>今月の服装と持ち物</span>${icon(RIGHT, 24)}</a>
<p class="small foot">写真はイメージです。海へ入る前に現地の表示を確認。<br><a href="/about/">出典・見かた</a></p>
</main>`
  }));
});

const tile = (href, img, t, sub) => `<a class="tile" href="${href}"><img src="/img/${img}" alt="" width="560" height="560" loading="lazy"><strong>${t}</strong><span>${sub}</span></a>`;
const TILES = {
  quiz: tile('/quiz/', 'free-think.webp', '海のルールクイズ', '10問でうでだめし'), wave: tile('/nami/', 'free-hello.webp', '波の高さくらべ', '1mってどれくらい？'),
  level: tile('/shindan/', 'free-joy.webp', 'レベル診断', '質問に答えるだけ'), stamp: tile('/stamp/', 'wear-spring.webp', 'スタンプ帳', '行った海をあつめる')
};

// ---- ガイド
const G = [
  ['paddling', 'パドリング', 'うつぶせで、腕で水をかいて進む。', [['まんなかに寝る', '体をボードの中心にそろえる。先が水に沈まない位置に。', 'ボードの中心にうつぶせになるラッコ'], ['胸を起こす', '胸を少し反らして、目線は前へ。', '胸を反らせて前を見るラッコ'], ['長くかく', '片手ずつ前へ伸ばし、体の横まで水をかく。', '片手を前に伸ばして水をかくラッコ']]],
  ['takeoff', 'テイクオフ', '寝た姿勢から、ひと息で立つ。まずは砂浜で練習。', [['手は胸の横', '両手のひらをボードにつく。', '胸の横に両手をつくラッコ'], ['腕を伸ばす', '上体を起こす。下を見ないで、前を見る。', '腕を伸ばして上体を起こすラッコ'], ['前足を出す', '前足を両手のあたりへ引き寄せ、低いまま立つ。', '前足を出して立ち上がるラッコ']]],
  ['stance', '立ち方', '体は横向き、姿勢は低く。', [['足は肩幅より広く', '両足をボードの中心線にのせる。', '足を広げてボードに立つラッコ'], ['ひざを曲げる', '腰を落として、両腕を低く広げる。', 'ひざを曲げて腕を広げるラッコ'], ['進む方を見る', '足元ではなく、行きたい方へ顔を向ける。', '進む方向へ顔を向けるラッコ']]],
  ['falling', '落ち方', '転ぶのは当たり前。安全に落ちる。', [['ボードから離れる', 'お尻から落ちる。頭から飛び込まない。', 'ボードから離れて落ちるラッコ'], ['頭を守る', '水の中では、両腕で頭を包む。', '両腕で頭を守るラッコ'], ['手から上がる', '片手を上に伸ばして浮き、ボードの場所を確かめる。', '片手を上げて水面に出るラッコ']]],
  ['rules', 'ルール', 'みんなで気持ちよく乗るために。', [['1つの波に1人', '波が崩れはじめる場所に、いちばん近い人が優先。', '1匹が波に乗り、もう1匹が待っている'], ['前乗りはしない', 'だれかが乗っている波の、進む先に入らない。', '同じ波に2匹が乗ってぶつかりそうになっている'], ['ボードを放さない', '足にリーシュ（流れ止め）をつけて、人から離れて乗る。', '砂浜でボードを支えるラッコ']]]
];
const NG = `<figcaption>${icon('M4 4l12 12M16 4l-12 12', 16)}しない</figcaption>`;
put('guide/index.html', page({
  title: `はじめてガイド｜${SITE}`, description: 'サーフィンの姿勢、立ち方、落ち方、海のルールをラッコの絵で見る。', script: 'guide',
  body: `${bar('/guide/')}
<main class="page plain">
<div class="head"><h1>はじめてガイド</h1></div>
<div class="seg tabs" style="--n:5" role="tablist" aria-label="ガイドの内容"><i aria-hidden="true"></i>${G.map(([id, name]) => `<button type="button" role="tab" aria-selected="false" aria-controls="${id}">${name}</button>`).join('')}</div>
${G.map(([id, , lead, steps], i) => `<section class="topic" id="${id}" role="tabpanel"${i ? ' hidden' : ''}>
<p>${lead}</p>
<ol class="steps">${steps.map(([h, p, alt], j) => `<li><figure><img src="/img/guide-${i + 1}${j + 1}.webp" alt="${alt}" width="760" height="570"${i ? ' loading="lazy"' : ''}>${i === 4 && j === 1 ? NG : ''}</figure><div><b aria-hidden="true">${j + 1}</b><div><h2>${h}</h2><p>${p}</p></div></div></li>`).join('\n')}</ol>
</section>`).join('\n')}
<button type="button" class="go" id="next">つぎは「テイクオフ」</button>
<p class="small foot">はじめての海は、スクールで習うのがいちばん安全です。海の事故は118（海上保安庁）へ。</p>
<h2 class="more">あそんで覚える</h2>
<div class="tiles">${TILES.quiz}${TILES.wave}${TILES.level}${TILES.stamp}</div>
</main>`
}));

// ---- 準備
const WEAR = {
  semi: { name: 'セミドライ', color: '#123B50', text: '水も風も冷たい季節。ブーツとグローブも用意する。' },
  full: { name: 'フルスーツ', color: '#1C8FAE', text: '長そで・長ズボン。使える時期がいちばん長い。' },
  sea: { name: 'シーガル', color: '#7CC7B4', text: '半そで・長ズボン。水がまだ冷たい時期や、秋に。' },
  spring: { name: 'スプリング', color: '#F2B441', text: '半そで・半ズボン。日焼けとけがも防ぐ。' }
};
const MONTHS = ['semi', 'semi', 'semi', 'full', 'full', 'sea', 'spring', 'spring', 'sea', 'sea', 'full', 'semi'];
const PACK = [['board', 'ボードとリーシュ（流れ止め）'], ['wet', 'ウエットスーツか水着'], ['towel', 'タオルと着替え'], ['drink', '飲み物'], ['sun', '日焼け止め'], ['sandal', 'ビーチサンダル'], ['wax', 'ワックス（すべり止め）'], ['tell', '行き先を家族や友だちに伝えた'], ['alert', '警報・注意報を確かめた']];
const DICT = [['オフショア', '陸から海へ吹く風。波の面が整いやすい。'], ['オンショア', '海から陸へ吹く風。波がくずれやすい。'], ['うねり', '遠くから届く、大きくゆるやかな波。'], ['セット', 'まとまって来る、大きめの波。'], ['アウト', '波がくずれる場所より沖。'], ['インサイド', '波がくずれる場所より岸に近いところ。'], ['ピーク', '波が最初にくずれはじめる場所。'], ['ワイプアウト', '波から落ちること。'], ['リーシュ', 'ボードと足をつなぐひも。'], ['ローカル', 'その海にいつも通う人たち。あいさつを忘れずに。']];
put('junbi/index.html', page({
  title: `行く前の準備｜${SITE}`, description: '月ごとのサーフィンの服装、持ち物チェック、海のことば。', script: 'prep',
  body: `${bar('/junbi/')}
<main class="page plain">
<div class="head"><h1>行く前の準備</h1></div>
<div class="grid">
<section class="card"><h2 id="month">今月の服装</h2>
${Object.entries(WEAR).map(([id, w]) => `<div class="wear" data-wear="${id}" hidden><img src="/img/wear-${id}.webp" alt="${w.name}を着たラッコ" width="560" height="560"><div><strong>${w.name}</strong><p>${w.text}</p></div></div>`).join('\n')}
<div class="months" role="group" aria-label="月">${MONTHS.map((m, i) => `<button type="button" data-wear="${m}" style="--c:${WEAR[m].color}" aria-pressed="false" aria-label="${i + 1}月">${i + 1}</button>`).join('')}</div>
<p class="small">茨城〜静岡の目安です。水温や体感でちがうので、スクールやショップでも確かめてください。</p></section>
<section class="card"><h2>持ち物チェック</h2>
<ul class="check">${PACK.map(([id, t]) => `<li><label><input type="checkbox" name="${id}"><span>${t}</span></label></li>`).join('')}</ul>
<div class="count"><span id="left" aria-live="polite"></span><button type="button" id="clear">チェックを消す</button></div></section>
</div>
<section class="card"><h2>海のことば</h2><dl class="dict">${DICT.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></section>
<a class="banner" href="/guide/"><img src="/img/guide-22.webp" alt="" width="112" height="86" loading="lazy"><span><strong>はじめてガイド</strong>乗り方と落ち方を絵で見る</span>${icon(RIGHT, 24)}</a>
</main>`
}));

// ---- レベル診断
put('shindan/index.html', page({
  title: `レベル診断｜${SITE}`, description: '質問に答えるだけで、自分に合う波の高さがわかる。', script: 'check',
  body: `${bar()}
<main class="page plain text">
<div class="head"><h1>レベル診断</h1></div>
<section class="card play" id="ask" aria-live="polite">
<div class="dots" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
<img class="face" src="/img/free-think.webp" alt="考えるラッコ" width="560" height="560">
<h2 id="q"></h2><p class="small" id="hint"></p>
<div class="acts"><button type="button" class="go" id="yes">できる</button><button type="button" class="go sub" id="no">まだ</button></div>
</section>
<section class="card play" id="result" hidden>
<img class="face" src="/img/free-joy.webp" alt="両手をあげてよろこぶラッコ" width="560" height="560">
<p class="lead">あなたに合うのは</p><h2 class="big-word" id="level" tabindex="-1"></h2>
<div class="reach">${LEVELS.map((_, i) => `<span data-level="${i}">${wave(i)}${['波 0.5メートルまで', '波 1メートルまで', '波 1〜2メートル', '波 1.5〜3メートル'][i]}</span>`).join('')}</div>
<p id="about"></p>
<div class="acts"><a class="go" href="/">地図で海をさがす</a><button type="button" class="go sub" id="again">もう一度</button></div>
<p class="small">目安です。まようときは、下のレベルをえらんでください。</p>
</section>
</main>`
}));

// ---- 波の高さくらべ。1メートルを 48 として描く。
const M = 48, GROUND = 232;
const person = (x, h, body) => `<g transform="translate(${x} ${GROUND})">${body}</g>`;
const ADULT = '<circle cx="0" cy="-75" r="7"></circle><path d="M0 -61V-36" stroke-width="15"></path><path d="M-4 -34V-3M4 -34V-3" stroke-width="6.5"></path><path d="M-9 -61L-13 -38M9 -61L13 -38" stroke-width="5"></path>';
const levelLine = (m) => `<path d="M0 ${GROUND - m * M}H360" stroke="#fff" stroke-width="1.5" stroke-dasharray="2 6" stroke-linecap="round" opacity=".85"></path><text x="352" y="${GROUND - m * M - 5}" text-anchor="end" font-size="12" font-weight="700" fill="#fff">${m}m</text>`;
put('nami/index.html', page({
  title: `波の高さくらべ｜${SITE}`, description: '0.5メートルから3メートルの波を、大人やラッコとくらべて見る。', script: 'wave',
  body: `${bar()}
<main class="page plain text">
<div class="head"><h1>波の高さくらべ</h1></div>
<section class="card">
<div class="scene"><svg viewBox="0 0 360 260" role="img" aria-label="大人とラッコと波の高さをくらべる絵">
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5DB7D6"></stop><stop offset="1" stop-color="#BFE6EF"></stop></linearGradient><linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2BA9C4"></stop><stop offset="1" stop-color="#0B5F80"></stop></linearGradient></defs>
<rect width="360" height="260" fill="url(#sky)"></rect>${[1, 2, 3, 4].map(levelLine).join('')}
<g class="surf"><path d="M330 0C292 0 262 -10 236 -34C206 -62 190 -100 142 -100C104 -100 84 -76 82 -48C92 -66 112 -72 126 -62C146 -48 132 -14 84 -5C56 0 30 0 0 0Z" fill="url(#water)"></path><path d="M126 -62C146 -48 132 -14 84 -5C100 -22 108 -44 126 -62Z" fill="#083F57" opacity=".35"></path><path d="M238 -30C210 -58 190 -88 150 -90M214 -26C196 -44 184 -62 160 -70M190 -14C176 -28 170 -40 156 -48" fill="none" stroke="#9ADDEA" stroke-width="3.5" stroke-linecap="round" opacity=".7"></path><g fill="#fff"><path d="M142 -104C102 -104 78 -80 76 -44C74 -36 86 -34 90 -44C98 -66 114 -74 130 -66C126 -78 134 -84 146 -84C166 -84 182 -76 196 -62C184 -86 168 -104 142 -104Z"></path><circle cx="78" cy="-42" r="9"></circle><circle cx="68" cy="-34" r="6"></circle><circle cx="86" cy="-32" r="6.5"></circle><circle cx="74" cy="-22" r="4"></circle><circle cx="60" cy="-22" r="3"></circle><path d="M0 0C18 -12 32 -4 44 -10C60 -18 72 -4 88 -10C100 -14 108 -4 122 0Z"></path></g></g>
<rect y="${GROUND}" width="360" height="28" fill="#0B5F80"></rect><path d="M0 ${GROUND + 2}C30 ${GROUND - 4} 60 ${GROUND + 8} 90 ${GROUND + 2}S150 ${GROUND - 4} 180 ${GROUND + 2}S240 ${GROUND + 8} 270 ${GROUND + 2}S330 ${GROUND - 4} 360 ${GROUND + 2}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"></path>
<g class="tall"><path d="M150 ${GROUND}H352" stroke="#FFD766" stroke-width="3" stroke-dasharray="8 7" stroke-linecap="round"></path></g>
<g fill="#0B2430" stroke="#0B2430" stroke-linecap="round" stroke-linejoin="round">${person(36, 1.7, ADULT)}</g><image href="/img/free-hello.webp" x="54" y="${GROUND - 51}" width="60" height="60"></image>
<g font-size="12" font-weight="700" text-anchor="middle" fill="#fff"><text x="34" y="253">大人 1.7m</text><text x="92" y="253">ラッコ 1m</text></g>
</svg></div>
<div class="read" aria-live="polite"><strong class="num"><span id="meters"></span><small>メートル</small></strong><div><b id="like"></b><p class="small" id="note"></p></div></div>
<input type="range" id="height" min="0.5" max="3" step="0.5" value="1" aria-label="波の高さ">
<div class="ticks">${[0.5, 1, 1.5, 2, 2.5, 3].map((h) => `<button type="button" data-h="${h}">${h}</button>`).join('')}</div>
</section>
<section class="card"><h2>だれに合う高さ？</h2><ul class="fits">${LEVELS.map((l, k) => `<li>${wave(k)}${l}<span>−</span></li>`).join('')}</ul></section>
<section class="card"><h2>予報より大きい波も来る</h2><p>予報の高さは、大きいほうから3分の1の波をならした値。100の波に1つ（およそ10〜20分に1回）は、約1.5倍の波が来ます。いまの高さなら <strong id="peak"></strong>。黄色い点線がその高さです。</p><p class="small">出典：気象庁ホームページ ${link('https://www.data.jma.go.jp/kaiyou/db/wave/comment/elmknwl.html', '有義波とは')}</p></section>
</main>`
}));

// ---- クイズ
put('quiz/index.html', page({
  title: `海のルールクイズ｜${SITE}`, description: 'サーフィンのルールと海の安全を、10問のクイズで覚える。', script: 'quiz',
  body: `${bar()}
<main class="page plain text">
<div class="head"><h1>海のルールクイズ</h1></div>
<section class="card play" id="play">
<div class="track"><i></i></div><p class="small num" id="no"></p>
<div class="faces"><img class="face" data-face="think" src="/img/free-think.webp" alt="" width="560" height="560"><img class="face" data-face="joy" src="/img/free-joy.webp" alt="" width="560" height="560" hidden></div>
<h2 id="q"></h2>
<div class="options" id="options"></div>
<div class="answer" id="answer" aria-live="polite" hidden><strong id="mark"></strong><p id="why"></p><button type="button" class="go" id="next"></button></div>
</section>
<section class="card play" id="result" hidden>
<img class="face" src="/img/free-joy.webp" alt="両手をあげてよろこぶラッコ" width="560" height="560">
<p class="lead">10問中</p><h2 class="big-word num"><span id="score"></span>問 正解</h2>
<h2 id="title"></h2><p id="about"></p>
<div class="acts"><a class="go" href="/guide/#rules">ルールを絵で見る</a><button type="button" class="go sub" id="again">もう一度</button></div>
</section>
</main>`
}));

// ---- スタンプ帳
put('stamp/index.html', page({
  title: `スタンプ帳｜${SITE}`, description: '行った海のスタンプをあつめる。', script: 'stamp',
  body: `${bar('/stamp/')}
<main class="page plain">
<div class="head"><h1>スタンプ帳</h1></div>
<section class="card count-card"><div><strong class="num"><span id="got">0</span><small> / ${BEACHES.length}</small></strong><b id="rank"></b></div><div class="track"><i></i></div><p class="small" id="hint"></p></section>
<section class="card"><ul class="book">${BEACHES.map((b) => `<li data-beach="${b.slug}" style="--tone:${b.tone}"><a href="/umi/${b.slug}/" aria-label="${b.name}"><span class="stamp">${stampArt(b)}</span></a><button type="button" hidden aria-label="${b.name}のスタンプを消す">消す</button></li>`).join('')}</ul></section>
<p class="small foot">スタンプは、このブラウザーの中だけに残ります。</p>
</main>`
}));

// ---- 出典・見かた
put('about/index.html', page({
  title: `出典・見かた｜${SITE}`, description: '予報の出典と、海をえらぶ決まり。',
  body: `${bar()}
<main class="page plain text">
<div class="head"><h1>出典・見かた</h1></div>
<section class="card"><h2>予報の出典</h2><ul>
<li>風と波：気象庁ホームページ ${link('https://www.jma.go.jp/bosai/forecast/', '天気予報')}</li>
<li>警報・注意報：気象庁ホームページ ${link('https://www.jma.go.jp/bosai/warning/', '気象警報・注意報')}</li>
<li>潮：気象庁ホームページ ${link('https://www.data.jma.go.jp/kaiyou/db/tide/suisan/index.php', '潮位表')}</li>
<li>日の出・日の入：海の位置から計算した時刻です。</li>
</ul><p>予報の内容と対象の地域は変えていません。見やすいように、短くして並べています。このサイトが独自に作った予報はありません。</p></section>
<section class="card"><h2>海をえらぶ決まり</h2><ul>
<li>波の高さの予報が、レベルの範囲に入る日だけ「合う」と出します。はじめては0.5メートルまで、初級は1メートルまで、中級は1〜2メートル、上級は1.5〜3メートル。</li>
<li>はじめてと初級は、風が強い日や注意報の日を見送りにします。</li>
<li>警報が出ている地域の海は、全員を見送りにします。</li>
<li>日が暮れたら、その日はすべて見送りにします。</li>
<li>新しい予報を読みこめないときは、おすすめを止めます。</li>
</ul><p>いまは試験公開中で、この決まりは経験者の確認を受けていません。目安として見てください。</p></section>
<section class="card"><h2>海へ行く前に</h2><ul>
<li>予報は、地域の沿岸全体のものです。その海の波とは、ちがうことがあります。</li>
<li>最新の警報・注意報は、気象庁のページで確かめてください。</li>
<li>現地の旗や看板、ライフセーバーの指示を優先してください。</li>
</ul></section>
<section class="card"><h2>海の情報</h2><p>場所、設備、行き方は、観光案内やサーフィンの情報ページを見てまとめました。変わることがあるので、行く前に公式の案内を確かめてください。</p></section>
<section class="card"><h2>写真と絵</h2><ul>
<li>海の写真：Nattu Adnan（${link('https://unsplash.com/photos/Ai2TRdvI6gM', 'Unsplash')}）。イメージ写真で、紹介している海ではありません。</li>
<li>ラッコの絵とロゴ：${SITE}のオリジナル。文字は Cherry Bomb One（SIL Open Font License）をもとに作りました。</li>
<li>地図の海岸線：Natural Earth（パブリックドメイン）。位置はおおよそです。</li>
</ul></section>
<section class="card"><h2>保存する情報</h2><p>えらんだレベル、お気に入り、スタンプ、持ち物のチェックを、お使いのブラウザーの中だけに保存します。「近い順」で使う位置も、端末の中で計算するだけで、どこにも送りません。</p></section>
</main>`
}));

put('404.html', page({
  title: `ページが見つかりません｜${SITE}`, description: 'ページが見つかりません。',
  body: `${bar()}<main class="page plain text"><div class="head"><h1>この波は、もうない。</h1></div><section class="card"><p>ページが見つかりません。移動したか、なくなったようです。</p></section></main>`
}));
put('css/site.css', read('site.css'));
put('manifest.webmanifest', JSON.stringify({
  name: SITE, short_name: SITE, description: 'レベルに合うサーフィンの海を見つける', lang: 'ja', start_url: '/', display: 'standalone', background_color: '#0E7A9B', theme_color: '#0A506E',
  icons: [192, 512].map((n) => ({ src: `/img/icon-${n}.png`, sizes: `${n}x${n}`, type: 'image/png', purpose: 'any maskable' }))
}, null, 2));
console.log('built');

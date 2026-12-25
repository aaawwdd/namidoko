// ページのHTMLを作る。`npm run build` で public/ に書き出す。
import { mkdirSync, writeFileSync } from 'node:fs';
import { AREAS, BEACHES, LEVELS } from '../public/js/beaches.js';

const SITE = 'ナミドコ'; // サイト名を変えるときは、ここだけ直す。
const PUBLIC = new URL('../public/', import.meta.url);
const put = (path, html) => { const f = new URL(path, PUBLIC); mkdirSync(new URL('.', f), { recursive: true }); writeFileSync(f, html); };

const icon = (d, size = 20) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"></path></svg>`;
const RIGHT = 'M7.5 4l6 6l-6 6', LEFT = 'M12 4l-6 6l6 6';
const back = `<a class="pill back" href="/">${icon(LEFT)}海をえらぶ</a>`;
const days = `<div class="seg day" style="--n:2" role="group" aria-label="日にち"><i aria-hidden="true"></i><button type="button" aria-pressed="false">きょう<small></small></button><button type="button" aria-pressed="false">あした<small></small></button></div>`;

const page = ({ title, description, tone = '#0C627C', body, attrs = '', script, preload = '' }) => `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="${tone}">
<link rel="icon" href="/img/icon.png">
<link rel="apple-touch-icon" href="/img/icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Zen+Kaku+Gothic+New:wght@500;700&amp;family=Zen+Old+Mincho:wght@700;900&amp;display=swap">
<link rel="stylesheet" href="/css/site.css">
${preload}${script ? `<link rel="modulepreload" href="/js/beaches.js"><link rel="modulepreload" href="/js/rules.js"><link rel="modulepreload" href="/js/data.js">
<script type="module" src="/js/${script}.js"></script>
` : ''}</head>
<body${attrs}>
${body}
</body>
</html>
`;

// ---- トップ
const poses = [
  ['puka', 'ボードにあおむけで貝を抱えるラッコ'], ['sui', 'うつぶせでパドリングするラッコ'], ['nori', '両手を広げて波に乗るラッコ'],
  ['gan', 'サングラスをかけて波に乗るラッコ'], ['suya', '砂浜のタオルで昼寝するラッコ']
];
const ranges = ['〜0.5m', '〜1m', '1〜2m', '1.5m〜'];
const words = '<div class="word"></div><div class="word"></div>';
put('index.html', page({
  title: `${SITE}｜きょうの海、どこがいい？`,
  description: '気象庁の予報をもとに、レベルに合うサーフィンの海を見つけるサイト。',
  tone: '#0A506E', script: 'home',
  preload: '<link rel="preload" href="/api/forecast" as="fetch" crossorigin>\n',
  body: `<div class="home" data-scene="nori">
<picture class="pan"><source media="(max-width:700px)" srcset="/img/sea-m.webp"><img src="/img/sea.webp" alt="空から見た青い海と白い波、砂浜" fetchpriority="high"></picture>
<div class="dark" aria-hidden="true"></div>
<div class="shine" aria-hidden="true"><b></b><b></b></div>
<main class="stage">
<div class="layer" aria-hidden="true" style="opacity:.3"><div class="words mid">${words}</div></div>
<div class="layer" aria-hidden="true"><div class="words mid surge">${words}</div></div>
<div class="layer"><div class="hero mid">
${poses.map(([id, alt]) => `<img data-pose="${id}" data-src="/img/otter-${id}.webp" alt="${alt}" hidden>`).join('\n')}
</div></div>
</main>
<header class="top"><div><div class="brand">${SITE}</div><div class="small">試験公開中</div></div><a class="pill" href="/guide/">はじめてガイド</a></header>
<section class="card" aria-label="海をえらぶ">
${days}
<div class="seg lv" style="--n:4" role="group" aria-label="レベル"><i aria-hidden="true"></i>${LEVELS.map((l, i) => `<button type="button" aria-pressed="false">${l}<small>${ranges[i]}</small></button>`).join('')}</div>
<div class="pick" aria-live="polite"><div><div class="lead" id="lead">予報を読みこみ中</div><h1 class="name" id="name">海をさがす</h1><div class="why" id="why">気象庁の予報を確かめています。</div></div>
<button type="button" class="next" id="next" aria-label="次の候補を見る" style="visibility:hidden">${icon(RIGHT)}<span id="count"></span></button></div>
<dl class="facts"><div><dt>風</dt><dd id="wind">−</dd></div><div><dt>波</dt><dd id="wave">−</dd></div><div><dt>満潮</dt><dd id="tide">−</dd></div></dl>
<a class="go" id="go" href="/guide/">はじめてガイドを見る</a>
<div class="small foot"><span id="source">気象庁の予報</span><a href="/about/">出典・見かた</a></div>
</section>
</div>`
}));

// ---- 海のページ
const LAND = {
  180: ['M0 0H320V62C290 72 262 58 230 66C196 74 170 60 136 68C100 76 70 62 38 70C24 73 10 70 0 68Z', [26, 34], [26, 160]],
  135: ['M0 0H236C214 26 196 34 176 52C150 74 128 82 104 106C82 128 54 140 34 160C26 168 18 174 10 180H0Z', [26, 34], [290, 160]],
  90: ['M0 0H104C112 24 98 44 106 66C114 90 100 110 107 134C112 150 106 166 108 180H0Z', [26, 34], [290, 34]]
};
const land = (facing) => {
  const [d, a, b] = LAND[facing], label = ([x, y], fill, t) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="16" font-weight="700" fill="${fill}">${t}</text>`;
  return `<path d="${d}" fill="none" stroke="#fff" stroke-width="12" stroke-linejoin="round" opacity=".55"></path><path d="${d}" fill="#E7DCC8"></path>${label(a, '#0E2630', '陸')}${label(b, '#fff', '海')}`;
};
const VIEW = { kugenuma: ['50% 40%', '60% 32%'], shizunami: ['30% 60%', '40% 52%'], oarai: ['70% 30%', '72% 26%'], tsurigasaki: ['50% 8%', '45% 8%'] };
const ARROW = 'M-44 0H34M16 -18L36 0L16 18';

for (const b of BEACHES) {
  const [pos, org] = VIEW[b.slug], label = AREAS[b.area].label;
  put(`umi/${b.slug}/index.html`, page({
    title: `${b.name}｜${SITE}`, description: `${b.city}の${b.name}。気象庁の予報と潮の時刻、だれに合う日かを見る。`, tone: b.tone, script: 'beach',
    preload: '<link rel="preload" href="/api/forecast" as="fetch" crossorigin>\n',
    attrs: ` data-beach="${b.slug}" style="--tone:${b.tone}"`,
    body: `<header class="cover">
<img src="/img/sea-m.webp" alt="空から見た青い海" style="object-position:${pos};transform-origin:${org}">
<div><img class="otter" src="/img/otter-${b.pose}-s.webp" alt="" width="330" height="330" style="--ot:${['puka', 'sui'].includes(b.pose) ? '-14px' : '-20px'}">
${back}
<div class="place">${b.city}<h1>${b.name}</h1></div></div>
</header>
<main class="page">
<section class="card" aria-live="polite">
${days}
<dl class="big"><div><dt>風</dt><dd id="wind">−</dd></div><div><dt>波</dt><dd id="wave">−</dd></div><div><dt>満潮</dt><dd id="tide">−</dd></div></dl>
<ul class="alerts" id="alerts" aria-label="発表中の警報・注意報" hidden></ul>
<dl class="words-jma"><div><dt>風</dt><dd id="wind-jma">−</dd></div><div><dt>波</dt><dd id="wave-jma">−</dd></div></dl>
<p class="small">気象庁の予報・${label}<span id="issued"></span><br>${label}の沿岸全体の予報です。この海の波とは、ちがうことがあります。</p>
</section>
<section class="card">
<h2>だれに合う日？</h2>
<ul class="fits">${LEVELS.map((l) => `<li>${l}<span>−</span></li>`).join('')}</ul>
<p class="small" id="stopped" hidden>気象庁の新しい予報を読みこめていないため、判定を止めています。</p>
</section>
<div class="grid">
<section class="card">
<h2>風と海の向き</h2>
<svg class="pic" role="img" aria-label="${b.name}は${b.facingWord}向きの海" viewBox="0 0 320 180"><rect width="320" height="180" fill="#1287A8"></rect>${land(b.facing)}<g id="arrow" style="display:none" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${ARROW}" stroke="#0E2630" stroke-width="14"></path><path d="${ARROW}" stroke="#fff" stroke-width="7"></path></g></svg>
<p id="wind-text">風の予報を読みこみ中。</p>
</section>
<section class="card">
<h2>潮の動き</h2>
<svg class="pic" id="tide-pic" role="img" aria-label="潮の動き" viewBox="0 0 320 180"></svg>
<p id="tide-none" hidden>潮の時刻を読みこめていません。</p>
<p class="small">気象庁の潮位表・<span id="station"></span></p>
</section>
</div>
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
<a class="banner" href="/guide/"><img src="/img/guide-22.webp" alt="" width="104" height="84" loading="lazy"><span><strong>はじめてガイド</strong>乗り方と落ち方を絵で見る</span>${icon(RIGHT, 24)}</a>
<p class="small foot">写真はイメージです。海へ入る前に現地の表示を確認。<br><a href="/about/">出典・見かた</a></p>
</main>`
  }));
}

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
  body: `<main class="page plain">
<header class="head">${back}<h1>はじめてガイド</h1></header>
<div class="seg tabs" style="--n:5" role="tablist" aria-label="ガイドの内容"><i aria-hidden="true"></i>${G.map(([id, name]) => `<button type="button" role="tab" aria-selected="false" aria-controls="${id}">${name}</button>`).join('')}</div>
${G.map(([id, , lead, steps], i) => `<section class="topic" id="${id}" role="tabpanel"${i ? ' hidden' : ''}>
<p>${lead}</p>
<ol class="steps">${steps.map(([h, p, alt], j) => `<li><figure><img src="/img/guide-${i + 1}${j + 1}.webp" alt="${alt}" width="760" height="570"${i ? ' loading="lazy"' : ''}>${i === 4 && j === 1 ? NG : ''}</figure><div><b aria-hidden="true">${j + 1}</b><div><h2>${h}</h2><p>${p}</p></div></div></li>`).join('\n')}</ol>
</section>`).join('\n')}
<button type="button" class="go" id="next">つぎは「テイクオフ」</button>
<p class="small foot">はじめての海は、スクールで習うのがいちばん安全です。海の事故は118（海上保安庁）へ。</p>
</main>`
}));

// ---- 出典・見かた
const link = (href, t) => `<a href="${href}" rel="noopener">${t}</a>`;
put('about/index.html', page({
  title: `出典・見かた｜${SITE}`, description: '予報の出典と、海をえらぶ決まり。',
  body: `<main class="page plain text">
<header class="head">${back}<h1>出典・見かた</h1></header>
<section class="card"><h2>予報の出典</h2><ul>
<li>風と波：気象庁ホームページ ${link('https://www.jma.go.jp/bosai/forecast/', '天気予報')}</li>
<li>警報・注意報：気象庁ホームページ ${link('https://www.jma.go.jp/bosai/warning/', '気象警報・注意報')}</li>
<li>潮：気象庁ホームページ ${link('https://www.data.jma.go.jp/kaiyou/db/tide/suisan/index.php', '潮位表')}</li>
</ul><p>予報の内容と対象の地域は変えていません。見やすいように、短くして並べています。このサイトが独自に作った予報はありません。</p></section>
<section class="card"><h2>海をえらぶ決まり</h2><ul>
<li>波の高さの予報が、レベルの範囲に入る日だけ「合う」と出します。はじめては0.5メートルまで、初級は1メートルまで、中級は1〜2メートル、上級は1.5〜3メートル。</li>
<li>はじめてと初級は、風が強い日や注意報の日を見送りにします。</li>
<li>警報が出ている地域の海は、全員を見送りにします。</li>
<li>新しい予報を読みこめないときは、おすすめを止めます。</li>
</ul><p>いまは試験公開中で、この決まりは経験者の確認を受けていません。目安として見てください。</p></section>
<section class="card"><h2>海へ行く前に</h2><ul>
<li>予報は、地域の沿岸全体のものです。その海の波とは、ちがうことがあります。</li>
<li>最新の警報・注意報は、気象庁のページで確かめてください。</li>
<li>現地の旗や看板、ライフセーバーの指示を優先してください。</li>
</ul></section>
<section class="card"><h2>写真と絵</h2><ul>
<li>海の写真：Nattu Adnan（${link('https://unsplash.com/photos/Ai2TRdvI6gM', 'Unsplash')}）。イメージ写真で、紹介している海ではありません。</li>
<li>ラッコの絵：${SITE}のオリジナル。</li>
</ul></section>
<section class="card"><h2>保存する情報</h2><p>えらんだレベルだけを、お使いのブラウザーに保存します。</p></section>
</main>`
}));

put('404.html', page({
  title: `ページが見つかりません｜${SITE}`, description: 'ページが見つかりません。',
  body: `<main class="page plain text"><header class="head">${back}<h1>この波は、もうない。</h1></header><section class="card"><p>ページが見つかりません。移動したか、なくなったようです。</p></section></main>`
}));
console.log('built');

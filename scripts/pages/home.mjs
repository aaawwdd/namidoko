// トップ（地図）。地図は「関東・静岡」と「愛知〜宮崎」の2まい。
import { BEACHES, MAPS } from '../../public/js/beaches.js';
import { L, T, lang, to } from '../../public/js/lang.js';
import { FORECAST, ORIGIN, HEART, RIGHT, bar, days, gauge, icon, langs, levels, make, px, read, site } from '../parts.mjs';

const COASTS = ['coast.json', 'coast-west.json'].map((f) => JSON.parse(read(f)));
const LABELS = { // 地図の名札の位置（%）と、ラッコが立つ側
  ajigaura: [78, 13], oarai: [78, 23], hirai: [80, 33], hasaki: [82, 43], katakai: [78, 53], ichinomiya: [78, 63], tsurigasaki: [78, 73], onjuku: [78, 83],
  kugenuma: [50, 77], tsujido: [50, 87], shirahama: [34, 82], tatadohama: [31, 92], shizunami: [3, 82, 'r'],
  akabane: [74, 52], kounohama: [74, 65], isonoura: [74, 78], komatsu: [74, 91], ikumi: [46, 75], kisakihama: [22, 86], aoshima: [22, 97]
};
const PREFS = [
  [[['茨城', '이바라키', 'Ibaraki'], 625, 290], [['千葉', '지바', 'Chiba'], 592, 425], [['東京', '도쿄', 'Tokyo'], 432, 385], [['神奈川', '가나가와', 'Kanagawa'], 330, 445], [['静岡', '시즈오카', 'Shizuoka'], 140, 545]],
  [[['愛知', '아이치', 'Aichi'], 850, 270], [['大阪', '오사카', 'Osaka'], 650, 335], [['広島', '히로시마', 'Hiroshima'], 250, 330], [['高知', '고치', 'Kochi'], 385, 515], [['宮崎', '미야자키', 'Miyazaki'], 78, 690]]
];

const chart = (k) => {
  const C = COASTS[k], mine = BEACHES.filter((b) => b.map === k), box = `viewBox="0 0 ${C.width} ${C.height}" aria-hidden="true"`;
  const spot = ([lat, lon]) => [(lon - C.lon[0]) / (C.lon[1] - C.lon[0]) * C.width, (C.lat[1] - lat) / (C.lat[1] - C.lat[0]) * C.height];
  const leaders = mine.map((b) => { const [x, y] = spot(b.at), [lx, ly] = LABELS[b.slug]; return `<path d="M${px(x)} ${px(y)}L${px((lx + 2) / 100 * C.width)} ${px(ly / 100 * C.height)}"></path>`; }).join('');
  const dots = mine.map((b) => { const [x, y] = spot(b.at); return `<circle cx="${px(x)}" cy="${px(y)}" r="9"></circle>`; }).join('');
  return `<div class="map" data-map="${k}"${k ? ' inert' : ''}>
<svg class="foam" ${box}><defs><path id="coast${k}" d="${C.path}"></path></defs><use href="#coast${k}" fill="none" stroke="#fff" stroke-width="30" stroke-linejoin="round"></use></svg>
<svg class="land" ${box}><defs><linearGradient id="sand${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FAF3E5"></stop><stop offset="1" stop-color="#EADCC2"></stop></linearGradient></defs><use href="#coast${k}" fill="url(#sand${k})" stroke="#fff" stroke-width="8" stroke-linejoin="round" paint-order="stroke"></use><g class="prefs">${PREFS[k].map(([t, x, y]) => `<text x="${x}" y="${y}">${L(t)}</text>`).join('')}</g></svg>
<div class="gloom" aria-hidden="true"></div>
<svg class="lines" ${box}><g stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85">${leaders}</g><g fill="#D8452E" stroke="#fff" stroke-width="4">${dots}</g></svg>
${mine.map((b) => { const [x, y, side] = LABELS[b.slug]; return `<button type="button" class="pin${side ? ' right' : ''}" data-beach="${b.slug}" aria-pressed="false" style="left:${x}%;top:${y}%">${L(b.short)}<i aria-hidden="true"></i></button>`; }).join('\n')}
</div>`;
};

export default () => make('/', () => ({
  title: T('ナミドコ｜きょう・あしたのサーフィン、どの海がいい？', '나미도코｜오늘·내일 일본 서핑, 어느 바다가 좋을까?', 'Namidoko | Where to surf in Japan today and tomorrow'),
  description: T('気象庁の予報をもとに、レベルに合うサーフィンの海を地図で見つけるサイト。', '일본 기상청 예보를 바탕으로, 내 레벨에 맞는 일본 서핑 바다를 지도에서 찾는 사이트.', 'Find a surf beach in Japan that fits your level, on a map based on Japan Meteorological Agency forecasts.'),
  tone: '#0A506E', script: 'home', data: { '@context': 'https://schema.org', '@type': 'WebSite', name: site(), alternateName: ['ナミドコ', 'Namidoko', '나미도코'], url: ORIGIN + to('/'), inLanguage: lang() }, preload: FORECAST,
  body: `<div class="home" data-level="2" data-sky="wait" data-map="0">
<section class="chart" aria-label="${T('海の地図', '바다 지도', 'Map of beaches')}">
<picture class="pan"><source media="(max-width:700px)" srcset="/img/sea-m.webp"><img src="/img/sea.webp" alt="" fetchpriority="high"></picture>
<div class="shine" aria-hidden="true"><b></b><b></b></div>
<div class="core">
${chart(0)}
${chart(1)}
<img class="nap" src="/img/otter-suya.webp" alt="${T('砂浜のタオルで昼寝するラッコ', '모래사장 수건 위에서 낮잠 자는 해달', 'Otter napping on a beach towel')}" loading="lazy">
<div class="stop" role="status"><strong id="stop"></strong><span id="stop-sub"></span></div>
</div>
<div class="rain" aria-hidden="true"></div>
<div class="over">${bar()}</div>
<div class="trial"><div><a href="${to('/shindan/')}">${T('レベル診断', '레벨 진단', 'Find my level')}</a>${langs()}</div>
<div class="where" role="group" aria-label="${T('地域', '지역', 'Region')}">${MAPS.map((m, i) => `<button type="button" aria-pressed="${!i}">${L(m)}<b hidden></b></button>`).join('')}</div></div>
</section>
<section class="sheet" aria-label="${T('海をえらぶ', '바다 고르기', 'Choose a beach')}">
${days()}
${levels()}
<div class="pick" aria-live="polite"><div><div class="lead" id="lead">${T('予報を読みこみ中', '예보를 불러오는 중', 'Loading forecast')}</div><h1 class="name" id="name">${T('海をさがす', '바다 찾기', 'Find a beach')}</h1><div class="why" id="why">${T('気象庁の予報を確かめています。', '일본 기상청 예보를 확인하고 있어요.', 'Checking the JMA forecast.')}</div></div>
<button type="button" class="next" id="next" aria-label="${T('次の候補を見る', '다음 후보 보기', 'Next beach')}" style="visibility:hidden">${icon(RIGHT)}<span id="count"></span></button></div>
${gauge()}
<div class="acts"><button type="button" class="go" id="sub" hidden></button><a class="go" id="go" href="${to('/umi/')}">${T('一覧を見る', '목록 보기', 'See all beaches')}</a><button type="button" class="heart" id="like" aria-pressed="false" aria-label="${T('お気に入り', '즐겨찾기', 'Favourite')}" hidden>${HEART}</button></div>
<div class="small foot"><span id="source">${T('気象庁の予報', '일본 기상청 예보', 'JMA forecast')}</span><a href="${to('/about/')}">${T('見かた', '보는 법', 'How to read')}</a><span>${T('試験公開中', '시험판', 'Trial')}</span></div>
</section>
</div>`
}));

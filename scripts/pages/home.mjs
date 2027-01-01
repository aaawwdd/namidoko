// トップ（地図）。地図は「関東・静岡」と「愛知〜宮崎」の2まい。
import { BEACHES, MAPS, REGIONS } from '../../public/js/beaches.js';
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

// 地図の下。地域と読みものへの入口
const areas = () => Object.entries(REGIONS).map(([id, r]) => { const mine = BEACHES.filter((b) => b.region === id), b = mine.find((o) => o.levels.includes(0)) ?? mine[0]; return `<li><a href="${to(`/area/${id}/`)}" data-region="${id}" style="--tone:${b.tone}"><strong>${L(r.name)}</strong><span>${T(`${mine.length}つの海`, `바다 ${mine.length}곳`, `${mine.length} beaches`)}</span><em hidden></em><img src="/img/mini-${b.pose}.webp" alt="" width="96" height="96" loading="lazy"></a></li>`; }).join('');
const tile = (href, img, t, sub) => `<a class="tile" href="${to(href)}"><img src="/img/${img}.webp" alt="" width="560" height="420" loading="lazy"><strong>${t}</strong><span>${sub}</span></a>`;
const below = () => `<main class="page below">
<h1>${T('サーフィンの海を地域でさがす', '일본 서핑 바다, 지역으로 찾기', 'Find a surf beach by area')}</h1>
<ul class="areas">${areas()}</ul>
<h2 class="more">${T('はじめる前に読む', '시작하기 전에 읽기', 'Read before you go')}</h2>
<div class="tiles wide">${[
  tile('/hajimekata/', 'tile-22', T('始め方と費用', '시작하는 법과 비용', 'How to start'), T('一人でも、50代からでも', '혼자서도, 50대도', 'Cost, gear and lessons')), tile('/hajimete/', 'tile-33', T('初心者に合う海', '초보에게 맞는 바다', 'Beginner beaches'), T('遠浅、駅から歩ける、スクール', '얕은 바다, 역에서 도보, 강습', 'Shallow, walkable, with schools')),
  tile('/jiki/', 'tile-31', T('時期と水温', '시기와 물 온도', 'Seasons and water'), T('月ごとの服装と台風の早見表', '월별 옷차림과 태풍 표', 'Wetsuits month by month')), tile('/kaze/', 'tile-32', T('風の見かた', '바람 보는 법', 'Reading the wind'), T('風速は何メートルまで？', '풍속은 몇 미터까지?', 'How strong is too strong?')),
  tile('/shio/', 'tile-42', T('潮の見かた', '물때 보는 법', 'Reading the tide'), T('きょうの満潮・干潮つき', '오늘의 만조·간조 시각', 'With today’s tide times')), tile('/tokyo/', 'tile-51', T('東京から行ける海', '도쿄에서 가는 바다', 'Surf near Tokyo'), T('電車で近い順に7つ', '전철로 가까운 순 7곳', '7 beaches by train')),
  tile('/osaka/', 'tile-53', T('大阪から行ける海', '오사카에서 가는 바다', 'Surf near Osaka'), T('磯ノ浦・志摩・四国', '이소노우라·시마·시코쿠', 'Isonoura, Shima, Shikoku')), tile('/guide/', 'tile-21', T('はじめてガイド', '첫 서핑 가이드', 'First-timer guide'), T('立ち方と落ち方を絵で', '서는 법과 떨어지는 법을 그림으로', 'Standing and falling, in pictures'))
].join('')}</div>
<p class="small foot">${T('ナミドコは、気象庁の予報をもとに、はじめての人から上級者まで、レベルに合う日だけをすすめる無料のサイトです。', '나미도코는 일본 기상청 예보를 바탕으로, 처음인 사람부터 상급자까지 레벨에 맞는 날만 추천하는 무료 사이트예요.', 'Namidoko is a free site that uses Japan Meteorological Agency forecasts to suggest only the days that fit your level, from first-timer to advanced.')}</p>
</main>`;

export default () => make('/', () => ({
  title: T('サーフィンの波・風・潮｜きょう・あした、どの海がいい？｜ナミドコ', '일본 서핑 파도·바람·물때｜오늘·내일 어느 바다가 좋을까?｜나미도코', 'Surf in Japan today: waves, wind and tides at 20 beaches | Namidoko'),
  description: T('湘南・千葉・茨城・静岡から関西・宮崎まで、20の海の波・風・潮を無料で。気象庁の予報をもとに、初心者から上級者まで、レベルに合う海を地図で見つける。', '쇼난·지바·이바라키·시즈오카부터 간사이·미야자키까지, 바다 20곳의 파도·바람·물때를 무료로. 일본 기상청 예보를 바탕으로 내 레벨에 맞는 바다를 지도에서 찾아요.', 'Free waves, wind and tides for 20 beaches from Shonan, Chiba and Ibaraki to Kansai and Miyazaki. Find the one that fits your level on a map, based on Japan Meteorological Agency forecasts.'),
  tone: '#0A506E', script: 'home', data: { '@context': 'https://schema.org', '@type': 'WebSite', name: site(), alternateName: ['ナミドコ', 'Namidoko', '나미도코'], url: ORIGIN + to('/'), inLanguage: lang() }, preload: FORECAST,
  body: `<div class="home" data-level="2" data-sky="wait" data-map="0">
<section class="chart" aria-label="${T('海の地図', '바다 지도', 'Map of beaches')}">
<picture class="pan"><source media="(max-width:700px)" srcset="/img/sea-m.webp"><img src="/img/sea.webp" alt="" fetchpriority="high"></picture>
<div class="shine" aria-hidden="true"><b></b><b></b></div>
<div class="core">
${chart(0)}
${chart(1)}
<img class="nap" data-src="/img/otter-suya.webp" alt="${T('砂浜のタオルで昼寝するラッコ', '모래사장 수건 위에서 낮잠 자는 해달', 'Otter napping on a beach towel')}" loading="lazy">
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
<div class="pick" aria-live="polite"><div><div class="lead" id="lead">${T('予報を読みこみ中', '예보를 불러오는 중', 'Loading forecast')}</div><p class="name" id="name">${T('海をさがす', '바다 찾기', 'Find a beach')}</p><div class="why" id="why">${T('気象庁の予報を確かめています。', '일본 기상청 예보를 확인하고 있어요.', 'Checking the JMA forecast.')}</div></div>
<button type="button" class="next" id="next" aria-label="${T('次の候補を見る', '다음 후보 보기', 'Next beach')}" style="visibility:hidden">${icon(RIGHT)}<span id="count"></span></button></div>
${gauge()}
<div class="acts"><button type="button" class="go" id="sub" hidden></button><a class="go" id="go" href="${to('/umi/')}">${T('一覧を見る', '목록 보기', 'See all beaches')}</a><button type="button" class="heart" id="like" aria-pressed="false" aria-label="${T('お気に入り', '즐겨찾기', 'Favourite')}" hidden>${HEART}</button></div>
<div class="small foot"><span id="source">${T('気象庁の予報', '일본 기상청 예보', 'JMA forecast')}</span><a href="${to('/about/')}">${T('見かた', '보는 법', 'How to read')}</a><span>${T('試験公開中', '시험판', 'Trial')}</span></div>
</section>
</div>
${below()}`
}));

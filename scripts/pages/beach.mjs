// 海ごとのページ。陸と海の絵は、海の向きに合わせて回す。
import { AREAS, BEACHES, BOTTOM, HAS, LEVELS, REGIONS, TIDES } from '../../public/js/beaches.js';
import { dirName, dirWord } from '../../public/js/jma-words.js';
import { L, T, fit, lang, to } from '../../public/js/lang.js';
import { FORECAST, ORIGIN, HEART, RIGHT, SHARE, bar, crumbs, days, faq, gauge, go, icon, langs, make, px, site, stampArt, wave } from '../parts.mjs';
import { SEA, josa, offshoreWind, period } from '../facts.mjs';

const land = (facing) => {
  const [dx, dy] = [Math.sin(facing * Math.PI / 180), -Math.cos(facing * Math.PI / 180)];
  const coast = 'M-260 -34C-228 -24 -206 -40 -172 -32C-138 -24 -118 -42 -84 -34C-52 -26 -30 -42 4 -34C40 -25 62 -42 96 -33C130 -24 152 -40 188 -32C216 -26 238 -40 262 -34V-320H-262Z';
  const label = (s, fill, t) => { const k = s * Math.min(132 / Math.max(Math.abs(dx), 0.01), 66 / Math.max(Math.abs(dy), 0.01), 118); return `<text x="${px(160 + dx * k)}" y="${px(96 + dy * k)}" text-anchor="middle" font-size="16" font-weight="700" fill="${fill}">${t}</text>`; };
  return `<g transform="translate(160 90) rotate(${facing - 180})"><path d="${coast}" fill="none" stroke="#fff" stroke-width="14" stroke-linejoin="round" opacity=".5"></path><path d="${coast}" fill="#EFE5D2"></path></g>${label(-1, '#0B2430', T('陸', '육지', 'Land'))}${label(1, '#fff', T('海', '바다', 'Sea'))}`;
};
const VIEWS = [['50% 30%', '60% 26%'], ['30% 34%', '36% 30%'], ['70% 22%', '72% 18%'], ['50% 8%', '45% 8%'], ['40% 26%', '28% 22%']];
const ARROW = 'M-44 0H34M16 -18L36 0L16 18';
const km = (p, q) => Math.hypot((p[0] - q[0]) * 111, (p[1] - q[1]) * 111 * Math.cos(p[0] * Math.PI / 180));

// だれに合う海か: 「はじめて〜中級」
const who = (levels) => { const a = levels.map((i) => L(LEVELS[i])); return a.length === 1 ? a[0] : a.length === 2 ? a.join(T('・', '·', ' & ')) : `${a[0]}${T('〜', '~', ' to ')}${a.at(-1)}`; };
const gear = (b) => (b.gear ? L(b.gear) : b.has.filter((h) => ['park', 'toilet', 'shower'].includes(h)).map((h) => L(HAS[h])).join(T('、', ', ', ', ')).replace(/, [A-Z]/g, (s) => s.toLowerCase()));
const facts = (b) => [
  [T('海の底', '바다 바닥', 'Bottom'), L(BOTTOM[b.bottom])], [T('海の向き', '바다 방향', 'Faces'), T(b.side, `${dirName(b.side)}쪽`, dirWord(b.side).replace(/^./, (c) => c.toUpperCase()))], [T('合う人', '맞는 레벨', 'Good for'), who(b.levels)],
  [T('行き方', '가는 법', 'Access'), L(b.access)], [T('設備', '시설', 'Facilities'), gear(b)], [T('スクール', '강습', 'Lessons'), b.has.includes('school') && T('あり', '있음', 'Available')], [T('注意', '주의', 'Note'), b.note && L(b.note)]
].filter(([, v]) => v);

const questions = (b, name, near) => {
  const sea = SEA[b.region], low = Math.min(...b.levels), easy = [...near.map(([, o]) => o), ...BEACHES].find((o) => o !== b && o.levels.includes(0)), cold = period(sea.u20), linked = go(`/umi/${easy.slug}/`, L(easy.name));
  return [
    [T(`${name}は、初心者でもできる？`, `${name}, 초보도 할 수 있어요?`, `Is ${name} good for beginners?`), low === 0
      ? T(`はじめての人にも合う海です。${b.has.includes('shallow') ? '遠浅の砂浜で、' : ''}${b.has.includes('school') ? 'スクールもあります。' : b.has.includes('shallow') ? '足のつく所で練習しやすい。' : ''}波の予報が0.5メートルまでで、注意報のない日をえらんでください。`, `처음인 사람에게도 맞는 바다예요. ${b.has.includes('shallow') ? '얕고 완만한 모래 해변이에요. ' : ''}${b.has.includes('school') ? '강습도 있어요. ' : ''}파도 예보가 0.5미터까지이고 주의보가 없는 날을 고르세요.`, `Yes, it suits first-timers. ${b.has.includes('shallow') ? 'The beach is shallow and sandy. ' : ''}${b.has.includes('school') ? 'Lessons are available. ' : ''}Pick a day with waves forecast up to 0.5 m and no advisory.`)
      : low === 1 ? T(`はじめての1回には、すすめていません。波の予報が1メートルまでの日に、初級の人からどうぞ。はじめてなら、${linked}が合います。`, `첫 서핑에는 추천하지 않아요. 파도 예보가 1미터까지인 날에, 초급부터 가세요. 처음이라면 ${josa(linked, '이', '가')} 맞아요.`, `Not for your very first surf. Come once you are a beginner with some practice, on days up to 1 m. For a first time, try ${linked}.`)
        : T(`中級からの海です。上手な人が集まります。はじめてなら、${linked}が合います。`, `중급부터 맞는 바다예요. 실력자가 모이는 곳이에요. 처음이라면 ${josa(linked, '이', '가')} 맞아요.`, `No, it suits intermediate surfers and up. For a first time, try ${linked}.`)],
    [T('オフショアになるのは、どの風？', '오프쇼어가 되는 바람은?', 'Which wind is offshore here?'), T(`${offshoreWind(b)}です。${b.side}を向いた海なので、陸から海へ吹き、波の面が整いやすくなります。強い日は沖へ流されやすいので注意。くわしくは${go('/kaze/', '風の見かた')}へ。`, `${offshoreWind(b)}이에요. ${dirName(b.side)}쪽을 보는 바다라서 육지에서 바다로 불고, 파도 면이 깔끔해지기 쉬워요. 센 날은 먼바다로 떠내려가기 쉬우니 주의하세요. 자세한 건 ${go('/kaze/', '바람 보는 법')}에서.`, `${offshoreWind(b).replace(/^./, (c) => c.toUpperCase())}. The beach faces ${dirWord(b.side)}, so it blows from land to sea and tends to clean up the waves. Strong offshore wind can carry you out. See ${go('/kaze/', 'reading the wind')}.`)],
    [T('水温は？ 何を着る？', '물 온도는? 무엇을 입어요?', 'How cold is the water?'), T(`${L(sea.name)}の水温は、${cold}ごろに20度を下回ります。その時期は、フルスーツやセミドライが目安。月ごとの服装は${go('/jiki/', '時期と水温')}へ。`, `${L(sea.name)}의 물 온도는 ${cold} 무렵에 20도 아래로 내려가요. 그때는 풀슈트나 세미드라이가 기준이에요. 월별 옷차림은 ${go('/jiki/', '시기와 물 온도')}에서.`, `In ${L(sea.name)} the water is below 20°C from about ${cold}. Expect to need a full or semi-dry suit then. See ${go('/jiki/', 'seasons and water')}.`)],
    b.note && [T('サーフィンができない時期や場所は？', '주의할 시기나 장소는?', 'Any restrictions or hazards?'), `${L(b.note)}${T('。現地の看板と、自治体の案内も確かめてください。', '. 현지 안내판과 지자체 안내도 확인하세요.', '. Check local signs and the city website too.')}`]
  ];
};

export default () => BEACHES.forEach((b, i) => {
  const [pos, org] = VIEWS[i % VIEWS.length], label = L(AREAS[b.area].label), name = L(b.name), city = L(b.city);
  const near = BEACHES.filter((o) => o !== b).map((o) => [km(b.at, o.at), o]).sort((p, q) => p[0] - q[0]).filter(([d], k) => !k || d < 70).slice(0, 3);
  make(`/umi/${b.slug}/`, () => ({
    title: T(`${name}のサーフィン｜きょうの波・風・潮と、合うレベル｜${site()}`, `${name} 서핑｜오늘 파도·바람·물때와 맞는 레벨｜${site()}`, `Surfing at ${name}: today’s waves, wind and tides｜${site()}`),
    description: T(`${city}の${name}。${L(b.lead)}合う人は${who(b.levels)}。きょうとあしたの波と風（気象庁の予報）、1週間の潮、行き方と設備。`, `${city} ${name}. ${L(b.lead)} 맞는 레벨은 ${who(b.levels)}. 오늘과 내일의 파도와 바람(일본 기상청 예보), 1주일 물때, 가는 법과 시설.`, `${name} in ${city}. ${L(b.lead)} Good for ${who(b.levels)}. Waves and wind for today and tomorrow (JMA forecast), tides for the week, access and facilities.`),
    share: b.slug, data: { '@context': 'https://schema.org', '@graph': [
      { '@type': 'Beach', name, description: L(b.lead), url: `${ORIGIN}${to(`/umi/${b.slug}/`)}`, address: { '@type': 'PostalAddress', addressCountry: 'JP', addressLocality: city }, geo: { '@type': 'GeoCoordinates', latitude: b.at[0], longitude: b.at[1] } },
      crumbs([T('海の一覧', '바다 목록', 'All beaches'), '/umi/'], [L(REGIONS[b.region].name), `/area/${b.region}/`], [name, `/umi/${b.slug}/`])] }, tone: b.tone, script: 'beach', preload: FORECAST,
    attrs: ` data-beach="${b.slug}" style="--tone:${b.tone}"`,
    body: `<div class="cover">
<img src="/img/sea-m.webp" alt="${T('空から見た青い海', '하늘에서 본 푸른 바다', 'Blue sea from above')}" fetchpriority="high" style="object-position:${pos};transform-origin:${org}">
<div class="in"><img class="word" src="/img/word-${b.pose}.webp" alt=""><img class="otter" src="/img/otter-${b.pose}-s.webp" alt="" width="330" height="330">
<div class="place"><p>${city}</p><h1 class="${fit(name)}">${name}</h1><div><button type="button" class="glass" id="like" aria-pressed="false">${HEART}${T('お気に入り', '즐겨찾기', 'Save')}</button><button type="button" class="glass" id="went" aria-pressed="false"><span>${T('行った！', '다녀왔어요!', 'I went!')}</span></button><button type="button" class="glass" id="share">${SHARE}<span>${T('共有', '공유', 'Share')}</span></button></div></div><div class="stamp" id="stamp" hidden>${stampArt(b)}</div>${langs()}</div>
<div class="over">${bar()}</div>
</div>
<main class="page">
<section class="card first" aria-live="polite">
${days()}
${gauge()}
<ul class="alerts" id="alerts" aria-label="${T('発表中の警報・注意報', '발표 중인 경보·주의보', 'Warnings and advisories in effect')}" hidden></ul>
<dl class="words-jma"><div><dt>${T('風', '바람', 'Wind')}</dt><dd id="wind-jma">−</dd></div><div><dt>${T('波', '파도', 'Waves')}</dt><dd id="wave-jma">−</dd></div></dl>
<a class="how" id="how" href="${to('/nami/')}" hidden>${wave(2)}<span></span>${icon(RIGHT)}</a>
<p class="small">${T('気象庁の予報', '일본 기상청 예보', 'JMA forecast')}・${label}<span id="issued"></span><br>${T(`${label}の沿岸全体の予報です。この海の波とは、ちがうことがあります。`, `${label} 연안 전체의 예보예요. 이 바다의 실제 파도와 다를 수 있어요.`, 'This covers the whole coast of that area. Waves at this beach can differ.')}${lang() === 'ja' ? '' : `<br>${T('', '예보 문장은 이 사이트가 번역한 것입니다. 원문을 함께 보여 드려요.', 'Forecast wording is translated by this site; the Japanese original is shown below it.')}`}</p>
</section>
<section class="card">
<h2>${T('だれに合う日？', '누구에게 맞는 날?', 'Who is it good for?')}</h2>
<ul class="fits">${LEVELS.map((l, k) => `<li>${wave(k)}${L(l)}<span>−</span></li>`).join('')}</ul>
<p class="small" id="stopped" hidden>${T('気象庁の新しい予報を読みこめていないため、判定を止めています。', '새 예보를 불러오지 못해 판정을 멈췄어요.', 'We could not load a fresh forecast, so ratings are paused.')}</p>
</section>
<div class="grid">
<section class="card">
<h2>${T('風と海の向き', '바람과 바다 방향', 'Wind and coast')}</h2>
<svg class="pic" role="img" aria-label="${T(`${name}は${b.side}向きの海`, `${name}: ${dirName(b.side)}쪽을 보는 바다`, `${name} faces ${dirWord(b.side)}`)}" viewBox="0 0 320 180"><rect width="320" height="180" fill="#1287A8"></rect>${land(b.facing)}<g id="arrow" style="display:none" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${ARROW}" stroke="#0B2430" stroke-width="14"></path><path d="${ARROW}" stroke="#fff" stroke-width="7"></path></g></svg>
<p id="wind-text">${T('風の予報を読みこみ中。', '바람 예보를 불러오는 중.', 'Loading wind forecast.')}</p>
</section>
<section class="card">
<h2>${T('潮と明るい時間', '물때와 밝은 시간', 'Tides and daylight')}</h2>
<svg class="pic" id="tide-pic" role="img" aria-label="${T('潮の動き', '물때 그래프', 'Tide chart')}" viewBox="0 0 320 180"></svg>
<p id="tide-none" hidden>${T('潮の時刻を読みこめていません。', '물때를 불러오지 못했어요.', 'Tide times could not be loaded.')}</p>
<dl class="gauge num" style="grid-template-columns:1fr 1fr"><div><dt>${T('日の出', '일출', 'Sunrise')}</dt><dd id="sunrise">−</dd></div><div><dt>${T('日の入', '일몰', 'Sunset')}</dt><dd id="sunset">−</dd></div></dl>
<p class="small">${T(`潮は気象庁の潮位表・${L(TIDES[b.tide])}。日の出と日の入は計算した時刻。`, `물때는 일본 기상청 조위표(${L(TIDES[b.tide])}). 일출과 일몰은 계산한 시각이에요.`, `Tides: JMA tide table, ${L(TIDES[b.tide])}. Sunrise and sunset are calculated. All times are Japan time.`)}</p>
</section>
</div>
<section class="card">
<h2>${T('1週間の潮', '1주일 물때', 'Tides this week')}</h2>
<table class="week num"><thead><tr><th>${T('日', '날짜', 'Day')}</th><th>${T('満潮', '만조', 'High')}</th><th>${T('干潮', '간조', 'Low')}</th><th>${T('潮の差', '물 높이 차', 'Range')}</th></tr></thead><tbody id="week"></tbody></table>
<p class="small">${T('差が大きい日ほど、流れも強くなりやすい。', '차이가 큰 날일수록 물살도 세지기 쉬워요.', 'The bigger the range, the stronger currents tend to be.')}</p>
</section>
<div class="grid">
<section class="card">
<h2>${T('この海のこと', '이 바다 정보', 'About this beach')}</h2>
<dl class="about">${facts(b).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
</section>
<section class="card">
<h2>${T('沖へ流されたら', '먼바다로 떠내려가면', 'If you are carried out')}</h2>
<ol class="steps3">${[T('まず落ち着く。まわりの人に大きな声で知らせる。', '먼저 침착하게. 주변 사람에게 큰 소리로 알리세요.', 'Stay calm and call out loudly to people nearby.'), T('岸へ向かわず、岸と平行に泳ぐ。', '해변 쪽으로 가지 말고, 해변과 나란히 헤엄치세요.', 'Do not head for shore. Swim parallel to it.'), T('流れが弱くなったら、岸へ向かう。自信がなければ、浮いて助けを待つ。', '물살이 약해지면 해변으로. 자신 없으면 떠서 도움을 기다리세요.', 'Once the current weakens, head in. If unsure, float and wait for help.')].map((t, k) => `<li><b>${k + 1}</b><span>${t}</span></li>`).join('')}</ol>
<p class="sos">${T('海の事故は <strong>118</strong>（海上保安庁）へ。', '바다 사고는 <strong>118</strong>(일본 해상보안청)로 전화하세요.', 'Emergencies at sea: call <strong>118</strong> (Japan Coast Guard).')}</p>
</section>
</div>
${faq(questions(b, name, near))}
<section class="card">
<h2>${T('近くの海', '가까운 바다', 'Nearby beaches')}</h2>
<ul class="near">${near.map(([d, o]) => { const n = Math.max(1, Math.round(d)); return `<li><a href="${to(`/umi/${o.slug}/`)}"><strong>${L(o.name)}</strong><span>${T(`直線で約${n}km`, `직선 약 ${n}km`, `about ${n} km away`)}</span>${icon(RIGHT)}</a></li>`; }).join('')}<li><a href="${to(`/area/${b.region}/`)}"><strong>${T(`${L(REGIONS[b.region].name)}の海をくらべる`, `${L(REGIONS[b.region].name)} 바다 비교하기`, `Compare beaches in ${L(REGIONS[b.region].name)}`)}</strong>${icon(RIGHT)}</a></li></ul>
</section>
<a class="banner" href="${to('/junbi/')}"><img src="/img/tile-53.webp" alt="" width="112" height="86" loading="lazy"><span><strong>${T('行く前の準備', '가기 전 준비', 'Before you go')}</strong>${T('今月の服装と持ち物', '이번 달 옷차림과 준비물', 'What to wear and bring this month')}</span>${icon(RIGHT, 24)}</a>
<p class="small foot">${T('写真はイメージです。海へ入る前に現地の表示を確認。', '사진은 이미지예요. 바다에 들어가기 전에 현지 안내를 확인하세요.', 'Photos are illustrative. Check local signs before entering the water.')}<br><a href="${to('/about/')}">${T('出典・見かた', '출처·보는 법', 'Sources and how to read')}</a></p>
</main>`
  }));
});

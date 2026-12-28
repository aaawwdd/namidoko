// 海ごとのページ。陸と海の絵は、海の向きに合わせて回す。
import { AREAS, BEACHES, BOTTOM, HAS, LEVELS, TIDES } from '../../public/js/beaches.js';
import { dirName, dirWord } from '../../public/js/jma-words.js';
import { L, T, fit, lang, to } from '../../public/js/lang.js';
import { FORECAST, ORIGIN, HEART, RIGHT, SHARE, bar, days, gauge, icon, langs, make, px, site, stampArt, wave } from '../parts.mjs';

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

export default () => BEACHES.forEach((b, i) => {
  const [pos, org] = VIEWS[i % VIEWS.length], label = L(AREAS[b.area].label), name = L(b.name), city = L(b.city);
  const near = BEACHES.filter((o) => o !== b).map((o) => [km(b.at, o.at), o]).sort((p, q) => p[0] - q[0]).filter(([d], k) => !k || d < 70).slice(0, 3);
  make(`/umi/${b.slug}/`, () => ({
    title: T(`${name}のサーフィン｜波・風・潮と合うレベル｜${site()}`, `${name} 서핑｜오늘 파도·바람·물때와 맞는 레벨｜${site()}`, `Surfing at ${name}: waves, wind and tides｜${site()}`),
    description: T(`${city}の${name}。${L(b.lead)}合う人は${who(b.levels)}。きょうとあしたの波と風（気象庁の予報）、1週間の潮、行き方と設備。`, `${city} ${name}. ${L(b.lead)} 맞는 레벨은 ${who(b.levels)}. 오늘과 내일의 파도와 바람(일본 기상청 예보), 1주일 물때, 가는 법과 시설.`, `${name} in ${city}. ${L(b.lead)} Good for ${who(b.levels)}. Waves and wind for today and tomorrow (JMA forecast), tides for the week, access and facilities.`),
    share: b.slug, data: { '@context': 'https://schema.org', '@graph': [
      { '@type': 'Beach', name, description: L(b.lead), url: `${ORIGIN}${to(`/umi/${b.slug}/`)}`, address: { '@type': 'PostalAddress', addressCountry: 'JP', addressLocality: city }, geo: { '@type': 'GeoCoordinates', latitude: b.at[0], longitude: b.at[1] } },
      { '@type': 'BreadcrumbList', itemListElement: [[site(), '/'], [T('海の一覧', '바다 목록', 'All beaches'), '/umi/'], [name, `/umi/${b.slug}/`]].map(([n, p], k) => ({ '@type': 'ListItem', position: k + 1, name: n, item: ORIGIN + to(p) })) }] }, tone: b.tone, script: 'beach', preload: FORECAST,
    attrs: ` data-beach="${b.slug}" style="--tone:${b.tone}"`,
    body: `<div class="cover">
<img src="/img/sea-m.webp" alt="${T('空から見た青い海', '하늘에서 본 푸른 바다', 'Blue sea from above')}" style="object-position:${pos};transform-origin:${org}">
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
<section class="card">
<h2>${T('近くの海', '가까운 바다', 'Nearby beaches')}</h2>
<ul class="near">${near.map(([d, o]) => { const n = Math.max(1, Math.round(d)); return `<li><a href="${to(`/umi/${o.slug}/`)}"><strong>${L(o.name)}</strong><span>${T(`直線で約${n}km`, `직선 약 ${n}km`, `about ${n} km away`)}</span>${icon(RIGHT)}</a></li>`; }).join('')}</ul>
</section>
<a class="banner" href="${to('/junbi/')}"><img src="/img/guide-53.webp" alt="" width="112" height="86" loading="lazy"><span><strong>${T('行く前の準備', '가기 전 준비', 'Before you go')}</strong>${T('今月の服装と持ち物', '이번 달 옷차림과 준비물', 'What to wear and bring this month')}</span>${icon(RIGHT, 24)}</a>
<p class="small foot">${T('写真はイメージです。海へ入る前に現地の表示を確認。', '사진은 이미지예요. 바다에 들어가기 전에 현지 안내를 확인하세요.', 'Photos are illustrative. Check local signs before entering the water.')}<br><a href="${to('/about/')}">${T('出典・見かた', '출처·보는 법', 'Sources and how to read')}</a></p>
</main>`
  }));
});

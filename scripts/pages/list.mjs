// 海の一覧
import { BEACHES, HAS, REGIONS } from '../../public/js/beaches.js';
import { L, T, to } from '../../public/js/lang.js';
import { FORECAST, HEART, PIN, RIGHT, bar, days, head, icon, levels, make, site } from '../parts.mjs';

const row = (b) => `<li data-beach="${b.slug}"><a href="${to(`/umi/${b.slug}/`)}"><span><strong>${L(b.name)}</strong><em>${L(b.city)}</em></span><span class="tag">−</span></a><button type="button" class="heart">${HEART}</button></li>`;
const chip = (id, t) => `<button type="button" data-has="${id}" aria-pressed="false">${t}</button>`;

export default () => make('/umi/', () => ({
  title: `${T('サーフィンの海一覧（茨城〜宮崎）', '일본 서핑 바다 목록 (이바라키~미야자키)', 'Surf beaches in Japan, Ibaraki to Miyazaki')}｜${site()}`, description: T(`茨城・千葉・湘南・静岡から宮崎まで、サーフィンの海${BEACHES.length}か所。きょうとあしたの波と風、駅から歩ける・シャワー・スクールの条件でさがせる。`, `이바라키·지바·쇼난·시즈오카부터 미야자키까지 일본 서핑 바다 ${BEACHES.length}곳. 오늘과 내일의 파도와 바람, 역에서 도보·샤워·강습 조건으로 찾기.`, `${BEACHES.length} surf beaches from Ibaraki, Chiba and Shonan to Miyazaki. Compare waves and wind for today and tomorrow, and filter by station access, showers and surf schools.`), script: 'list', preload: FORECAST,
  body: `${bar('/umi/')}
<main class="page plain">
${head(T('海の一覧', '바다 목록', 'All beaches'))}
<section class="card first" aria-label="${T('日にちとレベル', '날짜와 레벨', 'Day and level')}">
${days()}
${levels()}
<h2 id="sum" aria-live="polite">${T('予報を読みこみ中', '예보를 불러오는 중', 'Loading forecast')}</h2>
<p class="small"><span id="source">${T('気象庁の予報', '일본 기상청 예보', 'JMA forecast')}</span>・<a href="${to('/about/')}">${T('見かた', '보는 법', 'How to read')}</a></p>
</section>
<section class="card"><h2>${T('条件でさがす', '조건으로 찾기', 'Filter')}</h2>
<div class="chips" role="group" aria-label="${T('条件', '조건', 'Filters')}">${chip('fit', T('合う海だけ', '맞는 바다만', 'Good for me'))}${Object.entries(HAS).map(([id, t]) => chip(id, L(t))).join('')}</div>
<button type="button" class="sort" id="sort" aria-pressed="false">${PIN}${T('いる場所から近い順', '내 위치에서 가까운 순', 'Nearest to me first')}</button>
<p class="small" id="note" role="status"></p></section>
<p class="none" id="none" hidden>${T('この条件に合う海は、まだありません。', '이 조건에 맞는 바다는 아직 없어요.', 'No beach matches these filters yet.')}</p>
<section class="card" hidden><h2>${T('近い順', '가까운 순', 'Nearest first')}</h2><ul class="rows" id="near"></ul></section>
<section class="card" id="liked-card" hidden><h2>${T('お気に入り', '즐겨찾기', 'Favourites')}</h2><ul class="rows" id="liked"></ul></section>
<div class="lists">
${Object.entries(REGIONS).map(([id, r]) => `<section class="card"><h2>${L(r.name)}</h2><ul class="rows">${BEACHES.filter((b) => b.region === id).map(row).join('')}</ul></section>`).join('\n')}
</div>
<a class="banner" href="${to('/hajimete/')}"><img src="/img/guide-33.webp" alt="" width="112" height="86" loading="lazy"><span><strong>${T('はじめてに合う海', '첫 서핑에 맞는 바다', 'First-timer beaches')}</strong>${T('えらび方と、おすすめの海', '고르는 법과 추천 바다', 'How to choose, and where to go')}</span>${icon(RIGHT, 24)}</a>
</main>`
}));

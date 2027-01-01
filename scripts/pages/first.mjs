// はじめての人に合う海（検索から来る人の入口）
import { BEACHES, HAS, MAPS } from '../../public/js/beaches.js';
import { L, T, to } from '../../public/js/lang.js';
import { RIGHT, bar, head, icon, make, site } from '../parts.mjs';

const mine = BEACHES.filter((b) => b.levels.includes(0));
export const card = (b, facts = []) => `<li><a class="spot" href="${to(`/umi/${b.slug}/`)}" style="--tone:${b.tone}"><img src="/img/otter-${b.pose}-s.webp" alt="" width="330" height="330" loading="lazy"><div><small>${L(b.city)}</small><h3>${L(b.name)}</h3><p>${L(b.lead)}</p><p class="tags">${['walk', 'shallow', 'school', 'shower', 'toilet', 'park'].filter((h) => b.has.includes(h)).map((h) => `<span>${L(HAS[h])}</span>`).join('')}</p>${facts.length ? `<dl>${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}</div>${icon(RIGHT)}</a></li>`;
const tips = () => [
  [T('波は0.5メートルまで', '파도는 0.5미터까지', 'Waves up to 0.5 m'), T('ひざくらいの高さ。足のつく所で練習する。', '무릎 정도 높이. 발이 닿는 곳에서 연습해요.', 'About knee high. Practise where you can stand.')],
  [T('遠浅の砂浜', '얕고 완만한 모래 해변', 'A shallow, sandy beach'), T('急に深くならず、岩が少ない海をえらぶ。', '갑자기 깊어지지 않고 바위가 적은 바다를 골라요.', 'Choose a beach that does not drop off and has few rocks.')],
  [T('スクールのある海', '강습이 있는 바다', 'A beach with a surf school'), T('はじめの1回は、習うのがいちばん安全。道具も借りられることが多い。', '첫 번째는 배우는 게 가장 안전해요. 장비도 빌릴 수 있는 곳이 많아요.', 'A lesson is the safest first step, and most schools rent out gear.')],
  [T('注意報の日は行かない', '주의보가 있는 날은 쉬기', 'Skip advisory days'), T('風や波の注意報が出たら、海に入らず見学の日に。', '바람이나 파도 주의보가 나오면 바다에 들어가지 말고 구경만.', 'If a wind or wave advisory is out, stay on the beach.')]
];

export default () => make('/hajimete/', () => ({
  title: `${T('サーフィン初心者に合う海', '서핑 초보에게 맞는 일본 바다', 'Beginner surf beaches in Japan')}｜${site()}`,
  description: T(`はじめてのサーフィンに合う海を${mine.length}か所。湘南・千葉・茨城・静岡から関西・宮崎まで、遠浅、駅から歩ける、スクールありでえらぶ。`, `첫 서핑에 맞는 일본 바다 ${mine.length}곳. 쇼난·지바·이바라키·시즈오카부터 간사이·미야자키까지, 얕은 바다·역에서 도보·강습으로 고르기.`, `${mine.length} beaches for your first surf in Japan, from Shonan, Chiba and Ibaraki to Kansai and Miyazaki. Compare shallow water, station access and surf schools.`),
  share: 'guide',
  body: `${bar()}
<main class="page plain">
${head(T('初心者の海', '첫 서핑 바다', 'First-timer beaches'))}
<section class="card"><h2>${T('えらび方', '고르는 법', 'How to choose')}</h2><ul class="tips">${tips().map(([h, p]) => `<li><strong>${h}</strong><p>${p}</p></li>`).join('')}</ul></section>
${MAPS.map((m, k) => `<h2 class="more">${L(m)}</h2>\n<ul class="spots">${mine.filter((b) => b.map === k).map((b) => card(b)).join('\n')}</ul>`).join('\n')}
<a class="banner" href="${to('/')}"><img src="/img/tile-11.webp" alt="" width="112" height="86" loading="lazy"><span><strong>${T('きょう行ける海は？', '오늘 갈 수 있는 바다는?', 'Which one is good today?')}</strong>${T('予報で合う海を地図で見る', '예보로 맞는 바다를 지도에서 보기', 'See today’s picks on the map')}</span>${icon(RIGHT, 24)}</a>
<p class="small foot">${T('同じ海でも、日によって危ない日があります。行く前に予報と現地の表示を確認。', '같은 바다라도 위험한 날이 있어요. 가기 전에 예보와 현지 안내를 확인하세요.', 'Any beach can be dangerous on some days. Check the forecast and local signs first.')}</p>
</main>`
}));

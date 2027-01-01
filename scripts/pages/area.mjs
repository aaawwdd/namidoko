// 地域ごとのページ（/area/shonan/ など）
import { BEACHES, LEVELS, REGIONS } from '../../public/js/beaches.js';
import { L, T, to } from '../../public/js/lang.js';
import { FORECAST, RIGHT, banner, bar, crumbs, days, faq, go, icon, jmaNote, langs, make, row, site } from '../parts.mjs';
import { AREA_LEAD, SEA, both, offshoreWind, period } from '../facts.mjs';
import { card } from './first.mjs';

const H1 = (n) => T(`<b>${n}の</b>サーフィン`, `<b>${n}</b>서핑`, `<small>Surfing in</small><b>${n}</b>`);
const VIEW = { ibaraki: '40% 20%', chiba: '60% 34%', shonan: '30% 30%', shizuoka: '70% 20%', tokai: '52% 10%', west: '24% 26%', miyazaki: '66% 40%' };
const link = (b) => go(`/umi/${b.slug}/`, L(b.name));

const questions = (id, n, mine) => {
  const easy = mine.filter((b) => b.levels.includes(0)), walk = mine.filter((b) => b.has.includes('walk')), school = mine.filter((b) => b.has.includes('school')), notes = mine.filter((b) => b.note), s = SEA[id], same = easy.length === school.length && easy.every((b) => school.includes(b));
  return [
    [T(`${n}で、初心者に合う海は？`, `${n}에서 초보에게 맞는 바다는?`, `Which beaches in ${n} suit beginners?`), easy.length
      ? T(`${both(easy.map(link))}です。波の予報が0.5メートルまでで、注意報のない日をえらんでください。${same ? 'スクールもあります。' : school.length ? `スクールがあるのは、${both(school.map(link))}。` : ''}`, `${both(easy.map(link))}. 파도 예보가 0.5미터까지이고 주의보가 없는 날을 고르세요. ${same ? '강습도 있어요.' : school.length ? `강습이 있는 곳은 ${both(school.map(link))}.` : ''}`, `${both(easy.map(link))}. Pick a day with waves forecast up to 0.5 m and no advisory. ${same ? 'Lessons are available.' : school.length ? `Lessons are available at ${both(school.map(link))}.` : ''}`)
      : T('はじめての人に合う海は、この地域では紹介していません。', '이 지역에는 처음인 사람에게 소개하는 바다가 없어요.', 'We do not list a first-timer beach in this area.')],
    [T('どの風の日がいい？', '어떤 바람이 좋은 날?', 'Which wind is best?'), T(`陸から海へ吹く風の日は、波の面が整いやすい。${mine.map((b) => `${link(b)}は${offshoreWind(b)}`).join('、')}です。`, `육지에서 바다로 부는 날에 파도 면이 깔끔해지기 쉬워요. ${mine.map((b) => `${link(b)}: ${offshoreWind(b)}`).join(', ')}.`, `Waves tend to be cleaner when the wind blows from land to sea. ${mine.map((b) => `${link(b)}: ${offshoreWind(b)}`).join('; ')}.`)],
    [T('車がなくても行ける？', '차 없이도 갈 수 있어요?', 'Can I go without a car?'), walk.length
      ? T(`駅から歩ける海があります。${walk.map((b) => `${link(b)}は、${L(b.access)}`).join('。')}。`, `역에서 걸어갈 수 있는 바다가 있어요. ${walk.map((b) => `${link(b)}: ${L(b.access)}`).join('. ')}.`, `Yes. ${walk.map((b) => `${link(b)}: ${L(b.access).replace(/^./, (c) => c.toLowerCase())}`).join('. ')}.`)
      : T(`駅からは、バスか車を使います。${mine.map((b) => `${link(b)}は、${L(b.access)}`).join('。')}。`, `역에서 버스나 차를 이용해요. ${mine.map((b) => `${link(b)}: ${L(b.access)}`).join('. ')}.`, `You will need a bus or car from the station. ${mine.map((b) => `${link(b)}: ${L(b.access).replace(/^./, (c) => c.toLowerCase())}`).join('. ')}.`)],
    [T('水が冷たいのは、いつ？', '물이 차가운 때는?', 'When is the water cold?'), T(`${L(s.name)}の水温が20度を下回るのは、${period(s.u20)}ごろです。${s.u15 ? `15度を下回るのは、${period(s.u15)}ごろ。` : '15度を下回る時期はありません。'}月ごとの服装は${go('/jiki/', '時期と水温')}へ。`, `${L(s.name)}의 물 온도가 20도 아래인 때는 ${period(s.u20)} 무렵이에요. ${s.u15 ? `15도 아래인 때는 ${period(s.u15)} 무렵.` : '15도 아래로 내려가는 시기는 없어요.'} 월별 옷차림은 ${go('/jiki/', '시기와 물 온도')}에서 보세요.`, `In ${L(s.name)} the water is below 20°C from about ${period(s.u20)}. ${s.u15 ? `It is below 15°C from about ${period(s.u15)}.` : 'It does not drop below 15°C.'} See ${go('/jiki/', 'seasons and water')} for what to wear.`)],
    notes.length && [T('気をつけることは？', '주의할 점은?', 'Anything to watch for?'), notes.map((b) => `${link(b)}${T('：', ': ', ': ')}${L(b.note)}${T('。', '.', '.')}`).join(T('', ' ', ' '))]
  ];
};

export default () => Object.entries(REGIONS).forEach(([id, r]) => {
  const mine = BEACHES.filter((b) => b.region === id), n = L(r.name), easy = mine.filter((b) => b.levels.includes(0)), lead = easy[0] ?? mine[0], p = `/area/${id}/`;
  const ids = Object.keys(REGIONS), next = [ids[(ids.indexOf(id) + 1) % ids.length], ids[(ids.indexOf(id) + ids.length - 1) % ids.length]];
  make(p, () => ({
    title: `${T(`${n}のサーフィン｜きょう・あしたの波と、初心者に合う海`, `${n} 서핑｜오늘·내일 파도와 초보에게 맞는 바다`, `Surfing in ${n}: waves today and beginner beaches`)}｜${site()}`,
    description: T(`${mine.map((b) => L(b.name)).join('・')}の波と風を、きょう・あした・あさってでくらべる。初心者に合う海、オフショアになる風、駅からの行き方、水温の時期も。`, `${mine.map((b) => L(b.name)).join('·')}의 파도와 바람을 오늘·내일·모레로 비교. 초보에게 맞는 바다, 좋은 바람 방향, 역에서 가는 법, 물 온도까지.`, `Compare waves and wind at ${both(mine.map((b) => L(b.name)))} for today and the next two days, plus beginner picks, offshore winds, station access and water temperature.`),
    share: `area-${id}`, tone: lead.tone, script: 'live', preload: FORECAST, attrs: ` style="--tone:${lead.tone}"`,
    data: { '@context': 'https://schema.org', '@graph': [crumbs([T('海の一覧', '바다 목록', 'All beaches'), '/umi/'], [n, p]), { '@type': 'ItemList', itemListElement: mine.map((b, k) => ({ '@type': 'ListItem', position: k + 1, name: L(b.name) })) }] },
    body: `<div class="cover low">
<img src="/img/sea-m.webp" alt="" fetchpriority="high" style="object-position:${VIEW[id]}">
<div class="in"><img class="otter" src="/img/otter-${lead.pose}-s.webp" alt="" width="330" height="330"><div class="place area${n.length > T(4, 5, 12) ? ' tight' : ''}"><h1>${H1(n)}</h1></div>${langs()}</div>
<div class="over">${bar()}</div>
</div>
<main class="page">
<section class="card first">
${days()}
<p class="say">${L(AREA_LEAD[id])}</p>
<ul class="sea">${mine.map((b) => row(b, `<p class="sub">${L(b.city)}</p>`)).join('\n')}</ul>
${jmaNote()}
</section>
<h2 class="more">${T('海をくらべる', '바다 비교하기', 'Compare the beaches')}</h2>
<ul class="spots">${mine.map((b) => card(b, [[T('合う人', '맞는 레벨', 'Good for'), b.levels.map((i) => L(LEVELS[i])).join(T('・', '·', ', '))], [T('いい風', '좋은 바람', 'Best wind'), offshoreWind(b)]])).join('\n')}</ul>
${faq(questions(id, n, mine), T(`${n}のサーフィン Q&A`, `${n} 서핑 Q&A`, `Surfing in ${n}: Q&A`))}
<section class="card"><h2>${T('となりの地域', '다른 지역', 'Other areas')}</h2><ul class="near">${next.map((k) => `<li><a href="${to(`/area/${k}/`)}"><strong>${L(REGIONS[k].name)}</strong><span>${T(`${BEACHES.filter((b) => b.region === k).length}つの海`, `바다 ${BEACHES.filter((b) => b.region === k).length}곳`, `${BEACHES.filter((b) => b.region === k).length} beaches`)}</span>${icon(RIGHT)}</a></li>`).join('')}</ul></section>
${banner('/hajimekata/', 'tile-22', T('サーフィンの始め方', '처음 하는 서핑', 'Your first surf'), T('始め方、費用、持ち物', '시작하는 법, 비용, 준비물', 'How to start, cost and packing'))}
</main>`
  }));
});

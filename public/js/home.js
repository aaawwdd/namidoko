import { BEACHES, LEVELS, MAPS } from './beaches.js';
import { dirName } from './jma-words.js';
import { L, T, fit, to } from './lang.js';
import { judge, recommend } from './rules.js';
import { $, $$, DAYS, dayOf, heart, highTide, issuedLabel, labelDays, load, segment, startDay, startLevel, store, text, waveLabel } from './data.js';

const WORDS = [T('きょう', '오늘', 'Today'), T('あした', '내일', 'Tomorrow'), T('あさって', '모레', 'The day after tomorrow')];
const home = $('.home'), pins = new Map($$('.pin').map((b) => [b.dataset.beach, b])), maps = $$('.map'), where = $$('.where button');
const state = { day: startDay(), level: startLevel(), map: store.get('map', 0) === 1 ? 1 : 0, pick: null, data: undefined };
const on = (map) => BEACHES.filter((b) => b.map === map);

function showMap() {
  home.dataset.map = state.map;
  maps.forEach((m, i) => { m.inert = i !== state.map; });
  where.forEach((b, i) => b.setAttribute('aria-pressed', i === state.map));
}

function render() {
  home.dataset.level = state.level;
  showMap();
  const { data, day, level, map } = state;
  if (data === undefined) return;
  const now = Date.now(), date = dayOf(day, now), who = L(LEVELS[level]), here = on(map);
  const found = MAPS.map((_, m) => recommend(data, on(m), level, date, now)), { list, rest } = found[map];
  const none = rest?.why === 'nodata', dark = rest?.why === 'dark';
  // どのレベルにも合う海がない日は、地図全体を荒れた海にする。
  const storm = Boolean(rest) && !none && !dark && LEVELS.every((_, i) => !recommend(data, here, i, date, now).list.length);
  home.dataset.sky = none ? 'wait' : dark ? 'night' : storm ? 'storm' : rest ? 'rest' : 'fine';
  const nap = $('.nap'); // 昼寝の絵は、出す日だけ読みこむ
  if (rest && !none && nap.dataset.src) { nap.src = nap.dataset.src; delete nap.dataset.src; }
  // 地域のボタンに、合う海の数を付ける。
  where.forEach((b, m) => { const n = found[m].list.length, badge = $('b', b); badge.hidden = !n; badge.textContent = n; b.setAttribute('aria-label', `${L(MAPS[m])}${n ? T(`、合う海 ${n}か所`, `, 맞는 바다 ${n}곳`, `, ${n} good`) : ''}`); });
  // 下の地域カードにも、いまの日にちとレベルで合う海の数を出す。
  $$('.areas a').forEach((a) => { const n = found.flatMap((f) => f.list).filter((x) => x.beach.region === a.dataset.region).length, em = $('em', a); em.hidden = !n; em.textContent = T(`合う海 ${n}`, `맞는 바다 ${n}`, `${n} good`); a.href = to(`/area/${a.dataset.region}/?day=${day}`); });

  const chosen = state.pick && here.find((b) => b.slug === state.pick);
  const r = chosen ? { beach: chosen, ...judge(data, chosen, level, date, now) } : list[0] ?? rest;
  const known = r.why !== 'nodata';
  for (const b of here) {
    const pin = pins.get(b.slug), order = list.findIndex((x) => x.beach === b);
    pin.classList.toggle('on', order >= 0);
    pin.classList.toggle('best', b === r.beach && order >= 0);
    pin.setAttribute('aria-pressed', b === r.beach && (order >= 0 || b === chosen));
    pin.setAttribute('aria-label', `${L(b.name)}${T('、', ', ', ', ')}${order >= 0 ? T('合う', '맞음', 'good') : none ? T('確認中', '확인 중', 'checking') : T('見送り', '쉬기', 'skip')}`);
    pin.style.setProperty('--i', Math.max(order, 0));
  }
  text('stop', dark ? T('きょうは、もう日が暮れました', '오늘은 이미 해가 졌어요', 'It is already dark today') : storm ? T(`${WORDS[day]}は、海に入らない日`, `${WORDS[day]}은 바다에 들어가지 않는 날`.replace('모레은', '모레는'), `${WORDS[day]}: stay out of the sea`) : T(`${who}の人は、海に入らない日`, `${who} 레벨은 쉬는 날`, `${who}: stay out of the sea`));
  // 警報が出ているときは、砂浜での見学もすすめない。
  const areas = [...new Set(here.map((b) => b.area))].map((id) => data?.areas?.[id]);
  const alarm = Boolean(rest) && areas.some((a) => a?.warnings?.some((w) => w.stop));
  text('stop-sub', dark ? T('暗い海には入らないで。つぎは、あした。', '어두운 바다에는 들어가지 마세요. 다음은 내일.', 'Do not enter the sea in the dark. Try tomorrow.') : alarm ? T('警報が出ています。海岸にも近づかないで。', '경보가 나왔어요. 해안에도 가까이 가지 마세요.', 'A warning is in effect. Keep away from the coast.') : storm ? T('どのレベルにも合う海がありません。', '어떤 레벨에도 맞는 바다가 없어요.', 'No beach suits any level.') : T(`${here.length}か所すべて見送り。`, `${here.length}곳 모두 쉬기.`, `Skip all ${here.length} beaches.`));

  text('lead', !known ? T('おすすめはお休み中', '추천을 쉬고 있어요', 'Recommendations paused') : r.fit ? T(`${who}の人に合う海`, `${who} 레벨에 맞는 바다`, `Good for: ${who}`) : chosen ? T(`${who}の人は見送り`, `${who} 레벨은 쉬기`, `Skip for: ${who}`) : dark ? T('日が暮れたあと', '해가 진 뒤', 'After sunset') : alarm ? T('海に近づかない日', '바다에 가까이 가지 않는 날', 'Keep away from the sea') : T('砂浜で見学の日', '모래사장에서 구경하는 날', 'A day to watch from the beach'));
  const name = !known ? T('予報を確認中', '예보 확인 중', 'Checking') : r.fit || chosen ? L(r.beach.name) : T('海はおやすみ', '바다는 쉬는 날', 'No surf today').replace('today', ['today', 'tomorrow', 'that day'][day]);
  text('name', name); $('#name').className = `name ${fit(name)}`;
  text('why', !known ? T('新しい予報を読みこめていません。', '새 예보를 불러오지 못했어요.', 'We could not load a fresh forecast.') : r.fit ? r.note || L(r.beach.lead) : r.text);
  $('#next').style.visibility = list.length > (r.fit ? 1 : 0) ? 'visible' : 'hidden';
  const order = list.findIndex((x) => x.beach === r.beach);
  text('count', order < 0 ? T('候補へ', '후보로', 'Picks') : `${order + 1}/${list.length}`);
  text('wind', known ? dirName(r.day.w.dir) : '−');
  text('wave', known ? waveLabel(r.day.h) : '−');
  text('tide', known ? highTide(data, r.beach.tide, date) : '−');
  const last = areas.map((a) => a?.issued).filter(Boolean).sort().pop();
  text('source', known ? T(`気象庁・${r.label}（${issuedLabel(r.area.issued)}）`, `일본 기상청·${r.label} (${issuedLabel(r.area.issued)})`, `JMA, ${r.label} (${issuedLabel(r.area.issued)})`) : last ? T(`最後の予報は${issuedLabel(last)}`, `마지막 예보: ${issuedLabel(last)}`, `Last forecast: ${issuedLabel(last)}`) : T('気象庁の予報', '일본 기상청 예보', 'JMA forecast'));

  const go = $('#go'), sub = $('#sub'), like = $('#like'), open = known && (r.fit || chosen);
  // 合う海がない日は、もう1つの地域か、合う海がある別の日へ案内する。
  const away = rest && !chosen && found[1 - map].list.length;
  const other = rest && !chosen && !away ? [...Array(DAYS).keys()].find((i) => i !== day && recommend(data, here, level, dayOf(i, now), now).list.length) : undefined;
  like.hidden = !open;
  sub.hidden = !away && other === undefined;
  if (away) { sub.textContent = T(`${L(MAPS[1 - map])}に ${away}か所`, `${L(MAPS[1 - map])} ${away}곳`, `${away} in ${L(MAPS[1 - map])}`); sub.onclick = () => change({ map: 1 - map }); }
  else if (other !== undefined) { sub.textContent = T(`${WORDS[other]}の海`, `${WORDS[other]} 바다 보기`, `See ${['today', 'tomorrow', 'in 2 days'][other]}`); sub.onclick = () => { setDay(other); change({ day: other }); }; }
  go.href = open ? to(`/umi/${r.beach.slug}/?day=${day}`) : to('/guide/');
  go.textContent = open ? T('くわしく見る', '자세히 보기', 'See details') : T('陸でできる練習', '육지에서 연습', 'Practise on land');
  if (open) heart(like, r.beach.slug, L(r.beach.name));
}

const change = (next) => { if ('map' in next) store.set('map', next.map); Object.assign(state, { pick: null }, next); render(); };
const setDay = segment($('.day'), state.day, (day) => change({ day }));
segment($('.lv'), state.level, (level) => { store.set('level', level); change({ level }); });
where.forEach((b, map) => b.addEventListener('click', () => change({ map })));
for (const [slug, pin] of pins) pin.addEventListener('click', () => change({ pick: slug }));
$('#next').addEventListener('click', () => {
  const { list } = recommend(state.data, on(state.map), state.level, dayOf(state.day), Date.now());
  const at = list.findIndex((x) => x.beach.slug === (state.pick ?? list[0]?.beach.slug));
  change({ pick: list[(at + 1) % list.length].beach.slug });
});

const update = (data) => { if (data || state.data === undefined) state.data = data; labelDays($('.day'), state.data); render(); };
labelDays($('.day'));
render();
load().then(update);
setInterval(() => load().then(update), 15 * 60e3);
// 光のゆらぎは飾りなので、ほかを読み終えてから出す。
addEventListener('load', () => setTimeout(() => home.classList.add('lit'), 300));

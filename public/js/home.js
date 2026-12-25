import { BEACHES, LEVELS } from './beaches.js';
import { judge, recommend } from './rules.js';
import { $, $$, DAYS, dayOf, heart, highTide, issuedLabel, labelDays, load, segment, startDay, startLevel, store, text, waveLabel } from './data.js';

const WORDS = ['きょう', 'あした', 'あさって'];
const home = $('.home'), pins = new Map($$('.pin').map((b) => [b.dataset.beach, b]));
const state = { day: startDay(), level: startLevel(), pick: null, data: undefined };

function render() {
  home.dataset.level = state.level;
  const { data, day, level } = state;
  if (data === undefined) return;
  const now = Date.now(), date = dayOf(day, now), who = LEVELS[level];
  const { list, rest } = recommend(data, BEACHES, level, date, now);
  const none = rest?.why === 'nodata', dark = rest?.why === 'dark';
  // どのレベルにも合う海がない日は、地図全体を荒れた海にする。
  const storm = Boolean(rest) && !none && !dark && LEVELS.every((_, i) => !recommend(data, BEACHES, i, date, now).list.length);
  home.dataset.sky = none ? 'wait' : dark ? 'night' : storm ? 'storm' : rest ? 'rest' : 'fine';

  const chosen = state.pick && BEACHES.find((b) => b.slug === state.pick);
  const r = chosen ? { beach: chosen, ...judge(data, chosen, level, date, now) } : list[0] ?? rest;
  const known = r.why !== 'nodata';
  for (const b of BEACHES) {
    const pin = pins.get(b.slug), order = list.findIndex((x) => x.beach === b);
    pin.classList.toggle('on', order >= 0);
    pin.classList.toggle('best', b === r.beach && order >= 0);
    pin.setAttribute('aria-pressed', b === r.beach && (order >= 0 || b === chosen));
    pin.setAttribute('aria-label', `${b.name}、${order >= 0 ? '合う' : none ? '確認中' : '見送り'}`);
    pin.style.setProperty('--i', Math.max(order, 0));
  }
  text('stop', dark ? 'きょうは、もう日が暮れました' : storm ? `${WORDS[day]}は、海に入らない日` : `${who}の人は、海に入らない日`);
  // 警報が出ているときは、砂浜での見学もすすめない。
  const alarm = Boolean(rest) && Object.values(data?.areas ?? {}).some((a) => a?.warnings?.some((w) => w.stop));
  text('stop-sub', dark ? '暗い海には入らないで。つぎは、あした。' : alarm ? '警報が出ています。海岸にも近づかないで。' : storm ? 'どのレベルにも合う海がありません。' : `${BEACHES.length}か所すべて見送り。`);

  text('lead', !known ? 'おすすめはお休み中' : r.fit ? `${who}の人に合う海` : chosen ? `${who}の人は見送り` : dark ? '日が暮れたあと' : alarm ? '海に近づかない日' : '砂浜で見学の日');
  text('name', !known ? '予報を確認中' : r.fit || chosen ? r.beach.name : '海はおやすみ');
  $('#name').classList.toggle('long', known && (r.fit || chosen) && r.beach.name.length > 5);
  text('why', !known ? '新しい予報を読みこめていません。' : r.fit ? r.note || r.beach.lead : r.text);
  $('#next').style.visibility = list.length > (r.fit ? 1 : 0) ? 'visible' : 'hidden';
  const order = list.findIndex((x) => x.beach === r.beach);
  text('count', order < 0 ? '候補へ' : `${order + 1}/${list.length}`);
  text('wind', known ? r.day.w.dir ?? '−' : '−');
  text('wave', known ? waveLabel(r.day.h) : '−');
  text('tide', known ? highTide(data, r.beach.tide, date) : '−');
  const last = Object.values(data?.areas ?? {}).map((a) => a?.issued).filter(Boolean).sort().pop();
  text('source', known ? `気象庁・${r.label}（${issuedLabel(r.area.issued)}）` : last ? `最後の予報は${issuedLabel(last)}` : '気象庁の予報');

  const go = $('#go'), sub = $('#sub'), like = $('#like'), open = known && (r.fit || chosen);
  // 合う海がない日は、合う海がある別の日へ案内する。
  const other = rest && !chosen ? [...Array(DAYS).keys()].find((i) => i !== day && recommend(data, BEACHES, level, dayOf(i, now), now).list.length) : undefined;
  like.hidden = !open;
  sub.hidden = other === undefined;
  if (other !== undefined) { sub.textContent = `${WORDS[other]}の海`; sub.onclick = () => { setDay(other); change({ day: other }); }; }
  go.href = open ? `/umi/${r.beach.slug}/?day=${day}` : '/guide/';
  go.textContent = open ? 'くわしく見る' : '陸でできる練習';
  if (open) heart(like, r.beach.slug, r.beach.name);
}

const change = (next) => { Object.assign(state, { pick: null }, next); render(); };
const setDay = segment($('.day'), state.day, (day) => change({ day }));
segment($('.lv'), state.level, (level) => { store.set('level', level); change({ level }); });
for (const [slug, pin] of pins) pin.addEventListener('click', () => change({ pick: slug }));
$('#next').addEventListener('click', () => {
  const { list } = recommend(state.data, BEACHES, state.level, dayOf(state.day), Date.now());
  const at = list.findIndex((x) => x.beach.slug === (state.pick ?? list[0]?.beach.slug));
  change({ pick: list[(at + 1) % list.length].beach.slug });
});

const update = (data) => { if (data || state.data === undefined) state.data = data; labelDays($('.day'), state.data); render(); };
labelDays($('.day'));
render();
load().then(update);
setInterval(() => load().then(update), 15 * 60e3);

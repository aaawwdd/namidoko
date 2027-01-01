// 地域・読みもののページに、予報を差しこむ。海ごとの行、風の組分け、潮の表。
import { BEACHES, LEVELS } from './beaches.js';
import { dirName } from './jma-words.js';
import { T, to } from './lang.js';
import { judge, windSide } from './rules.js';
import { $, $$, dayOf, issuedLabel, labelDays, load, segment, startDay, waveLabel } from './data.js';

const SIDE = { off: T('陸からの風', '육지 바람', 'Offshore'), on: T('海からの風', '바다 바람', 'Onshore'), side: T('横からの風', '옆바람', 'Cross-shore') };
const state = { day: startDay(), data: undefined };
const rows = $$('li[data-beach]').map((li) => [li, BEACHES.find((b) => b.slug === li.dataset.beach)]);
const put = (root, s, value) => { const el = $(s, root); if (el) el.textContent = value; };

function render() {
  const { data } = state, now = Date.now(), date = dayOf(state.day, now);
  for (const [li, b] of rows) {
    const day = data?.areas?.[b.area]?.days?.[date], side = windSide(day?.w?.dir, b.facing), fits = LEVELS.map((_, i) => judge(data, b, i, date, now));
    $('a', li).href = to(`/umi/${b.slug}/?day=${state.day}`);
    put(li, '.now', data === undefined ? T('予報を読みこみ中', '예보를 불러오는 중', 'Loading forecast') : !day?.h ? T('予報を確認中', '예보 확인 중', 'Checking forecast') : T(`波 ${waveLabel(day.h)}m・${day.w.dir ?? ''}の風`, `파도 ${waveLabel(day.h)}m · ${dirName(day.w.dir)}풍`, `Waves ${waveLabel(day.h)} m · ${dirName(day.w.dir)} wind`));
    const tag = $('.side', li);
    if (tag) { tag.hidden = !side; tag.dataset.side = side ?? ''; tag.textContent = side ? SIDE[side] : ''; }
    $$('.mini li', li).forEach((el, i) => { el.classList.toggle('on', fits[i].fit); el.setAttribute('aria-label', `${el.textContent} ${fits[i].fit ? T('合う', '맞음', 'Good') : T('見送り', '쉬기', 'Skip')}`); });
    const group = side && $(`[data-side-list="${side}"]`);
    if (group) group.append(li);
  }
  for (const ul of $$('[data-side-list]')) ul.closest('div').hidden = !ul.children.length;
  for (const tr of $$('tr[data-tide]')) {
    const tide = data?.tides?.[tr.dataset.tide]?.[date];
    for (const [id, kind] of [['high', '満潮'], ['low', '干潮']]) put(tr, `[data-kind="${id}"]`, tide?.events.filter((e) => e.kind === kind).map((e) => e.time).join('  ') || '−');
  }
  const issued = Object.values(data?.areas ?? {}).map((a) => a?.issued).filter(Boolean).sort().pop();
  for (const el of $$('.issued')) el.textContent = issued ? T(`（${issuedLabel(issued)}）`, ` (${issuedLabel(issued)})`, ` (${issuedLabel(issued)})`) : '';
}

for (const seg of $$('.day')) { labelDays(seg); segment(seg, state.day, (day) => { state.day = day; render(); }); }
render();
load().then((data) => { state.data = data; $$('.day').forEach((seg) => labelDays(seg, data)); render(); });

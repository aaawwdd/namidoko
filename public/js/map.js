import { BEACHES } from './beaches.js';
import { judge } from './rules.js';
import { $, $$, dayOf, favorites, heart, issuedLabel, labelDays, load, segment, startDay, startLevel, store, text, waveLabel } from './data.js';

const state = { day: startDay(), level: startLevel(), data: undefined };
const rows = new Map($$('.rows li[data-beach]').map((li) => [li.dataset.beach, li]));
const pins = new Map($$('.pin').map((a) => [a.dataset.beach, a]));
const homes = new Map([...rows].map(([slug, li]) => [slug, li.parentElement]));

// お気に入りは、一覧のいちばん上へ移す。
function arrange() {
  const liked = favorites.list();
  for (const b of BEACHES) (liked.includes(b.slug) ? $('#liked') : homes.get(b.slug)).append(rows.get(b.slug));
  $('#liked-card').hidden = !liked.length;
  for (const ul of new Set(homes.values())) ul.closest('.card').hidden = !ul.children.length;
}

function render() {
  const { data, day, level } = state;
  if (data === undefined) return;
  const now = Date.now(), date = dayOf(day, now);
  let count = 0, known = false;
  for (const b of BEACHES) {
    const r = judge(data, b, level, date, now), li = rows.get(b.slug), pin = pins.get(b.slug), href = `/umi/${b.slug}/?day=${day}`;
    if (r.fit) count += 1;
    if (r.why !== 'nodata') known = true;
    $('.tag', li).textContent = r.fit ? '合う' : r.why === 'nodata' ? '確認中' : '見送り';
    $('.tag', li).classList.toggle('on', r.fit);
    $('em', li).textContent = r.why === 'nodata' ? b.city : `波 ${waveLabel(r.day.h)}m・${r.day.w.dir ?? ''}の風`;
    $('a', li).href = href; pin.href = href;
    pin.classList.toggle('on', r.fit);
  }
  const issued = Object.values(data?.areas ?? {}).map((a) => a?.issued).filter(Boolean).sort().pop();
  text('sum', !known ? '新しい予報を読みこめていません。' : count ? `合う海が ${count}か所` : '合う海はなし。むりせず見学の日。');
  text('source', `気象庁の予報${issued ? `（${issuedLabel(issued)}）` : ''}`);
}

for (const b of BEACHES) {
  const button = $('.heart', rows.get(b.slug));
  heart(button, b.slug, b.name);
  button.addEventListener('click', () => setTimeout(arrange, 420));
}
labelDays($('.day'));
segment($('.day'), state.day, (day) => { state.day = day; render(); });
segment($('.lv'), state.level, (level) => { state.level = level; store.set('level', level); render(); });
arrange();
load().then((data) => { state.data = data; labelDays($('.day'), data); render(); });

import { BEACHES } from './beaches.js';
import { judge } from './rules.js';
import { $, $$, dayOf, favorites, heart, issuedLabel, labelDays, load, segment, startDay, startLevel, store, text, waveLabel } from './data.js';

const state = { day: startDay(), level: startLevel(), data: undefined, has: new Set(), here: null };
const rows = new Map($$('.rows li[data-beach]').map((li) => [li.dataset.beach, li]));
const homes = new Map([...rows].map(([slug, li]) => [slug, li.parentElement]));
const lists = [$('#near'), $('#liked'), ...new Set(homes.values())];
const km = (b) => Math.hypot((b.at[0] - state.here[0]) * 111, (b.at[1] - state.here[1]) * 111 * Math.cos(b.at[0] * Math.PI / 180));

function render() {
  const { data, day, level, has, here } = state, now = Date.now(), date = dayOf(day, now), liked = favorites.list();
  // 近い順のときは1つの一覧に。ふだんは、お気に入りをいちばん上に。
  const order = here ? [...BEACHES].sort((p, q) => km(p) - km(q)) : BEACHES;
  for (const b of order) (here ? $('#near') : liked.includes(b.slug) ? $('#liked') : homes.get(b.slug)).append(rows.get(b.slug));

  let count = 0, shown = 0, known = false;
  for (const b of BEACHES) {
    const r = judge(data, b, level, date, now), li = rows.get(b.slug);
    if (r.why !== 'nodata') known = true;
    li.hidden = ![...has].every((h) => (h === 'fit' ? r.fit : b.has.includes(h)));
    if (!li.hidden) { shown += 1; if (r.fit) count += 1; }
    $('.tag', li).textContent = data === undefined ? '−' : r.fit ? '合う' : r.why === 'nodata' ? '確認中' : '見送り';
    $('.tag', li).classList.toggle('on', r.fit);
    $('em', li).textContent = [here && `約${Math.max(1, Math.round(km(b)))}km`, r.why === 'nodata' ? b.city : `波 ${waveLabel(r.day.h)}m・${r.day.w.dir ?? ''}の風`].filter(Boolean).join('・');
    $('a', li).href = `/umi/${b.slug}/?day=${day}`;
  }
  for (const ul of lists) ul.closest('.card').hidden = ![...ul.children].some((li) => !li.hidden);
  $('#none').hidden = shown > 0;
  if (data === undefined) return;
  const issued = Object.values(data?.areas ?? {}).map((a) => a?.issued).filter(Boolean).sort().pop();
  text('sum', !known ? '新しい予報を読みこめていません。' : count ? `合う海が ${count}か所` : has.size && !shown ? '条件に合う海はなし' : '合う海はなし。海に入らない日。');
  text('source', `気象庁の予報${issued ? `（${issuedLabel(issued)}）` : ''}`);
}

for (const chip of $$('.chips [data-has]')) {
  chip.addEventListener('click', () => {
    const { has } = chip.dataset, on = !state.has.has(has);
    state.has[on ? 'add' : 'delete'](has);
    chip.setAttribute('aria-pressed', on);
    render();
  });
}
const near = $('#sort');
near.addEventListener('click', () => {
  const show = (on, note) => { near.setAttribute('aria-pressed', on); text('note', note); render(); };
  if (state.here) { state.here = null; return show(false, ''); }
  if (!navigator.geolocation) return show(false, 'このブラウザーでは位置を調べられません。');
  text('note', '位置を調べています。');
  navigator.geolocation.getCurrentPosition(
    ({ coords }) => { state.here = [coords.latitude, coords.longitude]; show(true, '直線の距離です。位置は、この端末の中だけで使います。'); },
    () => show(false, '位置を使えませんでした。ブラウザーの設定で許可できます。'),
    { maximumAge: 600e3, timeout: 10e3 }
  );
});
for (const b of BEACHES) {
  const button = $('.heart', rows.get(b.slug));
  heart(button, b.slug, b.name);
  button.addEventListener('click', () => setTimeout(render, 420));
}
labelDays($('.day'));
segment($('.day'), state.day, (day) => { state.day = day; render(); });
segment($('.lv'), state.level, (level) => { state.level = level; store.set('level', level); render(); });
render();
load().then((data) => { state.data = data; labelDays($('.day'), data); render(); });

import { BEACHES } from './beaches.js';
import { dirName } from './jma-words.js';
import { L, T, to } from './lang.js';
import { judge } from './rules.js';
import { $, $$, dayOf, favorites, heart, issuedLabel, labelDays, load, segment, startDay, startLevel, store, text, waveLabel } from './data.js';

const state = { day: startDay(), level: startLevel(), data: undefined, has: new Set(), here: null };
const rows = new Map($$('.rows li[data-beach]').map((li) => [li.dataset.beach, li]));
const homes = new Map([...rows].map(([slug, li]) => [slug, li.parentElement]));
const lists = [$('#near'), $('#liked'), ...new Set(homes.values())];
const far = (b) => Math.max(1, Math.round(km(b)));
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
    $('.tag', li).textContent = data === undefined ? '−' : r.fit ? T('合う', '맞음', 'Good') : r.why === 'nodata' ? T('確認中', '확인 중', 'Checking') : T('見送り', '쉬기', 'Skip');
    $('.tag', li).classList.toggle('on', r.fit);
    $('em', li).textContent = [here && T(`約${far(b)}km`, `약 ${far(b)}km`, `${far(b)} km`), r.why === 'nodata' ? L(b.city) : T(`波 ${waveLabel(r.day.h)}m・${r.day.w.dir ?? ''}の風`, `파도 ${waveLabel(r.day.h)}m · ${r.day.w.dir ? dirName(r.day.w.dir) : ''}풍`, `Waves ${waveLabel(r.day.h)} m · ${dirName(r.day.w.dir)} wind`)].filter(Boolean).join(T('・', ' · ', ' · '));
    $('a', li).href = to(`/umi/${b.slug}/?day=${day}`);
  }
  for (const ul of lists) ul.closest('.card').hidden = ![...ul.children].some((li) => !li.hidden);
  $('#none').hidden = shown > 0;
  if (data === undefined) return;
  const issued = Object.values(data?.areas ?? {}).map((a) => a?.issued).filter(Boolean).sort().pop();
  text('sum', !known ? T('新しい予報を読みこめていません。', '새 예보를 불러오지 못했어요.', 'We could not load a fresh forecast.') : count ? T(`合う海が ${count}か所`, `맞는 바다 ${count}곳`, `${count} good ${count === 1 ? 'beach' : 'beaches'}`) : has.size && !shown ? T('条件に合う海はなし', '조건에 맞는 바다 없음', 'No beach matches') : T('合う海はなし。海に入らない日。', '맞는 바다가 없어요. 바다는 쉬는 날.', 'Nothing suits you. Stay out of the sea.'));
  text('source', T(`気象庁の予報${issued ? `（${issuedLabel(issued)}）` : ''}`, `일본 기상청 예보${issued ? ` (${issuedLabel(issued)})` : ''}`, `JMA forecast${issued ? ` (${issuedLabel(issued)})` : ''}`));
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
  if (!navigator.geolocation) return show(false, T('このブラウザーでは位置を調べられません。', '이 브라우저에서는 위치를 알 수 없어요.', 'This browser cannot find your location.'));
  text('note', T('位置を調べています。', '위치를 확인하는 중이에요.', 'Finding your location…'));
  navigator.geolocation.getCurrentPosition(
    ({ coords }) => { state.here = [coords.latitude, coords.longitude]; show(true, T('直線の距離です。位置は、この端末の中だけで使います。', '직선 거리예요. 위치는 이 기기 안에서만 써요.', 'Straight-line distance. Your location is used only on this device.')); },
    () => show(false, T('位置を使えませんでした。ブラウザーの設定で許可できます。', '위치를 쓸 수 없었어요. 브라우저 설정에서 허용할 수 있어요.', 'Location was not available. You can allow it in your browser settings.')),
    { maximumAge: 600e3, timeout: 10e3 }
  );
});
for (const b of BEACHES) {
  const button = $('.heart', rows.get(b.slug));
  heart(button, b.slug, L(b.name));
  button.addEventListener('click', () => setTimeout(render, 420));
}
labelDays($('.day'));
segment($('.day'), state.day, (day) => { state.day = day; render(); });
segment($('.lv'), state.level, (level) => { state.level = level; store.set('level', level); render(); });
render();
load().then((data) => { state.data = data; labelDays($('.day'), data); render(); });

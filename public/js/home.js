import { BEACHES, LEVELS } from './beaches.js';
import { recommend } from './rules.js';
import { $, $$, dayOf, highTide, issuedLabel, labelDays, load, segment, startDay, waveLabel } from './data.js';

const SCENES = ['puka', 'sui', 'nori', 'gan'];
const home = $('.home'), heroes = $$('.hero img'), surge = $('.surge');
const state = { day: startDay(), level: 2, pick: 0, data: undefined };
try { const v = Number(localStorage.getItem('level') ?? 2); if (v in LEVELS) state.level = v; } catch { /* 保存できない環境では既定のまま */ }

const text = (id, value) => { $(`#${id}`).textContent = value; };
let kick = 0;

function show(id) {
  if (home.dataset.scene !== id) {
    home.dataset.scene = id;
    surge.style.animation = 'none'; void surge.offsetWidth; surge.style.animation = '';
  }
  for (const img of heroes) {
    if (img.dataset.src && img.dataset.pose === id) { img.src = img.dataset.src; delete img.dataset.src; }
    img.hidden = img.dataset.pose !== id;
  }
}

function render() {
  const { data, day, level, pick } = state, now = Date.now(), date = dayOf(day, now);
  if (data === undefined) return show(SCENES[level]);
  const { list, rest } = recommend(data, BEACHES, level, date, now);
  const r = rest ?? list[pick % list.length], none = rest?.why === 'nodata';
  show(none ? SCENES[level] : rest ? 'suya' : SCENES[level]);
  text('lead', none ? 'おすすめはお休み中' : rest ? '砂浜で見学の日' : `${LEVELS[level]}の人に合う海`);
  text('name', none ? '予報を確認中' : rest ? '海はおやすみ' : r.beach.name);
  $('#name').classList.toggle('long', !rest && r.beach.name.length > 5);
  text('why', none ? '新しい予報を読みこめていません。' : rest ? r.text : r.note || r.beach.lead);
  $('#next').style.visibility = list.length > 1 ? 'visible' : 'hidden';
  text('count', `${(pick % Math.max(list.length, 1)) + 1} / ${list.length}`);
  text('wind', none ? '−' : r.day.w.dir ?? '−');
  text('wave', none ? '−' : waveLabel(r.day.h));
  text('tide', none ? '−' : highTide(data, r.beach.tide, date));
  const last = Object.values(data?.areas ?? {}).map((a) => a?.issued).filter(Boolean).sort().pop();
  text('source', none ? (last ? `最後の予報は${issuedLabel(last)}` : '気象庁の予報') : `気象庁の予報・${r.label}（${issuedLabel(r.area.issued)}）`);
  const go = $('#go');
  go.href = rest ? '/guide/' : `/umi/${r.beach.slug}/?day=${day}`;
  go.textContent = rest ? '陸でできる練習を見る' : 'この海をくわしく見る';
}

labelDays($('.day'));
segment($('.day'), state.day, (day) => { Object.assign(state, { day, pick: 0 }); kick = 1; render(); });
const setLevel = segment($('.lv'), state.level, chooseLevel);
function chooseLevel(level) {
  Object.assign(state, { level, pick: 0 }); kick = 1;
  try { localStorage.setItem('level', level); } catch { /* 保存できなくても使える */ }
  render();
}
$('#next').addEventListener('click', () => { state.pick += 1; render(); });
render();
load().then((data) => { state.data = data; render(); });
setInterval(() => load().then((data) => { if (data) { state.data = data; render(); } }), 15 * 60e3);

// ほかのポーズは、最初の画面が出たあとで用意する。
addEventListener('load', () => setTimeout(() => {
  for (const img of heroes) if (img.dataset.src) new Image().src = img.dataset.src;
  for (const id of [...SCENES, 'suya']) new Image().src = `/img/word-${id}.webp`;
}, 1200));

// 左右スワイプでレベルを変える。
const stage = $('.stage');
let x0 = null;
stage.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
stage.addEventListener('pointerup', (e) => {
  if (x0 === null) return;
  const dx = e.clientX - x0, level = state.level + (dx < -46 ? 1 : dx > 46 ? -1 : 0);
  x0 = null;
  if (level !== state.level && level in LEVELS) { setLevel(level); chooseLevel(level); }
});

// 指やマウスに合わせて、文字とラッコを波のようにゆらす。
const [ghost, word, otter] = $$('.stage > .layer');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const a = { x: 0, y: 0 }, b = { x: 0, y: 0 };
let tx = 0, ty = 0, last = 0, raf = 0;
home.addEventListener('pointermove', (e) => {
  tx = (e.clientX / innerWidth - 0.5) * 2; ty = (e.clientY / innerHeight - 0.5) * 2; last = performance.now();
});
function tick(now) {
  raf = requestAnimationFrame(tick);
  const t = now / 1000, sea = home.dataset.scene === 'suya' ? 0 : 1, sin = Math.sin;
  if (now - last > 1600) { tx *= 0.97; ty *= 0.97; }
  kick *= 0.95;
  a.x += (tx * 16 - a.x) * 0.10; a.y += (ty * 12 - a.y) * 0.10;
  b.x += (a.x * 1.9 - b.x) * 0.06; b.y += (a.y * 1.9 - b.y) * 0.06;
  word.style.transform = `translate(${a.x + sin(t * 0.7) * 4 * sea}px,${a.y + sin(t) * 5 * sea}px)`;
  ghost.style.transform = `translate(${b.x + sin(t * 0.7 - 0.9) * 11 * sea}px,${b.y + 7 * sea + sin(t - 0.9) * 12 * sea + kick * 46}px)`;
  otter.style.transform = `translate(${-a.x * 0.8}px,${-a.y * 0.6 + sin(t * 1.35) * 7 * sea}px) rotate(${sin(t * 0.95) * 2.2 * sea}deg)`;
}
const motion = () => { cancelAnimationFrame(raf); if (!calm.matches) raf = requestAnimationFrame(tick); };
calm.addEventListener('change', motion);
motion();

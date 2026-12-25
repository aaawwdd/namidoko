import { BEACHES, LEVELS, TIDES } from './beaches.js';
import { judge } from './rules.js';
import { $, $$, clock, dayOf, dotDate, heart, highTide, issuedLabel, labelDays, load, minutesNow, segment, stamps, startDay, sunTimes, text, waveLabel } from './data.js';

const beach = BEACHES.find((b) => b.slug === document.body.dataset.beach);
const DEG = Object.fromEntries('北 北北東 北東 東北東 東 東南東 南東 南南東 南 南南西 南西 西南西 西 西北西 北西 北北西'.split(' ').map((d, i) => [d, i * 22.5]));
const node = (tag, attrs, value) => {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  if (value !== undefined) el.textContent = value;
  return el;
};
const state = { day: startDay(), data: undefined };

function drawWind(day) {
  const dir = day?.w.dir, arrow = $('#arrow');
  arrow.style.display = dir ? '' : 'none';
  if (!dir) return text('wind-text', '風の予報を読みこめていません。');
  const from = DEG[dir], off = Math.cos((from + 180 - beach.facing) * Math.PI / 180);
  arrow.setAttribute('transform', `translate(160 90) rotate(${from + 90})`);
  const word = off > 0.5 ? '陸から海へ吹く向き。サーファーは「オフショア」と呼ぶ。' : off < -0.5 ? '海から陸へ吹く向き。サーファーは「オンショア」と呼ぶ。' : '岸に沿って吹く向き。';
  text('wind-text', `${/ 後 .*の風/.test(day.wind) ? 'はじめの' : ''}${dir}の風は、${word}`);
}

const min = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const X = (m) => 12 + m / 1440 * 296;

function drawTide(tide, date) {
  const svg = $('#tide-pic');
  svg.replaceChildren();
  $('#tide-none').hidden = Boolean(tide);
  svg.style.display = tide ? '' : 'none';
  const [rise, set] = sunTimes(beach.at, date);
  text('sunrise', clock(rise)); text('sunset', clock(set));
  if (!tide) return;
  const peaks = tide.events.map((e) => [min(e.time), e.cm]);
  const pts = [...tide.hours.map((v, h) => [h * 60, v]).filter(([m]) => peaks.every((p) => Math.abs(p[0] - m) > 25)), ...peaks]
    .sort((p, q) => p[0] - q[0]);
  const values = pts.map((p) => p[1]), lo = Math.min(...values), hi = Math.max(...values);
  const Y = (v) => 124 - (v - lo) / Math.max(hi - lo, 1) * 62;
  const xy = pts.map(([m, v]) => [X(m), Y(v)]), at = (i) => xy[Math.max(0, Math.min(xy.length - 1, i))];
  const line = xy.map((p, i) => {
    if (!i) return `M${p.map((n) => n.toFixed(1)).join(' ')}`;
    const [a, b, c] = [at(i - 2), at(i - 1), at(i + 1)];
    return `C${[b[0] + (p[0] - a[0]) / 6, b[1] + (p[1] - a[1]) / 6, p[0] - (c[0] - b[0]) / 6, p[1] - (c[1] - b[1]) / 6, ...p].map((n) => n.toFixed(1)).join(' ')}`;
  }).join('');
  svg.append(
    node('rect', { x: X(0), y: 0, width: X(rise) - X(0), height: 180, fill: '#E3EAED' }),
    node('rect', { x: X(set), y: 0, width: X(1440) - X(set), height: 180, fill: '#E3EAED' }),
    node('path', { d: `${line}V180H${xy[0][0]}Z`, fill: beach.tone, 'fill-opacity': 0.16 }),
    node('path', { d: line, fill: 'none', stroke: beach.tone, 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
  );
  if (dayOf(state.day) === dayOf(0)) {
    const x = X(minutesNow());
    svg.append(
      node('path', { d: `M${x} 24V180`, stroke: '#D8452E', 'stroke-width': 2 }),
      node('rect', { x: Math.min(276, Math.max(0, x - 22)), y: 4, width: 44, height: 22, rx: 11, fill: '#D8452E' }),
      node('text', { x: Math.min(298, Math.max(22, x)), y: 19.5, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: '#fff' }, 'いま')
    );
  }
  for (const e of tide.events) {
    const x = X(min(e.time)), y = Y(e.cm), tx = Math.min(292, Math.max(28, x)), up = e.kind === '満潮';
    const label = { 'text-anchor': 'middle', x: tx, stroke: '#fff', 'stroke-width': 4, 'stroke-linejoin': 'round', 'paint-order': 'stroke' };
    svg.append(
      node('circle', { cx: x, cy: y, r: 5, fill: '#fff', stroke: beach.tone, 'stroke-width': 3 }),
      node('text', { ...label, y: up ? y - 30 : y + 22, 'font-size': 12, 'font-weight': 500, fill: '#435A65' }, e.kind),
      node('text', { ...label, y: up ? y - 13 : y + 39, 'font-size': 15, 'font-weight': 700, fill: '#0B2430' }, e.time)
    );
  }
  svg.setAttribute('aria-label', tide.events.map((e) => `${e.kind} ${e.time}`).join('、'));
}

function render() {
  const { data } = state;
  if (data === undefined) return;
  const now = Date.now(), date = dayOf(state.day, now), area = data?.areas?.[beach.area], day = area?.days?.[date];
  text('wind', day?.w.dir ?? '−');
  text('wave', day?.h ? waveLabel(day.h) : '−');
  text('tide', highTide(data, beach.tide, date));
  text('wind-jma', day?.wind ?? '−');
  text('wave-jma', day?.wave ?? '−');
  text('issued', area ? `（${issuedLabel(area.issued)}）` : '');
  const alerts = $('#alerts');
  alerts.replaceChildren(...(area?.warnings ?? []).map((w) => Object.assign(document.createElement('li'), { textContent: `${w.name} 発表中`, className: w.stop ? 'stop' : '' })));
  alerts.hidden = !area?.warnings?.length;
  const results = LEVELS.map((_, i) => judge(data, beach, i, date, now));
  $$('.fits li').forEach((li, i) => {
    li.classList.toggle('on', results[i].fit);
    $('span', li).textContent = results[i].fit ? '合う' : results[i].why === 'nodata' ? '確認中' : '見送り';
  });
  $('#stopped').hidden = !results.every((r) => r.why === 'nodata');
  const how = $('#how'), top = day?.h ? Math.min(3, Math.max(...day.h.seq)) : 0;
  how.hidden = !top;
  how.href = `/nami/?h=${top}`;
  $('span', how).textContent = `波${top}メートルは、どれくらい？`;
  drawWind(day);
  drawWeek(data);
  drawTide(data?.tides?.[beach.tide]?.[date], date);
}

// 1週間の潮
function drawWeek(data) {
  const days = data?.tides?.[beach.tide] ?? {}, body = $('#week');
  const rows = Array.from({ length: 7 }, (_, i) => dayOf(i)).map((date) => [date, days[date]]);
  // 干潮が夜中をまたぐ日もあるので、毎時の潮位もあわせて比べる。
  const gap = (t) => { const v = [...t.hours, ...t.events.map((e) => e.cm)].filter(Number.isFinite); return v.length ? Math.max(...v) - Math.min(...v) : 0; };
  const most = Math.max(1, ...rows.map(([, t]) => (t ? gap(t) : 0)));
  body.replaceChildren(...rows.map(([date, t], i) => {
    const d = new Date(`${date}T00:00:00Z`), tr = document.createElement('tr'), cell = (tag, value) => tr.append(Object.assign(document.createElement(tag), { textContent: value }));
    cell('th', `${d.getUTCDate()}日(${'日月火水木金土'[d.getUTCDay()]})`);
    for (const kind of ['満潮', '干潮']) cell('td', t?.events.filter((e) => e.kind === kind).map((e) => e.time).join('  ') || '−');
    const bar = document.createElement('td');
    if (t) bar.append(Object.assign(document.createElement('i'), { style: `width:${Math.round(gap(t) / most * 100)}%`, title: `${gap(t)}cm` }));
    tr.append(bar);
    if (i === state.day) tr.className = 'now';
    return tr;
  }));
}

// スタンプ
const stamp = $('#stamp'), went = $('#went');
function showStamp(date, press) {
  stamp.hidden = !date;
  went.setAttribute('aria-pressed', Boolean(date));
  $('span', went).textContent = date ? 'スタンプ帳' : '行った！';
  if (date) $('.when', stamp).textContent = dotDate(date);
  if (press) { stamp.classList.remove('press'); void stamp.offsetWidth; stamp.classList.add('press'); }
}
showStamp(stamps.all()[beach.slug]);
went.addEventListener('click', () => {
  if (stamps.all()[beach.slug]) { location.href = '/stamp/'; return; }
  stamps.set(beach.slug, dayOf(0));
  showStamp(dayOf(0), true);
});

heart($('#like'), beach.slug, beach.name);
$('#share').addEventListener('click', async () => {
  const url = location.origin + location.pathname, label = $('#share span');
  try {
    if (navigator.share) await navigator.share({ title: document.title, url });
    else { await navigator.clipboard.writeText(url); label.textContent = 'コピーした'; setTimeout(() => { label.textContent = '共有'; }, 1800); }
  } catch { /* 共有をやめたとき */ }
});
labelDays($('.day'));
segment($('.day'), state.day, (day) => { state.day = day; render(); });
text('station', TIDES[beach.tide]);
load().then((data) => { state.data = data; labelDays($('.day'), data); render(); });

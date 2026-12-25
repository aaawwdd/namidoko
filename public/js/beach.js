import { BEACHES, LEVELS, TIDES } from './beaches.js';
import { judge } from './rules.js';
import { $, $$, dayOf, highTide, issuedLabel, labelDays, load, segment, startDay, waveLabel } from './data.js';

const beach = BEACHES.find((b) => b.slug === document.body.dataset.beach);
const DEG = Object.fromEntries('北 北北東 北東 東北東 東 東南東 南東 南南東 南 南南西 南西 西南西 西 西北西 北西 北北西'.split(' ').map((d, i) => [d, i * 22.5]));
const text = (id, value) => { $(`#${id}`).textContent = value; };
const node = (tag, attrs, value) => {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  if (value !== undefined) el.textContent = value;
  return el;
};
const state = { day: startDay(), data: undefined };

function drawWind(day) {
  const dir = day?.w.dir, arrow = $('#arrow');
  arrow.toggleAttribute('hidden', !dir);
  arrow.style.display = dir ? '' : 'none';
  if (!dir) return text('wind-text', '風の予報を読みこめていません。');
  const from = DEG[dir], off = Math.cos((from + 180 - beach.facing) * Math.PI / 180);
  arrow.setAttribute('transform', `translate(160 90) rotate(${from + 90})`);
  const word = off > 0.5 ? '陸から海へ吹く向き。サーファーは「オフショア」と呼ぶ。' : off < -0.5 ? '海から陸へ吹く向き。サーファーは「オンショア」と呼ぶ。' : '岸に沿って吹く向き。';
  text('wind-text', `${/ 後 .*の風/.test(day.wind) ? 'はじめの' : ''}${dir}の風は、${word}`);
}

function drawTide(tide) {
  const svg = $('#tide-pic');
  svg.replaceChildren();
  $('#tide-none').hidden = Boolean(tide);
  svg.style.display = tide ? '' : 'none';
  if (!tide) return;
  const min = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  const peaks = tide.events.map((e) => [min(e.time), e.cm]);
  const pts = [...tide.hours.map((v, h) => [h * 60, v]).filter(([m]) => peaks.every((p) => Math.abs(p[0] - m) > 25)), ...peaks]
    .sort((p, q) => p[0] - q[0]);
  const values = pts.map((p) => p[1]), lo = Math.min(...values), hi = Math.max(...values);
  const X = (m) => 12 + m / 1440 * 296, Y = (v) => 118 - (v - lo) / Math.max(hi - lo, 1) * 56;
  const xy = pts.map(([m, v]) => [X(m), Y(v)]), at = (i) => xy[Math.max(0, Math.min(xy.length - 1, i))];
  const line = xy.map((p, i) => {
    if (!i) return `M${p.map((n) => n.toFixed(1)).join(' ')}`;
    const [a, b, c] = [at(i - 2), at(i - 1), at(i + 1)];
    return `C${[b[0] + (p[0] - a[0]) / 6, b[1] + (p[1] - a[1]) / 6, p[0] - (c[0] - b[0]) / 6, p[1] - (c[1] - b[1]) / 6, ...p].map((n) => n.toFixed(1)).join(' ')}`;
  }).join('');
  svg.append(
    node('path', { d: `${line}V160H${xy[0][0]}Z`, fill: '#D6E8ED' }),
    node('path', { d: line, fill: 'none', stroke: beach.tone, 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
  );
  for (const e of tide.events) {
    const x = X(min(e.time)), y = Y(e.cm), tx = Math.min(292, Math.max(28, x)), up = e.kind === '満潮';
    svg.append(
      node('circle', { cx: x, cy: y, r: 5, fill: '#fff', stroke: beach.tone, 'stroke-width': 3 }),
      node('text', { x: tx, y: up ? y - 32 : 146, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 500, fill: '#40565F' }, e.kind),
      node('text', { x: tx, y: up ? y - 14 : 164, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 700, fill: '#0E2630' }, e.time)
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
  alerts.replaceChildren(...(area?.warnings ?? []).map((w) => Object.assign(document.createElement('li'), { textContent: w.name, className: w.stop ? 'stop' : '' })));
  alerts.hidden = !area?.warnings?.length;
  const results = LEVELS.map((_, i) => judge(data, beach, i, date, now));
  $$('.fits li').forEach((li, i) => {
    li.classList.toggle('on', results[i].fit);
    $('span', li).textContent = results[i].fit ? '合う' : results[i].why === 'nodata' ? '確認中' : '見送り';
  });
  const stopped = results.every((r) => r.why === 'nodata');
  $('#stopped').hidden = !stopped;
  drawWind(day);
  drawTide(data?.tides?.[beach.tide]?.[date]);
}

labelDays($('.day'));
segment($('.day'), state.day, (day) => { state.day = day; render(); });
text('station', TIDES[beach.tide]);
load().then((data) => { state.data = data; render(); });

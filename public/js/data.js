// 予報の読みこみと、画面に出す文字の形。
import { jstDate } from './rules.js';

export const $ = (s, root = document) => root.querySelector(s);
export const $$ = (s, root = document) => [...root.querySelectorAll(s)];

export async function load() {
  try {
    const res = await fetch('/api/forecast');
    return res.ok ? await res.json() : null;
  } catch { return null; }
}

const jst = (ms) => new Date(ms + 9 * 3600e3);
export const dayOf = (i, now = Date.now()) => jstDate(now, i);
export const startDay = (now = Date.now()) => {
  const q = new URLSearchParams(location.search).get('day');
  return q === '0' || q === '1' ? Number(q) : jst(now).getUTCHours() >= 15 ? 1 : 0;
};
export const dateLabel = (date) => {
  const d = new Date(`${date}T00:00:00Z`);
  return `${d.getUTCDate()}日(${'日月火水木金土'[d.getUTCDay()]})`;
};
export const issuedLabel = (iso) => { const d = jst(Date.parse(iso)); return `${d.getUTCDate()}日${d.getUTCHours()}時発表`; };
export const waveLabel = (h) => h.seq.filter((v, i, a) => v !== a[i - 1]).join('→') + 'm';
export const highTide = (data, code, date) => data?.tides?.[code]?.[date]?.events.find((e) => e.kind === '満潮')?.time ?? '−';

export function segment(root, at, onPick) {
  const buttons = $$('button', root);
  const set = (i) => {
    root.style.setProperty('--at', i);
    buttons.forEach((b, k) => b.setAttribute(b.hasAttribute('aria-selected') ? 'aria-selected' : 'aria-pressed', k === i));
  };
  buttons.forEach((b, i) => b.addEventListener('click', () => { set(i); onPick(i); }));
  set(at);
  return set;
}

export function labelDays(root) {
  $$('small', root).forEach((el, i) => { el.textContent = dateLabel(dayOf(i)); });
}

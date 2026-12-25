// 予報の読みこみ、画面に出す文字の形、この端末に保存する好み。
import { jstDate } from './rules.js';
export { clock, sunTimes } from './rules.js';

export const $ = (s, root = document) => root.querySelector(s);
export const $$ = (s, root = document) => [...root.querySelectorAll(s)];
export const text = (id, value) => { $(`#${id}`).textContent = value; };

export async function load() {
  try {
    const res = await fetch('/api/forecast');
    return res.ok ? await res.json() : null;
  } catch { return null; }
}

// ---- 日にち
export const DAYS = 3;
const jst = (ms) => new Date(ms + 9 * 3600e3);
export const dayOf = (i, now = Date.now()) => jstDate(now, i);
export const startDay = (now = Date.now()) => {
  const q = new URLSearchParams(location.search).get('day');
  return ['0', '1', '2'].includes(q) ? Number(q) : jst(now).getUTCHours() >= 15 ? 1 : 0;
};
export const minutesNow = (now = Date.now()) => jst(now).getUTCHours() * 60 + jst(now).getUTCMinutes();
export const monthNow = (now = Date.now()) => jst(now).getUTCMonth();
export const issuedLabel = (iso) => { const d = jst(Date.parse(iso)); return `${d.getUTCDate()}日${d.getUTCHours()}時発表`; };

export function labelDays(root, data) {
  $$('button', root).forEach((b, i) => {
    const d = new Date(`${dayOf(i)}T00:00:00Z`);
    $('small', b).textContent = `${d.getUTCDate()}日`;
    // あさっての予報は、まだ発表されていない時間がある。
    if (data !== undefined && i === 2) b.disabled = !Object.values(data?.areas ?? {}).some((a) => a?.days?.[dayOf(2)]);
  });
}

// ---- 予報
export const waveLabel = (h) => h.seq.filter((v, i, a) => v !== a[i - 1]).join('→');
export const highTide = (data, code, date) => data?.tides?.[code]?.[date]?.events.find((e) => e.kind === '満潮')?.time ?? '−';

// ---- 保存（保存できない環境でも動く）
export const store = {
  get(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* 何もしない */ } }
};
export const startLevel = () => { const v = store.get('level', 2); return [0, 1, 2, 3].includes(v) ? v : 2; };

export const favorites = {
  list: () => { const v = store.get('favorites', []); return Array.isArray(v) ? v : []; },
  has: (slug) => favorites.list().includes(slug),
  toggle(slug) {
    const list = favorites.list(), on = !list.includes(slug);
    store.set('favorites', on ? [...list, slug] : list.filter((s) => s !== slug));
    return on;
  }
};
// 行った海のスタンプ。{ 海: 日付 }
export const stamps = {
  all: () => { const v = store.get('stamps', {}); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; },
  set(slug, date) { const all = stamps.all(); if (date) all[slug] = date; else delete all[slug]; store.set('stamps', all); }
};
export const dotDate = (date) => date.split('-').map(Number).join('.');

export function heart(button, slug, name) {
  const show = (on) => {
    button.setAttribute('aria-pressed', on);
    button.setAttribute('aria-label', on ? `${name}をお気に入りから外す` : `${name}をお気に入りに入れる`);
  };
  show(favorites.has(slug));
  button.onclick = () => { show(favorites.toggle(slug)); button.classList.remove('pop'); void button.offsetWidth; button.classList.add('pop'); };
}

// ---- 切りかえボタン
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

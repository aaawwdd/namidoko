// 予報の読みこみ、画面に出す文字の形、この端末に保存する好み。
import { jstDate } from './rules.js';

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

// ---- 日の出・日の入（計算値、分単位）
export function sunTimes([lat, lon], date) {
  const rad = Math.PI / 180, noon = Date.parse(`${date}T12:00:00+09:00`);
  const n = (noon - Date.UTC(2000, 0, 1, 12)) / 864e5;
  const g = (357.529 + 0.98560028 * n) * rad, q = 280.459 + 0.98564736 * n;
  const l = (q + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) * rad, e = 23.439 * rad;
  const ra = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l)) / rad, dec = Math.asin(Math.sin(e) * Math.sin(l));
  const eq = (((q - ra) % 360) + 540) % 360 - 180;
  const h = Math.acos((Math.sin(-0.833 * rad) - Math.sin(lat * rad) * Math.sin(dec)) / (Math.cos(lat * rad) * Math.cos(dec))) / rad;
  const mid = 720 + (135 - lon) * 4 - eq * 4;
  return [Math.round(mid - h * 4), Math.round(mid + h * 4)];
}
export const clock = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;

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

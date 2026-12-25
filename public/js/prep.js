import { $, $$, monthNow, store, text } from './data.js';

// 今月の服装
const months = $$('.months button'), suits = $$('.wear');
function month(i) {
  months.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  suits.forEach((s) => { s.hidden = s.dataset.wear !== months[i].dataset.wear; });
  text('month', i === monthNow() ? '今月の服装' : `${i + 1}月の服装`);
}
months.forEach((b, i) => b.addEventListener('click', () => month(i)));
month(monthNow());

// 持ち物
const boxes = $$('.check input');
const done = new Set(store.get('packed', []));
const count = () => text('left', boxes.every((b) => b.checked) ? '準備できた！' : `あと ${boxes.filter((b) => !b.checked).length}つ`);
const save = () => { store.set('packed', boxes.filter((b) => b.checked).map((b) => b.name)); count(); };
boxes.forEach((b) => { b.checked = done.has(b.name); b.addEventListener('change', save); });
$('#clear').addEventListener('click', () => { boxes.forEach((b) => { b.checked = false; }); save(); });
count();

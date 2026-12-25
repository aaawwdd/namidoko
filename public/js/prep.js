import { $, $$, monthName, monthNow, store, text } from './data.js';
import { T } from './lang.js';

// 今月の服装
const months = $$('.months button'), suits = $$('.wear');
function month(i) {
  months.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  suits.forEach((s) => { s.hidden = s.dataset.wear !== months[i].dataset.wear; });
  text('month', i === monthNow() ? T('今月の服装', '이번 달 옷차림', 'What to wear this month') : T(`${i + 1}月の服装`, `${i + 1}월 옷차림`, `What to wear in ${monthName(i)}`));
}
months.forEach((b, i) => b.addEventListener('click', () => month(i)));
month(monthNow());

// 持ち物
const boxes = $$('.check input');
const done = new Set(store.get('packed', []));
const count = () => { const n = boxes.filter((b) => !b.checked).length; text('left', n ? T(`あと ${n}つ`, `${n}개 남음`, `${n} to go`) : T('準備できた！', '준비 완료!', 'All set!')); };
const save = () => { store.set('packed', boxes.filter((b) => b.checked).map((b) => b.name)); count(); };
boxes.forEach((b) => { b.checked = done.has(b.name); b.addEventListener('change', save); });
$('#clear').addEventListener('click', () => { boxes.forEach((b) => { b.checked = false; }); save(); });
count();

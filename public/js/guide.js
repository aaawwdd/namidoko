import { $, $$, segment } from './data.js';
import { T } from './lang.js';

const topics = $$('.topic'), tabs = $('.tabs'), next = $('#next');
const names = $$('button', tabs).map((b) => b.textContent);
let at = Math.max(0, topics.findIndex((t) => `#${t.id}` === location.hash));

function show(i) {
  at = i;
  topics.forEach((t, k) => { t.hidden = k !== i; });
  next.textContent = i < names.length - 1 ? T(`つぎは「${names[i + 1]}」`, `다음은 ‘${names[i + 1]}’`, `Next: ${names[i + 1]}`) : T('はじめから見る', '처음부터 보기', 'Back to the start');
  history.replaceState(null, '', `#${topics[i].id}`);
}
// 下まで読んだあとに切りかえても、1番から見られるように上へ戻す。
const toTop = () => { const y = topics[at].getBoundingClientRect().top + scrollY - 76; if (scrollY > y) scrollTo({ top: y }); };
const set = segment(tabs, at, (i) => { show(i); toTop(); });
next.addEventListener('click', () => { const i = (at + 1) % names.length; set(i); show(i); toTop(); });
show(at);

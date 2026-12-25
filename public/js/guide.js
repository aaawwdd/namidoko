import { $, $$, segment } from './data.js';

const topics = $$('.topic'), tabs = $('.tabs'), next = $('#next');
const names = $$('button', tabs).map((b) => b.textContent);
let at = Math.max(0, topics.findIndex((t) => `#${t.id}` === location.hash));

function show(i) {
  at = i;
  topics.forEach((t, k) => { t.hidden = k !== i; });
  next.textContent = i < names.length - 1 ? `つぎは「${names[i + 1]}」` : 'はじめから見る';
  history.replaceState(null, '', `#${topics[i].id}`);
}
const set = segment(tabs, at, show);
next.addEventListener('click', () => { const i = (at + 1) % names.length; set(i); show(i); scrollTo({ top: 0 }); });
show(at);

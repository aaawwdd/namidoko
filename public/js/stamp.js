import { BEACHES } from './beaches.js';
import { $, $$, dotDate, stamps, text } from './data.js';

const cells = $$('.book li');
function render() {
  const all = stamps.all(), n = BEACHES.filter((b) => all[b.slug]).length;
  for (const li of cells) {
    const date = all[li.dataset.beach];
    li.classList.toggle('done', Boolean(date));
    $('.when', li).textContent = date ? dotDate(date) : '';
    $('button', li).hidden = !date;
  }
  text('got', n);
  $('.track i').style.width = `${n / BEACHES.length * 100}%`;
  text('rank', n === 0 ? 'まだ見ぬ海へ' : n < 4 ? '波さがし見習い' : n < 8 ? '波さがしの旅人' : n < BEACHES.length ? '波さがし名人' : 'ナミドコ博士');
  text('hint', n === 0 ? '海のページで「行った！」を押すと、ここにスタンプがたまる。' : n < BEACHES.length ? `あと${BEACHES.length - n}か所で、ぜんぶの海。` : 'ぜんぶの海を制覇！');
}
for (const li of cells) {
  $('button', li).addEventListener('click', () => {
    if (confirm('このスタンプを消しますか？')) { stamps.set(li.dataset.beach); render(); }
  });
}
render();

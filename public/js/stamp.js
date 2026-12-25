import { BEACHES } from './beaches.js';
import { T } from './lang.js';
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
  text('rank', n === 0 ? T('まだ見ぬ海へ', '아직 못 본 바다로', 'New seas await') : n < 5 ? T('波さがし見習い', '파도 찾기 견습생', 'Wave apprentice') : n < 12 ? T('波さがしの旅人', '파도 찾는 여행자', 'Wave traveller') : n < BEACHES.length ? T('波さがし名人', '파도 찾기 달인', 'Wave master') : T('ナミドコ博士', '나미도코 박사', 'Namidoko professor'));
  text('hint', n === 0 ? T('海のページで「行った！」を押すと、ここにスタンプがたまる。', '바다 페이지에서 ‘다녀왔어요!’를 누르면 여기에 스탬프가 모여요.', 'Press “I went!” on a beach page and its stamp appears here.') : n < BEACHES.length ? T(`あと${BEACHES.length - n}か所で、ぜんぶの海。`, `${BEACHES.length - n}곳만 더 가면 모든 바다 완성.`, `${BEACHES.length - n} more to visit them all.`) : T('ぜんぶの海を制覇！', '모든 바다를 정복했어요!', 'You have visited them all!'));
}
for (const li of cells) {
  $('button', li).addEventListener('click', () => {
    if (confirm(T('このスタンプを消しますか？', '이 스탬프를 지울까요?', 'Remove this stamp?'))) { stamps.set(li.dataset.beach); render(); }
  });
}
render();

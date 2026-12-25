// 波の高さくらべ
import { RANGE } from './beaches.js';
import { T } from './lang.js';
import { $, $$, text } from './data.js';

const WORDS = {
  0.5: [T('ひざくらい', '무릎 정도', 'Knee high'), T('小さく見えても、押す力はある。はじめての練習はここまで。', '작아 보여도 미는 힘이 있어요. 처음 연습은 여기까지.', 'Small, but it can still push you. The limit for first-timers.')],
  1: [T('腰くらい', '허리 정도', 'Waist high'), T('立っていると、体ごと動かされる高さ。', '서 있으면 몸이 통째로 밀리는 높이.', 'Enough to move your whole body while standing.')],
  1.5: [T('肩より上', '어깨보다 위', 'Above the shoulders'), T('乗りごたえが出てくる。人とボードの動きをよく見て。', '타는 맛이 나는 높이. 사람과 보드의 움직임을 잘 보세요.', 'Now it gets exciting. Watch other people and boards.')],
  2: [T('頭の上をこえる', '머리 위를 넘음', 'Over your head'), T('くずれる波に巻かれると、しばらく上がれないことも。', '무너지는 파도에 말리면 한동안 못 올라올 수도 있어요.', 'If it breaks on you, you may be held under for a while.')],
  2.5: [T('大人の約1.5倍', '어른 키의 약 1.5배', 'About 1.5 times an adult'), T('沖へ出るだけでも、体力と経験がいる。', '먼바다로 나가는 것만으로도 체력과 경험이 필요해요.', 'Even paddling out takes fitness and experience.')],
  3: [T('大人の2倍近く', '어른 키의 거의 2배', 'Nearly twice an adult'), T('見るだけにする人がほとんど。むりは禁物。', '대부분은 구경만 하는 높이. 무리는 금물.', 'Most people only watch. Do not push it.')]
};
const slider = $('#height');
function render() {
  const h = Number(slider.value), scene = $('.scene');
  scene.style.setProperty('--h', h);
  text('meters', h); text('like', WORDS[h][0]); text('note', WORDS[h][1]); text('peak', `${Math.round(h * 15) / 10}m`);
  slider.setAttribute('aria-valuetext', T(`${h}メートル、${WORDS[h][0]}`, `${h}미터, ${WORDS[h][0]}`, `${h} metres, ${WORDS[h][0]}`));
  $$('.fits li').forEach((li, i) => {
    const [lo, hi] = RANGE[i], on = h >= lo && h <= hi;
    li.classList.toggle('on', on);
    $('span', li).textContent = on ? T('合う', '맞음', 'Good') : T('見送り', '쉬기', 'Skip');
  });
}
const q = Number(new URLSearchParams(location.search).get('h'));
if (q) slider.value = Math.min(3, Math.max(0.5, Math.ceil(q * 2) / 2));
slider.addEventListener('input', render);
$$('.ticks button').forEach((b) => b.addEventListener('click', () => { slider.value = b.dataset.h; render(); }));
render();

// 波の高さくらべ
import { LEVELS, RANGE } from './beaches.js';
import { $, $$, text } from './data.js';

const WORDS = {
  0.5: ['ひざくらい', '小さく見えても、押す力はある。はじめての練習はここまで。'],
  1: ['腰くらい', '立っていると、体ごと動かされる高さ。'],
  1.5: ['肩より上', '乗りごたえが出てくる。人とボードの動きをよく見て。'],
  2: ['頭の上をこえる', 'くずれる波に巻かれると、しばらく上がれないことも。'],
  2.5: ['大人の約1.5倍', '沖へ出るだけでも、体力と経験がいる。'],
  3: ['大人の2倍近く', '見るだけにする人がほとんど。むりは禁物。']
};
const slider = $('#height');
function render() {
  const h = Number(slider.value), scene = $('.scene');
  scene.style.setProperty('--h', h);
  text('meters', h); text('like', WORDS[h][0]); text('note', WORDS[h][1]); text('peak', `${Math.round(h * 15) / 10}m`);
  slider.setAttribute('aria-valuetext', `${h}メートル、${WORDS[h][0]}`);
  $$('.fits li').forEach((li, i) => {
    const [lo, hi] = RANGE[i], on = h >= lo && h <= hi;
    li.classList.toggle('on', on);
    $('span', li).textContent = on ? '合う' : '見送り';
  });
}
const q = Number(new URLSearchParams(location.search).get('h'));
if (q) slider.value = Math.min(3, Math.max(0.5, Math.ceil(q * 2) / 2));
slider.addEventListener('input', render);
$$('.ticks button').forEach((b) => b.addEventListener('click', () => { slider.value = b.dataset.h; render(); }));
render();

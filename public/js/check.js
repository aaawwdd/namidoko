// レベル診断
import { LEVELS } from './beaches.js';
import { $, $$, store, text } from './data.js';

const QUESTIONS = [
  ['くずれたあとの白い波で、ボードに立てる？', '波が押してくれるので、最初に練習するところ。'],
  ['くずれる前の波に、自分の力だけで乗れる？', 'だれかに押してもらわずに、パドリングで。'],
  ['波にそって横へすべり、人をよけられる？', 'まっすぐ岸へ向かうだけでなく、向きを変えて。'],
  ['頭より高い波の日も、ひとりで沖へ出て戻れる？', '流れや大きな波にも、あわてずに。']
];
const RESULTS = [
  '0.5メートルまでの波で、足のつく所から。はじめはスクールで習うのがいちばん安全。',
  '1メートルまでの波で、乗る回数をふやそう。注意報の日は、むりせず見学。',
  '1〜2メートルの波へ。人が多い場所では、まわりをよく見て。',
  '1.5〜3メートルの波も。最後は、その日の体調と海を見て決めて。'
];
let at = 0;

function ask(i) {
  at = i;
  $('#ask').hidden = false; $('#result').hidden = true;
  text('q', QUESTIONS[i][0]); text('hint', QUESTIONS[i][1]);
  $$('.dots i').forEach((d, k) => d.classList.toggle('on', k <= i));
  const card = $('#ask'); card.classList.remove('turn'); void card.offsetWidth; card.classList.add('turn');
}
function finish(level) {
  $('#ask').hidden = true; $('#result').hidden = false;
  text('level', LEVELS[level]); text('about', RESULTS[level]);
  $$('#result [data-level]').forEach((s) => { s.style.display = Number(s.dataset.level) === level ? '' : 'none'; });
  store.set('level', level);
  $('#level').focus();
}
$('#yes').addEventListener('click', () => (at < 3 ? ask(at + 1) : finish(3)));
$('#no').addEventListener('click', () => finish([0, 1, 1, 2][at]));
$('#again').addEventListener('click', () => ask(0));
ask(0);

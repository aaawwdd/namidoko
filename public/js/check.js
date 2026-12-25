// レベル診断
import { LEVELS } from './beaches.js';
import { $, $$, store, text } from './data.js';
import { L, T } from './lang.js';

const QUESTIONS = [
  [T('くずれたあとの白い波で、ボードに立てる？', '부서진 뒤의 하얀 파도에서 보드 위에 설 수 있나요?', 'Can you stand up in the white water after a wave has broken?'), T('波が押してくれるので、最初に練習するところ。', '파도가 밀어 주기 때문에 가장 먼저 연습하는 곳이에요.', 'It pushes you along, so this is where everyone starts.')],
  [T('くずれる前の波に、自分の力だけで乗れる？', '무너지기 전의 파도를 혼자 힘으로 탈 수 있나요?', 'Can you catch a wave by yourself before it breaks?'), T('だれかに押してもらわずに、パドリングで。', '누가 밀어 주지 않아도, 패들링만으로.', 'By paddling, without anyone pushing you.')],
  [T('波にそって横へすべり、人をよけられる？', '파도를 따라 옆으로 달리며 사람을 피할 수 있나요?', 'Can you ride along the wave and steer around people?'), T('まっすぐ岸へ向かうだけでなく、向きを変えて。', '해변 쪽으로 곧장 가는 것만이 아니라, 방향을 바꾸면서.', 'Turning, not just going straight to the beach.')],
  [T('頭より高い波の日も、ひとりで沖へ出て戻れる？', '머리보다 높은 파도에서도 혼자 나갔다 돌아올 수 있나요?', 'Can you paddle out and get back alone when waves are over your head?'), T('流れや大きな波にも、あわてずに。', '물살이나 큰 파도에도 당황하지 않고.', 'Staying calm in currents and big sets.')]
];
const RESULTS = [
  T('0.5メートルまでの波で、足のつく所から。はじめはスクールで習うのがいちばん安全。', '0.5미터까지의 파도에서, 발이 닿는 곳부터. 처음엔 강습에서 배우는 게 가장 안전해요.', 'Start in waves up to 0.5 m where you can stand. A surf school is the safest first step.'),
  T('1メートルまでの波で、乗る回数をふやそう。注意報の日は、むりせず見学。', '1미터까지의 파도에서 많이 타 보세요. 주의보가 있는 날은 무리하지 말고 구경만.', 'Catch as many waves as you can, up to 1 m. On advisory days, just watch.'),
  T('1〜2メートルの波へ。人が多い場所では、まわりをよく見て。', '1~2미터 파도에 도전. 사람이 많은 곳에서는 주변을 잘 보세요.', 'Go for 1–2 m waves. In crowded spots, keep looking around you.'),
  T('1.5〜3メートルの波も。最後は、その日の体調と海を見て決めて。', '1.5~3미터 파도까지. 마지막엔 그날의 몸 상태와 바다를 보고 정하세요.', 'Up to 1.5–3 m. In the end, decide by how you feel and what the sea looks like.')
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
  text('level', L(LEVELS[level])); text('about', RESULTS[level]);
  $$('#result [data-level]').forEach((s) => { s.style.display = Number(s.dataset.level) === level ? '' : 'none'; });
  store.set('level', level);
  $('#level').focus();
}
$('#yes').addEventListener('click', () => (at < 3 ? ask(at + 1) : finish(3)));
$('#no').addEventListener('click', () => finish([0, 1, 1, 2][at]));
$('#again').addEventListener('click', () => ask(0));
ask(0);

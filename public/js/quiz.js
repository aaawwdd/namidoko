// 海のルールクイズ。選択肢のいちばん上が正解（表示のときに並べかえる）。
import { $, $$, text } from './data.js';
import { T } from './lang.js';

const QUIZ = [
  [T('1つの波に、乗っていいのは？', '파도 하나에 탈 수 있는 사람은?', 'How many people may ride one wave?'), [T('1人だけ', '한 명만', 'Only one'), T('2人まで', '두 명까지', 'Up to two'), T('何人でも', '몇 명이든', 'As many as you like')], T('1つの波に1人が基本。ぶつかると大けがになる。', '파도 하나에 한 명이 기본. 부딪히면 크게 다쳐요.', 'One wave, one surfer. Collisions cause serious injuries.')],
  [T('同じ波をねらう人がいる。優先されるのは？', '같은 파도를 노리는 사람이 있어요. 먼저인 사람은?', 'Someone else wants the same wave. Who has priority?'), [T('波がくずれはじめる場所に近い人', '파도가 무너지기 시작하는 곳에 가까운 사람', 'The one closest to where it starts to break'), T('岸にいちばん近い人', '해변에 가장 가까운 사람', 'The one closest to the shore'), T('先に声を出した人', '먼저 소리친 사람', 'The one who shouted first')], T('くずれはじめる場所（ピーク）に近い人が優先。', '무너지기 시작하는 곳(피크)에 가까운 사람이 먼저예요.', 'The surfer nearest the peak has priority.')],
  [T('だれかが乗っている波の、進む先から乗った。これは？', '누군가 타고 있는 파도의 앞쪽에서 탔어요. 이건?', 'You take off in front of someone already riding. This is…'), [T('前乗り。してはいけない', '끼어들기. 하면 안 돼요', 'Dropping in. Never do it'), T('合流。あいさつすればいい', '합류. 인사하면 괜찮아요', 'Joining in. Fine if you say hello')], T('「前乗り」は、いちばんやってはいけないこと。', '끼어들기(드롭인)는 가장 하면 안 되는 일이에요.', 'Dropping in is the number one thing not to do.')],
  [T('沖へ出るとき、どこを通る？', '먼바다로 나갈 때 어디로 지나가나요?', 'Which way do you paddle out?'), [T('波に乗る人のじゃまにならない外側', '타는 사람을 방해하지 않는 바깥쪽', 'Around the outside, clear of riders'), T('波がくずれているまんなか', '파도가 무너지는 한가운데', 'Right through the breaking waves')], T('乗っている人の進路をさけて、遠回りする。', '타고 있는 사람의 길을 피해 멀리 돌아가요.', 'Take the long way round and stay out of riders’ paths.')],
  [T('沖へ流された。どう泳ぐ？', '먼바다로 떠내려가요. 어떻게 헤엄치나요?', 'You are being carried out. How do you swim?'), [T('岸と平行に泳ぐ', '해변과 나란히 헤엄친다', 'Parallel to the shore'), T('岸へまっすぐ、全力で泳ぐ', '해변으로 곧장, 온 힘으로', 'Straight for the shore, as hard as you can')], T('流れのはばは、せまいことが多い。横へ出てから岸へ向かう。', '물살의 폭은 좁은 경우가 많아요. 옆으로 빠져나온 뒤 해변으로 가요.', 'The current is usually narrow. Get out sideways, then head in.')],
  [T('大きな波が来た。うしろに人がいる。ボードは？', '큰 파도가 왔어요. 뒤에 사람이 있어요. 보드는?', 'A big wave comes and someone is behind you. Your board?'), [T('しっかり持って、放さない', '꽉 잡고 놓지 않는다', 'Hold on tight and do not let go'), T('放り投げて、もぐる', '던지고 잠수한다', 'Throw it away and dive')], T('放したボードは、うしろの人にぶつかる。', '놓친 보드는 뒷사람에게 부딪혀요.', 'A loose board hits the person behind you.')],
  [T('雷の音が聞こえた。どうする？', '천둥소리가 들려요. 어떻게 하나요?', 'You hear thunder. What do you do?'), [T('すぐに海から上がる', '바로 바다에서 나온다', 'Get out of the water at once'), T('雨がふるまで続ける', '비가 올 때까지 계속한다', 'Carry on until it rains')], T('海の上には、かくれる所がない。音が聞こえたら、もう近い。', '바다 위에는 숨을 곳이 없어요. 소리가 들리면 이미 가까운 거예요.', 'There is no shelter at sea. If you can hear it, it is already close.')],
  [T('ボードから落ちるときは？', '보드에서 떨어질 때는?', 'How should you fall off?'), [T('お尻から落ちて、頭を守る', '엉덩이부터 떨어지고 머리를 보호한다', 'Bottom first, protecting your head'), T('頭から飛びこむ', '머리부터 뛰어든다', 'Dive in head first')], T('浅い場所では、頭や首をけがすることがある。', '얕은 곳에서는 머리나 목을 다칠 수 있어요.', 'In shallow water you can injure your head or neck.')],
  [T('波浪注意報が出ている。はじめての人は？', '파랑 주의보가 나왔어요. 처음인 사람은?', 'A High Waves Advisory is in effect. What should a first-timer do?'), [T('海に入らない', '바다에 들어가지 않는다', 'Stay out of the water'), T('足がつく所ならいい', '발이 닿는 곳이면 괜찮다', 'It is fine where you can stand')], T('足がつく所でも、強い波にさらわれることがある。', '발이 닿는 곳에서도 강한 파도에 휩쓸릴 수 있어요.', 'Strong waves can sweep you away even where you can stand.')],
  [T('海の事故を見つけた。電話は？', '바다 사고를 봤어요. 일본에서 전화할 곳은?', 'You see an accident at sea in Japan. Which number?'), [T('118番', '118번', '118'), T('117番', '117번', '117')], T('118番は海上保安庁。場所と、何があったかを伝える。', '118번은 일본 해상보안청이에요. 장소와 상황을 알리세요.', '118 is the Japan Coast Guard. Tell them where you are and what happened.')]
];
let at = 0, score = 0;
const shuffle = (n) => { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const face = (id) => $$('.face').forEach((img) => { img.hidden = img.dataset.face !== id; });

function ask() {
  const [q, options] = QUIZ[at];
  $('#play').hidden = false; $('#result').hidden = true; $('#answer').hidden = true;
  face('think');
  text('no', `${at + 1} / ${QUIZ.length}`); text('q', q);
  $('.track i').style.width = `${at / QUIZ.length * 100}%`;
  $('#options').replaceChildren(...shuffle(options.length).map((i) => {
    const b = Object.assign(document.createElement('button'), { type: 'button', textContent: options[i] });
    b.addEventListener('click', () => reply(b, i === 0));
    b.dataset.right = i === 0;
    return b;
  }));
}
function reply(button, right) {
  if (right) score += 1;
  for (const b of $$('#options button')) { b.disabled = true; b.classList.toggle('right', b.dataset.right === 'true'); }
  button.classList.toggle('wrong', !right);
  face(right ? 'joy' : 'think');
  text('mark', right ? T('正解！', '정답!', 'Correct!') : T('ざんねん', '아쉬워요', 'Not quite')); $('#mark').classList.toggle('bad', !right);
  text('why', QUIZ[at][2]);
  $('#answer').hidden = false;
  text('next', at < QUIZ.length - 1 ? T('つぎの問題', '다음 문제', 'Next question') : T('結果を見る', '결과 보기', 'See my result'));
  $('.track i').style.width = `${(at + 1) / QUIZ.length * 100}%`;
  $('#next').focus({ preventScroll: true });
}
$('#next').addEventListener('click', () => {
  at += 1;
  if (at < QUIZ.length) return ask();
  $('#play').hidden = true; $('#result').hidden = false;
  text('score', score);
  text('title', score === QUIZ.length ? T('海のルール博士', '바다 규칙 박사', 'Sea rules professor') : score >= 7 ? T('あと少しで博士', '박사까지 조금만 더', 'Almost a professor') : T('ガイドでもう一度', '가이드에서 한 번 더', 'Have another look at the guide'));
  text('about', score === QUIZ.length ? T('満点！ その知識で、みんなの海を守って。', '만점! 그 지식으로 모두의 바다를 지켜 주세요.', 'Full marks! Use it to keep the sea safe for everyone.') : T('まちがえた所は、海へ行く前にもう一度。', '틀린 부분은 바다에 가기 전에 다시 한번 보세요.', 'Go over the ones you missed before you head out.'));
});
$('#again').addEventListener('click', () => { at = 0; score = 0; ask(); });
ask();

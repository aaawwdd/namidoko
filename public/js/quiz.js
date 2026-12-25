// 海のルールクイズ。選択肢のいちばん上が正解（表示のときに並べかえる）。
import { $, $$, text } from './data.js';

const QUIZ = [
  ['1つの波に、乗っていいのは？', ['1人だけ', '2人まで', '何人でも'], '1つの波に1人が基本。ぶつかると大けがになる。'],
  ['同じ波をねらう人がいる。優先されるのは？', ['波がくずれはじめる場所に近い人', '岸にいちばん近い人', '先に声を出した人'], 'くずれはじめる場所（ピーク）に近い人が優先。'],
  ['だれかが乗っている波の、進む先から乗った。これは？', ['前乗り。してはいけない', '合流。あいさつすればいい'], '「前乗り」は、いちばんやってはいけないこと。'],
  ['沖へ出るとき、どこを通る？', ['波に乗る人のじゃまにならない外側', '波がくずれているまんなか'], '乗っている人の進路をさけて、遠回りする。'],
  ['沖へ流された。どう泳ぐ？', ['岸と平行に泳ぐ', '岸へまっすぐ、全力で泳ぐ'], '流れのはばは、せまいことが多い。横へ出てから岸へ向かう。'],
  ['大きな波が来た。うしろに人がいる。ボードは？', ['しっかり持って、放さない', '放り投げて、もぐる'], '放したボードは、うしろの人にぶつかる。'],
  ['雷の音が聞こえた。どうする？', ['すぐに海から上がる', '雨がふるまで続ける'], '海の上には、かくれる所がない。音が聞こえたら、もう近い。'],
  ['ボードから落ちるときは？', ['お尻から落ちて、頭を守る', '頭から飛びこむ'], '浅い場所では、頭や首をけがすることがある。'],
  ['波浪注意報が出ている。はじめての人は？', ['海に入らない', '足がつく所ならいい'], '足がつく所でも、強い波にさらわれることがある。'],
  ['海の事故を見つけた。電話は？', ['118番', '117番'], '118番は海上保安庁。場所と、何があったかを伝える。']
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
  text('mark', right ? '正解！' : 'ざんねん'); $('#mark').classList.toggle('bad', !right);
  text('why', QUIZ[at][2]);
  $('#answer').hidden = false;
  text('next', at < QUIZ.length - 1 ? 'つぎの問題' : '結果を見る');
  $('.track i').style.width = `${(at + 1) / QUIZ.length * 100}%`;
  $('#next').focus({ preventScroll: true });
}
$('#next').addEventListener('click', () => {
  at += 1;
  if (at < QUIZ.length) return ask();
  $('#play').hidden = true; $('#result').hidden = false;
  text('score', score);
  text('title', score === QUIZ.length ? '海のルール博士' : score >= 7 ? 'あと少しで博士' : 'ガイドでもう一度');
  text('about', score === QUIZ.length ? '満点！ その知識で、みんなの海を守って。' : 'まちがえた所は、海へ行く前にもう一度。');
});
$('#again').addEventListener('click', () => { at = 0; score = 0; ask(); });
ask();

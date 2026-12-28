// レベル診断、波の高さくらべ、クイズ、スタンプ帳
import { BEACHES, LEVELS } from '../../public/js/beaches.js';
import { L, T, to } from '../../public/js/lang.js';
import { bar, head, link, make, site, stampArt, wave } from '../parts.mjs';

const face = (id, alt) => `<img class="face" src="/img/free-${id}.webp" alt="${alt}" width="560" height="560">`;
const joy = () => face('joy', T('両手をあげてよろこぶラッコ', '두 손을 들고 기뻐하는 해달', 'Otter cheering with both hands up'));
const again = () => T('もう一度', '다시 하기', 'Start over');

export const check = () => make('/shindan/', () => ({
  title: `${T('サーフィンのレベル診断', '서핑 레벨 진단', 'What is your surf level?')}｜${site()}`, description: T('質問に答えるだけで、自分に合う波の高さがわかる。', '질문에 답하면 나에게 맞는 파도 높이를 알 수 있어요.', 'Answer a few questions to find the wave height that suits you.'), script: 'check',
  body: `${bar()}
<main class="page plain text">
${head(T('レベル診断', '레벨 진단', 'Find my level'))}
<section class="card play" id="ask" aria-live="polite">
<div class="dots" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
${face('think', T('考えるラッコ', '생각하는 해달', 'Otter thinking'))}
<h2 id="q"></h2><p class="small" id="hint"></p>
<div class="acts"><button type="button" class="go" id="yes">${T('できる', '할 수 있어요', 'Yes, I can')}</button><button type="button" class="go sub" id="no">${T('まだ', '아직이요', 'Not yet')}</button></div>
</section>
<section class="card play" id="result" hidden>
${joy()}
<p class="lead">${T('あなたに合うのは', '나에게 맞는 레벨은', 'Your level is')}</p><h2 class="big-word" id="level" tabindex="-1"></h2>
<div class="reach">${[T('波 0.5メートルまで', '파도 0.5m까지', 'Waves up to 0.5 m'), T('波 1メートルまで', '파도 1m까지', 'Waves up to 1 m'), T('波 1〜2メートル', '파도 1~2m', 'Waves 1–2 m'), T('波 1.5〜3メートル', '파도 1.5~3m', 'Waves 1.5–3 m')].map((t, i) => `<span data-level="${i}">${wave(i)}${t}</span>`).join('')}</div>
<p id="about"></p>
<div class="acts"><a class="go" href="${to('/')}">${T('地図で海をさがす', '지도에서 찾기', 'Find a beach')}</a><button type="button" class="go sub" id="again">${again()}</button></div>
<p class="small">${T('目安です。まようときは、下のレベルをえらんでください。', '참고용이에요. 헷갈리면 낮은 레벨을 고르세요.', 'This is only a guide. If in doubt, choose the lower level.')}</p>
</section>
</main>`
}));

// ---- 波の高さくらべ。1メートルを 48 として描く。
const M = 48, GROUND = 232;
const ADULT = '<circle cx="0" cy="-75" r="7"></circle><path d="M0 -61V-36" stroke-width="15"></path><path d="M-4 -34V-3M4 -34V-3" stroke-width="6.5"></path><path d="M-9 -61L-13 -38M9 -61L13 -38" stroke-width="5"></path>';
const ruler = (m) => `<path d="M0 ${GROUND - m * M}H360" stroke="#fff" stroke-width="1.5" stroke-dasharray="2 6" stroke-linecap="round" opacity=".85"></path><text x="352" y="${GROUND - m * M - 5}" text-anchor="end" font-size="12" font-weight="700" fill="#fff">${m}m</text>`;
export const size = () => make('/nami/', () => ({
  title: `${T('波の高さくらべ｜1メートルはどれくらい？', '파도 높이 비교｜1미터는 어느 정도?', 'How big is a 1 metre wave?')}｜${site()}`, description: T('0.5メートルから3メートルの波を、大人やラッコとくらべて見る。', '0.5미터부터 3미터까지의 파도를 어른, 해달과 비교해 보기.', 'Compare waves from 0.5 m to 3 m with an adult and an otter.'), script: 'wave',
  body: `${bar()}
<main class="page plain text">
${head(T('波の高さくらべ', '파도 높이 비교', 'How big is a wave?'))}
<section class="card">
<div class="scene"><svg viewBox="0 0 360 260" role="img" aria-label="${T('大人とラッコと波の高さをくらべる絵', '어른, 해달, 파도의 높이를 비교하는 그림', 'Picture comparing an adult, an otter and a wave')}">
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5DB7D6"></stop><stop offset="1" stop-color="#BFE6EF"></stop></linearGradient><linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2BA9C4"></stop><stop offset="1" stop-color="#0B5F80"></stop></linearGradient></defs>
<rect width="360" height="260" fill="url(#sky)"></rect>${[1, 2, 3, 4].map(ruler).join('')}
<g class="surf"><path d="M330 0C292 0 262 -10 236 -34C206 -62 190 -100 142 -100C104 -100 84 -76 82 -48C92 -66 112 -72 126 -62C146 -48 132 -14 84 -5C56 0 30 0 0 0Z" fill="url(#water)"></path><path d="M126 -62C146 -48 132 -14 84 -5C100 -22 108 -44 126 -62Z" fill="#083F57" opacity=".35"></path><path d="M238 -30C210 -58 190 -88 150 -90M214 -26C196 -44 184 -62 160 -70M190 -14C176 -28 170 -40 156 -48" fill="none" stroke="#9ADDEA" stroke-width="3.5" stroke-linecap="round" opacity=".7"></path><g fill="#fff"><path d="M142 -104C102 -104 78 -80 76 -44C74 -36 86 -34 90 -44C98 -66 114 -74 130 -66C126 -78 134 -84 146 -84C166 -84 182 -76 196 -62C184 -86 168 -104 142 -104Z"></path><circle cx="78" cy="-42" r="9"></circle><circle cx="68" cy="-34" r="6"></circle><circle cx="86" cy="-32" r="6.5"></circle><circle cx="74" cy="-22" r="4"></circle><circle cx="60" cy="-22" r="3"></circle><path d="M0 0C18 -12 32 -4 44 -10C60 -18 72 -4 88 -10C100 -14 108 -4 122 0Z"></path></g></g>
<rect y="${GROUND}" width="360" height="28" fill="#0B5F80"></rect><path d="M0 ${GROUND + 2}C30 ${GROUND - 4} 60 ${GROUND + 8} 90 ${GROUND + 2}S150 ${GROUND - 4} 180 ${GROUND + 2}S240 ${GROUND + 8} 270 ${GROUND + 2}S330 ${GROUND - 4} 360 ${GROUND + 2}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"></path>
<g class="tall"><path d="M150 ${GROUND}H352" stroke="#FFD766" stroke-width="3" stroke-dasharray="8 7" stroke-linecap="round"></path></g>
<g fill="#0B2430" stroke="#0B2430" stroke-linecap="round" stroke-linejoin="round" transform="translate(36 ${GROUND})">${ADULT}</g><image href="/img/free-hello.webp" x="54" y="${GROUND - 51}" width="60" height="60"></image>
<g font-size="12" font-weight="700" text-anchor="middle" fill="#fff"><text x="36" y="253">${T('大人', '어른', 'Adult')} 1.7m</text><text x="104" y="253">${T('ラッコ', '해달', 'Otter')} 1m</text></g>
</svg></div>
<div class="read" aria-live="polite"><strong class="num"><span id="meters"></span><small>${T('メートル', '미터', 'm')}</small></strong><div><b id="like"></b><p class="small" id="note"></p></div></div>
<input type="range" id="height" min="0.5" max="3" step="0.5" value="1" aria-label="${T('波の高さ', '파도 높이', 'Wave height')}">
<div class="ticks">${[0.5, 1, 1.5, 2, 2.5, 3].map((h) => `<button type="button" data-h="${h}">${h}</button>`).join('')}</div>
</section>
<section class="card"><h2>${T('だれに合う高さ？', '누구에게 맞는 높이?', 'Who does it suit?')}</h2><ul class="fits">${LEVELS.map((l, k) => `<li>${wave(k)}${L(l)}<span>−</span></li>`).join('')}</ul></section>
<section class="card"><h2>${T('予報より大きい波も来る', '예보보다 큰 파도도 와요', 'Some waves are bigger than forecast')}</h2><p>${T('予報の高さは、大きいほうから3分の1の波をならした値。100の波に1つ（およそ10〜20分に1回）は、約1.5倍の波が来ます。いまの高さなら <strong id="peak"></strong>。黄色い点線がその高さです。', '예보 높이는 큰 쪽부터 3분의 1에 드는 파도의 평균이에요. 파도 100개 중 하나(약 10~20분에 한 번)는 약 1.5배로 와요. 지금 높이라면 <strong id="peak"></strong>, 노란 점선이 그 높이예요.', 'The forecast height is the average of the highest third of waves. About one wave in 100 (every 10–20 minutes) is roughly 1.5 times higher. For this height that is <strong id="peak"></strong>, shown by the yellow line.')}</p><p class="small">${T('出典：気象庁ホームページ', '출처: 일본 기상청 홈페이지', 'Source: JMA website')} ${link('https://www.data.jma.go.jp/kaiyou/db/wave/comment/elmknwl.html', '有義波とは')}</p></section>
</main>`
}));

export const quiz = () => make('/quiz/', () => ({
  share: 'quiz', title: `${T('サーフィンのルールクイズ', '서핑 규칙 퀴즈', 'Surf etiquette quiz')}｜${site()}`, description: T('サーフィンのルールと海の安全を、10問のクイズで覚える。', '서핑 규칙과 바다 안전을 10문제 퀴즈로 배우기.', 'Learn surf etiquette and sea safety with a 10-question quiz.'), script: 'quiz',
  body: `${bar()}
<main class="page plain text">
${head(T('海のルールクイズ', '바다 규칙 퀴즈', 'Sea rules quiz'))}
<section class="card play" id="play">
<div class="track"><i></i></div><p class="small num" id="no"></p>
<div class="faces"><img class="face" data-face="think" src="/img/free-think.webp" alt="" width="560" height="560"><img class="face" data-face="joy" src="/img/free-joy.webp" alt="" width="560" height="560" hidden></div>
<h2 id="q"></h2>
<div class="options" id="options"></div>
<div class="answer" id="answer" aria-live="polite" hidden><strong id="mark"></strong><p id="why"></p><button type="button" class="go" id="next"></button></div>
</section>
<section class="card play" id="result" hidden>
${joy()}
<p class="lead">${T('10問中', '10문제 중', 'Out of 10')}</p><h2 class="big-word num"><span id="score"></span>${T('問 正解', '문제 정답', ' correct')}</h2>
<h2 id="title"></h2><p id="about"></p>
<div class="acts"><a class="go" href="${to('/guide/')}#rules">${T('ルールを絵で見る', '그림으로 규칙 보기', 'See the rules')}</a><button type="button" class="go sub" id="again">${again()}</button></div>
</section>
</main>`
}));

export const book = () => make('/stamp/', () => ({
  title: `${T('スタンプ帳', '스탬프북', 'Stamp book')}｜${site()}`, description: T(`行ったサーフィンの海のスタンプを、ラッコといっしょに${BEACHES.length}か所あつめる。`, `다녀온 일본 서핑 바다의 스탬프를 해달과 함께 ${BEACHES.length}곳 모으기.`, `Collect an otter stamp for each of the ${BEACHES.length} surf beaches you visit in Japan.`), script: 'stamp',
  body: `${bar('/stamp/')}
<main class="page plain">
${head(T('スタンプ帳', '스탬프북', 'Stamp book'))}
<section class="card count-card"><div><strong class="num"><span id="got">0</span><small> / ${BEACHES.length}</small></strong><b id="rank"></b></div><div class="track"><i></i></div><p class="small" id="hint"></p></section>
<section class="card"><ul class="book">${BEACHES.map((b) => `<li data-beach="${b.slug}" style="--tone:${b.tone}"><a href="${to(`/umi/${b.slug}/`)}" aria-label="${L(b.name)}"><span class="stamp">${stampArt(b)}</span></a><button type="button" hidden aria-label="${T(`${L(b.name)}のスタンプを消す`, `${L(b.name)} 스탬프 지우기`, `Remove the ${L(b.name)} stamp`)}">${T('消す', '지우기', 'Remove')}</button></li>`).join('')}</ul></section>
<p class="small foot">${T('スタンプは、このブラウザーの中だけに残ります。', '스탬프는 이 브라우저 안에만 남아요.', 'Stamps are kept only in this browser.')}</p>
</main>`
}));

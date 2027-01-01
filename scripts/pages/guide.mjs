// はじめてガイドと、行く前の準備
import { T, to } from '../../public/js/lang.js';
import { RIGHT, bar, head, icon, make, site } from '../parts.mjs';

const tile = (href, img, t, sub) => `<a class="tile" href="${to(href)}"><img src="/img/${img}" alt="" width="560" height="560" loading="lazy"><strong>${t}</strong><span>${sub}</span></a>`;
const tiles = () => [
  tile('/quiz/', 'free-think.webp', T('海のルールクイズ', '바다 규칙 퀴즈', 'Sea rules quiz'), T('10問でうでだめし', '10문제로 실력 확인', '10 quick questions')),
  tile('/nami/', 'free-hello.webp', T('波の高さくらべ', '파도 높이 비교', 'How big is a wave?'), T('1mってどれくらい？', '1m는 어느 정도?', 'See 1 m next to a person')),
  tile('/shindan/', 'free-joy.webp', T('レベル診断', '레벨 진단', 'Find my level'), T('質問に答えるだけ', '질문에 답하기만 하면 끝', 'Just answer a few questions')),
  tile('/stamp/', 'wear-spring.webp', T('スタンプ帳', '스탬프북', 'Stamp book'), T('行った海をあつめる', '다녀온 바다 모으기', 'Collect the beaches you visit'))
].join('');

// [見出し, 説明, 絵の説明]
const topics = () => [
  ['paddling', T('パドリング', '패들링', 'Paddling'), T('うつぶせで、腕で水をかいて進む。', '엎드려서 팔로 물을 저어 나아가기.', 'Lie on your front and pull yourself along with your arms.'), [
    [T('まんなかに寝る', '가운데에 엎드리기', 'Lie in the middle'), T('体をボードの中心にそろえる。先が水に沈まない位置に。', '몸을 보드 중심에 맞춰요. 보드 앞이 물에 잠기지 않는 위치로.', 'Line your body up with the centre of the board, with the nose just clear of the water.'), T('ボードの中心にうつぶせになるラッコ', '보드 가운데에 엎드린 해달', 'Otter lying on the centre of a board')],
    [T('胸を起こす', '가슴 들기', 'Lift your chest'), T('胸を少し反らして、目線は前へ。', '가슴을 살짝 젖히고, 시선은 앞으로.', 'Arch your chest a little and look ahead.'), T('胸を反らせて前を見るラッコ', '가슴을 젖히고 앞을 보는 해달', 'Otter lifting its chest and looking ahead')],
    [T('長くかく', '길게 젓기', 'Pull long strokes'), T('片手ずつ前へ伸ばし、体の横まで水をかく。', '한 팔씩 앞으로 뻗어, 몸 옆까지 물을 저어요.', 'Reach forward one arm at a time and pull back to your side.'), T('片手を前に伸ばして水をかくラッコ', '한 팔을 뻗어 물을 젓는 해달', 'Otter reaching forward to paddle')]]],
  ['takeoff', T('テイクオフ', '테이크오프', 'Take-off'), T('寝た姿勢から、ひと息で立つ。まずは砂浜で練習。', '엎드린 자세에서 한 번에 일어나기. 먼저 모래사장에서 연습해요.', 'Go from lying to standing in one move. Practise on the sand first.'), [
    [T('手は胸の横', '손은 가슴 옆', 'Hands by your chest'), T('両手のひらをボードにつく。', '두 손바닥을 보드에 붙여요.', 'Place both palms flat on the board.'), T('胸の横に両手をつくラッコ', '가슴 옆에 두 손을 짚은 해달', 'Otter with both hands beside its chest')],
    [T('腕を伸ばす', '팔 펴기', 'Straighten your arms'), T('上体を起こす。下を見ないで、前を見る。', '윗몸을 일으켜요. 아래가 아니라 앞을 봐요.', 'Push your upper body up. Look forward, not down.'), T('腕を伸ばして上体を起こすラッコ', '팔을 펴고 윗몸을 일으킨 해달', 'Otter pushing up on straight arms')],
    [T('前足を出す', '앞발 내밀기', 'Bring your front foot up'), T('前足を両手のあたりへ引き寄せ、低いまま立つ。', '앞발을 두 손 근처로 당겨, 낮은 자세로 일어나요.', 'Pull your front foot up between your hands and rise while staying low.'), T('前足を出して立ち上がるラッコ', '앞발을 내밀며 일어나는 해달', 'Otter stepping up with its front foot')]]],
  ['stance', T('立ち方', '서는 자세', 'Stance'), T('体は横向き、姿勢は低く。', '몸은 옆으로, 자세는 낮게.', 'Stand side-on and stay low.'), [
    [T('足は肩幅より広く', '발은 어깨보다 넓게', 'Feet wider than your shoulders'), T('両足をボードの中心線にのせる。', '두 발을 보드 중심선 위에 올려요.', 'Keep both feet over the centre line of the board.'), T('足を広げてボードに立つラッコ', '발을 벌리고 보드에 선 해달', 'Otter standing with feet apart')],
    [T('ひざを曲げる', '무릎 굽히기', 'Bend your knees'), T('腰を落として、両腕を低く広げる。', '허리를 낮추고, 두 팔을 낮게 벌려요.', 'Drop your hips and hold your arms out low.'), T('ひざを曲げて腕を広げるラッコ', '무릎을 굽히고 팔을 벌린 해달', 'Otter with bent knees and open arms')],
    [T('進む方を見る', '가는 쪽 보기', 'Look where you are going'), T('足元ではなく、行きたい方へ顔を向ける。', '발밑이 아니라 가고 싶은 쪽으로 얼굴을 돌려요.', 'Turn your face to where you want to go, not to your feet.'), T('進む方向へ顔を向けるラッコ', '나아갈 방향으로 얼굴을 돌린 해달', 'Otter facing the way it is going')]]],
  ['falling', T('落ち方', '떨어지기', 'Falling'), T('転ぶのは当たり前。安全に落ちる。', '넘어지는 건 당연해요. 안전하게 떨어지기.', 'Everyone falls. Learn to do it safely.'), [
    [T('ボードから離れる', '보드에서 떨어지기', 'Get clear of the board'), T('お尻から落ちる。頭から飛び込まない。', '엉덩이부터 떨어져요. 머리부터 뛰어들지 않기.', 'Fall bottom first. Never dive head first.'), T('ボードから離れて落ちるラッコ', '보드에서 떨어지는 해달', 'Otter falling away from the board')],
    [T('頭を守る', '머리 보호하기', 'Cover your head'), T('水の中では、両腕で頭を包む。', '물속에서는 두 팔로 머리를 감싸요.', 'Wrap both arms around your head underwater.'), T('両腕で頭を守るラッコ', '두 팔로 머리를 감싼 해달', 'Otter covering its head with both arms')],
    [T('手から上がる', '손부터 올라오기', 'Come up hand first'), T('片手を上に伸ばして浮き、ボードの場所を確かめる。', '한 손을 위로 뻗으며 떠올라, 보드가 어디 있는지 확인해요.', 'Surface with one hand up and check where your board is.'), T('片手を上げて水面に出るラッコ', '한 손을 들고 물 위로 나온 해달', 'Otter surfacing with one hand raised')]]],
  ['rules', T('ルール', '규칙', 'Rules'), T('みんなで気持ちよく乗るために。', '모두가 기분 좋게 타기 위해.', 'So everyone can enjoy the waves.'), [
    [T('1つの波に1人', '파도 하나에 한 명', 'One wave, one surfer'), T('波が崩れはじめる場所に、いちばん近い人が優先。', '파도가 무너지기 시작하는 곳에 가장 가까운 사람이 먼저예요.', 'The surfer closest to where the wave starts to break has priority.'), T('1匹が波に乗り、もう1匹が待っている', '한 마리는 파도를 타고, 다른 한 마리는 기다린다', 'One otter rides while another waits')],
    [T('前乗りはしない', '끼어들지 않기', 'Do not drop in'), T('だれかが乗っている波の、進む先に入らない。', '누군가 타고 있는 파도의 진행 방향에 들어가지 않아요.', 'Never take off in front of someone already riding.'), T('同じ波に2匹が乗ってぶつかりそうになっている', '같은 파도에 두 마리가 타서 부딪힐 것 같다', 'Two otters on one wave, about to collide')],
    [T('ボードを放さない', '보드 놓지 않기', 'Hold on to your board'), T('足にリーシュ（流れ止め）をつけて、人から離れて乗る。', '발에 리시(보드 끈)를 달고, 사람과 떨어져서 타요.', 'Wear a leash and keep your distance from others.'), T('砂浜でボードを支えるラッコ', '모래사장에서 보드를 잡은 해달', 'Otter holding its board on the beach')]]]
];

export const guide = () => make('/guide/', () => {
  const G = topics(), no = `<figcaption>${icon('M4 4l12 12M16 4l-12 12', 16)}${T('しない', '하지 않기', "Don't")}</figcaption>`;
  return {
    share: 'guide', title: `${T('サーフィン初心者ガイド｜立ち方・パドリング・ルールを絵で', '서핑 초보 가이드｜서는 법·패들링·규칙을 그림으로', 'Surfing for beginners: stance, paddling and rules in pictures')}｜${site()}`, description: T('サーフィンの姿勢、立ち方、落ち方、海のルールをラッコの絵で見る。', '서핑 자세, 서는 법, 떨어지는 법, 바다 규칙을 해달 그림으로 보기.', 'Surf posture, standing up, falling safely and sea rules, shown by an otter.'), script: 'guide',
    body: `${bar('/guide/')}
<main class="page plain">
${head(T('はじめてガイド', '첫 서핑 가이드', 'First-timer guide'))}
<div class="seg tabs" style="--n:5" role="tablist" aria-label="${T('ガイドの内容', '가이드 내용', 'Guide topics')}"><i aria-hidden="true"></i>${G.map(([id, name]) => `<button type="button" role="tab" aria-selected="false" aria-controls="${id}">${name}</button>`).join('')}</div>
${G.map(([id, , lead, steps], i) => `<section class="topic" id="${id}" role="tabpanel"${i ? ' hidden' : ''}>
<p>${lead}</p>
<ol class="steps">${steps.map(([h, p, alt], j) => `<li><figure><img src="/img/guide-${i + 1}${j + 1}.webp" alt="${alt}" width="760" height="570"${i ? ' loading="lazy"' : ''}>${i === 4 && j === 1 ? no : ''}</figure><div><b aria-hidden="true">${j + 1}</b><div><h2>${h}</h2><p>${p}</p></div></div></li>`).join('\n')}</ol>
</section>`).join('\n')}
<button type="button" class="go" id="next">−</button>
<p class="small foot">${T('はじめての海は、スクールで習うのがいちばん安全です。海の事故は118（海上保安庁）へ。', '처음이라면 서핑 강습에서 배우는 게 가장 안전해요. 바다 사고는 118(일본 해상보안청)로.', 'A surf school is the safest way to start. Emergencies at sea: call 118 (Japan Coast Guard).')}</p>
<a class="banner" href="${to('/hajimete/')}"><img src="/img/tile-33.webp" alt="" width="112" height="86" loading="lazy"><span><strong>${T('はじめてに合う海', '첫 서핑에 맞는 바다', 'First-timer beaches')}</strong>${T('遠浅やスクールのある海をえらぶ', '얕은 바다, 강습 있는 바다 고르기', 'Shallow beaches and surf schools')}</span>${icon(RIGHT, 24)}</a>
<h2 class="more">${T('あそんで覚える', '놀면서 배우기', 'Learn by playing')}</h2>
<div class="tiles">${tiles()}</div>
</main>`
  };
});

// ---- 準備
export const WEAR = { // 名前、文、色
  semi: [['セミドライ', '세미드라이', 'Semi-dry suit'], ['水も風も冷たい季節。ブーツとグローブも用意する。', '물도 바람도 차가운 계절. 부츠와 장갑도 준비해요.', 'Cold water and wind. Bring boots and gloves too.'], '#123B50'],
  full: [['フルスーツ', '풀슈트', 'Full suit'], ['長そで・長ズボン。使える時期がいちばん長い。', '긴소매·긴바지. 가장 오래 입을 수 있어요.', 'Long sleeves and legs. Useful for most of the year.'], '#1C8FAE'],
  sea: [['シーガル', '시걸 (반소매·긴바지)', 'Short-arm full suit'], ['半そで・長ズボン。水がまだ冷たい時期や、秋に。', '반소매·긴바지. 물이 아직 찰 때나 가을에.', 'Short sleeves, long legs. For cooler water and autumn.'], '#7CC7B4'],
  spring: [['スプリング', '스프링 (반소매·반바지)', 'Spring suit'], ['半そで・半ズボン。日焼けとけがも防ぐ。', '반소매·반바지. 햇볕과 상처도 막아 줘요.', 'Short sleeves and legs. Also protects from sun and scrapes.'], '#F2B441']
};
export const MONTHS = ['semi', 'semi', 'semi', 'full', 'full', 'sea', 'spring', 'spring', 'sea', 'sea', 'full', 'semi'];
const pack = () => [['board', T('ボードとリーシュ（流れ止め）', '보드와 리시(보드 끈)', 'Board and leash')], ['wet', T('ウエットスーツか水着', '웨트슈트나 수영복', 'Wetsuit or swimwear')], ['towel', T('タオルと着替え', '수건과 갈아입을 옷', 'Towel and dry clothes')], ['drink', T('飲み物', '마실 것', 'Drinks')], ['sun', T('日焼け止め', '선크림', 'Sunscreen')], ['sandal', T('ビーチサンダル', '슬리퍼', 'Flip-flops')], ['wax', T('ワックス（すべり止め）', '왁스(미끄럼 방지)', 'Wax (for grip)')], ['tell', T('行き先を家族や友だちに伝えた', '가족이나 친구에게 행선지를 알렸다', 'Told family or friends where I am going')], ['alert', T('警報・注意報を確かめた', '경보·주의보를 확인했다', 'Checked warnings and advisories')]];
const dict = () => [
  [T('オフショア', '오프쇼어', 'Offshore'), T('陸から海へ吹く風。波の面が整いやすい。', '육지에서 바다로 부는 바람. 파도 면이 깔끔해지기 쉬워요.', 'Wind blowing from land to sea. Tends to clean up the wave face.')],
  [T('オンショア', '온쇼어', 'Onshore'), T('海から陸へ吹く風。波がくずれやすい。', '바다에서 육지로 부는 바람. 파도가 흐트러지기 쉬워요.', 'Wind blowing from sea to land. Tends to make waves messy.')],
  [T('うねり', '너울(스웰)', 'Swell'), T('遠くから届く、大きくゆるやかな波。', '멀리서 밀려오는 크고 완만한 파도.', 'Long, smooth waves arriving from far away.')],
  [T('セット', '세트', 'Set'), T('まとまって来る、大きめの波。', '한꺼번에 몰려오는 조금 큰 파도.', 'A group of larger waves arriving together.')],
  [T('アウト', '아웃사이드', 'Outside'), T('波がくずれる場所より沖。', '파도가 무너지는 곳보다 먼바다 쪽.', 'Beyond where the waves break.')],
  [T('インサイド', '인사이드', 'Inside'), T('波がくずれる場所より岸に近いところ。', '파도가 무너지는 곳보다 해변 쪽.', 'Closer to shore than where the waves break.')],
  [T('ピーク', '피크', 'Peak'), T('波が最初にくずれはじめる場所。', '파도가 가장 먼저 무너지기 시작하는 곳.', 'The spot where a wave first starts to break.')],
  [T('ワイプアウト', '와이프아웃', 'Wipeout'), T('波から落ちること。', '파도에서 떨어지는 것.', 'Falling off a wave.')],
  [T('リーシュ', '리시', 'Leash'), T('ボードと足をつなぐひも。', '보드와 발을 잇는 끈.', 'The cord that ties your board to your leg.')],
  [T('ローカル', '로컬', 'Locals'), T('その海にいつも通う人たち。あいさつを忘れずに。', '그 바다에 늘 다니는 사람들. 인사를 잊지 마세요.', 'People who surf there all the time. Say hello.')]
];

export const prep = () => make('/junbi/', () => ({
  share: 'guide', title: `${T('サーフィンの服装と持ち物｜月ごとの目安', '서핑 옷차림과 준비물｜월별 기준', 'What to wear and bring surfing, month by month')}｜${site()}`, description: T('月ごとのサーフィンの服装、持ち物チェック、海のことば。', '월별 서핑 옷차림, 준비물 체크, 바다 용어.', 'What to wear each month, a packing list and surf words.'), script: 'prep',
  body: `${bar('/junbi/')}
<main class="page plain">
${head(T('行く前の準備', '가기 전 준비', 'Before you go'))}
<div class="grid">
<section class="card"><h2 id="month">${T('今月の服装', '이번 달 옷차림', 'What to wear this month')}</h2>
${Object.entries(WEAR).map(([id, [name, text]]) => `<div class="wear" data-wear="${id}" hidden><img src="/img/wear-${id}.webp" alt="${T(`${name[0]}を着たラッコ`, `${name[1]}를 입은 해달`, `Otter in a ${name[2].toLowerCase()}`)}" width="560" height="560"><div><strong>${T(...name)}</strong><p>${T(...text)}</p></div></div>`).join('\n')}
<div class="months" role="group" aria-label="${T('月', '월', 'Month')}">${MONTHS.map((m, i) => `<button type="button" data-wear="${m}" style="--c:${WEAR[m][2]}" aria-pressed="false" aria-label="${T(`${i + 1}月`, `${i + 1}월`, `Month ${i + 1}`)}">${i + 1}</button>`).join('')}</div>
<p class="small">${T('茨城〜静岡の目安です。水温や体感でちがうので、スクールやショップでも確かめてください。', '이바라키~시즈오카 기준이에요. 물 온도와 체감에 따라 다르니, 강습소나 서핑 숍에서도 확인하세요.', 'A rough guide for Ibaraki to Shizuoka. Water temperature varies, so check with a local school or shop.')}</p></section>
<section class="card"><h2>${T('持ち物チェック', '준비물 체크', 'Packing list')}</h2>
<ul class="check">${pack().map(([id, t]) => `<li><label><input type="checkbox" name="${id}"><span>${t}</span></label></li>`).join('')}</ul>
<div class="count"><span id="left" aria-live="polite"></span><button type="button" id="clear">${T('チェックを消す', '체크 지우기', 'Clear all')}</button></div></section>
</div>
<section class="card"><h2>${T('海のことば', '바다 용어', 'Surf words')}</h2><dl class="dict">${dict().map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></section>
<a class="banner" href="${to('/guide/')}"><img src="/img/tile-22.webp" alt="" width="112" height="86" loading="lazy"><span><strong>${T('はじめてガイド', '첫 서핑 가이드', 'First-timer guide')}</strong>${T('乗り方と落ち方を絵で見る', '타는 법과 떨어지는 법을 그림으로', 'How to ride and how to fall, in pictures')}</span>${icon(RIGHT, 24)}</a>
</main>`
}));

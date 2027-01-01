// 読みもの: 始め方・時期・風・潮
import { BEACHES, TIDES } from '../../public/js/beaches.js';
import { L, T, to } from '../../public/js/lang.js';
import { FORECAST, article, banner, bar, days, faq, go, head, link, make, site } from '../parts.mjs';
import { SEA, TYPHOON, band, period } from '../facts.mjs';
import { MONTHS, WEAR } from './guide.mjs';

const name = (slug) => go(`/umi/${slug}/`, L(BEACHES.find((b) => b.slug === slug).name));
const wear = (k) => T(...WEAR[k][0]).replace(/ ?\(.*\)/, '').replace(/ suit$/, '').replace('Short-arm full', 'Short-arm');
const src = (t) => `<p class="small">${T('出典：', '출처: ', 'Source: ')}${t}</p>`;
const page = (p, { h1, title, description, lead, body, script, attrs }) => make(p, () => ({
  title: `${title}｜${site()}`, description, share: p.replaceAll('/', ''), data: article(title, p), script, attrs, preload: script === 'live' ? FORECAST : '',
  body: `${bar()}
<main class="page plain">
${head(h1)}
<p class="intro">${lead}</p>
${body}
</main>`
}));

// ---- 始め方と費用
export const start = () => page('/hajimekata/', {
  h1: T('始め方と費用', '시작하는 법과 비용', 'How to start'),
  title: T('サーフィンの始め方｜費用・持ち物・一人でも50代でも', '서핑 시작하는 법｜비용·준비물, 혼자서도 50대도', 'How to start surfing in Japan: cost, gear and lessons'),
  description: T('サーフィンをはじめる5つの順番。体験スクールの費用の例、道具は買うか借りるか、一人や50代からでもできるか、海と日のえらび方を絵でまとめた。', '서핑을 시작하는 다섯 단계. 체험 강습 비용 예시, 장비는 살지 빌릴지, 혼자나 50대도 되는지, 바다와 날짜 고르는 법을 그림으로 정리했어요.', 'Five steps to your first surf in Japan: what a lesson costs, whether to rent or buy, going alone, starting in your fifties, and how to pick a beach and a day.'),
  lead: T('はじめの1回は、スクールがいちばん早くて安全。手ぶらで行ける。', '첫 번째는 강습이 가장 빠르고 안전해요. 빈손으로 갈 수 있어요.', 'For your first time, a lesson is the quickest and safest way. You can go empty-handed.'),
  body: `<ol class="steps">${[
    ['guide-53', T('スクールを予約する', '강습 예약하기', 'Book a lesson'), T('2〜3時間で、ボードとウエットスーツ込み。1人6,000〜8,000円くらいの所が多い。', '2~3시간에 보드와 웨트슈트 포함. 1인 6,000~8,000엔 정도인 곳이 많아요.', 'Two to three hours with a board and wetsuit. Many cost around 6,000–8,000 yen per person.')],
    ['guide-33', T('海をえらぶ', '바다 고르기', 'Pick a beach'), T(`遠浅で、岩が少ない砂浜へ。${go('/hajimete/', '初心者に合う海')}からえらぶ。`, `얕고 바위가 적은 모래 해변으로. ${go('/hajimete/', '초보에게 맞는 바다')}에서 골라요.`, `Go for shallow sand with few rocks. Choose from our ${go('/hajimete/', 'beginner beaches')}.`)],
    ['guide-11', T('日をえらぶ', '날짜 고르기', 'Pick a day'), T('波の予報が0.5メートルまでで、風が弱く、注意報のない日。', '파도 예보가 0.5미터까지이고, 바람이 약하고, 주의보가 없는 날.', 'Waves up to 0.5 m, light wind and no advisory.')],
    ['guide-21', T('砂浜で立つ練習', '모래사장에서 서는 연습', 'Practise standing on the sand'), T(`寝た姿勢から、ひと息で立つ。${go('/guide/', 'はじめてガイド')}で動きを見ておく。`, `엎드린 자세에서 한 번에 일어나기. ${go('/guide/', '첫 서핑 가이드')}에서 동작을 미리 봐 두세요.`, `From lying down to standing in one move. See it in the ${go('/guide/', 'first-timer guide')}.`)],
    ['guide-51', T('ルールを覚える', '규칙 익히기', 'Learn the rules'), T(`1つの波に1人。${go('/quiz/', '10問のクイズ')}でおさらい。`, `파도 하나에 한 명. ${go('/quiz/', '10문제 퀴즈')}로 복습해요.`, `One wave, one surfer. Check yourself with the ${go('/quiz/', '10-question quiz')}.`)]
  ].map(([img, h, p], i) => `<li><figure><img src="/img/${img}.webp" alt="" width="760" height="570"${i ? ' loading="lazy"' : ''}></figure><div><b aria-hidden="true">${i + 1}</b><div><h2>${h}</h2><p>${p}</p></div></div></li>`).join('\n')}</ol>
<section class="card"><h2>${T('費用の目安', '비용 기준', 'What it costs')}</h2>
<table class="tbl"><thead><tr><th>${T('スクールの例', '강습 예', 'Example')}</th><th>${T('1人の料金', '1인 요금', 'Per person')}</th><th>${T('年齢', '나이', 'Ages')}</th></tr></thead><tbody>
${[[T('湘南・江ノ島', '쇼난·에노시마', 'Enoshima, Shonan'), T('5,900円から', '5,900엔부터', 'from ¥5,900'), '12–65'], [T('千葉・御宿', '지바·온주쿠', 'Onjuku, Chiba'), T('7,900円', '7,900엔', '¥7,900'), '8–70'], [T('宮崎・青島', '미야자키·아오시마', 'Aoshima, Miyazaki'), T('6,500円から', '6,500엔부터', 'from ¥6,500'), '6–65'], [T('千葉・九十九里（1対1）', '지바·구주쿠리 (1대1)', 'Kujukuri, Chiba (private)'), T('12,800円から', '12,800엔부터', 'from ¥12,800'), T('6〜', '6~', '6+')]].map((r) => `<tr><th>${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}
</tbody></table>
<p class="small">${T('2027年1月に、予約サイト（アクティビティジャパン、アソビュー）で見た例です。道具の貸し出しをふくみます。料金は変わるので、予約の前に確かめてください。', '2027년 1월에 예약 사이트(액티비티 재팬, 아소뷰)에서 본 예시예요. 장비 대여가 포함돼요. 요금은 바뀔 수 있으니 예약 전에 확인하세요.', 'Examples seen on booking sites (Activity Japan, asoview!) in January 2027. Gear rental is included. Prices change, so check before booking.')}</p></section>
${faq([
    [T('一人ではじめてもいい？', '혼자 시작해도 돼요?', 'Can I start on my own?'), T('スクールなら、一人で申し込めるところが多いです。習わずに一人で海へ入るのは、流されたときに気づいてもらえないので、やめてください。', '강습은 혼자 신청할 수 있는 곳이 많아요. 배우지 않고 혼자 바다에 들어가는 건, 떠내려가도 알아챌 사람이 없으니 하지 마세요.', 'Many schools take solo bookings. Do not go in alone without lessons: if you are carried out, nobody will notice.')],
    [T('50代・60代からでもできる？', '50대·60대도 할 수 있어요?', 'Can I start in my fifties or sixties?'), T('上の例のように、65歳や70歳まで受けつけるスクールがあります。体力に合わせてくれる少人数や1対1がおすすめ。持病がある人は、先に医師に相談を。', '위의 예처럼 65세나 70세까지 받는 강습이 있어요. 체력에 맞춰 주는 소수나 1대1을 추천해요. 지병이 있으면 먼저 의사와 상담하세요.', 'Yes. Some schools accept people up to 65 or 70, as in the examples above. A small group or private lesson lets you go at your own pace. If you have a health condition, ask your doctor first.')],
    [T('泳げなくても大丈夫？', '수영을 못해도 괜찮아요?', 'Do I need to be able to swim?'), T('足のつく所で練習するスクールもありますが、予約のときに必ず伝えてください。泳げない人が、自分たちだけで海に入るのは危険です。', '발이 닿는 곳에서 연습하는 강습도 있지만, 예약할 때 꼭 알려 주세요. 수영을 못하는 사람이 자기들끼리 바다에 들어가는 건 위험해요.', 'Some schools stay where you can stand, but you must tell them when booking. Going in without a school is dangerous if you cannot swim.')],
    [T('ボードは買うべき？ 長いのと短いの、どっち？', '보드는 사야 해요? 긴 것과 짧은 것 중에는?', 'Should I buy a board? Long or short?'), T('何回か通うまでは、借りるのがいちばん。はじめは、長くてやわらかいボード（ソフトボード）が立ちやすく、当たってもけがをしにくいです。短いボードは、波に乗れるようになってから。', '몇 번 다니기 전까지는 빌리는 게 가장 좋아요. 처음에는 길고 부드러운 보드(소프트보드)가 서기 쉽고, 부딪혀도 덜 다쳐요. 짧은 보드는 파도를 탈 수 있게 된 다음에.', 'Rent until you have been a few times. Start on a long soft-top: it is easier to stand on and hurts less if it hits you. Move to a shortboard once you can ride waves.')],
    [T('何を持っていく？', '무엇을 가져가요?', 'What should I bring?'), T(`スクールなら、水着、タオル、着替え、飲み物、日焼け止め。くわしくは${go('/junbi/', '服装と持ち物')}へ。`, `강습이라면 수영복, 수건, 갈아입을 옷, 마실 것, 선크림. 자세한 건 ${go('/junbi/', '옷차림과 준비물')}에서 보세요.`, `For a lesson: swimwear, a towel, dry clothes, a drink and sunscreen. See ${go('/junbi/', 'what to wear and bring')}.`)]
  ])}
${banner('/shindan/', 'tile-31', T('レベル診断', '레벨 진단', 'Find my level'), T('自分に合う波の高さがわかる', '나에게 맞는 파도 높이 알아보기', 'See which wave height suits you'))}`
});

// ---- 時期と水温
const SHOW = ['ibaraki', 'shonan', 'miyazaki'];
export const season = () => page('/jiki/', {
  h1: T('時期と水温', '시기와 물 온도', 'Seasons and water'),
  title: T('サーフィンの時期はいつ？｜月ごとの水温・服装・台風の早見表', '일본 서핑 시기는 언제?｜월별 물 온도·옷차림·태풍 표', 'Best time to surf in Japan: water temperature and wetsuits by month'),
  description: T('サーフィンは一年中できる。はじめるなら水の温かい6月〜10月。茨城・湘南・宮崎の水温、月ごとのウエットスーツ、台風が近づく数を1つの表で。', '서핑은 일 년 내내 할 수 있어요. 시작한다면 물이 따뜻한 6월~10월. 이바라키·쇼난·미야자키의 물 온도, 월별 웨트슈트, 태풍이 다가오는 수를 표 하나로.', 'You can surf in Japan all year. June to October is easiest to start, with warm water. One table for water temperature in Ibaraki, Shonan and Miyazaki, wetsuits and typhoons.'),
  lead: T('一年中できる。はじめるなら、水が温かい6月から10月。', '일 년 내내 할 수 있어요. 시작한다면 물이 따뜻한 6월부터 10월.', 'You can surf all year. To start, June to October is easiest, when the water is warm.'),
  script: 'season',
  body: `<section class="card"><h2>${T('月ごとの早見表', '월별 한눈에 보기', 'Month by month')}</h2>
<table class="tbl cal"><thead><tr><th>${T('月', '월', 'Month')}</th><th>${T('服装', '옷차림', 'Wetsuit')}</th>${[['茨城', '이바라키', 'Ibaraki'], ['湘南', '쇼난', 'Shonan'], ['宮崎', '미야자키', 'Miyazaki']].map((n) => `<th>${L(n)}</th>`).join('')}<th>${T('台風', '태풍', 'Typhoons')}</th></tr></thead><tbody>
${MONTHS.map((k, i) => `<tr data-month="${i}"><th>${T(`${i + 1}月`, `${i + 1}월`, 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[i])}</th><td><i style="background:${WEAR[k][2]}"></i>${wear(k)}</td>${SHOW.map((r) => { const b = band(r, i + 1); return `<td class="t t${b}">${['&lt;15', '15–20', '20+'][b]}</td>`; }).join('')}<td class="num">${TYPHOON[i] || '−'}</td></tr>`).join('\n')}
</tbody></table>
<p class="small">${T('水温は海域ごとの毎月15日ごろの目安で、単位は度。岸の近くは、もっと冷たい日があります。台風は、日本に近づく数の月平均（1991〜2020年）。服装は関東の目安です。', '물 온도는 해역별 매월 15일 무렵 기준이고 단위는 도(℃). 해안 가까이는 더 차가운 날도 있어요. 태풍은 일본에 다가오는 수의 월평균(1991~2020년). 옷차림은 간토 기준이에요.', 'Water temperature in °C for each sea area around the 15th of the month; it can be colder close to shore. Typhoons: average number approaching Japan per month (1991–2020). Wetsuits are for the Kanto area.')}</p>
${src(`${link('https://www.mlit.go.jp/maritime/content/ichiran.pdf', T('国土交通省 海面水温 一覧表', '일본 국토교통성 해면 수온표', 'MLIT sea surface temperature list'))}${T('、', ', ', ', ')}${link('https://www.data.jma.go.jp/yoho/typhoon/statistics/average/average.html', T('気象庁 台風の平年値', '일본 기상청 태풍 평년값', 'JMA typhoon averages'))}`)}</section>
<ul class="seasons">${[
    ['full', T('春 3〜5月', '봄 3~5월', 'Spring, Mar–May'), T('空気は暖かくても、水はまだ冷たい。フルスーツの日が多い。', '공기는 따뜻해도 물은 아직 차가워요. 풀슈트를 입는 날이 많아요.', 'The air warms up but the water is still cold. Mostly full suits.')],
    ['spring', T('夏 6〜8月', '여름 6~8월', 'Summer, Jun–Aug'), T('水が温かく、はじめるのに楽。7月中ごろからは、海水浴場でサーフィンができない海が多い。', '물이 따뜻해서 시작하기 편해요. 7월 중순부터는 해수욕장에서 서핑할 수 없는 바다가 많아요.', 'Warm water and the easiest time to start. From mid-July, many bathing beaches close to surfing.')],
    ['sea', T('秋 9〜11月', '가을 9~11월', 'Autumn, Sep–Nov'), T('水はまだ温かく、波のある日が増える。台風のうねりは遠くても強いので、大きい日は見るだけに。', '물은 아직 따뜻하고 파도 있는 날이 늘어요. 태풍 너울은 멀리 있어도 강하니, 큰 날은 구경만.', 'Still warm, with more surf. Typhoon swell is powerful even from far away, so just watch on big days.')],
    ['semi', T('冬 12〜2月', '겨울 12~2월', 'Winter, Dec–Feb'), T('水も風も冷たい。セミドライ、ブーツ、グローブを用意。宮崎は1月上旬まで20度以上。', '물도 바람도 차가워요. 세미드라이, 부츠, 장갑을 준비. 미야자키는 1월 초까지 20도 이상.', 'Cold water and wind. Bring a semi-dry suit, boots and gloves. Miyazaki stays above 20°C until early January.')]
  ].map(([k, h, t]) => `<li><img src="/img/wear-${k}.webp" alt="" width="560" height="560" loading="lazy"><div><h2>${h}</h2><p>${t}</p></div></li>`).join('\n')}</ul>
${faq([
    [T('はじめるなら、何月がいい？', '시작한다면 몇 월이 좋아요?', 'Which month is best for beginners?'), T('6月、9月、10月が合います。水が温かく、夏休みほど混みません。ただ、8月から9月は台風が近づきやすいので、予報の波が0.5メートルまでの日をえらんでください。', '6월, 9월, 10월이 좋아요. 물이 따뜻하고 여름휴가철만큼 붐비지 않아요. 다만 8월부터 9월은 태풍이 다가오기 쉬우니, 예보 파도가 0.5미터까지인 날을 고르세요.', 'June, September and October. The water is warm and it is quieter than the summer holidays. Typhoons are most common in August and September, so pick days with waves forecast up to 0.5 m.')],
    [T('12月〜2月の冬でもできる？', '12~2월 겨울에도 할 수 있어요?', 'Can I surf in Japan in December, January or February?'), T(`できます。国の一覧表では、${L(SEA.shonan.name)}は冬も15度以上、${L(SEA.ibaraki.name)}は${period(SEA.ibaraki.u15)}ごろに15度を下回ります。セミドライとブーツが要ります。はじめての1回は、暖かい時期のほうが楽です。`, `할 수 있어요. 일본 정부 표에서는 ${L(SEA.shonan.name)}은 겨울에도 15도 이상, ${L(SEA.ibaraki.name)}은 ${period(SEA.ibaraki.u15)} 무렵에 15도 아래로 내려가요. 세미드라이와 부츠가 필요해요. 첫 번째는 따뜻한 때가 편해요.`, `Yes, with a semi-dry suit and boots. In the government list, ${L(SEA.shonan.name)} stays above 15°C all winter, while ${L(SEA.ibaraki.name)} drops below 15°C from about ${period(SEA.ibaraki.u15)}. For a first lesson, a warmer month is easier.`)],
    [T('11月はまだできる？ いつまで？', '11월에도 돼요? 언제까지 할 수 있어요?', 'Is November too late?'), T(`終わりの時期はありません。湘南の水温は11月下旬まで20度以上で、11月はフルスーツで入る人が多い月です。`, `끝나는 시기는 없어요. 쇼난의 물 온도는 11월 말까지 20도 이상이고, 11월은 풀슈트로 들어가는 사람이 많은 달이에요.`, `Not at all. In Shonan the water stays above 20°C until late November, and a full suit is the usual choice.`)],
    [T('台風のときは、いい波が来る？', '태풍 때는 좋은 파도가 와요?', 'Are typhoon waves good?'), T('上手な人には大きな波の季節ですが、海の事故も起きやすい時期です。台風が遠くても、急に大きな波が来ます。初級までの人は入らず、警報が出たらだれも入らないでください。', '실력자에게는 큰 파도의 계절이지만, 바다 사고도 일어나기 쉬운 때예요. 태풍이 멀어도 갑자기 큰 파도가 와요. 초급까지는 들어가지 말고, 경보가 나오면 누구도 들어가지 마세요.', 'They bring big surf for experts, but also accidents. Large sets can arrive suddenly even when the typhoon is far away. Beginners should stay out, and nobody should go in during a warning.')],
    [T('宮崎のベストシーズンは？', '미야자키 서핑 시즌은 언제예요?', 'When is the surf season in Miyazaki?'), T(`一年中できます。水温が20度を下回るのは${period(SEA.miyazaki.u20)}ごろだけ。${go('/area/miyazaki/', '宮崎の2つの海')}で、きょうの波を見られます。`, `일 년 내내 돼요. 물 온도가 20도 아래인 때는 ${period(SEA.miyazaki.u20)} 무렵뿐. ${go('/area/miyazaki/', '미야자키의 바다 두 곳')}에서 오늘 파도를 볼 수 있어요.`, `All year. The water is below 20°C only from about ${period(SEA.miyazaki.u20)}. See today’s waves at ${go('/area/miyazaki/', 'two Miyazaki beaches')}.`)]
  ])}
${banner('/junbi/', 'tile-53', T('今月の服装と持ち物', '이번 달 옷차림과 준비물', 'What to wear this month'), T('持ち物はチェックしながら', '준비물은 체크하면서', 'With a packing checklist'))}`
});

// ---- 風
const WAVE = { // 陸は左、海は右
  off: '<path d="M96 126C128 126 132 62 176 60C204 59 214 76 210 90C203 78 184 79 183 95C182 104 192 110 204 110C240 110 280 116 320 112V150H96Z" fill="#0C627C"></path><path d="M176 60C204 59 214 76 210 90M183 95C182 104 192 110 204 110" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"></path><path d="M198 52C214 44 232 42 250 46M206 40C222 32 238 31 254 35" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"></path>',
  on: '<path d="M96 126C112 120 120 104 138 100C150 98 156 106 168 98C180 90 190 92 200 100C214 110 230 100 246 106C270 112 290 104 320 110V150H96Z" fill="#0C627C"></path><g fill="#fff"><circle cx="134" cy="104" r="9"></circle><circle cx="150" cy="108" r="11"></circle><circle cx="168" cy="102" r="10"></circle><circle cx="186" cy="98" r="12"></circle><circle cx="204" cy="106" r="9"></circle><circle cx="246" cy="108" r="6"></circle><circle cx="282" cy="110" r="5"></circle></g>',
  side: '<path d="M96 126C124 124 130 92 166 88C196 85 202 98 214 102C240 110 280 104 320 110V150H96Z" fill="#0C627C"></path><path d="M150 94C166 86 186 86 198 94M240 106C256 102 270 104 282 108" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 11"></path>'
};
const ARROWS = { off: '<path d="M60 40H150M134 26L150 40L134 54"></path>', on: '<path d="M262 40H172M188 26L172 40L188 54"></path>', side: '<path d="M160 16V66M146 52L160 66L174 52"></path><path d="M206 16V66M192 52L206 66L220 52"></path>' };
const scene = (k) => `<svg viewBox="0 0 320 149" aria-hidden="true"><rect width="320" height="150" fill="#D5EEF5"></rect>${WAVE[k]}<path d="M0 78C40 80 70 104 128 150H0Z" fill="#EFE5D2"></path><g fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#fff" stroke-width="13">${ARROWS[k]}</g><g stroke="#D8452E" stroke-width="7">${ARROWS[k]}</g></g></svg>`;
export const wind = () => page('/kaze/', {
  h1: T('風の見かた', '바람 보는 법', 'Reading the wind'),
  title: T('サーフィンの風｜風速は何メートルまで？ 風向きとオフショアの意味', '서핑과 바람｜풍속 몇 m까지? 오프쇼어와 온쇼어 뜻', 'Wind for surfing: offshore, onshore and how strong is too strong'),
  description: T('風速5メートルは入れる？ 風速の目安、オフショアとオンショアのちがい、予報文の「やや強く」の意味。きょう陸から風が吹く海も一覧で見られる。', '풍속 5미터면 들어가도 될까? 풍속 기준, 오프쇼어와 온쇼어의 차이, 예보문의 ‘다소 강하게’ 뜻. 오늘 육지에서 바람이 부는 바다도 볼 수 있어요.', 'Is 5 m/s too windy to surf? Wind speed guide, offshore vs onshore, and what “fairly strong” means in a Japanese forecast, plus today’s offshore beaches.'),
  lead: T('見るのは2つ。どこから吹くかと、どれくらい強いか。', '볼 것은 두 가지. 어디서 부는지, 얼마나 센지.', 'Check two things: where it comes from, and how strong it is.'),
  script: 'live',
  body: `<div class="three">${[
    ['off', T('陸からの風', '육지에서 부는 바람', 'From the land'), T('オフショア。波の面が整いやすい。強い日は、沖へ流されやすい。', '오프쇼어. 파도 면이 깔끔해지기 쉬워요. 센 날은 먼바다로 떠내려가기 쉬워요.', 'Offshore. Waves get cleaner, but strong offshore wind can push you out to sea.')],
    ['on', T('海からの風', '바다에서 부는 바람', 'From the sea'), T('オンショア。波がくずれて、がたがたになりやすい。', '온쇼어. 파도가 무너지고 울퉁불퉁해지기 쉬워요.', 'Onshore. Waves crumble and get bumpy.')],
    ['side', T('横からの風', '옆에서 부는 바람', 'From the side'), T('サイドショア。岸に沿って流されるので、ときどき位置を確かめる。', '사이드쇼어. 해안을 따라 흘러가니 가끔 위치를 확인해요.', 'Cross-shore. You drift along the beach, so check your position.')]
  ].map(([k, h, p]) => `<section class="card pic-card">${scene(k)}<h2>${h}</h2><p>${p}</p></section>`).join('\n')}</div>
<section class="card first"><h2 class="pad">${T('きょうの風と、20の海', '오늘 바람과 바다 20곳', 'Today’s wind at 20 beaches')}</h2>
${days()}
<div class="winds">${['off', 'side', 'on'].map((k) => `<div hidden><h3 class="side" data-side="${k}">${{ off: T('陸からの風', '육지 바람', 'Offshore'), side: T('横からの風', '옆바람', 'Cross-shore'), on: T('海からの風', '바다 바람', 'Onshore') }[k]}</h3><ul class="chiplist" data-side-list="${k}"></ul></div>`).join('')}<ul class="chiplist">${BEACHES.map((b) => `<li data-beach="${b.slug}"><a href="${to(`/umi/${b.slug}/`)}">${L(b.short)}</a></li>`).join('')}</ul></div>
<p class="small">${T('気象庁の予報', '일본 기상청 예보', 'JMA forecast')}<span class="issued"></span>${T('の、はじめの風向きと海の向きから分けています。', '의 첫 풍향과 바다 방향으로 나눴어요.', '. Grouped by the first forecast wind direction and the way each beach faces.')}</p></section>
<section class="card"><h2>${T('風速の目安', '풍속 기준', 'How strong is too strong?')}</h2>
<table class="tbl scale"><thead><tr><th>${T('風速', '풍속', 'Speed')}</th><th>${T('海のようす', '바다 모습', 'The sea')}</th><th>${T('はじめて・初級', '처음·초급', 'New surfers')}</th></tr></thead><tbody>
${[
    [T('〜3m', '~3m', 'up to 3 m/s'), T('小さなさざ波', '잔물결', 'Small ripples'), T('練習しやすい', '연습하기 좋음', 'Good for practice'), 0],
    [T('4〜5m', '4~5m', '4–5 m/s'), T('ところどころ白波', '군데군데 흰 파도', 'A few whitecaps'), T('向きに注意', '방향에 주의', 'Check the direction'), 1],
    [T('6〜7m', '6~7m', '6–7 m/s'), T('白波が増える', '흰 파도가 늘어남', 'Many whitecaps'), T('無理をしない日', '무리하지 않는 날', 'Take it easy'), 2],
    [T('8m〜', '8m~', '8 m/s and up'), T('一面に白波', '온통 흰 파도', 'Whitecaps everywhere'), T('海に入らない', '들어가지 않기', 'Stay out'), 3],
    [T('10m〜', '10m~', '10 m/s and up'), T('歩きにくい風', '걷기 힘든 바람', 'Hard to walk'), T('近づかない', '가까이 가지 않기', 'Keep away'), 3]
  ].map(([a, b, c, k]) => `<tr><th class="num">${a}</th><td>${b}</td><td><span class="lamp l${k}"></span>${c}</td></tr>`).join('\n')}
</tbody></table>
<p class="small">${T('海のようすは、気象庁の風力階級と風の強さの表をやさしく言いかえたもの。右の列はこのサイトがまとめた目安で、経験者の確認はまだ受けていません。', '바다 모습은 일본 기상청의 풍력 계급과 바람 세기 표를 쉽게 바꿔 쓴 것. 오른쪽 열은 이 사이트가 정리한 기준이고, 아직 경험자의 확인을 받지 않았어요.', 'Sea conditions are simplified from the JMA wind scale. The right-hand column is our own rough guide and has not yet been reviewed by experienced surfers.')}</p></section>
<section class="card"><h2>${T('予報文の「強く」は、何メートル？', '예보문의 ‘강하게’는 몇 미터?', 'What “strong” means in a forecast')}</h2>
<dl class="about">${[[T('やや強く', '다소 강하게', 'Fairly strong'), T('10〜15m', '10~15m', '10–15 m/s')], [T('強く', '강하게', 'Strong'), T('15〜20m', '15~20m', '15–20 m/s')], [T('非常に強く', '매우 강하게', 'Very strong'), T('20m以上', '20m 이상', '20 m/s or more')]].map(([a, b]) => `<div><dt>${a}</dt><dd class="num">${b}</dd></div>`).join('')}</dl>
<p>${T('「やや強く」と書かれていたら、もう傘がさせない強さです。', '‘다소 강하게’라고 쓰여 있어도 이미 우산을 쓸 수 없는 세기예요.', 'Even “fairly strong” is too windy to use an umbrella.')}</p>
${src(link('https://www.jma.go.jp/jma/kishou/know/yougo_hp/kazehyo.pdf', T('気象庁 風の強さと吹き方', '일본 기상청 바람의 세기와 부는 방식', 'JMA wind strength table')))}</section>
${faq([
    [T('風速5メートルでもできる？', '풍속 5미터여도 돼요?', 'Can I surf in 5 m/s wind?'), T('慣れた人には、ふつうに入れる日です。はじめての人は、海からの風なら波が乱れて練習しにくく、陸からの風なら沖へ流されやすくなります。スクールの判断にまかせてください。', '익숙한 사람에게는 평범하게 들어가는 날이에요. 처음이라면 바다에서 부는 바람이면 파도가 흐트러져 연습하기 어렵고, 육지에서 부는 바람이면 먼바다로 떠내려가기 쉬워요. 강습소의 판단을 따르세요.', 'For experienced surfers it is an ordinary day. For first-timers, 5 m/s onshore makes messy waves, and 5 m/s offshore can carry you out. Let your school decide.')],
    [T('オフショアなら、いつでもいい日？', '오프쇼어면 언제나 좋은 날?', 'Is offshore always good?'), T('弱い風ならいい日です。強いオフショアは、ボードごと沖へ運ばれて戻れなくなる事故につながります。岸の建物を見て、離れていないか確かめてください。', '약한 바람이면 좋은 날이에요. 강한 오프쇼어는 보드째 먼바다로 밀려 돌아오지 못하는 사고로 이어져요. 해변의 건물을 보며 멀어지지 않았는지 확인하세요.', 'Light offshore, yes. Strong offshore wind can carry you and your board out with no way back. Keep an eye on a building on shore to check you are not drifting.')],
    [T('なぜ、朝がいいと言われる？', '왜 아침이 좋다고 해요?', 'Why is morning said to be best?'), T('晴れた日は、夜から朝は陸から、昼は海から風が吹きやすいからです。朝のうちは風も弱く、波の面が整っていることが多くなります。', '맑은 날은 밤부터 아침까지는 육지에서, 낮에는 바다에서 바람이 불기 쉬워서예요. 아침에는 바람도 약하고 파도 면이 깔끔한 경우가 많아요.', 'On clear days the breeze tends to blow from the land overnight and from the sea by midday. Mornings are often lighter and cleaner.')]
  ])}
${banner('/shio/', 'tile-42', T('潮の見かた', '물때 보는 법', 'Reading the tide'), T('満潮と干潮、いつがいい？', '만조와 간조, 언제가 좋을까?', 'High tide or low tide?'))}`
});

// ---- 潮
const level = (y, curl) => `<svg viewBox="0 0 320 149" aria-hidden="true"><rect width="320" height="150" fill="#D5EEF5"></rect><path d="M0 ${y}H320V150H0Z" fill="#1287A8"></path>${curl}<path d="M0 44C70 54 120 92 190 112C240 124 280 132 320 136V150H0Z" fill="#EFE5D2"></path><path d="M262 ${y + 4}V128" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 9"></path></svg>`;
const curl = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-46 0C-30 0 -26 -34 0 -36C18 -37 26 -24 22 -14C17 -22 5 -21 4 -11C3 -4 12 0 26 0Z" fill="#0C627C"></path><path d="M0 -36C18 -37 26 -24 22 -14M4 -11C3 -4 12 0 20 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"></path></g>`;
export const tide = () => page('/shio/', {
  h1: T('潮の見かた', '물때 보는 법', 'Reading the tide'),
  title: T('サーフィンの潮はいつがいい？｜満潮・干潮の見かたと、きょうの潮見表', '서핑 물때는 언제가 좋을까?｜만조·간조 보는 법과 오늘 물때표', 'Best tide for surfing, with today’s tide times in Japan'),
  description: T('まず試すのは、満潮と干潮のまんなかの時間。潮の満ち引きで波がどう変わるかを絵で説明。茨城から宮崎まで、きょう・あしたの満潮と干潮の時刻つき。', '먼저 해 볼 때는 만조와 간조의 중간 시간. 밀물과 썰물로 파도가 어떻게 바뀌는지 그림으로 설명해요. 이바라키부터 미야자키까지 오늘·내일의 만조와 간조 시각도.', 'Start with the hours between high and low tide. Pictures show how the tide changes the waves, with high and low tide times today and tomorrow from Ibaraki to Miyazaki.'),
  lead: T('満潮と干潮は、1日に2回ずつ。まず、そのまんなかの時間をねらう。', '만조와 간조는 하루에 두 번씩. 먼저 그 중간 시간을 노려요.', 'High and low tide each come about twice a day. Aim for the hours in between.'),
  script: 'live',
  body: `<div class="three">${[
    [level(70, curl(104, 72, 0.7)), T('満潮のころ', '만조 무렵', 'Around high tide'), T('水が深い。波がやわらかくなるか、岸のすぐ近くで急にくずれる海がある。', '물이 깊어요. 파도가 부드러워지거나, 물가에서 갑자기 무너지는 바다도 있어요.', 'Deeper water. Waves get softer, or dump right on the shore at some beaches.')],
    [level(88, curl(160, 90, 0.95)), T('まんなかの時間', '중간 시간', 'In between'), T('水が動いていて、波がくずれる場所も安定しやすい。まずはここから。', '물이 움직이고, 파도가 무너지는 곳도 안정되기 쉬워요. 먼저 이때부터.', 'The water is moving and the waves tend to break more evenly. Start here.')],
    [level(106, curl(218, 108, 0.75)), T('干潮のころ', '간조 무렵', 'Around low tide'), T('水が浅い。波が小さくなったり、急に立ったりする。底に当たりやすい。', '물이 얕아요. 파도가 작아지거나 갑자기 서요. 바닥에 부딪히기 쉬워요.', 'Shallow water. Waves get smaller or steeper, and you can hit the bottom.')]
  ].map(([svg, h, p]) => `<section class="card pic-card">${svg}<h2>${h}</h2><p>${p}</p></section>`).join('\n')}</div>
<section class="card first"><h2 class="pad">${T('潮見表', '물때표', 'Tide times')}</h2>
${days()}
<table class="tbl tides num"><thead><tr><th>${T('海', '바다', 'Beach')}</th><th>${T('満潮', '만조', 'High')}</th><th>${T('干潮', '간조', 'Low')}</th></tr></thead><tbody>
${Object.keys(TIDES).map((c) => `<tr data-tide="${c}"><th>${BEACHES.filter((b) => b.tide === c).map((b) => go(`/umi/${b.slug}/`, L(b.short))).join(T('・', '·', ', '))}</th><td data-kind="high">−</td><td data-kind="low">−</td></tr>`).join('\n')}
</tbody></table>
<p class="small">${T('気象庁の潮位表から、いちばん近い地点の時刻です。気圧や風で変わることがあります。', '일본 기상청 조위표에서 가장 가까운 지점의 시각이에요. 기압과 바람에 따라 달라질 수 있어요.', 'Times are for the nearest station in the JMA tide table, in Japan time. Air pressure and wind can shift them.')}</p></section>
<section class="card"><h2>${T('時間のえらび方', '시간 고르는 법', 'How to choose a time')}</h2><ol class="steps3">${[
    T('行く海の、満潮と干潮の時刻を見る。', '갈 바다의 만조와 간조 시각을 봐요.', 'Look up high and low tide for your beach.'),
    T('そのまんなかの、2〜3時間に印をつける。', '그 사이의 두세 시간에 표시해요.', 'Mark the two or three hours in the middle.'),
    T(`日の出から日の入までで、${go('/kaze/', '風')}が弱い時間と重なる所をえらぶ。`, `일출부터 일몰 사이에서 ${go('/kaze/', '바람')}이 약한 시간과 겹치는 때를 골라요.`, `Choose the part that is in daylight and has light ${go('/kaze/', 'wind')}.`)
  ].map((t, k) => `<li><b>${k + 1}</b><span>${t}</span></li>`).join('')}</ol></section>
${faq([
    [T('満潮と干潮、初心者はどっち？', '만조와 간조, 초보는 어느 쪽?', 'High or low tide for beginners?'), T('海の形でちがうので、どちらとも言えません。迷ったら、まんなかの時間へ。その海のスクールやショップに聞くのが、いちばん確かです。', '바다 모양에 따라 달라서 어느 쪽이라고 말할 수 없어요. 고민되면 중간 시간으로. 그 바다의 강습소나 서핑 숍에 묻는 게 가장 확실해요.', 'It depends on the shape of each beach. If unsure, go in between, and ask a local school or shop.')],
    [T('潮が止まる時間は？', '물이 멈추는 시간은?', 'What is slack water?'), T('満潮と干潮の前後に、水の動きが小さくなる時間です。波が弱くなることがあるので、休憩にちょうどいい時間です。', '만조와 간조 앞뒤로 물의 움직임이 작아지는 때예요. 파도가 약해질 수 있어서 쉬기 좋은 시간이에요.', 'The time around high and low tide when the water hardly moves. Waves can weaken, so it is a good moment for a break.')],
    [T('大潮の日は、気をつける？', '사리(대조) 날은 주의해야 해요?', 'Should I worry about spring tides?'), T('満月と新月のころは、満潮と干潮の差が大きく、流れも強くなりやすい日です。海ごとのページの「1週間の潮」で、差の大きさを見られます。', '보름과 그믐 무렵은 만조와 간조의 차이가 크고 물살도 세지기 쉬운 날이에요. 바다별 페이지의 ‘1주일 물때’에서 차이를 볼 수 있어요.', 'Around full and new moon the tidal range is bigger and currents tend to be stronger. Each beach page shows the range for the week.')],
    [T('日本海側は？', '동해 쪽은 어때요?', 'What about the Sea of Japan side?'), T('日本海は、太平洋より満潮と干潮の差がずっと小さい海です。そのかわり、風の影響を大きく受けます。', '동해는 태평양보다 만조와 간조의 차이가 훨씬 작아요. 대신 바람의 영향을 크게 받아요.', 'The tidal range there is much smaller than on the Pacific side. Wind matters more.')]
  ])}
${banner('/kaze/', 'tile-32', T('風の見かた', '바람 보는 법', 'Reading the wind'), T('風速の目安とオフショア', '풍속 기준과 오프쇼어', 'Wind speed and offshore'))}`
});

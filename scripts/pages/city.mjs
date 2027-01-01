// 「東京から行ける海」「大阪から行ける海」。時間は下の資料で確かめた目安。
// 東京: JR東日本（わかしお 約60分、踊り子 2時間42分）、jr-group.jp（御宿 1時間22分）、アクティビティジャパン（藤沢 約50分）、WILLER TRAVEL（上野〜水戸 約70分、水戸〜大洗 約15分）
// 大阪: 駅探（難波〜和歌山市 約1時間、大阪〜鵜方 2時間48分、難波〜生見のバス 約6時間）
import { BEACHES } from '../../public/js/beaches.js';
import { L, T } from '../../public/js/lang.js';
import { josa } from '../facts.mjs';
import { FORECAST, article, banner, bar, days, faq, go, head, jmaNote, make, row, site } from '../parts.mjs';

const of = (slug) => BEACHES.find((b) => b.slug === slug);
const beach = (slug) => go(`/umi/${slug}/`, L(of(slug).name));
const trip = ([slug, time, way]) => row(of(slug), `<p class="time">${time}</p><p class="sub">${way}</p>`);
const about = (h, m) => T(`約${h ? `${h}時間` : ''}${m ? `${m}分` : ''}`, `약 ${h ? `${h}시간` : ''}${h && m ? ' ' : ''}${m ? `${m}분` : ''}`, `About ${h ? `${h} h` : ''}${h && m ? ' ' : ''}${m ? `${m} min` : ''}`);
const board = () => [T('サーフボードは電車にのせられる？', '서핑 보드를 전철에 실을 수 있어요?', 'Can I take a surfboard on the train?'), T('専用の袋に入れれば、のせられる路線が多いです。JRの荷物は、長さ2メートル、縦・横・高さの合計250センチ、重さ30キロまで。長いボードは、先に鉄道会社へ確かめてください。はじめてなら、借りるほうが楽です。', '전용 가방에 넣으면 실을 수 있는 노선이 많아요. JR의 짐은 길이 2미터, 가로·세로·높이 합계 250센티미터, 무게 30킬로그램까지. 긴 보드는 먼저 철도 회사에 확인하세요. 처음이라면 빌리는 편이 편해요.', 'Most lines allow it if the board is in a board bag. JR limits luggage to 2 m in length, 250 cm in total dimensions and 30 kg. Check with the railway first for a longboard. If it is your first time, renting is easier.')];

const build = ({ p, h1, title, description, trips, lead, questions, more }) => make(p, () => ({
  title: `${title}｜${site()}`, description, share: p.replaceAll('/', ''), script: 'live', preload: FORECAST, data: article(title, p),
  body: `${bar()}
<main class="page plain">
${head(h1)}
<section class="card first">
${days()}
<p class="say">${lead}</p>
<ol class="sea trips">${trips.map(trip).join('\n')}</ol>
${jmaNote()}
<p class="small">${T('時間は目安です。乗りかえの待ち時間や曜日で変わるので、行く前に乗りかえ案内で確かめてください。', '시간은 기준이에요. 환승 대기 시간과 요일에 따라 달라지니, 가기 전에 환승 안내에서 확인하세요.', 'Times are approximate and depend on connections, so check a route planner before you go.')}</p>
</section>
${faq(questions())}
${more}
</main>`
}));

export const tokyo = () => build({
  p: '/tokyo/', h1: T('東京から行ける海', '도쿄에서 가는 바다', 'Surf near Tokyo'),
  title: T('東京から電車で行けるサーフィンの海｜近い順に7つ', '도쿄에서 전철로 가는 서핑 바다 7곳｜가까운 순', 'Surfing near Tokyo: 7 beaches by train'),
  description: T('湘南は約1時間15分、一宮と御宿は特急で約1時間30分。東京から電車で行けるサーフィンの海を、時間、合うレベル、きょうの波でくらべる。', '쇼난은 약 1시간 15분, 이치노미야와 온주쿠는 특급으로 약 1시간 30분. 도쿄에서 전철로 가는 서핑 바다를 시간, 맞는 레벨, 오늘 파도로 비교해요.', 'Shonan takes about 1 h 15 min, Ichinomiya and Onjuku about 1 h 30 min by limited express. Compare surf beaches near Tokyo by travel time, level and today’s waves.'),
  lead: T('いちばん近いのは湘南。波がほしい日は千葉、旅にするなら伊豆。', '가장 가까운 곳은 쇼난. 파도를 원하면 지바, 여행 삼아 가면 이즈.', 'Shonan is the closest. Go to Chiba for more swell, or make a trip of Izu.'),
  trips: [
    ['kugenuma', about(1, 15), T('東京駅 → JR東海道線 藤沢駅（約50分）→ 小田急 鵠沼海岸駅 → 徒歩約10分', '도쿄역 → JR 도카이도선 후지사와역(약 50분) → 오다큐 구게누마카이간역 → 도보 약 10분', 'Tokyo Station → Fujisawa (JR Tokaido Line, about 50 min) → Kugenuma-Kaigan (Odakyu) → 10 min walk')],
    ['tsujido', about(1, 15), T('東京駅 → JR東海道線 辻堂駅（乗りかえなし）→ 徒歩約20分', '도쿄역 → JR 도카이도선 쓰지도역(환승 없음) → 도보 약 20분', 'Tokyo Station → Tsujido (JR Tokaido Line, direct) → 20 min walk')],
    ['onjuku', about(1, 30), T('東京駅 → 特急わかしお 御宿駅（約1時間20分）→ 徒歩約7分', '도쿄역 → 특급 와카시오 온주쿠역(약 1시간 20분) → 도보 약 7분', 'Tokyo Station → Onjuku (Wakashio limited express, about 1 h 20 min) → 7 min walk')],
    ['ichinomiya', about(1, 30), T('東京駅 → 特急わかしお 上総一ノ宮駅（約1時間）→ 徒歩約30分。駅前の案内所に貸し自転車がある。', '도쿄역 → 특급 와카시오 가즈사이치노미야역(약 1시간) → 도보 약 30분. 역 앞 안내소에 대여 자전거가 있어요.', 'Tokyo Station → Kazusa-Ichinomiya (Wakashio limited express, about 1 h) → 30 min walk. Bicycles can be rented by the station.')],
    ['tsurigasaki', about(1, 45), T('上総一ノ宮駅で普通列車に乗りかえ → 東浪見駅 → 徒歩約20分', '가즈사이치노미야역에서 보통열차로 환승 → 도라미역 → 도보 약 20분', 'Change at Kazusa-Ichinomiya to a local train → Torami → 20 min walk')],
    ['oarai', about(2, 0), T('上野駅 → 特急 水戸駅（約70分）→ 鹿島臨海鉄道 大洗駅（約15分）→ 徒歩約15分', '우에노역 → 특급 미토역(약 70분) → 가시마 임해철도 오아라이역(약 15분) → 도보 약 15분', 'Ueno → Mito (limited express, about 70 min) → Oarai (Kashima Rinkai Railway, about 15 min) → 15 min walk')],
    ['shirahama', about(3, 0), T('東京駅 → 特急踊り子 伊豆急下田駅（約2時間40分）→ バス約10分', '도쿄역 → 특급 오도리코 이즈큐시모다역(약 2시간 40분) → 버스 약 10분', 'Tokyo Station → Izukyu-Shimoda (Odoriko limited express, about 2 h 40 min) → 10 min by bus')]
  ],
  questions: () => [
    [T('東京から近くて、初心者に合う海は？', '도쿄에서 가깝고 초보에게 맞는 바다는?', 'Which beach near Tokyo is best for beginners?'), T(`${beach('kugenuma')}と${beach('tsujido')}です。東京駅から約1時間15分で、駅から歩けます。スクールを受けるなら、駅から近い${beach('onjuku')}も合います。`, `${josa(beach('kugenuma'), '과', '와')} ${josa(beach('tsujido'), '이에요', '예요')}. 도쿄역에서 약 1시간 15분이고 역에서 걸어갈 수 있어요. 강습을 받는다면 역에서 가까운 ${beach('onjuku')}도 잘 맞아요.`, `${beach('kugenuma')} and ${beach('tsujido')}. Both are about 1 h 15 min from Tokyo Station and within walking distance of a station. For lessons, ${beach('onjuku')} is also a good choice.`)],
    [T('日帰りでもできる？', '당일치기도 돼요?', 'Can I do it as a day trip?'), T('湘南と千葉なら、日帰りで行けます。朝は風が弱い日が多いので、早く着くほど楽です。冬は日の入が16時半ごろなので、帰りの時間を先に決めてください。', '쇼난과 지바는 당일치기로 갈 수 있어요. 아침에는 바람이 약한 날이 많아서 일찍 도착할수록 편해요. 겨울에는 오후 4시 반 무렵 해가 지니, 돌아올 시간을 먼저 정하세요.', 'Yes, for Shonan and Chiba. Mornings often have lighter wind, so an early start helps. In winter the sun sets at around 4:30 pm, so plan your return first.')],
    board(),
    [T('湘南と千葉、どっちがいい？', '쇼난과 지바, 어디가 좋아요?', 'Shonan or Chiba?'), T(`はじめてなら、近くて波が小さい日の多い${go('/area/shonan/', '湘南')}。波に乗れるようになったら、うねりの届く${go('/area/chiba/', '千葉')}へ。`, `처음이라면 가깝고 작은 파도가 많은 ${go('/area/shonan/', '쇼난')}. 파도를 탈 수 있게 되면 너울이 들어오는 ${go('/area/chiba/', '지바')}로.`, `For a first surf, ${go('/area/shonan/', 'Shonan')}: it is closer and often smaller. Once you can ride, ${go('/area/chiba/', 'Chiba')} gets more swell.`)]
  ],
  more: banner('/hajimekata/', 'tile-22', T('サーフィンの始め方', '처음 하는 서핑', 'Your first surf'), T('始め方、費用、持ち物', '시작하는 법, 비용, 준비물', 'How to start, cost and packing'))
});

export const osaka = () => build({
  p: '/osaka/', h1: T('大阪から行ける海', '오사카에서 가는 바다', 'Surf near Osaka'),
  title: T('大阪から行ける関西のサーフィンの海｜磯ノ浦・国府の浜・四国', '오사카에서 가는 서핑 바다｜이소노우라·고노하마·시코쿠', 'Surfing near Osaka: Isonoura, Kounohama and Shikoku'),
  description: T('磯ノ浦は、なんばから電車で約1時間30分。大阪から行けるサーフィンの海を、時間、合うレベル、きょうの波でくらべる。関西の初心者に合う海も。', '이소노우라는 난바에서 전철로 약 1시간 30분. 오사카에서 가는 서핑 바다를 시간, 맞는 레벨, 오늘 파도로 비교해요.', 'Isonoura is about 1 h 30 min from Namba by train. Compare surf beaches near Osaka by travel time, level and today’s waves.'),
  lead: T('電車だけで行くなら磯ノ浦。時間をかけるなら、志摩と四国にも。', '전철만으로 간다면 이소노우라. 시간을 들인다면 시마와 시코쿠도 좋아요.', 'Isonoura is the one for trains only. With more time, try Shima or Shikoku.'),
  trips: [
    ['isonoura', about(1, 30), T('なんば駅 → 特急サザン 和歌山市駅（約1時間）→ 南海加太線 磯ノ浦駅 → すぐ', '난바역 → 특급 서던 와카야마시역(약 1시간) → 난카이 가다선 이소노우라역 → 바로 앞', 'Namba → Wakayamashi (Southern limited express, about 1 h) → Isonoura (Nankai Kada Line) → at the station')],
    ['komatsu', about(3, 0), T('大阪 → 高速バス 徳島駅（約2時間30分）→ 車で約15分', '오사카 → 고속버스 도쿠시마역(약 2시간 30분) → 차로 약 15분', 'Osaka → Tokushima Station (highway bus, about 2 h 30 min) → 15 min by car')],
    ['kounohama', about(3, 15), T('大阪駅 → 鶴橋駅 → 近鉄特急 鵜方駅（約2時間50分）→ バス約15分', '오사카역 → 쓰루하시역 → 긴테쓰 특급 우가타역(약 2시간 50분) → 버스 약 15분', 'Osaka Station → Tsuruhashi → Ugata (Kintetsu limited express, about 2 h 50 min in all) → 15 min by bus')],
    ['ikumi', about(6, 0), T('難波から、生見に停まる高速バスがある。車で行く人も多い。', '난바에서 이쿠미에 서는 고속버스가 있어요. 차로 가는 사람도 많아요.', 'There is a highway bus from Namba that stops at Ikumi. Many people drive.')]
  ],
  questions: () => [
    [T('関西で、初心者に合う海は？', '간사이에서 초보에게 맞는 바다는?', 'Which beach in Kansai suits beginners?'), T(`${beach('isonoura')}です。遠浅の砂浜が駅のすぐ前にあり、スクールもあります。海水浴の時期は、泳ぐ場所とサーフィンの場所が分かれます。`, `${beach('isonoura')}예요. 얕은 모래 해변이 역 바로 앞에 있고 강습도 있어요. 해수욕 기간에는 수영 구역과 서핑 구역이 나뉘어요.`, `${beach('isonoura')}. It is shallow, right by the station and has surf schools. In the bathing season, swimming and surfing zones are separated.`)],
    [T('大阪から電車だけで行ける海は？', '오사카에서 전철만으로 갈 수 있는 바다는?', 'Which beach can I reach by train alone?'), T(`${beach('isonoura')}は、駅から歩いてすぐです。${beach('kounohama')}は、電車のあとバスに乗ります。`, `${beach('isonoura')}는 역에서 바로예요. ${beach('kounohama')}는 전철에서 내려 버스를 타요.`, `${beach('isonoura')} is right outside its station. For ${beach('kounohama')} you take a bus after the train.`)],
    board(),
    [T('いつ行くのがいい？', '언제 가는 게 좋아요?', 'When should I go?'), T(`水が温かいのは6月から11月です。月ごとの水温と服装は${go('/jiki/', '時期と水温')}へ。`, `물이 따뜻한 때는 6월부터 11월이에요. 월별 물 온도와 옷차림은 ${go('/jiki/', '시기와 물 온도')}에서 보세요.`, `The water is warmest from June to November. See ${go('/jiki/', 'seasons and water')} for each month.`)]
  ],
  more: banner('/area/west/', 'tile-32', T('和歌山・四国のサーフィン', '와카야마·시코쿠 서핑', 'Surfing in Wakayama & Shikoku'), T('3つの海をくらべる', '바다 세 곳 비교하기', 'Compare the three beaches'))
});

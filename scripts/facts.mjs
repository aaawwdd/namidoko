// 読みものと地域のページで使う事実。数字の出どころは、それぞれの行に書く。
import { L, T, lang } from '../public/js/lang.js';
import { dirName, dirWord } from '../public/js/jma-words.js';
import { DIR16, offshoreFrom } from '../public/js/rules.js';

// 水温: 国土交通省「海面水温 一覧表」（https://www.mlit.go.jp/maritime/content/ichiran.pdf）。[始まり, 終わり] は [月, 日]。
export const SEA = {
  ibaraki: { name: ['茨城県南部の沿岸', '이바라키현 남부 연안', 'southern Ibaraki'], u20: [[11, 8], [6, 14]], u15: [[1, 24], [4, 7]] },
  chiba: { name: ['千葉県北東部の沿岸', '지바현 북동부 연안', 'northeastern Chiba'], u20: [[11, 25], [5, 29]], u15: [[2, 23], [3, 3]] },
  shonan: { name: ['相模湾', '사가미만', 'Sagami Bay'], u20: [[11, 27], [5, 24]] },
  shizuoka: { name: ['駿河湾', '스루가만', 'Suruga Bay'], u20: [[11, 30], [5, 19]] },
  tokai: { name: ['遠州灘', '엔슈나다', 'the Enshu coast'], u20: [[12, 1], [5, 20]] },
  west: { name: ['紀伊水道', '기이 수도', 'the Kii Channel'], u20: [[11, 30], [5, 25]] },
  miyazaki: { name: ['日向灘の南部', '휴가나다 남부', 'the southern Hyuga coast'], u20: [[1, 10], [4, 8]] }
};
const M = 'January February March April May June July August September October November December'.split(' ');
const part = ([m, d]) => { const k = d <= 10 ? 0 : d <= 20 ? 1 : 2; return T(`${m}月${['上旬', '中旬', '下旬'][k]}`, `${m}월 ${['초', '중순', '말'][k]}`, `${['early', 'mid-', 'late'][k]}${k === 1 ? '' : ' '}${M[m - 1]}`); };
export const period = ([a, b]) => T(`${part(a)}〜${part(b)}`, `${part(a)}~${part(b)}`, `${part(a)} to ${part(b)}`);
const inside = (m, p) => { if (!p) return false; const n = m * 100 + 15, [a, b] = p.map(([x, y]) => x * 100 + y); return a <= b ? n >= a && n <= b : n >= a || n <= b; };
export const band = (region, m) => (inside(m, SEA[region].u15) ? 0 : inside(m, SEA[region].u20) ? 1 : 2); // 15日の水温: 0 は15度未満、1 は15〜20度、2 は20度以上

// 台風が日本に近づく数（月の平均、1991〜2020年）: 気象庁「台風の平年値」
export const TYPHOON = [0, 0, 0, 0.2, 0.7, 0.8, 2.1, 3.3, 3.3, 1.7, 0.5, 0.1];

// 陸から海へ吹く風の名前
export const offshore = (b) => offshoreFrom(b.facing);
export const offshoreWind = (b) => { const d = offshore(b); return T(`${d}寄りの風`, `${dirName(d)}쪽에서 부는 바람`, `wind from the ${dirWord(d)}`); };
export const DIRS16 = DIR16;

// 地域のひとこと
export const AREA_LEAD = {
  ibaraki: ['東を向いた、広い砂浜が多い。冬は関東の中でも水が冷たい。', '동쪽을 보는 넓은 모래 해변이 많아요. 겨울에는 간토에서도 물이 찬 편이에요.', 'Wide, east-facing sand. In winter the water here is the coldest in Kanto.'],
  chiba: ['太平洋のうねりが届き、一年中サーファーが集まる。九十九里の長い砂浜から、駅に近い御宿まで。', '태평양 너울이 들어와 일 년 내내 서퍼가 모여요. 구주쿠리의 긴 해변부터 역에서 가까운 온주쿠까지.', 'Pacific swell reaches this coast, so surfers come all year. From the long Kujukuri sands to Onjuku, a short walk from its station.'],
  shonan: ['東京から電車で約1時間。千葉より波が小さい日が多く、はじめての人も来やすい。', '도쿄에서 전철로 약 1시간. 지바보다 파도가 작은 날이 많아 처음인 사람도 오기 좋아요.', 'About an hour from Tokyo by train. Waves are often smaller than in Chiba, which suits first-timers.'],
  shizuoka: ['伊豆の白い砂浜と、遠浅の静波。海の向きがちがうので、風に合わせてえらべる。', '이즈의 하얀 모래 해변과 얕은 시즈나미. 바다 방향이 달라서 바람에 맞춰 고를 수 있어요.', 'White sand in Izu and shallow Shizunami. The beaches face different ways, so you can pick by wind.'],
  tokai: ['長い砂浜の赤羽根と、ゆるやかに曲がる国府の浜。同じ日でも、波の顔がちがう。', '긴 모래 해변 아카바네와 완만하게 휘어진 고노하마. 같은 날에도 파도의 얼굴이 달라요.', 'The long sands of Akabane and the gentle curve of Kounohama. Same day, different waves.'],
  west: ['駅前の磯ノ浦、街から近い小松、白い砂の生見。関西から行ける3つの海。', '역 앞 이소노우라, 시내에서 가까운 고마쓰, 하얀 모래의 이쿠미. 간사이에서 갈 수 있는 바다 세 곳.', 'Isonoura by the station, Komatsu near the city and white-sand Ikumi. Three beaches within reach of Kansai.'],
  miyazaki: ['水温が20度を下回るのは、1月から4月ごろだけ。はじめての青島と、上手な人の木崎浜が近い。', '물 온도가 20도 아래로 내려가는 건 1월부터 4월 무렵뿐. 초보의 아오시마와 실력자의 기사키하마가 가까워요.', 'The sea drops below 20°C only from about January to April. Mellow Aoshima and powerful Kisakihama are close together.']
};
export const list = (items) => items.join(T('、', ', ', ', '));
export const both = (items) => (items.length < 2 ? items.join('') : T(items.join('、'), items.join(', '), `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`));
// 韓国語の助詞: 最後の字に下の音があれば a、なければ b（タグの中の文字で見る）
export const josa = (text, a, b) => { const c = text.replace(/<[^>]+>/g, '').at(-1).charCodeAt(0) - 0xac00; return text + (c >= 0 && c < 11172 && c % 28 ? a : b); };
export const isJa = () => lang() === 'ja';
export { L };

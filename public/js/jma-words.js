// 気象庁の予報文と警報の名前を、韓国語と英語で読めるようにする。
// 決まった言葉だけを置きかえ、知らない言葉が1つでもあれば訳さない（日本語のまま見せる）。
import { L, T, lang } from './lang.js';

export const DIRS = {
  北: ['北', '북', 'N'], 北北東: ['北北東', '북북동', 'NNE'], 北東: ['北東', '북동', 'NE'], 東北東: ['東北東', '동북동', 'ENE'], 東: ['東', '동', 'E'], 東南東: ['東南東', '동남동', 'ESE'], 南東: ['南東', '남동', 'SE'], 南南東: ['南南東', '남남동', 'SSE'],
  南: ['南', '남', 'S'], 南南西: ['南南西', '남남서', 'SSW'], 南西: ['南西', '남서', 'SW'], 西南西: ['西南西', '서남서', 'WSW'], 西: ['西', '서', 'W'], 西北西: ['西北西', '서북서', 'WNW'], 北西: ['北西', '북서', 'NW'], 北北西: ['北北西', '북북서', 'NNW']
};
export const dirName = (d) => (d ? L(DIRS[d]) : '−');
// 文の中で使う形。英語は East、East-southeast のように書く。
const LONG = { N: 'north', E: 'east', S: 'south', W: 'west' };
export const dirWord = (d) => (lang() === 'en' ? (([a, ...rest]) => (rest.length > 1 ? `${LONG[a]}-` : LONG[a]) + rest.map((c) => LONG[c]).join(''))(DIRS[d][2]) : dirName(d));

// 警報・注意報。英語は気象庁の多言語ページの言い方に合わせる。
const WARN = {
  '02': ['暴風雪警報', '눈폭풍 경보', 'Snowstorm Warning'], '05': ['暴風警報', '폭풍 경보', 'Storm Warning'], '07': ['波浪警報', '파랑(높은 파도) 경보', 'High Waves Warning'], '08': ['高潮警報', '폭풍 해일 경보', 'Storm Surge Warning'],
  15: ['強風注意報', '강풍 주의보', 'Gale Advisory'], 16: ['波浪注意報', '파랑(높은 파도) 주의보', 'High Waves Advisory'], 19: ['高潮注意報', '폭풍 해일 주의보', 'Storm Surge Advisory'],
  32: ['暴風雪特別警報', '눈폭풍 특별 경보', 'Snowstorm Emergency Warning'], 35: ['暴風特別警報', '폭풍 특별 경보', 'Storm Emergency Warning'], 37: ['波浪特別警報', '파랑(높은 파도) 특별 경보', 'High Waves Emergency Warning'], 38: ['高潮特別警報', '폭풍 해일 특별 경보', 'Storm Surge Emergency Warning'], 48: ['高潮危険警報', '폭풍 해일 위험 경보', 'Storm Surge Urgent Warning']
};
export const warnName = (w) => (WARN[w.code] ? T(w.name, WARN[w.code][1], WARN[w.code][2]) : w.name);

const WORDS = {
  後: [', 이후', ', later'], 時々: [', 때때로', ', at times'], 一時: [', 한때', ', briefly'], はじめ: ['처음엔', 'at first'], ただし: ['/ 단,', '; however,'],
  やや強く: ['다소 강하게', ', fairly strong'], 強く: ['강하게', ', strong'], 非常に強く: ['매우 강하게', ', very strong'], 猛烈な風: ['맹렬한 바람', ', violent wind'], うねり: ['너울', ', with swell'], うねりを伴う: ['(너울 동반)', ', with swell'],
  海上では: ['/ 바다 위에서는', '; at sea:'], 陸上では: ['/ 육지에서는', '; on land:'], 沿岸では: ['/ 연안에서는', '; near the coast:'], 内海では: ['안쪽 바다는', 'in the inner sea:'], 外海では: ['바깥 바다는', 'in the open sea:'], 湾内では: ['만 안쪽은', 'in the bay:'],
  東京湾では: ['도쿄만은', 'in Tokyo Bay:'], 相模湾では: ['사가미만은', 'in Sagami Bay:'], 伊勢湾では: ['이세만은', 'in Ise Bay:'], 三河湾では: ['미카와만은', 'in Mikawa Bay:'], 駿河湾では: ['스루가만은', 'in Suruga Bay:'], 紀伊水道では: ['기이 수도는', 'in the Kii Channel:'], 播磨灘では: ['하리마나다는', 'in Harima-nada:'], 新島では: ['니지마는', 'at Niijima:']
};
const TIMES = { // [韓国語, 英語（from / until のあと）, 英語（そのまま）]
  未明: ['새벽', 'the small hours', 'in the small hours'], 明け方: ['동틀 무렵', 'dawn', 'around dawn'], 朝: ['아침', 'morning', 'in the morning'], 昼前: ['오전 늦게', 'late morning', 'in the late morning'], 昼過ぎ: ['오후 일찍', 'early afternoon', 'in the early afternoon'], 夕方: ['늦은 오후', 'late afternoon', 'in the late afternoon'],
  夜のはじめ頃: ['초저녁', 'early evening', 'in the early evening'], 夜遅く: ['늦은 밤', 'late evening', 'late at night'], 夜: ['밤', 'evening', 'at night'], 日中: ['낮 동안', 'daytime', 'during the day'], 朝晩: ['아침저녁', 'morning', 'in the morning and at night'], 午前中: ['오전 중', 'morning', 'in the morning'], 午後: ['오후', 'afternoon', 'in the afternoon']
};

export function say(text) {
  const k = ['ko', 'en'].indexOf(lang());
  if (k < 0 || !text) return text;
  const words = text.split(' '), out = [];
  for (let i = 0; i < words.length; i += 1) {
    const w = words[i], next = words[i + 1], wind = w.match(/^(.+)の風$/)?.[1], m = w.match(/^([\d.]+)メートル$/)?.[1];
    if (wind && DIRS[wind]) out.push(k ? `${DIRS[wind][2]} wind` : `${DIRS[wind][1]}풍`);
    else if (m) out.push(`${m}m`);
    else if (WORDS[w]) out.push(WORDS[w][k]);
    else if (TIMES[w]) {
      const link = next === 'から' ? ['부터', 'from'] : next === 'まで' ? ['까지', 'until'] : null;
      out.push(k ? `, ${link ? `${link[1]} ${TIMES[w][1]}` : TIMES[w][2]}` : `, ${TIMES[w][0]}${link ? link[0] : ''}`);
      if (link) i += 1;
    } else return null;
  }
  const line = out.join(' ').replace(/ ([,;])/g, '$1').replace(/([:;,]),/g, '$1').replace(/(에서는|는|단,|처음엔),/g, '$1').replace(/^[,;/] ?/, '');
  return k ? line[0].toUpperCase() + line.slice(1) : line;
}

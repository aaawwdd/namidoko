// 気象庁ホームページのデータを読む。数値と対象地域は変えず、そのまま渡す。
const DIR = '北北東|東北東|東南東|南南東|南南西|西南西|西北西|北北西|北東|南東|南西|北西|北|東|南|西';

export const tidy = (s) => String(s ?? '').normalize('NFKC').replace(/\s+/g, ' ').trim()
  .replace(/ (では|を伴う)/g, '$1');

export function parseWave(text) {
  const meters = (s) => [...s.matchAll(/(\d+(?:\.\d+)?)メートル/g)].map((m) => Number(m[1]));
  const seq = meters(text.split('ただし')[0]);
  // top は「ただし…では」の値も入れたいちばん高い波。はじめて・初級の判定に使う。
  return seq.length ? { seq, max: Math.max(...seq), top: Math.max(...meters(text)), swell: text.includes('うねり') } : null;
}

// 強さ: 0 記述なし / 1 やや強く / 2 強く / 3 非常に強く以上
export function parseWind(text) {
  const dirs = [...text.matchAll(new RegExp(`(${DIR})の風`, 'g'))].map((m) => m[1]);
  const force = /非常に強く|猛烈/.test(text) ? 3 : /強く/.test(text.replace(/やや ?強く/g, '')) ? 2 : /やや ?強く/.test(text) ? 1 : 0;
  return { dir: dirs[0] ?? null, force };
}

export function parseForecast(json, areaName) {
  const report = Array.isArray(json) ? json[0] : null;
  const series = report?.timeSeries?.find((t) => t.areas?.some((a) => a.waves && a.winds));
  const area = series?.areas.find((a) => a.area.name === areaName);
  if (!area) throw new Error(`forecast: area not found: ${areaName}`);
  const days = {};
  series.timeDefines.forEach((t, i) => {
    const wind = tidy(area.winds[i]), wave = tidy(area.waves[i]);
    if (wind && wave) days[t.slice(0, 10)] = { wind, wave, ...{ w: parseWind(wind), h: parseWave(wave) } };
  });
  return { code: area.area.code, issued: report.reportDatetime, days };
}

const NAMES = {
  '02': '暴風雪警報', '05': '暴風警報', '07': '波浪警報', '08': '高潮警報',
  15: '強風注意報', 16: '波浪注意報', 19: '高潮注意報',
  32: '暴風雪特別警報', 35: '暴風特別警報', 37: '波浪特別警報', 38: '高潮特別警報', 48: '高潮危険警報'
};
const STOP = new Set(['02', '05', '07', '08', '32', '35', '37', '38', '48']);

// 海に関わる警報・注意報だけを取り出す。読めない値があれば例外にして「なし」とは扱わない。
export function parseWarnings(json, code) {
  if (!Array.isArray(json)) throw new Error('warning: unexpected format');
  if (!json.some((r) => r.dataTypeCode === 'VPWW59')) throw new Error('warning: no wave report');
  const on = [];
  for (const r of json) {
    const item = r.warning?.class10Items?.find((a) => a.areaCode === code);
    for (const k of item?.kinds ?? []) {
      if (!k.code || k.status === '解除' || !(k.code in NAMES)) continue;
      on.push({ code: k.code, name: NAMES[k.code], stop: STOP.has(k.code), issued: r.reportDatetime });
    }
  }
  return on;
}

const pad = (n) => String(n).padStart(2, ' ');
export function parseTide(text, code, date) {
  const [y, m, d] = date.split('-').map(Number);
  const at = text.indexOf(`${pad(y % 100)}${pad(m)}${pad(d)}${code}`);
  if (at < 72) return null;
  const line = text.slice(at - 72, at + 64);
  const events = (from, kind) => Array.from({ length: 4 }, (_, i) => line.slice(from + i * 7, from + i * 7 + 7))
    .filter((s) => s.length === 7 && !s.startsWith('9999'))
    .map((s) => ({ kind, time: `${Number(s.slice(0, 2))}:${s.slice(2, 4).replace(' ', '0')}`, cm: Number(s.slice(4)) }));
  const next = text.slice(at + 65, at + 68); // 次の日の0時
  const min = (t) => { const [h, mm] = t.split(':').map(Number); return h * 60 + mm; };
  return {
    hours: [...Array.from({ length: 24 }, (_, i) => line.slice(i * 3, i * 3 + 3)), next].filter((h) => /^ *-?\d+$/.test(h)).map(Number),
    events: [...events(80, '満潮'), ...events(108, '干潮')].sort((a, b) => min(a.time) - min(b.time))
  };
}

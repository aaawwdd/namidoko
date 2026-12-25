// 2026年12月25日5時発表の予報文（風と波だけを写したもの）。
import { AREAS } from '../public/js/beaches.js';
import { parseForecast } from '../src/jma.js';
const mk = (issued, times, areas) => [{ publishingOffice: '', reportDatetime: issued, timeSeries: [{ timeDefines: times, areas: areas.map(([name, code, winds, waves]) => ({ area: { name, code }, winds, waves })) }] }];
const T = ['2026-12-25T05:00:00+09:00', '2026-12-26T00:00:00+09:00'];
export const FORECAST = {
  // 千葉県南部、茨城県南部、静岡県伊豆は、テスト用に作った文。
  140000: mk(T[0], T, [['東部', '140010', ['北の風　海上　では　北の風　強く', '北の風　海上　では　はじめ　西の風　強く'], ['１メートル　後　２．５メートル', '２．５メートル　後　１．５メートル']]]),
  120000: mk(T[0], T, [['南部', '120030', ['北の風　後　西の風', '北の風'], ['１．５メートル　後　２メートル', '１メートル']], ['北東部', '120020', ['北東の風　やや強く　後　西の風　海上　では　南西の風　強く', '北西の風　やや強く　後　北の風　海上　では　北西の風　強く'], ['２メートル　後　３メートル', '３メートル　後　２メートル']]]),
  220000: mk(T[0], T, [['伊豆', '220020', ['北東の風　後　西の風', '西の風　やや強く'], ['１メートル　後　１．５メートル', '１．５メートル']], ['中部', '220010', ['北西の風　後　西の風　やや強く　海上　では　西の風　強く', '西の風　やや強く　海上　では　西の風　強く'], ['１．５メートル　後　３メートル', '３メートル　後　２メートル']]]),
  '080000': mk('2026-12-24T17:00:00+09:00', ['2026-12-24T17:00:00+09:00', '2026-12-25T00:00:00+09:00', '2026-12-26T00:00:00+09:00'], [['南部', '080020', ['北の風', '北の風　後　西の風', '南西の風'], ['１．５メートル', '１．５メートル', '１メートル　うねり　を伴う']], ['北部', '080010', ['北西の風　海上　では　北西の風　やや強く', '北東の風　後　北の風　やや強く', '北の風'], ['２メートル　後　１．５メートル　うねり　を伴う', '１．５メートル　後　２メートル　うねり　を伴う', '２．５メートル　後　２メートル']]])
};
const rep = (dataTypeCode, code, status) => ({ dataTypeCode, reportDatetime: '2026-12-25T03:47:00+09:00', warning: { class10Items: [{ areaCode: '140010', kinds: [code ? { code, status } : { status }] }] } });
export const WARNING = [rep('VPWW55', '10', '解除'), rep('VPWW58', '15', '発表'), rep('VPWW59', '16', '解除'), rep('VPWW60', null, '発表警報・注意報はなし')];
export function snapshot({ wave, wind }) {
  const areas = {};
  for (const [id, a] of Object.entries(AREAS)) areas[id] = { ...parseForecast(mk(T[0], T, [[a.name, 'x', [wind, wind], [wave, wave]]]), a.name), warnings: [] };
  return { updated: T[0], areas, tides: {} };
}

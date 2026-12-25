// だれに合う日かを決める。海ごとの波の高さは計算しない（予報区の発表をそのまま使う）。
import { AREAS, RANGE } from './beaches.js';

export const jstDate = (ms, plus = 0) => new Date(ms + (9 + plus * 24) * 3600e3).toISOString().slice(0, 10);

const HOUR = 3600e3;
const STALE = 14 * HOUR; // 発表は5時・11時・17時。最長12時間あくので、少し余裕をみる。
const UNCHECKED = 3 * HOUR; // これより長く確認できていない警報・注意報は信用しない。

export function judge(data, beach, level, date, now) {
  const a = data?.areas?.[beach.area], day = a?.days?.[date], label = AREAS[beach.area].label;
  if (!day?.h || !a.warnings || now - Date.parse(a.issued) > STALE || now - Date.parse(data.updated) > UNCHECKED) return { fit: false, why: 'nodata' };
  const base = { beach, area: a, day, label, wave: day.h.max };
  // 注意報はいま出ているものなので、きょうの判定だけに使う。警報はあしたも見送りにする。
  const stop = a.warnings.find((w) => w.stop), care = date === jstDate(now) ? a.warnings[0] : undefined;
  if (stop) return { ...base, fit: false, why: 'warning', text: `${stop.name}（気象庁発表）。` };
  if (day.w.force === 3) return { ...base, fit: false, why: 'wind', text: '風が非常に強い予報。' };
  if (level < 2 && care) return { ...base, fit: false, why: 'warning', text: `${care.name}（気象庁発表）。` };
  if (level < 2 && day.w.force === 2) return { ...base, fit: false, why: 'wind', text: '風が強い予報。' };
  const [lo, hi] = RANGE[level];
  if ((level < 2 ? day.h.top : day.h.max) > hi) return { ...base, fit: false, why: 'big', text: `波が${hi}メートルを超える予報。` };
  if (day.h.max < lo) return { ...base, fit: false, why: 'small', text: `波が${lo}メートルより小さい予報。` };
  if (!beach.levels.includes(level)) return { ...base, fit: false, why: 'level', text: 'この海は、ほかのレベルの人向け。' };
  const note = care ? `${care.name}（気象庁発表）。` : day.w.force === 2 ? '風が強い予報。' : day.h.swell ? 'うねりをともなう予報。' : '';
  return { ...base, fit: true, note };
}

export function recommend(data, beaches, level, date, now) {
  const mid = (RANGE[level][0] + RANGE[level][1]) / 2;
  const all = beaches.filter((b) => b.levels.includes(level)).map((b) => judge(data, b, level, date, now))
    .filter((r) => r.why !== 'nodata').sort((p, q) => Math.abs(p.wave - mid) - Math.abs(q.wave - mid));
  const list = all.filter((r) => r.fit);
  // 合う海がない日は、いちばん近かった海の理由を1つだけ見せる。
  return { list, rest: list.length ? null : all[0] ?? { why: 'nodata' } };
}

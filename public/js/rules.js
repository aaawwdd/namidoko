// だれに合う日かを決める。海ごとの波の高さは計算しない（予報区の発表をそのまま使う）。
import { AREAS, RANGE } from './beaches.js';
import { warnName } from './jma-words.js';
import { L, T } from './lang.js';

export const jstDate = (ms, plus = 0) => new Date(ms + (9 + plus * 24) * 3600e3).toISOString().slice(0, 10);

// ---- 日の出・日の入（計算値、分単位）
export function sunTimes([lat, lon], date) {
  const rad = Math.PI / 180, noon = Date.parse(`${date}T12:00:00+09:00`);
  const n = (noon - Date.UTC(2000, 0, 1, 12)) / 864e5;
  const g = (357.529 + 0.98560028 * n) * rad, q = 280.459 + 0.98564736 * n;
  const l = (q + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) * rad, e = 23.439 * rad;
  const ra = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l)) / rad, dec = Math.asin(Math.sin(e) * Math.sin(l));
  const eq = (((q - ra) % 360) + 540) % 360 - 180;
  const h = Math.acos((Math.sin(-0.833 * rad) - Math.sin(lat * rad) * Math.sin(dec)) / (Math.cos(lat * rad) * Math.cos(dec))) / rad;
  const mid = 720 + (135 - lon) * 4 - eq * 4;
  return [Math.round(mid - h * 4), Math.round(mid + h * 4)];
}
export const clock = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;

// ---- 風と岸の向き
export const DIR16 = '北 北北東 北東 東北東 東 東南東 南東 南南東 南 南南西 南西 西南西 西 西北西 北西 北北西'.split(' ');
export const degrees = (dir) => DIR16.indexOf(dir) * 22.5;
export const offshoreFrom = (facing) => DIR16[Math.round((facing + 180) / 22.5) % 16]; // 陸からまっすぐ吹く風
export const windSide = (dir, facing) => { // off 陸から / on 海から / side 岸に沿って
  if (!DIR16.includes(dir)) return null;
  const c = Math.cos((degrees(dir) + 180 - facing) * Math.PI / 180);
  return c > 0.5 ? 'off' : c < -0.5 ? 'on' : 'side';
};

const HOUR = 3600e3;
const STALE = 14 * HOUR; // 発表は5時・11時・17時。最長12時間あくので、少し余裕をみる。
const UNCHECKED = 3 * HOUR; // これより長く確認できていない警報・注意報は信用しない。

const issued = (w) => T(`${warnName(w)}（気象庁発表）。`, `${warnName(w)} (일본 기상청 발표).`, `${warnName(w)} (issued by JMA).`);
const strong = () => T('風が強い予報。', '바람이 강할 예보.', 'Strong wind is forecast.');

export function judge(data, beach, level, date, now) {
  const a = data?.areas?.[beach.area], day = a?.days?.[date], label = L(AREAS[beach.area].label);
  if (!day?.h || !a.warnings || now - Date.parse(a.issued) > STALE || now - Date.parse(a.checked ?? data.updated) > UNCHECKED) return { fit: false, why: 'nodata' };
  const base = { beach, area: a, day, label, wave: day.h.max };
  // 注意報はいま出ているものなので、きょうの判定だけに使う。警報はあしたも見送りにする。
  const stop = a.warnings.find((w) => w.stop), care = date === jstDate(now) ? a.warnings[0] : undefined;
  if (stop) return { ...base, fit: false, why: 'warning', text: issued(stop) };
  // 日が暮れたら、きょうの海はすすめない。
  if (date === jstDate(now)) {
    const sunset = sunTimes(beach.at, date)[1];
    if (now > Date.parse(`${date}T00:00:00+09:00`) + sunset * 60e3) return { ...base, fit: false, why: 'dark', text: T(`日の入は ${clock(sunset)}。`, `일몰은 ${clock(sunset)}.`, `Sunset is at ${clock(sunset)}.`) };
  }
  if (day.w.force === 3) return { ...base, fit: false, why: 'wind', text: T('風が非常に強い予報。', '바람이 매우 강할 예보.', 'Very strong wind is forecast.') };
  if (level < 2 && care) return { ...base, fit: false, why: 'warning', text: issued(care) };
  if (level < 2 && day.w.force === 2) return { ...base, fit: false, why: 'wind', text: strong() };
  const [lo, hi] = RANGE[level];
  if ((level < 2 ? day.h.top : day.h.max) > hi) return { ...base, fit: false, why: 'big', text: T(`波が${hi}メートルを超える予報。`, `파도가 ${hi}미터를 넘을 예보.`, `Waves over ${hi} m are forecast.`) };
  if (day.h.max < lo) return { ...base, fit: false, why: 'small', text: T(`波が${lo}メートルより小さい予報。`, `파도가 ${lo}미터보다 작을 예보.`, `Waves under ${lo} m are forecast.`) };
  if (!beach.levels.includes(level)) return { ...base, fit: false, why: 'level', text: T('この海は、ほかのレベルの人向け。', '다른 레벨에 맞는 바다예요.', 'This beach suits other levels.') };
  const note = care ? issued(care) : day.w.force === 2 ? strong() : day.h.swell ? T('うねりをともなう予報。', '너울이 있을 예보.', 'Swell is forecast.') : '';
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

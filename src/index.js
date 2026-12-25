import { AREAS, TIDES } from '../public/js/beaches.js';
import { jstDate } from '../public/js/rules.js';
import { parseForecast, parseTide, parseWarnings } from './jma.js';

const KEY = 'snapshot-2'; // 保存する形が変わったら、番号を上げる。
const MINUTE = 60e3;

async function get(url, as = 'json') {
  const res = await fetch(url, { headers: { 'User-Agent': 'namidoko (surf spot guide)' }, signal: AbortSignal.timeout(8000) });
  if (!res.ok) { await res.body?.cancel(); throw new Error(`${res.status} ${url}`); }
  return res[as]();
}

async function attempt(source, job, fallback) {
  try { return await job(); } catch (e) {
    console.error(JSON.stringify({ message: 'source failed', source, error: String(e) }));
    return fallback;
  }
}

async function readArea(id, prev, load) {
  const a = AREAS[id], base = 'https://www.jma.go.jp/bosai';
  const forecast = await attempt(`forecast ${id}`, async () => parseForecast(await load(`${base}/forecast/data/forecast/${a.office}.json`), a.name), prev);
  if (!forecast) return null;
  // 警報・注意報が読めなかったときは null。画面では「おすすめ」を止める。
  const warnings = await attempt(`warning ${id}`, async () => parseWarnings(await load(`${base}/warning/data/r8/${a.office}.json`), forecast.code), null);
  return { code: forecast.code, issued: forecast.issued, days: forecast.days, warnings };
}

async function readTide(code, dates, prev, spare) {
  const files = {}, days = {};
  for (const date of dates) {
    const year = date.slice(0, 4);
    if (!prev?.[date] && !files[year] && spare.files-- <= 0) { days[date] = null; continue; } // 残りは次の回に読む
    days[date] = prev?.[date] ?? await attempt(`tide ${code} ${date}`, async () => {
      files[year] ??= get(`https://www.data.jma.go.jp/kaiyou/data/db/tide/suisan/txt/${year}/${code}.txt`, 'text');
      return parseTide(await files[year], code, date); // 読めない年のファイルも、1回だけ読みに行く
    }, null);
  }
  return days;
}

export async function refresh(env, old, now = Date.now()) {
  const dates = Array.from({ length: 7 }, (_, plus) => jstDate(now, plus)); // 潮は1週間分
  const all = async (keys, read) => Object.fromEntries(await Promise.all(keys.map(async (k) => [k, await read(k)])));
  const spare = { files: 18 }; // 無料プランは1回に50件まで。予報と警報で約20件使う。
  const seen = {}, load = (url) => (seen[url] ??= get(url)); // 同じ県の予報は1回だけ読む
  const [areas, tides] = await Promise.all([
    all(Object.keys(AREAS), (id) => readArea(id, old?.areas?.[id], load)),
    all(Object.keys(TIDES), (code) => readTide(code, dates, old?.tides?.[code], spare))
  ]);
  const snapshot = { updated: new Date(now).toISOString(), areas, tides };
  // 1つも読めなかったときは保存せず、次の呼び出しでもう一度読む。
  if (Object.values(areas).some(Boolean)) await attempt('save', () => env.DATA.put(KEY, JSON.stringify(snapshot)));
  return snapshot;
}

export default {
  async fetch(request, env, ctx) {
    if (new URL(request.url).pathname !== '/api/forecast') return env.ASSETS.fetch(request);
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'GET, HEAD' } });
    let data = await attempt('read', () => env.DATA.get(KEY, 'json'), null);
    // 海を増やしたあとは、新しい予報区がまだ入っていないので読み直す。
    const age = data && Object.keys(AREAS).every((id) => id in data.areas) ? Date.now() - Date.parse(data.updated) : Infinity;
    if (age > 90 * MINUTE) data = await refresh(env, data);
    else if (age > 45 * MINUTE) ctx.waitUntil(refresh(env, data));
    return Response.json(data, { headers: { 'Cache-Control': 'public, max-age=300' } });
  },
  async scheduled(controller, env) {
    await refresh(env, await attempt('read', () => env.DATA.get(KEY, 'json'), null));
  }
};

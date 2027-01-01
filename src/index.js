import { AREAS, BEACHES } from '../public/js/beaches.js';
import { jstDate } from '../public/js/rules.js';
import { parseForecast, parseTide, parseWarnings } from './jma.js';
import * as site from './pages.js';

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

// 1回の仕事を軽くするため、県を4つの組に分けて、かわるがわる読む（無料プランは1回のCPUが10ミリ秒まで）。
const PARTS = [0, 1, 2, 3];
const OFFICES = [...new Set(Object.values(AREAS).map((a) => a.office))];
export const partOf = (id) => OFFICES.indexOf(AREAS[id].office) % PARTS.length;
const idsOf = (part) => Object.keys(AREAS).filter((id) => partOf(id) === part);
// その組をいちばん長く確かめていない時間（分）。まだ読んでいない海があれば Infinity。
const age = (data, part, now) => Math.max(...idsOf(part).map((id) => (data?.areas && id in data.areas ? (now - Date.parse(data.areas[id]?.checked ?? data.updated)) / MINUTE : Infinity)));

export async function refresh(env, old, parts = PARTS, now = Date.now()) {
  const dates = Array.from({ length: 7 }, (_, plus) => jstDate(now, plus)); // 潮は1週間分
  const ids = parts.flatMap(idsOf), codes = [...new Set(BEACHES.filter((b) => ids.includes(b.area)).map((b) => b.tide))];
  const all = async (keys, read) => Object.fromEntries(await Promise.all(keys.map(async (k) => [k, await read(k)])));
  const spare = { files: 18 }; // 無料プランは1回に50件まで。予報と警報で最大20件使う。
  const seen = {}, load = (url) => (seen[url] ??= get(url)); // 同じ県の予報は1回だけ読む
  const [areas, tides] = await Promise.all([
    all(ids, (id) => readArea(id, old?.areas?.[id], load)),
    all(codes, (code) => readTide(code, dates, old?.tides?.[code], spare))
  ]);
  const checked = new Date(now).toISOString();
  for (const a of Object.values(areas)) if (a) a.checked = checked;
  const snapshot = { updated: checked, areas: { ...old?.areas, ...areas }, tides: { ...old?.tides, ...tides } };
  // 1つも読めなかったときは保存せず、次の呼び出しでもう一度読む。
  if (Object.values(areas).some(Boolean)) await attempt('save', () => env.DATA.put(KEY, JSON.stringify(snapshot)));
  return snapshot;
}

// 文が変わったページだけを、IndexNow で検索エンジン（Bing・Naver など）に知らせる。Google は sitemap.xml を見に来る。
export async function tell(env, { KEY: key, ORIGIN, PAGES } = site) {
  const [told, wait] = await Promise.all([env.DATA.get('told', 'json'), env.DATA.get('told-wait')]);
  const changed = Object.keys(PAGES).filter((p) => told?.[p] !== PAGES[p][0]);
  if (wait || !changed.length) return 0;
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, signal: AbortSignal.timeout(8000),
    body: JSON.stringify({ host: new URL(ORIGIN).host, key, keyLocation: `${ORIGIN}/${key}.txt`, urlList: changed.map((p) => ORIGIN + p) })
  });
  await res.body?.cancel();
  console.log(JSON.stringify({ message: 'indexnow', status: res.status, pages: changed.length }));
  // 断られたら、1日あけてからもう一度。
  if (res.ok) await env.DATA.put('told', JSON.stringify(Object.fromEntries(Object.entries(PAGES).map(([p, [mark]]) => [p, mark]))));
  else await env.DATA.put('told-wait', String(res.status), { expirationTtl: 86400 });
  return changed.length;
}

export default {
  async fetch(request, env, ctx) {
    if (new URL(request.url).pathname !== '/api/forecast') return env.ASSETS.fetch(request);
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'GET, HEAD' } });
    let data = await attempt('read', () => env.DATA.get(KEY, 'json'), null);
    // 決まった時刻の読みこみが止まっていたら、見に来た人の呼び出しで読み直す。
    const now = Date.now(), old = PARTS.map((part) => age(data, part, now)), late = PARTS.filter((p) => old[p] > 90), soon = PARTS.filter((p) => old[p] > 45);
    if (late.length) data = await refresh(env, data, late, now);
    else if (soon.length) ctx.waitUntil(refresh(env, data, soon.slice(0, 1), now));
    return Response.json(data, { headers: { 'Cache-Control': 'public, max-age=300' } });
  },
  async scheduled(controller, env) {
    const part = Math.floor(new Date(controller.scheduledTime).getUTCMinutes() / 7.5) % PARTS.length; // 3分は0、10分は1、18分は2、25分は3、33分はまた0
    await refresh(env, await attempt('read', () => env.DATA.get(KEY, 'json'), null), [part]);
    if (new Date(controller.scheduledTime).getUTCMinutes() === 55) await attempt('indexnow', () => tell(env), 0);
  }
};

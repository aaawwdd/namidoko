import test from 'node:test';
import assert from 'node:assert/strict';
import worker, { tell, partOf } from '../src/index.js';
import { FORECAST, WARNING } from './sample.js';

console.error = () => {}; // 読めないときの記録は、テストでは出さない
function setup({ warning = true } = {}) {
  const store = {}, calls = [];
  globalThis.fetch = async (url) => {
    calls.push(String(url));
    const office = String(url).match(/(\d{6})\.json/)?.[1];
    if (url.includes('/forecast/')) return Response.json(FORECAST[office]);
    if (url.includes('/warning/')) return warning ? Response.json(WARNING) : new Response('', { status: 500 });
    return new Response('', { status: 404 });
  };
  const env = {
    DATA: { get: async (k) => JSON.parse(store[k] ?? 'null'), put: async (k, v) => { store[k] = v; } },
    ASSETS: { fetch: async () => new Response('asset') }
  };
  return { env, store, calls, ctx: { waitUntil() {} } };
}
const api = new Request('https://x.test/api/forecast');

test('Worker: はじめての呼び出しで読みこみ、次は保存した値を返す', async () => {
  const { env, ctx, calls } = setup();
  const data = await (await worker.fetch(api, env, ctx)).json();
  assert.equal(data.areas.shizuoka_c.days['2026-12-25'].h.max, 3);
  assert.deepEqual(data.areas.kanagawa_e.warnings.map((w) => w.code), ['15']);
  const n = calls.length;
  assert.equal(calls.filter((u) => u.includes('/forecast/')).length, 10); // 同じ県は1回だけ
  await worker.fetch(api, env, ctx);
  assert.equal(calls.length, n);
});
test('Worker: 潮のファイルが読めなくても、同じファイルは1回しか読みに行かない', async () => {
  const { env, ctx, calls } = setup();
  await worker.fetch(api, env, ctx);
  const files = calls.filter((u) => u.includes('/tide/'));
  assert.ok(files.length >= 13);
  assert.equal(new Set(files).size, files.length);
  assert.ok(calls.length <= 50); // 無料プランの上限
});
test('Worker: 海を増やしたあとは、保存した値に新しい予報区がなければ読み直す', async () => {
  const { env, ctx, calls, store } = setup();
  await worker.fetch(api, env, ctx);
  const key = Object.keys(store)[0], saved = JSON.parse(store[key]);
  delete saved.areas.miyazaki_s; store[key] = JSON.stringify(saved);
  const n = calls.length, data = await (await worker.fetch(api, env, ctx)).json();
  assert.ok(calls.length > n);
  assert.equal(data.areas.miyazaki_s.code, '450010');
});
test('Worker: 警報が読めないときは null にして、予報は残す', async () => {
  const { env, ctx } = setup({ warning: false });
  const data = await (await worker.fetch(api, env, ctx)).json();
  assert.equal(data.areas.kanagawa_e.warnings, null);
  assert.ok(data.areas.kanagawa_e.days['2026-12-25']);
});
test('Worker: ほかのページは静的ファイルへ渡し、POSTは断る', async () => {
  const { env, ctx } = setup();
  assert.equal(await (await worker.fetch(new Request('https://x.test/guide/'), env, ctx)).text(), 'asset');
  assert.equal((await worker.fetch(new Request(api, { method: 'POST' }), env, ctx)).status, 405);
});
test('Worker: 決まった時刻には4つの組を順番に読み、ほかの組は残す', async () => {
  const { env, ctx, calls, store } = setup();
  await worker.fetch(api, env, ctx);
  const key = Object.keys(store)[0], saved = JSON.parse(store[key]), past = '2026-12-25T00:00:00.000Z';
  for (const a of Object.values(saved.areas)) a.checked = past;
  store[key] = JSON.stringify(saved);
  let read = 0;
  for (const [minute, part] of [[3, 0], [10, 1], [18, 2], [25, 3]]) {
    const n = calls.length;
    await worker.scheduled({ scheduledTime: Date.UTC(2026, 11, 25, 3, minute) }, env);
    const files = calls.slice(n).filter((u) => u.includes('/forecast/')).length;
    assert.ok(files === 2 || files === 3); read += files;
    const now = JSON.parse(store[key]).areas;
    assert.equal(Object.keys(now).length, 13);
    for (const [id, a] of Object.entries(now)) assert.equal(a.checked === past, partOf(id) > part, id);
  }
  assert.equal(read, 10);
});

test('IndexNow: 変わったページだけを1回知らせ、断られたら待つ', async (t) => {
  const kept = {}, env = { DATA: { get: async (k, as) => (as === 'json' ? JSON.parse(kept[k] ?? 'null') : kept[k] ?? null), put: async (k, v) => { kept[k] = v; } } }, sent = [];
  let status = 200;
  t.mock.method(globalThis, 'fetch', async (url, init) => { sent.push([url, JSON.parse(init.body)]); return new Response('', { status }); });
  const site = { KEY: 'abc', ORIGIN: 'https://example.jp', PAGES: { '/': ['1', ''], '/umi/': ['2', ''] } };
  assert.equal(await tell(env, site), 2);
  assert.deepEqual(sent[0][1], { host: 'example.jp', key: 'abc', keyLocation: 'https://example.jp/abc.txt', urlList: ['https://example.jp/', 'https://example.jp/umi/'] });
  assert.equal(await tell(env, site), 0);
  site.PAGES['/umi/'] = ['3', ''];
  status = 429;
  assert.equal(await tell(env, site), 1);
  assert.deepEqual(sent[1][1].urlList, ['https://example.jp/umi/']);
  assert.equal(await tell(env, site), 0);
  assert.equal(sent.length, 2);
});

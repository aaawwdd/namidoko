import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { AREAS, BEACHES, BOTTOM, HAS, LEVELS, MAPS, REGIONS, TIDES } from '../public/js/beaches.js';
import { say, warnName } from '../public/js/jma-words.js';
import { LANGS, use } from '../public/js/lang.js';
import { offshoreFrom, windSide } from '../public/js/rules.js';
import { SEA, band } from '../scripts/facts.mjs';
import { KEY, PAGES } from '../src/pages.js';
import { tidy } from '../src/jma.js';
import { FORECAST } from './sample.js';

const three = (v, where) => { assert.equal(v?.length, 3, where); v.forEach((s) => assert.ok(s, where)); };
test('海の一覧: 名前や説明が3つのことばでそろっている', () => {
  assert.equal(BEACHES.length, 20);
  for (const b of BEACHES) {
    for (const k of ['name', 'short', 'city', 'lead', 'access']) three(b[k], `${b.slug}.${k}`);
    for (const k of ['gear', 'note']) if (b[k]) three(b[k], `${b.slug}.${k}`);
    assert.ok(AREAS[b.area] && TIDES[b.tide] && REGIONS[b.region] && BOTTOM[b.bottom], b.slug);
    for (const h of b.has) assert.ok(HAS[h], `${b.slug} ${h}`);
  }
  [...LEVELS, ...MAPS, ...Object.values(HAS), ...Object.values(BOTTOM), ...Object.values(TIDES), ...Object.values(AREAS).map((a) => a.label), ...Object.values(REGIONS).map((r) => r.name)].forEach((v) => three(v, String(v)));
});
test('予報文: 韓国語と英語にして、知らない言葉があれば訳さない', () => {
  use(1);
  assert.equal(say(tidy('北の風　やや強く　海上　では　はじめ　西の風　強く')), '북풍 다소 강하게 / 바다 위에서는 처음엔 서풍 강하게');
  assert.equal(say(tidy('２．５メートル　後　２メートル　うねり　を伴う')), '2.5m, 이후 2m (너울 동반)');
  assert.equal(say(tidy('２メートル　ただし　内海　では　１メートル')), '2m / 단, 안쪽 바다는 1m');
  assert.equal(warnName({ code: '15', name: '強風注意報' }), '강풍 주의보');
  use(2);
  assert.equal(say(tidy('南の風　昼過ぎ　から　北の風　強く')), 'S wind, from early afternoon N wind, strong');
  assert.equal(say(tidy('西の風　海上　では　後　北西の風　強く')), 'W wind; at sea: later NW wind, strong');
  assert.equal(say('北の風 謎の言葉'), null);
  // 見本の予報は、すべて訳せる。
  for (const json of Object.values(FORECAST)) for (const a of json[0].timeSeries[0].areas) for (const s of [...a.winds, ...a.waves]) for (const i of [1, 2]) { use(i); const t = say(tidy(s)); assert.ok(t && !/[\u3040-\u30ff\u4e00-\u9fff]/.test(t), `${s} => ${t}`); }
  use(0);
  assert.equal(say('北の風'), '北の風');
});
const pages = (dir) => readdirSync(new URL(dir, import.meta.url), { recursive: true }).filter((f) => f.endsWith('.html'));
test('ページ: 3つのことばで同じページがあり、日本語が残っていない', () => {
  const own = pages('../public/').filter((f) => !/^(ko|en)\//.test(f)).sort();
  for (const l of LANGS.slice(1)) {
    assert.deepEqual(pages(`../public/${l}/`).sort(), own);
    for (const f of own) {
      const html = readFileSync(new URL(`../public/${l}/${f}`, import.meta.url), 'utf8');
      const text = html.replace(/<details class="lang">[\s\S]*?<\/details>/g, '').replace(/<script[\s\S]*?<\/script>/g, '').replace(/（?\([\u3005\u3040-\u30ff\u4e00-\u9fff]+\)/g, '').replace(/<a [^>]*jma\.go\.jp[^>]*>[^<]*<\/a>/g, '');
      const left = text.match(/[\u3005\u3040-\u30fa\u3400-\u9fff]+/g);
      assert.equal(left, null, `${l}/${f}: ${left?.slice(0, 5)}`);
      assert.ok(!/undefined|\[object/.test(text), `${l}/${f}`);
      for (const [, href] of html.matchAll(/href="(\/[^"#?]*)"/g)) if (!/^\/(img|css|js|font|api)\//.test(href) && !html.includes(`href="${href}" lang=`)) assert.ok(href.startsWith(`/${l}/`), `${l}/${f} -> ${href}`);
    }
  }
});
test('共有と検索: どのページにも絵と正しい住所があり、sitemap にのっている', () => {
  const map = readFileSync(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
  for (const f of pages('../public/').filter((f) => !f.endsWith('404.html'))) {
    const html = readFileSync(new URL(`../public/${f}`, import.meta.url), 'utf8'), at = `/${f.replace(/index\.html$/, '')}`;
    const image = html.match(/property="og:image" content="https:\/\/[^/]+(\/[^"?]+)/)[1];
    assert.ok(readFileSync(new URL(`../public${image}`, import.meta.url)).length > 10000, f);
    const own = html.match(/rel="canonical" href="([^"]+)"/)[1];
    assert.ok(own.endsWith(at), `${f}: ${own}`);
    assert.ok(map.includes(`<loc>${own}</loc>`), f);
    const title = html.match(/<title>([^<]+)/)[1], text = html.match(/name="description" content="([^"]+)/)[1];
    assert.ok(title.length > 8 && text.length > 15, f);
    for (const [, data] of html.matchAll(/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(data);
  }
});
test('検索: 見つからないページだけは、検索に出さない', () => {
  for (const f of pages('../public/')) {
    const robots = readFileSync(new URL(`../public/${f}`, import.meta.url), 'utf8').match(/name="robots" content="([^"]+)/)[1];
    assert.equal(robots.startsWith('noindex'), f.endsWith('404.html'), f);
  }
  assert.ok(!/noindex/i.test(readFileSync(new URL('../public/_headers', import.meta.url), 'utf8')));
  assert.ok(!/Disallow: \//.test(readFileSync(new URL('../public/robots.txt', import.meta.url), 'utf8')));
});

test('風と水温: 海の向きから陸の風を決め、月ごとの水温を正しく分ける', () => {
  assert.equal(offshoreFrom(180), '北'); assert.equal(offshoreFrom(90), '西'); assert.equal(offshoreFrom(110), '西北西');
  assert.equal(windSide('北', 180), 'off'); assert.equal(windSide('南', 180), 'on'); assert.equal(windSide('東', 180), 'side'); assert.equal(windSide(undefined, 180), null);
  for (const b of BEACHES) assert.equal(windSide(offshoreFrom(b.facing), b.facing), 'off', b.slug);
  assert.deepEqual([2, 5, 6, 10, 11, 12].map((m) => band('ibaraki', m)), [0, 1, 2, 2, 1, 1]);
  assert.deepEqual([1, 4, 12].map((m) => band('miyazaki', m)), [1, 2, 2]);
  assert.deepEqual(Object.keys(SEA).sort(), Object.keys(REGIONS).sort());
});
test('案内: どのページからも、地域と読みものへ行ける。リンク切れがない', () => {
  const all = new Set(pages('../public/').map((f) => `/${f.replace(/index\.html$/, '')}`));
  for (const f of pages('../public/')) {
    const html = readFileSync(new URL(`../public/${f}`, import.meta.url), 'utf8');
    for (const id of Object.keys(REGIONS)) assert.ok(html.includes(`/area/${id}/"`), `${f} -> ${id}`);
    for (const [, href] of html.matchAll(/<a [^>]*href="(\/[^"#?]*)/g)) assert.ok(all.has(href) || href.startsWith('/font/'), `${f} -> ${href}`);
    assert.equal(html.match(/<h1/g)?.length, 1, `${f}: h1`);
  }
  for (const p of Object.keys(PAGES)) assert.ok(all.has(p), p);
  assert.equal(readFileSync(new URL(`../public/${KEY}.txt`, import.meta.url), 'utf8'), KEY);
});

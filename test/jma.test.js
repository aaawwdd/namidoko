import test from 'node:test';
import assert from 'node:assert/strict';
import { parseForecast, parseTide, parseWarnings, parseWave, parseWind, tidy } from '../src/jma.js';
import { jstDate, judge, recommend } from '../public/js/rules.js';
import { BEACHES } from '../public/js/beaches.js';
import { FORECAST, WARNING, snapshot } from './sample.js';

test('波: 全角の数字と「後」「ただし」を読む', () => {
  assert.deepEqual(parseWave(tidy('２．５メートル　後　１．５メートル')).seq, [2.5, 1.5]);
  const w = parseWave(tidy('１．５メートル　後　３メートル　ただし　新島　では　１．５メートル　後　４メートル'));
  assert.deepEqual([w.seq, w.max, w.top], [[1.5, 3], 3, 4]);
  assert.equal(parseWave(tidy('２メートル　うねり　を伴う')).swell, true);
  assert.equal(parseWave('不明'), null);
});
test('風: 向きと強さ', () => {
  assert.deepEqual(parseWind(tidy('北の風　海上　では　北の風　強く')), { dir: '北', force: 2 });
  assert.deepEqual(parseWind(tidy('北西の風　やや強く　後　北の風')), { dir: '北西', force: 1 });
  assert.deepEqual(parseWind(tidy('北東の風　やや強く　後　西の風　海上　では　南西の風　強く')), { dir: '北東', force: 2 });
  assert.deepEqual(parseWind(tidy('西の風　非常に強く　後　やや強く')), { dir: '西', force: 3 });
  assert.deepEqual(parseWind('北の風'), { dir: '北', force: 0 });
});
test('予報: 予報区の名前で選び、日付ごとに分ける', () => {
  const f = parseForecast(FORECAST['140000'], '東部');
  assert.equal(f.code, '140010');
  assert.equal(f.days['2026-12-26'].wave, '2.5メートル 後 1.5メートル');
  assert.throws(() => parseForecast(FORECAST['140000'], '北部'));
  assert.throws(() => parseForecast({}, '東部'));
});
test('警報: 発表中だけを残し、解除は残さない', () => {
  const w = parseWarnings(WARNING, '140010');
  assert.deepEqual(w.map((x) => x.name), ['強風注意報']);
  assert.throws(() => parseWarnings({}, '140010'));
  assert.throws(() => parseWarnings([], '140010'));
});
test('潮位表: 満潮と干潮を時刻順に', () => {
  const hours = Array.from({ length: 24 }, (_, i) => String(60 + i).padStart(3)).join('');
  const line = `${hours}27 1 1D8` + ' 512154' + '1726148' + '9999999'.repeat(2) + '1035 98' + '2310 21' + '9999999'.repeat(2);
  assert.equal(line.length, 136);
  const t = parseTide(`x\n${line}\n`, 'D8', '2027-01-01');
  assert.deepEqual(t.events.map((e) => [e.kind, e.time, e.cm]), [['満潮', '5:12', 154], ['干潮', '10:35', 98], ['満潮', '17:26', 148], ['干潮', '23:10', 21]]);
  assert.deepEqual([t.hours.length, t.hours[23]], [24, 83]);
  assert.equal(parseTide(`${line}\n${line}`, 'D8', '2027-01-01').hours[24], 60);
  assert.equal(parseTide(line, 'D8', '2027-01-02'), null);
});
test('判定: 注意報ではじめて・初級を外し、警報なら全員外す', () => {
  const now = Date.parse('2026-12-25T07:00:00+09:00'), day = jstDate(now, 1), k = BEACHES.find((b) => b.slug === 'kugenuma');
  const s = snapshot({ wave: '１メートル', wind: '北の風' });
  assert.equal(judge(s, k, 1, day, now).fit, true);
  assert.equal(judge(s, k, 0, day, now).why, 'big');
  s.areas.kanagawa_e.warnings = [{ code: '16', name: '波浪注意報', stop: false }];
  assert.equal(judge(s, k, 1, jstDate(now), now).why, 'warning');
  assert.equal(judge(s, k, 1, day, now).fit, true);
  assert.equal(judge(s, k, 2, day, now).fit, true);
  s.areas.kanagawa_e.warnings = [{ code: '07', name: '波浪警報', stop: true }];
  assert.equal(judge(s, k, 2, day, now).fit, false);
  s.areas.kanagawa_e.warnings = null;
  assert.equal(judge(s, k, 2, day, now).why, 'nodata');
});
test('判定: 古い予報ではおすすめを出さない', () => {
  const s = snapshot({ wave: '１メートル', wind: '北の風' });
  s.updated = '2026-12-25T20:00:00+09:00';
  const late = Date.parse('2026-12-25T20:00:00+09:00');
  assert.equal(recommend(s, BEACHES, 2, jstDate(late), late).rest.why, 'nodata');
});
test('判定: 警報の確認が3時間以上止まったら、おすすめを出さない', () => {
  const s = snapshot({ wave: '１メートル', wind: '北の風' });
  const t = Date.parse('2026-12-25T07:30:00+09:00');
  assert.ok(recommend(s, BEACHES, 1, jstDate(t), t).list.length);
  const later = t + 60 * 60e3;
  assert.equal(recommend(s, BEACHES, 1, jstDate(later), later).rest.why, 'nodata');
});
test('潮位表: 2026年12月25日の勝浦の行', () => {
  const line = ' -15  9 42 79111133142140129115103 97101112130146157155140111 75 36  3-18261225ZF 6171431624158' + '9999999'.repeat(2) + '11 7 972345-22' + '9999999'.repeat(2);
  const t = parseTide(line, 'ZF', '2026-12-25');
  assert.deepEqual(t.events.map((e) => [e.kind, e.time, e.cm]), [['満潮', '6:17', 143], ['干潮', '11:07', 97], ['満潮', '16:24', 158], ['干潮', '23:45', -22]]);
  assert.deepEqual([t.hours[0], t.hours[7], t.hours[23]], [-15, 140, -18]);
});
test('判定: 日が暮れたら、きょうは見送り、あしたはそのまま', () => {
  const s = snapshot({ wave: '１メートル', wind: '北の風' });
  const t = Date.parse('2026-12-25T17:30:00+09:00');
  s.updated = '2026-12-25T17:00:00+09:00';
  for (const a of Object.values(s.areas)) a.issued = '2026-12-25T17:00:00+09:00';
  assert.equal(recommend(s, BEACHES, 1, jstDate(t), t).rest.why, 'dark');
  assert.ok(recommend(s, BEACHES, 1, jstDate(t, 1), t).list.length);
});

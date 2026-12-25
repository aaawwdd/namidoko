# ナミドコ

きょうとあした、レベルに合うサーフィンの海を見つける日本語サイト。試験公開中。

- 風・波・警報・注意報・潮は、気象庁ホームページの値と予報区をそのまま使う。独自の予報は作らない。
- 「合う・見送り」の決まりは `public/js/rules.js`。
- 海の追加は `public/js/beaches.js` と、トップの地図の名札の位置（`scripts/build.mjs` の `LABELS`）。
- サイト名は `scripts/build.mjs` の `SITE` と `scripts/logo.svg`。
- ページ: トップ（地図）、`/umi/`（一覧）、`/umi/◯◯/`（海ごと）、`/guide/`、`/junbi/`（服装・持ち物・ことば）、`/stamp/`（行った海）、`/shindan/`（レベル診断）、`/nami/`（波の高さくらべ）、`/quiz/`、`/about/`。
- お気に入り・レベル・スタンプは、見ている人のブラウザーの中だけに保存する。位置情報も端末の中だけで使う。

## しくみ

`src/index.js`（Cloudflare Workers）が30分ごとに気象庁のデータを読み、KVに1件だけ保存する。ページは `public/` の静的ファイルで、`/api/forecast` を読んで表示する。新しい予報や警報を確認できないときは、おすすめを止める。

```
npm run build     # HTMLとCSSを作り直す（元は scripts/。絵を差しかえたときも必ず実行）
npm test          # 予報の読み取りと判定のテスト
npm run preview   # 見本の予報で見た目を確かめる
```

`main` へ push すると、Cloudflare が自動で公開する。

写真: Nattu Adnan（Unsplash）https://unsplash.com/photos/Ai2TRdvI6gM　海岸線: Natural Earth（パブリックドメイン）　ロゴの文字: Cherry Bomb One（SIL OFL 1.1）をもとに作成

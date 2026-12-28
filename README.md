# ナミドコ

きょうとあした、レベルに合うサーフィンの海を見つける日本語サイト。試験公開中。

- 風・波・警報・注意報・潮は、気象庁ホームページの値と予報区をそのまま使う。独自の予報は作らない。
- 「合う・見送り」の決まりは `public/js/rules.js`。
- 海の追加は `public/js/beaches.js` と、トップの地図の名札の位置（`scripts/pages/home.mjs` の `LABELS`）。地図は「関東・静岡」と「愛知〜宮崎」の2まい。
- サイト名は `scripts/parts.mjs` の `site()` と `scripts/logo.svg`。公開する場所（ドメイン）は同じファイルの `ORIGIN`。
- ことばは日本語・韓国語（`/ko/`）・英語（`/en/`）。文は `T('日本語', '한국어', 'English')` のように、使う場所にならべて書く。予報文と警報の訳は `public/js/jma-words.js`（知らない言葉があれば訳さず、日本語のまま見せる）。
- 検索に出すかどうかは `scripts/parts.mjs` の `OPEN`（いまは `true`＝出る）。Google Search Console の確認用の文字は、同じファイルの `GOOGLE`。リンクを送ったときの絵は `scripts/share.py` で作る。海を足したら実行する。
- 韓国語の文を足したら `scripts/font-ko.sh` で書体を作り直す。
- ページ: トップ（地図）、`/umi/`（一覧）、`/umi/◯◯/`（海ごと）、`/guide/`、`/hajimete/`（はじめてに合う海）、`/junbi/`（服装・持ち物・ことば）、`/stamp/`（行った海）、`/shindan/`（レベル診断）、`/nami/`（波の高さくらべ）、`/quiz/`、`/about/`。
- 訪問の数は Cloudflare Web Analytics でかぞえる（`scripts/parts.mjs` の `STATS`。クッキーなし）。
- お気に入り・レベル・スタンプは、見ている人のブラウザーの中だけに保存する。位置情報も端末の中だけで使う。

## しくみ

`src/index.js`（Cloudflare Workers）が気象庁のデータを読み、KVに1件だけ保存する。県を4つの組に分け、7〜8分ごとにかわるがわる読むので、どの海も30分ごとに新しくなる。ページは `public/` の静的ファイルで、`/api/forecast` を読んで表示する。新しい予報や警報を確認できないときは、おすすめを止める。

```
npm run build     # HTMLとCSSを作り直す（元は scripts/。絵を差しかえたときも必ず実行）
npm test          # 予報の読み取りと判定のテスト
npm run preview   # 見本の予報で見た目を確かめる
```

`main` へ push すると、Cloudflare が自動で公開する。

写真: Nattu Adnan（Unsplash）https://unsplash.com/photos/Ai2TRdvI6gM　海岸線: Natural Earth（パブリックドメイン）　ロゴの文字: Cherry Bomb One（SIL OFL 1.1）をもとに作成

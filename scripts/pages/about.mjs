// 出典・見かたと、ページが見つからないとき
import { T, lang, to } from '../../public/js/lang.js';
import { bar, head, link, make, site } from '../parts.mjs';

const list = (items) => `<ul>\n${items.filter(Boolean).map((t) => `<li>${t}</li>`).join('\n')}\n</ul>`;
const jma = () => T('気象庁ホームページ', '일본 기상청 홈페이지', 'JMA website');

export const about = () => make('/about/', () => ({
  title: `${T('出典・見かた', '출처·보는 법', 'Sources and how to read')}｜${site()}`, description: T('予報の出典と、海をえらぶ決まり。', '예보의 출처와 바다를 고르는 기준.', 'Where the forecasts come from and how beaches are rated.'),
  body: `${bar()}
<main class="page plain text">
${head(T('出典・見かた', '출처·보는 법', 'Sources'))}
<section class="card"><h2>${T('予報の出典', '예보 출처', 'Forecast sources')}</h2>${list([
    `${T('風と波', '바람과 파도', 'Wind and waves')}${T('：', ': ', ': ')}${jma()} ${link('https://www.jma.go.jp/bosai/forecast/', '天気予報')}`,
    `${T('警報・注意報', '경보·주의보', 'Warnings and advisories')}${T('：', ': ', ': ')}${jma()} ${link('https://www.jma.go.jp/bosai/warning/', '気象警報・注意報')}`,
    `${T('潮', '물때', 'Tides')}${T('：', ': ', ': ')}${jma()} ${link('https://www.data.jma.go.jp/kaiyou/db/tide/suisan/index.php', '潮位表')}`,
    `${T('水温の時期', '물 온도 시기', 'Water temperature periods')}${T('：', ': ', ': ')}${link('https://www.mlit.go.jp/maritime/content/ichiran.pdf', T('国土交通省 海面水温 一覧表', '일본 국토교통성 해면 수온표', 'MLIT sea surface temperature list'))}`,
    T('日の出・日の入：海の位置から計算した時刻です。', '일출·일몰: 바다의 위치로 계산한 시각이에요.', 'Sunrise and sunset are calculated from each beach’s position.'),
    lang() !== 'ja' && T('', '예보와 경보의 한국어는 이 사이트가 번역한 것입니다. 공식 정보는 일본어 원문이에요.', 'English wording of forecasts and warnings is translated by this site. The Japanese original is the official text.'),
    lang() !== 'ja' && T('', '모든 시각은 일본 시간이에요. 한국과 같아요.', 'All times are Japan Standard Time (UTC+9).')
  ])}<p>${T('予報の内容と対象の地域は変えていません。見やすいように、短くして並べています。このサイトが独自に作った予報はありません。', '예보 내용과 대상 지역은 바꾸지 않았고, 보기 쉽게 짧게 정리했어요. 이 사이트가 직접 만든 예보는 없어요.', 'We do not change the content or area of any forecast, only shorten it for reading. This site makes no forecasts of its own.')}</p></section>
<section class="card"><h2>${T('海をえらぶ決まり', '바다를 고르는 기준', 'How beaches are rated')}</h2>${list([
    T('波の高さの予報が、レベルの範囲に入る日だけ「合う」と出します。はじめては0.5メートルまで、初級は1メートルまで、中級は1〜2メートル、上級は1.5〜3メートル。', '파도 높이 예보가 레벨 범위에 드는 날만 ‘맞음’으로 표시해요. 처음은 0.5m까지, 초급은 1m까지, 중급은 1~2m, 상급은 1.5~3m.', 'A beach is “Good” only when the forecast wave height is within your level: up to 0.5 m for first-timers, up to 1 m for beginners, 1–2 m for intermediate and 1.5–3 m for advanced.'),
    T('はじめてと初級は、風が強い日や注意報の日を見送りにします。', '처음과 초급은 바람이 강한 날과 주의보가 있는 날을 쉬는 날로 해요.', 'First-timers and beginners are told to skip days with strong wind or an advisory.'),
    T('警報が出ている地域の海は、全員を見送りにします。', '경보가 나온 지역의 바다는 모두에게 쉬는 날이에요.', 'If a warning is in effect, everyone is told to skip that area.'),
    T('日が暮れたら、その日はすべて見送りにします。', '해가 지면 그날은 모두 쉬는 날로 바뀌어요.', 'After sunset, every beach is marked “Skip” for that day.'),
    T('新しい予報を読みこめないときは、おすすめを止めます。', '새 예보를 불러오지 못하면 추천을 멈춰요.', 'If a fresh forecast cannot be loaded, recommendations stop.')
  ])}<p>${T('いまは試験公開中で、この決まりは経験者の確認を受けていません。目安として見てください。', '지금은 시험 공개 중이고, 이 기준은 아직 경험자의 확인을 받지 않았어요. 참고로만 봐 주세요.', 'This is a trial version and the rules have not yet been reviewed by experienced surfers. Please treat them as a rough guide.')}</p></section>
<section class="card"><h2>${T('海へ行く前に', '바다에 가기 전에', 'Before you go')}</h2>${list([
    T('予報は、地域の沿岸全体のものです。その海の波とは、ちがうことがあります。', '예보는 그 지역 연안 전체의 것이에요. 그 바다의 실제 파도와 다를 수 있어요.', 'Forecasts cover a whole stretch of coast, so waves at one beach can differ.'),
    T('最新の警報・注意報は、気象庁のページで確かめてください。', '최신 경보·주의보는 일본 기상청 페이지에서 확인하세요.', 'Check the latest warnings on the JMA website.') + (lang() === 'ja' ? '' : ` ${link(`https://www.data.jma.go.jp/multi/warn/index.html?lang=${T('', 'kr', 'en')}`, T('', '기상 경보 주의보 (한국어)', 'Weather warnings (English)'))}`),
    T('現地の旗や看板、ライフセーバーの指示を優先してください。', '현지의 깃발과 안내판, 인명구조요원의 지시를 먼저 따르세요.', 'Always follow local flags, signs and lifeguards first.')
  ])}</section>
<section class="card"><h2>${T('海の情報', '바다 정보', 'Beach information')}</h2><p>${T('場所、設備、行き方は、観光案内やサーフィンの情報ページを見てまとめました。変わることがあるので、行く前に公式の案内を確かめてください。', '위치, 시설, 가는 법은 관광 안내와 서핑 정보 페이지를 보고 정리했어요. 바뀔 수 있으니 가기 전에 공식 안내를 확인하세요.', 'Locations, facilities and access were compiled from tourism and surf information pages. They can change, so check official pages before you go.')}</p></section>
<section class="card"><h2>${T('写真と絵', '사진과 그림', 'Photos and artwork')}</h2>${list([
    T(`海の写真：Nattu Adnan（${link('https://unsplash.com/photos/Ai2TRdvI6gM', 'Unsplash')}）。イメージ写真で、紹介している海ではありません。`, `바다 사진: Nattu Adnan(${link('https://unsplash.com/photos/Ai2TRdvI6gM', 'Unsplash')}). 이미지 사진이고, 소개하는 바다가 아니에요.`, `Sea photo: Nattu Adnan (${link('https://unsplash.com/photos/Ai2TRdvI6gM', 'Unsplash')}). It is illustrative and not one of the beaches listed.`),
    T('ラッコの絵とロゴ：ナミドコのオリジナル。文字は Cherry Bomb One（SIL Open Font License）をもとに作りました。', '해달 그림과 로고: 나미도코 오리지널. 글자는 Cherry Bomb One(SIL Open Font License)을 바탕으로 만들었어요.', 'Otter artwork and logo: original to Namidoko. Lettering is based on Cherry Bomb One (SIL Open Font License).'),
    T(`文字の書体：Zen Maru Gothic を、使う文字だけにしたもの（${link('/font/OFL-zen.txt', 'SIL Open Font License')}）。`, `일본어·숫자 글꼴: Zen Maru Gothic을 줄여 만든 것(${link('/font/OFL-zen.txt', 'SIL Open Font License')}).`, `Typeface: a subset of Zen Maru Gothic (${link('/font/OFL-zen.txt', 'SIL Open Font License')}).`),
    lang() === 'ko' && `한글 글꼴: 네이버 나눔스퀘어라운드를 줄여 만든 것(${link('/font/OFL.txt', 'SIL Open Font License')}).`,
    T('地図の海岸線：Natural Earth（パブリックドメイン）。位置はおおよそです。', '지도의 해안선: Natural Earth(퍼블릭 도메인). 위치는 대략적이에요.', 'Map coastline: Natural Earth (public domain). Positions are approximate.')
  ])}</section>
<section class="card"><h2>${T('保存する情報', '저장하는 정보', 'What is stored')}</h2><p>${T('えらんだことばとレベル、お気に入り、スタンプ、持ち物のチェックを、お使いのブラウザーの中だけに保存します。「近い順」で使う位置も、端末の中で計算するだけで、どこにも送りません。', '고른 언어와 레벨, 즐겨찾기, 스탬프, 준비물 체크는 이 브라우저 안에만 저장해요. ‘가까운 순’에 쓰는 위치도 기기 안에서 계산할 뿐, 어디에도 보내지 않아요.', 'Your language, level, favourites, stamps and packing list are stored only in this browser. The location used for “Nearest to me first” is used only on your device and never sent anywhere.')}</p><p>${T('訪問の数は Cloudflare Web Analytics で数えています。クッキーは使わず、だれが見たかはわかりません。', '방문 수는 Cloudflare Web Analytics로 세고 있어요. 쿠키는 쓰지 않고, 누가 봤는지는 알 수 없어요.', 'Visits are counted with Cloudflare Web Analytics, which uses no cookies and does not tell us who you are.')}</p></section>
</main>`
}));

export const lost = () => make('/404.html', () => ({
  title: `${T('ページが見つかりません', '페이지를 찾을 수 없어요', 'Page not found')}｜${site()}`, description: T('ページが見つかりません。', '페이지를 찾을 수 없어요.', 'Page not found.'),
  body: `${bar()}<main class="page plain text"><div class="head"><h1>${T('この波は、もうない。', '이 파도는 이미 지나갔어요.', 'This wave has passed.')}</h1></div><section class="card"><p>${T('ページが見つかりません。移動したか、なくなったようです。', '페이지를 찾을 수 없어요. 옮겨졌거나 없어진 것 같아요.', 'The page could not be found. It may have moved or been removed.')}</p><a class="go" href="${to('/')}">${T('地図へもどる', '지도로 돌아가기', 'Back to the map')}</a></section></main>`
}));

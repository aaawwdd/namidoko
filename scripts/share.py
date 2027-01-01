"""リンクを送ったときに出る絵（1200x630）を作る。海・ことばごとに public/img/share-*.jpg。
海の名前や説明を変えたら実行する。必要なもの: node、python3、pip install playwright pillow、Chrome、Zen Maru Gothic。
"""
import io, json, pathlib, subprocess, sys
from PIL import Image
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
IMG = (ROOT / 'public/img').as_uri(); FONT = (ROOT / 'public/font').as_uri()
B = json.loads(subprocess.check_output(['node', '-e', "import('./public/js/beaches.js').then(m=>console.log(JSON.stringify(m.BEACHES)))"], cwd=ROOT))
LOGO = (ROOT / 'scripts/logo.svg').read_text()
LANGS = ['ja', 'ko', 'en']
SITE = ['ナミドコ', '나미도코', 'Namidoko']
LINE = ['きょう・あしたの波と風をチェック', '오늘·내일의 파도와 바람 보기', 'Waves and wind, today and tomorrow']
PAGES = {
  'home': (['きょうの海、\nどこがいい？', '오늘은 어느\n바다가 좋을까?', 'Where to\nsurf today?'], ['レベルに合うサーフィンの海が見つかる', '내 레벨에 맞는 일본 서핑 바다 찾기', 'Find a surf beach in Japan for your level'], 'nori', 'nori'),
  'guide': (['はじめての\nサーフィン', '처음 만나는\n서핑', 'Your first\nsurf'], ['立ち方も、海のえらび方も、絵でわかる', '서는 법도 바다 고르는 법도 그림으로', 'How to stand and where to go, in pictures'], 'puka', 'puka'),
  'quiz': (['海のルール、\nいくつ知ってる？', '바다 규칙,\n몇 개나 알아요?', 'How well do you\nknow the rules?'], ['10問のクイズでうでだめし', '10문제 퀴즈로 실력 확인', 'Try the 10-question quiz'], 'gan', 'gan'),
}
# 読みものと、行ける海
PAGES |= {
  'hajimekata': (['はじめての1回、\nどうする？', '첫 서핑,\n어떻게 시작할까?', 'How to start\nsurfing'], ['費用・持ち物・一人でも50代でも', '비용·준비물, 혼자서도 50대도', 'Cost, gear and lessons in Japan'], 'puka', 'puka'),
  'jiki': (['サーフィンの\n時期はいつ？', '서핑하기 좋은\n시기는 언제?', 'Best time to\nsurf in Japan'], ['水温・服装・台風の早見表', '물 온도·옷차림·태풍 표', 'Water, wetsuits and typhoons'], 'sui', 'sui'),
  'kaze': (['風速は\n何メートルまで？', '바람은 몇\n미터까지 괜찮아?', 'How windy is\ntoo windy?'], ['風速の目安とオフショア', '풍속 기준과 오프쇼어', 'Offshore, onshore and wind speed'], 'nori', 'nori'),
  'shio': (['満潮と干潮、\nいつがいい？', '만조와 간조,\n언제가 좋을까?', 'High tide or\nlow tide?'], ['きょうの潮見表つき', '오늘 물때표와 함께', 'With today’s tide times'], 'sui', 'sui'),
  'tokyo': (['東京から\n行ける海', '도쿄에서\n가는 서핑 바다', 'Surf near\nTokyo'], ['電車で近い順に7つ', '전철로 가까운 순 7곳', '7 beaches by train'], 'nori', 'nori'),
  'osaka': (['大阪から\n行ける海', '오사카에서\n가는 서핑 바다', 'Surf near\nOsaka'], ['磯ノ浦・国府の浜・四国', '이소노우라·고노하마·시코쿠', 'Isonoura, Kounohama, Shikoku'], 'puka', 'puka'),
}
R = json.loads(subprocess.check_output(['node', '-e', "import('./public/js/beaches.js').then(m=>console.log(JSON.stringify(Object.entries(m.REGIONS).map(([id,r])=>[id,r.name,(m.BEACHES.find(b=>b.region===id&&b.levels.includes(0))??m.BEACHES.find(b=>b.region===id)).pose]))))"], cwd=ROOT))
for id, n, pose in R: PAGES[f'area-{id}'] = ([f'{n[0]}の\nサーフィン', f'{n[1]}\n서핑', f'Surfing in\n{n[2]}'], ['海ごとの波と風をくらべる', '바다별 파도와 바람 비교', 'Compare waves and wind'], pose, pose)
VIEW = ['50% 30%', '30% 55%', '70% 20%', '40% 80%', '20% 40%']

def card(i, small, big, line, pose, view):
    width = max(sum(.6 if c < '\u0250' else 1 for c in row) for row in big.split('\n'))
    size = min(104, int(610 / width)) if '\n' in big else min(112, int(620 / width))
    name = f'<b class="site">{SITE[i]}</b>' if i else ''
    return f'''<!doctype html><html lang="{LANGS[i]}"><meta charset="utf-8"><style>
{''.join(f"@font-face{{font-family:KR;font-weight:{w};src:url({FONT}/ko-{w}.woff2)}}" for w in (500, 700, 900))}
*{{margin:0;box-sizing:border-box}}body{{width:1200px;height:630px;position:relative;overflow:hidden;color:#fff;font-family:"Zen Maru Gothic",KR,sans-serif;background:#0A506E}}
.bg{{position:absolute;inset:0;width:1200px;height:630px;object-fit:cover;object-position:{view}}}
.shade{{position:absolute;inset:0;background:linear-gradient(90deg,rgba(2,38,56,.78),rgba(2,38,56,.35) 48%,rgba(2,38,56,0) 72%)}}
.word{{position:absolute;right:-40px;top:20px;width:640px;opacity:.9}}.otter{{position:absolute;right:-20px;bottom:-34px;width:620px;height:620px;object-fit:contain}}
.logo{{position:absolute;left:64px;top:50px;width:236px;height:auto}}.site{{position:absolute;left:322px;top:88px;font-size:32px;font-weight:900}}
.t{{position:absolute;left:64px;bottom:62px;width:690px}}small{{display:block;font-size:30px;font-weight:700;margin-bottom:8px;text-shadow:0 2px 12px rgba(2,27,41,.6)}}
h1{{font-size:{size}px;font-weight:900;line-height:1.22;white-space:pre;text-shadow:0 4px 24px rgba(2,27,41,.5)}}p{{display:inline-block;margin-top:24px;padding:11px 28px;border-radius:32px;background:#FFD766;color:#0B2430;font-size:27px;font-weight:900;white-space:nowrap}}
</style><img class="bg" src="{IMG}/sea-m.webp"><div class="shade"></div><img class="word" src="{IMG}/word-{pose}.webp"><img class="otter" src="{IMG}/otter-{pose}.webp">{LOGO}{name}
<div class="t">{f'<small>{small}</small>' if small else ''}<h1>{big}</h1><p>{line}</p></div></html>'''

only = sys.argv[1:]
tmp = ROOT / '.share.html'
with sync_playwright() as p:
    page = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--allow-file-access-from-files']).new_page(viewport={'width': 1200, 'height': 630})
    jobs = [(k, i, '', v[0][i], v[1][i], v[2], VIEW[0]) for k, v in PAGES.items() for i in range(3)]
    jobs += [(b['slug'], i, b['city'][i], b['name'][i], LINE[i], b['pose'], VIEW[n % 5]) for n, b in enumerate(B) for i in range(3)]
    for key, i, small, big, line, pose, view in jobs:
        if only and key not in only: continue
        tmp.write_text(card(i, small, big, line, pose, view), encoding='utf-8')
        page.goto(tmp.as_uri(), wait_until='load'); page.evaluate('document.fonts.ready')
        Image.open(io.BytesIO(page.screenshot(type='png'))).convert('RGB').save(ROOT / f'public/img/share-{key}-{LANGS[i]}.jpg', quality=80, optimize=True, progressive=True)
tmp.unlink(missing_ok=True)
print('done')

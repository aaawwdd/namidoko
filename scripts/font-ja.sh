#!/bin/sh
# 日本語・英数字の書体を作り直す。サイトの文にある文字だけを取り出す（日本語の文を足したら実行する）。
# もとの書体: Zen Maru Gothic（SIL Open Font License 1.1）。名前は変えて使う。
# 必要なもの: git か curl、python3、pip install fonttools brotli
set -e
cd "$(dirname "$0")/.."
tmp=$(mktemp -d)
for n in Medium Bold Black; do curl -fsSL -o "$tmp/$n.ttf" "https://raw.githubusercontent.com/googlefonts/zen-marugothic/main/fonts/ttf/ZenMaruGothic-$n.ttf"; done
curl -fsSL -o public/font/OFL-zen.txt https://raw.githubusercontent.com/googlefonts/zen-marugothic/main/OFL.txt
python3 - "$tmp" <<'PY'
import glob, re, sys
from fontTools import subset
from fontTools.ttLib import TTFont
files = glob.glob('public/js/*.js') + glob.glob('scripts/*.mjs') + glob.glob('scripts/pages/*.mjs') + glob.glob('src/*.js') + glob.glob('test/sample.js')
text = ''.join(open(f, encoding='utf-8').read() for f in files)
ja = set(re.findall('[\u3000-\u30ff\u3400-\u9fff\uff00-\uffef]', text)) | {chr(c) for c in range(0x3041, 0x30ff)}
latin = {chr(c) for c in range(0x20, 0x7f)} | {c for c in text if 0xa0 <= ord(c) < 0x2e80}
for name, weight in (('Medium', 500), ('Bold', 700), ('Black', 900)):
    for kind, chars in (('ja', ja), ('latin', latin)) + ((('name', set('日本語')),) if weight == 700 else ()):
        font = TTFont(f'{sys.argv[1]}/{name}.ttf')
        o = subset.Options(); o.flavor = 'woff2'; o.hinting = False; o.layout_features = ['kern', 'tnum', 'palt'] if kind == 'latin' else []; o.name_IDs = [0, 13, 14]
        s = subset.Subsetter(o); s.populate(unicodes=[ord(c) for c in chars]); s.subset(font)
        for i, v in ((1, 'Nami Maru'), (2, 'Regular'), (4, f'Nami Maru {weight}'), (6, f'NamiMaru-{weight}')): font['name'].setName(v, i, 3, 1, 0x409)
        font.flavor = 'woff2'; font.save('public/font/name-ja.woff2' if kind == 'name' else f'public/font/{kind}-{weight}.woff2')
print(len(ja), 'ja /', len(latin), 'latin')
PY
rm -rf "$tmp"

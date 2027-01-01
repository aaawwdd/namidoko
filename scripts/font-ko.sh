#!/bin/sh
# ハングルの書体を作り直す。サイトの文にあるハングルだけを取り出す（韓国語の文を足したら実行する）。
# もとの書体: NanumSquareRound（NAVER、SIL Open Font License 1.1）。名前は変えて使う。
# 必要なもの: npm、python3、pip install fonttools brotli
set -e
cd "$(dirname "$0")/.."
tmp=$(mktemp -d)
(cd "$tmp" && npm pack --silent @kfonts/nanum-square-round@0.2.0 >/dev/null && tar xzf ./*.tgz)
mkdir -p public/font
python3 - "$tmp/package/src" <<'PY'
import re, sys, glob
from fontTools import subset
from fontTools.ttLib import TTFont
files = glob.glob('public/js/*.js') + glob.glob('scripts/*.mjs') + glob.glob('scripts/pages/*.mjs') + ['scripts/share.py']
chars = sorted(set(re.findall('[\u1100-\u11ff\u3130-\u318f\uac00-\ud7a3]', ''.join(open(f, encoding='utf-8').read() for f in files))))
for name, weight in (('R', 500), ('B', 700), ('EB', 900)):
    font = TTFont(f'{sys.argv[1]}/NanumSquareRound{name}.ttf')
    o = subset.Options(); o.flavor = 'woff2'; o.hinting = False; o.layout_features = []; o.name_IDs = [0, 13, 14]
    s = subset.Subsetter(o); s.populate(unicodes=[ord(c) for c in chars]); s.subset(font)
    for i, v in ((1, 'Nami KR'), (2, 'Regular'), (4, f'Nami KR {weight}'), (6, f'NamiKR-{weight}')): font['name'].setName(v, i, 3, 1, 0x409)
    font.flavor = 'woff2'; font.save(f'public/font/ko-{weight}.woff2')
font = TTFont(f'{sys.argv[1]}/NanumSquareRoundB.ttf') # ことばの切りかえ用
o = subset.Options(); o.hinting = False; o.layout_features = []; o.name_IDs = [0, 13, 14]
s = subset.Subsetter(o); s.populate(unicodes=[ord(c) for c in '한국어']); s.subset(font)
for i, v in ((1, 'Nami Lang'), (2, 'Regular'), (4, 'Nami Lang'), (6, 'NamiLang')): font['name'].setName(v, i, 3, 1, 0x409)
font.flavor = 'woff2'; font.save('public/font/name-ko.woff2')
print(len(chars), 'characters')
PY
rm -rf "$tmp"

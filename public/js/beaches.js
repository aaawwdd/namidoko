// 海の一覧。area は気象庁の予報区（一次細分区域）、tide は潮位表の地点。
// levels は 0 はじめて / 1 初級 / 2 中級 / 3 上級。
export const LEVELS = ['はじめて', '初級', '中級', '上級'];
export const RANGE = [[0, 0.5], [0.5, 1], [1, 2], [1.5, 3]];

export const AREAS = {
  ibaraki_n: { office: '080000', name: '北部', label: '茨城県北部' },
  ibaraki_s: { office: '080000', name: '南部', label: '茨城県南部' },
  chiba_ne: { office: '120000', name: '北東部', label: '千葉県北東部' },
  chiba_s: { office: '120000', name: '南部', label: '千葉県南部' },
  kanagawa_e: { office: '140000', name: '東部', label: '神奈川県東部' },
  shizuoka_i: { office: '220000', name: '伊豆', label: '静岡県伊豆' },
  shizuoka_c: { office: '220000', name: '中部', label: '静岡県中部' }
};

export const TIDES = { D3: '大洗', D2: '鹿島', CS: '銚子漁港', ZF: '勝浦', D8: '湘南港', D6: '下田', OM: '御前崎' };

// 一覧でしぼりこむ条件。walk は駅から歩いて20分くらいまで。
export const HAS = { walk: '駅から歩ける', park: '駐車場', toilet: 'トイレ', shower: 'シャワー', shallow: '遠浅', school: 'スクール' };

export const REGIONS = ['茨城', '千葉', '湘南', '静岡'];

export const BEACHES = [
  {
    slug: 'ajigaura', name: '阿字ヶ浦海岸', city: '茨城県 ひたちなか市', region: '茨城', area: 'ibaraki_n', tide: 'D3', at: [36.395, 140.612],
    facing: 90, facingWord: '東', levels: [0, 1], pose: 'puka', tone: '#0F7083',
    lead: '遠浅の砂浜が、弓なりに続く。',
    has: ['walk', 'park', 'toilet', 'shower', 'shallow'],
    facts: [['海の底', '砂（遠浅）'], ['海の向き', '東'], ['合う人', 'はじめて・初級'], ['最寄り', 'ひたちなか海浜鉄道 阿字ヶ浦駅から徒歩約5分'], ['設備', '駐車場、トイレ、シャワー']]
  },
  {
    slug: 'oarai', name: '大洗サンビーチ', city: '茨城県 大洗町', region: '茨城', area: 'ibaraki_n', tide: 'D3', at: [36.300, 140.568],
    facing: 90, facingWord: '東', levels: [0, 1, 2], pose: 'nori', tone: '#0A506E',
    lead: '東向きの広い砂浜。西風は陸から吹く。',
    has: ['school'],
    facts: [['海の底', '砂'], ['海の向き', '東'], ['合う人', 'はじめて〜中級'], ['最寄り', '鹿島臨海鉄道 大洗駅'], ['スクール', 'あり']]
  },
  {
    slug: 'hirai', name: '平井海岸', city: '茨城県 鹿嶋市', region: '茨城', area: 'ibaraki_s', tide: 'D2', at: [35.955, 140.700],
    facing: 75, facingWord: '東', levels: [0, 1, 2], pose: 'sui', tone: '#0C627C',
    lead: '遠浅で広い砂浜。鹿島神宮も近い。',
    has: ['park', 'toilet', 'shower', 'shallow'],
    facts: [['海の底', '砂（遠浅）'], ['海の向き', '東'], ['合う人', 'はじめて〜中級'], ['最寄り', 'JR鹿島線 鹿島神宮駅から車で約10分'], ['設備', '駐車場、トイレ、シャワー（夏）']]
  },
  {
    slug: 'hasaki', name: '波崎海岸', city: '茨城県 神栖市', region: '茨城', area: 'ibaraki_s', tide: 'CS', at: [35.765, 140.835],
    facing: 45, facingWord: '北東', levels: [1, 2], pose: 'nori', tone: '#0A506E',
    lead: '北東向きの海。南西の風は陸から吹く。',
    has: ['park', 'toilet', 'shower'],
    facts: [['海の底', '砂'], ['海の向き', '北東'], ['合う人', '初級・中級'], ['最寄り', 'JR銚子駅からバス、「海水浴場」から徒歩約1分'], ['設備', '駐車場、トイレ、シャワー']]
  },
  {
    slug: 'katakai', name: '片貝海岸', city: '千葉県 九十九里町', region: '千葉', area: 'chiba_ne', tide: 'CS', at: [35.533, 140.455],
    facing: 115, facingWord: '東南東', levels: [1, 2], pose: 'sui', tone: '#0C627C',
    lead: '九十九里浜のまんなか。長い砂浜。',
    has: ['park', 'toilet', 'shallow'],
    facts: [['海の底', '砂（遠浅）'], ['海の向き', '東南東'], ['合う人', '初級・中級'], ['最寄り', 'JR東金駅からバス約25分、「西の下」から徒歩約5分'], ['設備', '駐車場、トイレ'], ['注意', '夏の海水浴場では、サーフィン禁止']]
  },
  {
    slug: 'ichinomiya', name: '一宮海岸', city: '千葉県 一宮町', region: '千葉', area: 'chiba_ne', tide: 'ZF', at: [35.375, 140.392],
    facing: 90, facingWord: '東', levels: [1, 2, 3], pose: 'nori', tone: '#0A506E',
    lead: '一年中サーファーが集まる、波の町。',
    has: ['park', 'toilet', 'shallow'],
    facts: [['海の底', '砂（遠浅）'], ['海の向き', '東'], ['合う人', '初級〜上級'], ['最寄り', 'JR外房線 上総一ノ宮駅から徒歩約30分'], ['設備', '駐車場、トイレ']]
  },
  {
    slug: 'tsurigasaki', name: '釣ヶ崎海岸', city: '千葉県 一宮町', region: '千葉', area: 'chiba_ne', tide: 'ZF', at: [35.331, 140.395],
    facing: 90, facingWord: '東', levels: [2, 3], pose: 'gan', tone: '#0A3044',
    lead: '大会も開かれる、上手な人が集まる海。',
    has: ['walk', 'park', 'toilet'],
    facts: [['海の底', '砂'], ['海の向き', '東'], ['合う人', '中級・上級'], ['最寄り', 'JR外房線 東浪見駅から徒歩約20分'], ['設備', '駐車場、トイレ']]
  },
  {
    slug: 'onjuku', name: '御宿海岸', city: '千葉県 御宿町', region: '千葉', area: 'chiba_s', tide: 'ZF', at: [35.186, 140.355],
    facing: 135, facingWord: '南東', levels: [0, 1, 2], pose: 'puka', tone: '#0F7083',
    lead: '白い砂浜。駅から歩いて行ける。',
    has: ['walk', 'park', 'shower', 'school'],
    facts: [['海の底', '砂'], ['海の向き', '南東'], ['合う人', 'はじめて〜中級'], ['最寄り', 'JR外房線 御宿駅から徒歩約7分'], ['設備', '駐車場、シャワー'], ['スクール', 'あり'], ['注意', '夏の遊泳区域では、サーフィン禁止']]
  },
  {
    slug: 'kugenuma', name: '鵠沼海岸', city: '神奈川県 藤沢市', region: '湘南', area: 'kanagawa_e', tide: 'D8', at: [35.313, 139.473],
    facing: 180, facingWord: '南', levels: [0, 1, 2], pose: 'sui', tone: '#0C627C',
    lead: '南向きの砂浜。北風は陸から吹く。',
    has: ['walk', 'park', 'toilet', 'shower'],
    facts: [['海の底', '砂'], ['海の向き', '南'], ['合う人', 'はじめて〜中級'], ['最寄り', '小田急江ノ島線 鵠沼海岸駅から徒歩約10分'], ['設備', '駐車場、トイレ、温水シャワー（有料）']]
  },
  {
    slug: 'tsujido', name: '辻堂海岸', city: '神奈川県 藤沢市', region: '湘南', area: 'kanagawa_e', tide: 'D8', at: [35.317, 139.447],
    facing: 180, facingWord: '南', levels: [0, 1, 2], pose: 'nori', tone: '#0A506E',
    lead: '海浜公園のとなり。南向きの砂浜。',
    has: ['walk', 'park', 'toilet', 'shower'],
    facts: [['海の底', '砂'], ['海の向き', '南'], ['合う人', 'はじめて〜中級'], ['最寄り', 'JR東海道本線 辻堂駅から徒歩約20分'], ['設備', '駐車場、トイレ、シャワー'], ['注意', '7月中旬〜8月末の日中は、サーフィン禁止の場所がある']]
  },
  {
    slug: 'shirahama', name: '白浜大浜', city: '静岡県 下田市', region: '静岡', area: 'shizuoka_i', tide: 'D6', at: [34.695, 138.973],
    facing: 90, facingWord: '東', levels: [0, 1, 2], pose: 'puka', tone: '#0F7083',
    lead: '白い砂が続く、伊豆の人気の海。',
    has: ['park'],
    facts: [['海の底', '砂（一部に岩）'], ['海の向き', '東'], ['合う人', 'はじめて〜中級'], ['最寄り', '伊豆急下田駅からバス約10分、「白浜海岸」から徒歩約1分'], ['設備', '駐車場（有料）'], ['注意', '「プリンス前」は、足もとに岩がある']]
  },
  {
    slug: 'tatadohama', name: '多々戸浜', city: '静岡県 下田市', region: '静岡', area: 'shizuoka_i', tide: 'D6', at: [34.660, 138.931],
    facing: 165, facingWord: '南', levels: [1, 2, 3], pose: 'gan', tone: '#0A3044',
    lead: '白砂450メートル。全国大会も開かれる。',
    has: ['park', 'toilet', 'shower'],
    facts: [['海の底', '砂'], ['海の向き', '南'], ['合う人', '初級〜上級'], ['最寄り', '伊豆急下田駅からバス約7分、「多々戸」から徒歩約5分'], ['設備', '駐車場、トイレ、温水シャワー']]
  },
  {
    slug: 'shizunami', name: '静波海岸', city: '静岡県 牧之原市', region: '静岡', area: 'shizuoka_c', tide: 'OM', at: [34.733, 138.222],
    facing: 135, facingWord: '南東', levels: [0, 1, 2], pose: 'puka', tone: '#0F7083',
    lead: '遠浅の砂浜。小さな波の日が多い。',
    has: ['park', 'toilet', 'shower', 'shallow'],
    facts: [['海の底', '砂（遠浅）'], ['海の向き', '南東'], ['合う人', 'はじめて〜中級'], ['最寄り', 'バス停「静波海岸入口」から徒歩約10分'], ['設備', '駐車場、トイレ、シャワー']]
  }
];

// 海の一覧。area は気象庁の予報区（一次細分区域）、tide は潮位表の地点。
export const LEVELS = ['はじめて', '初級', '中級', '上級'];
export const RANGE = [[0, 0.5], [0.5, 1], [1, 2], [1.5, 3]];

export const AREAS = {
  kanagawa_e: { office: '140000', name: '東部', label: '神奈川県東部' },
  shizuoka_c: { office: '220000', name: '中部', label: '静岡県中部' },
  ibaraki_n: { office: '080000', name: '北部', label: '茨城県北部' },
  chiba_ne: { office: '120000', name: '北東部', label: '千葉県北東部' }
};

export const TIDES = { D8: '湘南港', OM: '御前崎', D3: '大洗', ZF: '勝浦' };

export const BEACHES = [
  {
    slug: 'kugenuma', name: '鵠沼海岸', city: '神奈川県 藤沢市', area: 'kanagawa_e', tide: 'D8',
    facing: 180, facingWord: '南', levels: [0, 1, 2], pose: 'sui', tone: '#0C627C',
    lead: '南向きの砂浜。北風は陸から吹く。',
    facts: [['海の底', '砂'], ['海の向き', '南'], ['合う人', 'はじめて〜中級'], ['最寄り', '小田急江ノ島線 鵠沼海岸駅']]
  },
  {
    slug: 'shizunami', name: '静波海岸', city: '静岡県 牧之原市', area: 'shizuoka_c', tide: 'OM',
    facing: 135, facingWord: '南東', levels: [0, 1, 2], pose: 'puka', tone: '#0F7083',
    lead: '遠浅の砂浜。小さな波の日が多い。',
    facts: [['海の底', '砂（遠浅）'], ['海の向き', '南東'], ['合う人', 'はじめて〜中級'], ['最寄り', 'バス停「静波海岸入口」から徒歩約10分'], ['設備', '駐車場、トイレ、シャワー']]
  },
  {
    slug: 'oarai', name: '大洗サンビーチ', city: '茨城県 大洗町', area: 'ibaraki_n', tide: 'D3',
    facing: 90, facingWord: '東', levels: [0, 1, 2], pose: 'nori', tone: '#0A506E',
    lead: '東向きの広い砂浜。西風は陸から吹く。',
    facts: [['海の底', '砂'], ['海の向き', '東'], ['合う人', 'はじめて〜中級'], ['最寄り', '鹿島臨海鉄道 大洗駅'], ['スクール', 'あり']]
  },
  {
    slug: 'tsurigasaki', name: '釣ヶ崎海岸', city: '千葉県 一宮町', area: 'chiba_ne', tide: 'ZF',
    facing: 90, facingWord: '東', levels: [2, 3], pose: 'gan', tone: '#0A3044',
    lead: '大会も開かれる、上手な人が集まる海。',
    facts: [['海の底', '砂'], ['海の向き', '東'], ['合う人', '中級〜上級'], ['最寄り', 'JR外房線 東浪見駅から徒歩約20分'], ['設備', '駐車場、トイレ']]
  }
];

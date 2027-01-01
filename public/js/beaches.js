// 海の一覧。area は気象庁の予報区（一次細分区域）、tide は潮位表の地点。
// levels は 0 はじめて / 1 初級 / 2 中級 / 3 上級。文は [日本語, 한국어, English]。
export const LEVELS = [['はじめて', '처음', 'First-timer'], ['初級', '초급', 'Beginner'], ['中級', '중급', 'Intermediate'], ['上級', '상급', 'Advanced']];
export const RANGE = [[0, 0.5], [0.5, 1], [1, 2], [1.5, 3]];

export const AREAS = {
  ibaraki_n: { office: '080000', name: '北部', label: ['茨城県北部', '이바라키현 북부', 'Northern Ibaraki'] },
  ibaraki_s: { office: '080000', name: '南部', label: ['茨城県南部', '이바라키현 남부', 'Southern Ibaraki'] },
  chiba_ne: { office: '120000', name: '北東部', label: ['千葉県北東部', '지바현 북동부', 'Northeastern Chiba'] },
  chiba_s: { office: '120000', name: '南部', label: ['千葉県南部', '지바현 남부', 'Southern Chiba'] },
  kanagawa_e: { office: '140000', name: '東部', label: ['神奈川県東部', '가나가와현 동부', 'Eastern Kanagawa'] },
  shizuoka_i: { office: '220000', name: '伊豆', label: ['静岡県伊豆', '시즈오카현 이즈', 'Izu, Shizuoka'] },
  shizuoka_c: { office: '220000', name: '中部', label: ['静岡県中部', '시즈오카현 중부', 'Central Shizuoka'] },
  aichi_e: { office: '230000', name: '東部', label: ['愛知県東部', '아이치현 동부', 'Eastern Aichi'] },
  mie_s: { office: '240000', name: '南部', label: ['三重県南部', '미에현 남부', 'Southern Mie'] },
  wakayama_n: { office: '300000', name: '北部', label: ['和歌山県北部', '와카야마현 북부', 'Northern Wakayama'] },
  tokushima_n: { office: '360000', name: '北部', label: ['徳島県北部', '도쿠시마현 북부', 'Northern Tokushima'] },
  kochi_e: { office: '390000', name: '東部', label: ['高知県東部', '고치현 동부', 'Eastern Kochi'] },
  miyazaki_s: { office: '450000', name: '南部平野部', label: ['宮崎県南部平野部', '미야자키현 남부 평야부', 'Southern Plains of Miyazaki'] }
};

export const TIDES = {
  D3: ['大洗', '오아라이', 'Oarai'], D2: ['鹿島', '가시마', 'Kashima'], CS: ['銚子漁港', '조시 어항', 'Choshi'], ZF: ['勝浦', '가쓰우라', 'Katsuura'], D8: ['湘南港', '쇼난항', 'Shonan Port'], D6: ['下田', '시모다', 'Shimoda'], OM: ['御前崎', '오마에자키', 'Omaezaki'],
  I4: ['赤羽根', '아카바네', 'Akabane'], TB: ['鳥羽', '도바', 'Toba'], WY: ['和歌山', '와카야마', 'Wakayama'], KM: ['小松島', '고마쓰시마', 'Komatsushima'], L7: ['甲浦', '간노우라', 'Kannoura'], MG: ['宮崎', '미야자키', 'Miyazaki']
};

// 一覧でしぼりこむ条件。walk は駅から歩いて20分くらいまで。
export const HAS = {
  walk: ['駅から歩ける', '역에서 도보', 'Walk from station'], park: ['駐車場', '주차장', 'Parking'], toilet: ['トイレ', '화장실', 'Toilets'],
  shower: ['シャワー', '샤워', 'Showers'], shallow: ['遠浅', '얕은 바다', 'Shallow'], school: ['スクール', '강습', 'Surf school']
};
export const BOTTOM = { sand: ['砂', '모래', 'Sand'], flat: ['砂（遠浅）', '모래 (얕고 완만함)', 'Sand (shallow)'], rock: ['砂（一部に岩）', '모래 (일부 바위)', 'Sand (some rock)'] };

// 地図は2まい。region は一覧の見出し。
export const MAPS = [['関東・静岡', '간토·시즈오카', 'Kanto–Shizuoka'], ['愛知〜宮崎', '아이치~미야자키', 'Aichi–Miyazaki']];
export const REGIONS = {
  ibaraki: { map: 0, name: ['茨城', '이바라키', 'Ibaraki'] }, chiba: { map: 0, name: ['千葉', '지바', 'Chiba'] }, shonan: { map: 0, name: ['湘南', '쇼난', 'Shonan'] }, shizuoka: { map: 0, name: ['静岡', '시즈오카', 'Shizuoka'] },
  tokai: { map: 1, name: ['愛知・三重', '아이치·미에', 'Aichi & Mie'] }, west: { map: 1, name: ['和歌山・四国', '와카야마·시코쿠', 'Wakayama & Shikoku'] }, miyazaki: { map: 1, name: ['宮崎', '미야자키', 'Miyazaki'] }
};
// ラッコの種類と海の色
const TONES = { puka: '#0F7083', sui: '#0C627C', nori: '#0A506E', gan: '#0A3044' };

export const BEACHES = [
  {
    slug: 'ajigaura', region: 'ibaraki', area: 'ibaraki_n', tide: 'D3', at: [36.395, 140.612], facing: 90, side: '東', levels: [0, 1], pose: 'puka', bottom: 'flat',
    name: ['阿字ヶ浦海岸', '아지가우라 해변', 'Ajigaura Beach'], short: ['阿字ヶ浦', '아지가우라', 'Ajigaura'], city: ['茨城県 ひたちなか市', '이바라키현 히타치나카시', 'Hitachinaka, Ibaraki'],
    lead: ['遠浅の砂浜が、弓なりに続く。', '얕고 완만한 모래 해변이 활처럼 이어져요.', 'A long, shallow, bow-shaped beach.'],
    has: ['walk', 'park', 'toilet', 'shower', 'shallow'],
    access: ['ひたちなか海浜鉄道 阿字ヶ浦駅から徒歩約5分', '히타치나카 해빈철도 아지가우라역에서 도보 약 5분', 'About 5 min on foot from Ajigaura Station (Hitachinaka Seaside Railway)']
  },
  {
    slug: 'oarai', region: 'ibaraki', area: 'ibaraki_n', tide: 'D3', at: [36.300, 140.568], facing: 90, side: '東', levels: [0, 1, 2], pose: 'nori', bottom: 'sand',
    name: ['大洗サンビーチ', '오아라이 선비치', 'Oarai Sun Beach'], short: ['大洗', '오아라이', 'Oarai'], city: ['茨城県 大洗町', '이바라키현 오아라이마치', 'Oarai, Ibaraki'],
    lead: ['東向きの広い砂浜。西風は陸から吹く。', '동쪽을 보는 넓은 모래 해변. 서풍은 육지에서 불어요.', 'A wide east-facing beach. West wind blows offshore here.'],
    has: ['walk', 'park', 'shower', 'school'], gear: ['駐車場（時期により有料）、シャワー（夏）', '주차장(시기에 따라 유료), 샤워(여름)', 'Parking (paid in season), showers (summer)'],
    access: ['鹿島臨海鉄道 大洗駅から徒歩約15分', '가시마 임해철도 오아라이역에서 도보 약 15분', 'About 15 min on foot from Oarai Station (Kashima Rinkai Railway)']
  },
  {
    slug: 'hirai', region: 'ibaraki', area: 'ibaraki_s', tide: 'D2', at: [35.955, 140.700], facing: 75, side: '東', levels: [0, 1, 2], pose: 'sui', bottom: 'flat',
    name: ['平井海岸', '히라이 해변', 'Hirai Beach'], short: ['平井', '히라이', 'Hirai'], city: ['茨城県 鹿嶋市', '이바라키현 가시마시', 'Kashima, Ibaraki'],
    lead: ['遠浅で広い砂浜。鹿島神宮も近い。', '얕고 넓은 모래 해변. 가시마 신궁도 가까워요.', 'Wide and shallow, close to Kashima Shrine.'],
    has: ['park', 'toilet', 'shower', 'shallow'], gear: ['駐車場、トイレ、シャワー（夏）', '주차장, 화장실, 샤워(여름)', 'Parking, toilets, showers (summer)'],
    access: ['JR鹿島線 鹿島神宮駅から車で約10分', 'JR 가시마선 가시마진구역에서 차로 약 10분', 'About 10 min by car from Kashima-Jingu Station (JR)']
  },
  {
    slug: 'hasaki', region: 'ibaraki', area: 'ibaraki_s', tide: 'CS', at: [35.765, 140.835], facing: 45, side: '北東', levels: [1, 2], pose: 'nori', bottom: 'sand',
    name: ['波崎海岸', '하사키 해변', 'Hasaki Beach'], short: ['波崎', '하사키', 'Hasaki'], city: ['茨城県 神栖市', '이바라키현 가미스시', 'Kamisu, Ibaraki'],
    lead: ['北東向きの海。南西の風は陸から吹く。', '북동쪽을 보는 바다. 남서풍은 육지에서 불어요.', 'Faces northeast. Southwest wind blows offshore here.'],
    has: ['park', 'toilet', 'shower'],
    access: ['JR銚子駅からバス、「海水浴場」から徒歩約1分', 'JR 조시역에서 버스, ‘가이스이요쿠조(海水浴場)’에서 도보 약 1분', 'Bus from Choshi Station (JR) to “Kaisuiyokujo” (海水浴場), then 1 min on foot']
  },
  {
    slug: 'katakai', region: 'chiba', area: 'chiba_ne', tide: 'CS', at: [35.533, 140.455], facing: 115, side: '東南東', levels: [1, 2], pose: 'sui', bottom: 'flat',
    name: ['片貝海岸', '가타카이 해변', 'Katakai Beach'], short: ['片貝', '가타카이', 'Katakai'], city: ['千葉県 九十九里町', '지바현 구주쿠리마치', 'Kujukuri, Chiba'],
    lead: ['九十九里浜のまんなか。長い砂浜。', '구주쿠리 해변의 한가운데. 긴 모래 해변.', 'In the middle of the long Kujukuri coast.'],
    has: ['park', 'toilet', 'shallow'],
    access: ['JR東金駅からバス約25分、「西の下」から徒歩約5分', 'JR 도가네역에서 버스 약 25분, ‘니시노시타(西の下)’에서 도보 약 5분', 'About 25 min by bus from Togane Station (JR) to “Nishinoshita” (西の下), then 5 min on foot'],
    note: ['夏の海水浴場では、サーフィン禁止', '여름 해수욕장에서는 서핑 금지', 'No surfing in the summer swimming area']
  },
  {
    slug: 'ichinomiya', region: 'chiba', area: 'chiba_ne', tide: 'ZF', at: [35.375, 140.392], facing: 90, side: '東', levels: [1, 2, 3], pose: 'nori', bottom: 'flat',
    name: ['一宮海岸', '이치노미야 해변', 'Ichinomiya Beach'], short: ['一宮', '이치노미야', 'Ichinomiya'], city: ['千葉県 一宮町', '지바현 이치노미야마치', 'Ichinomiya, Chiba'],
    lead: ['一年中サーファーが集まる、波の町。', '일 년 내내 서퍼가 모이는 파도 마을.', 'A surf town that is busy all year round.'],
    has: ['park', 'toilet', 'shallow'],
    access: ['JR外房線 上総一ノ宮駅から徒歩約30分', 'JR 소토보선 가즈사이치노미야역에서 도보 약 30분', 'About 30 min on foot from Kazusa-Ichinomiya Station (JR)']
  },
  {
    slug: 'tsurigasaki', region: 'chiba', area: 'chiba_ne', tide: 'ZF', at: [35.331, 140.395], facing: 90, side: '東', levels: [2, 3], pose: 'gan', bottom: 'sand',
    name: ['釣ヶ崎海岸', '쓰리가사키 해변', 'Tsurigasaki Beach'], short: ['釣ヶ崎', '쓰리가사키', 'Tsurigasaki'], city: ['千葉県 一宮町', '지바현 이치노미야마치', 'Ichinomiya, Chiba'],
    lead: ['大会も開かれる、上手な人が集まる海。', '대회도 열리는, 실력자가 모이는 바다.', 'A contest venue where skilled surfers gather.'],
    has: ['walk', 'park', 'toilet'],
    access: ['JR外房線 東浪見駅から徒歩約20分', 'JR 소토보선 도라미역에서 도보 약 20분', 'About 20 min on foot from Torami Station (JR)']
  },
  {
    slug: 'onjuku', region: 'chiba', area: 'chiba_s', tide: 'ZF', at: [35.186, 140.355], facing: 135, side: '南東', levels: [0, 1, 2], pose: 'puka', bottom: 'sand',
    name: ['御宿海岸', '온주쿠 해변', 'Onjuku Beach'], short: ['御宿', '온주쿠', 'Onjuku'], city: ['千葉県 御宿町', '지바현 온주쿠마치', 'Onjuku, Chiba'],
    lead: ['白い砂浜。駅から歩いて行ける。', '하얀 모래 해변. 역에서 걸어갈 수 있어요.', 'White sand, within walking distance of the station.'],
    has: ['walk', 'park', 'shower', 'school'],
    access: ['JR外房線 御宿駅から徒歩約7分', 'JR 소토보선 온주쿠역에서 도보 약 7분', 'About 7 min on foot from Onjuku Station (JR)'],
    note: ['夏の遊泳区域では、サーフィン禁止', '여름 수영 구역에서는 서핑 금지', 'No surfing in the summer swimming area']
  },
  {
    slug: 'kugenuma', region: 'shonan', area: 'kanagawa_e', tide: 'D8', at: [35.313, 139.473], facing: 180, side: '南', levels: [0, 1, 2], pose: 'sui', bottom: 'sand',
    name: ['鵠沼海岸', '구게누마 해변', 'Kugenuma Beach'], short: ['鵠沼', '구게누마', 'Kugenuma'], city: ['神奈川県 藤沢市', '가나가와현 후지사와시', 'Fujisawa, Kanagawa'],
    lead: ['南向きの砂浜。北風は陸から吹く。', '남쪽을 보는 모래 해변. 북풍은 육지에서 불어요.', 'A south-facing beach. North wind blows offshore here.'],
    has: ['walk', 'park', 'toilet', 'shower'], gear: ['駐車場、トイレ、温水シャワー（有料）', '주차장, 화장실, 온수 샤워(유료)', 'Parking, toilets, hot showers (paid)'],
    access: ['小田急江ノ島線 鵠沼海岸駅から徒歩約10分', '오다큐 에노시마선 구게누마카이간역에서 도보 약 10분', 'About 10 min on foot from Kugenuma-Kaigan Station (Odakyu Line)']
  },
  {
    slug: 'tsujido', region: 'shonan', area: 'kanagawa_e', tide: 'D8', at: [35.317, 139.447], facing: 180, side: '南', levels: [0, 1, 2], pose: 'nori', bottom: 'sand',
    name: ['辻堂海岸', '쓰지도 해변', 'Tsujido Beach'], short: ['辻堂', '쓰지도', 'Tsujido'], city: ['神奈川県 藤沢市', '가나가와현 후지사와시', 'Fujisawa, Kanagawa'],
    lead: ['海浜公園のとなり。南向きの砂浜。', '해변 공원 바로 옆. 남쪽을 보는 모래 해변.', 'Next to a seaside park, facing south.'],
    has: ['walk', 'park', 'toilet', 'shower'],
    access: ['JR東海道本線 辻堂駅から徒歩約20分', 'JR 도카이도 본선 쓰지도역에서 도보 약 20분', 'About 20 min on foot from Tsujido Station (JR)'],
    note: ['7月中旬〜8月末の日中は、サーフィン禁止の場所がある', '7월 중순~8월 말 낮에는 서핑 금지 구역이 있음', 'Some areas are closed to surfing in the daytime from mid-July to the end of August']
  },
  {
    slug: 'shirahama', region: 'shizuoka', area: 'shizuoka_i', tide: 'D6', at: [34.695, 138.973], facing: 90, side: '東', levels: [0, 1, 2], pose: 'puka', bottom: 'rock',
    name: ['白浜大浜', '시라하마 오하마', 'Shirahama Ohama'], short: ['白浜', '시라하마', 'Shirahama'], city: ['静岡県 下田市', '시즈오카현 시모다시', 'Shimoda, Shizuoka'],
    lead: ['白い砂が続く、伊豆の人気の海。', '하얀 모래가 이어지는 이즈의 인기 바다.', 'A favourite in Izu, with a long white beach.'],
    has: ['park'], gear: ['駐車場（有料）', '주차장(유료)', 'Parking (paid)'],
    access: ['伊豆急下田駅からバス約10分、「白浜海岸」から徒歩約1分', '이즈큐시모다역에서 버스 약 10분, ‘시라하마카이간(白浜海岸)’에서 도보 약 1분', 'About 10 min by bus from Izukyu-Shimoda Station to “Shirahama Kaigan” (白浜海岸), then 1 min on foot'],
    note: ['「プリンス前」は、足もとに岩がある', '‘프린스마에(プリンス前)’ 쪽은 발밑에 바위가 있음', 'There are rocks underfoot at the “Prince-mae” end']
  },
  {
    slug: 'tatadohama', region: 'shizuoka', area: 'shizuoka_i', tide: 'D6', at: [34.660, 138.931], facing: 165, side: '南', levels: [1, 2, 3], pose: 'gan', bottom: 'sand',
    name: ['多々戸浜', '다타도하마', 'Tatadohama'], short: ['多々戸', '다타도', 'Tatado'], city: ['静岡県 下田市', '시즈오카현 시모다시', 'Shimoda, Shizuoka'],
    lead: ['白砂450メートル。全国大会も開かれる。', '하얀 모래 450미터. 전국 대회도 열려요.', '450 m of white sand. National contests are held here.'],
    has: ['park', 'toilet', 'shower'], gear: ['駐車場、トイレ、温水シャワー', '주차장, 화장실, 온수 샤워', 'Parking, toilets, hot showers'],
    access: ['伊豆急下田駅からバス約7分、「多々戸」から徒歩約5分', '이즈큐시모다역에서 버스 약 7분, ‘다타도(多々戸)’에서 도보 약 5분', 'About 7 min by bus from Izukyu-Shimoda Station to “Tatado” (多々戸), then 5 min on foot']
  },
  {
    slug: 'shizunami', region: 'shizuoka', area: 'shizuoka_c', tide: 'OM', at: [34.733, 138.222], facing: 135, side: '南東', levels: [0, 1, 2], pose: 'puka', bottom: 'flat',
    name: ['静波海岸', '시즈나미 해변', 'Shizunami Beach'], short: ['静波', '시즈나미', 'Shizunami'], city: ['静岡県 牧之原市', '시즈오카현 마키노하라시', 'Makinohara, Shizuoka'],
    lead: ['遠浅の砂浜。小さな波の日が多い。', '얕고 완만한 모래 해변. 작은 파도가 많은 편이에요.', 'A shallow beach that often has small waves.'],
    has: ['park', 'toilet', 'shower', 'shallow'],
    access: ['バス停「静波海岸入口」から徒歩約10分', '버스 정류장 ‘시즈나미카이간이리구치(静波海岸入口)’에서 도보 약 10분', 'About 10 min on foot from the bus stop “Shizunami Kaigan Iriguchi” (静波海岸入口)']
  },
  {
    slug: 'akabane', region: 'tokai', area: 'aichi_e', tide: 'I4', at: [34.603, 137.190], facing: 165, side: '南', levels: [1, 2, 3], pose: 'nori', bottom: 'sand',
    name: ['赤羽根海岸', '아카바네 해변', 'Akabane Beach'], short: ['赤羽根', '아카바네', 'Akabane'], city: ['愛知県 田原市', '아이치현 다하라시', 'Tahara, Aichi'],
    lead: ['「太平洋ロングビーチ」と呼ばれる、長い砂浜。', '‘태평양 롱비치’라고 불리는 긴 모래 해변.', 'A long stretch of sand known as “Pacific Long Beach”.'],
    has: ['park', 'toilet'],
    access: ['豊橋鉄道 三河田原駅からバス、「大石」から徒歩約10分', '도요하시 철도 미카와타하라역에서 버스, ‘오이시(大石)’에서 도보 약 10분', 'Bus from Mikawa-Tahara Station (Toyohashi Railway) to “Oishi” (大石), then 10 min on foot'],
    note: ['海水浴は禁止。波と流れが強い', '해수욕 금지. 파도와 조류가 강함', 'Swimming is not allowed; waves and currents are strong']
  },
  {
    slug: 'kounohama', region: 'tokai', area: 'mie_s', tide: 'TB', at: [34.345, 136.885], facing: 110, side: '東南東', levels: [0, 1, 2], pose: 'sui', bottom: 'flat',
    name: ['国府の浜', '고노하마', 'Kounohama'], short: ['国府の浜', '고노하마', 'Kounohama'], city: ['三重県 志摩市', '미에현 시마시', 'Shima, Mie'],
    lead: ['ゆるやかに曲がる、遠浅の砂浜。', '완만하게 휘어진, 얕은 모래 해변.', 'A gently curving, shallow beach.'],
    has: ['park', 'toilet', 'shower', 'shallow', 'school'], gear: ['駐車場（有料）、トイレ、シャワー（有料）', '주차장(유료), 화장실, 샤워(유료)', 'Parking (paid), toilets, showers (paid)'],
    access: ['近鉄志摩線 鵜方駅からバス約15分、「国府白浜」下車', '긴테쓰 시마선 우가타역에서 버스 약 15분, ‘고시라하마(国府白浜)’ 하차', 'About 15 min by bus from Ugata Station (Kintetsu) to “Koshirahama” (国府白浜)']
  },
  {
    slug: 'isonoura', region: 'west', area: 'wakayama_n', tide: 'WY', at: [34.257, 135.085], facing: 185, side: '南', levels: [0, 1, 2], pose: 'puka', bottom: 'flat',
    name: ['磯ノ浦', '이소노우라', 'Isonoura'], short: ['磯ノ浦', '이소노우라', 'Isonoura'], city: ['和歌山県 和歌山市', '와카야마현 와카야마시', 'Wakayama City, Wakayama'],
    lead: ['駅のすぐ前。関西の定番の海。', '역 바로 앞. 간사이 서퍼들의 단골 바다.', 'Right by the station. A Kansai classic.'],
    has: ['walk', 'park', 'toilet', 'shower', 'shallow', 'school'], gear: ['駐車場（有料）、トイレ、シャワー', '주차장(유료), 화장실, 샤워', 'Parking (paid), toilets, showers'],
    access: ['南海加太線 磯ノ浦駅からすぐ', '난카이 가다선 이소노우라역 바로 앞', 'Just outside Isonoura Station (Nankai Kada Line)'],
    note: ['海水浴の時期は、泳ぐ場所とサーフィンの場所が分かれる', '해수욕 기간에는 수영 구역과 서핑 구역이 나뉨', 'Separate swimming and surfing zones in the bathing season']
  },
  {
    slug: 'komatsu', region: 'west', area: 'tokushima_n', tide: 'KM', at: [34.103, 134.608], facing: 110, side: '東南東', levels: [0, 1, 2], pose: 'nori', bottom: 'sand',
    name: ['小松海岸', '고마쓰 해변', 'Komatsu Beach'], short: ['小松', '고마쓰', 'Komatsu'], city: ['徳島県 徳島市', '도쿠시마현 도쿠시마시', 'Tokushima City, Tokushima'],
    lead: ['街から近い、砂の海。', '시내에서 가까운 모래 해변.', 'A sandy beach close to the city.'],
    has: ['park', 'toilet', 'shower', 'school'], gear: ['駐車場、トイレ、水シャワー', '주차장, 화장실, 찬물 샤워', 'Parking, toilets, cold showers'],
    access: ['JR徳島駅から車で約15分', 'JR 도쿠시마역에서 차로 약 15분', 'About 15 min by car from Tokushima Station (JR)'],
    note: ['夏の海水浴場では、サーフィンができない', '여름 해수욕장에서는 서핑할 수 없음', 'No surfing in the summer swimming area']
  },
  {
    slug: 'ikumi', region: 'west', area: 'kochi_e', tide: 'L7', at: [33.537, 134.285], facing: 95, side: '東', levels: [0, 1, 2, 3], pose: 'sui', bottom: 'rock',
    name: ['生見海岸', '이쿠미 해변', 'Ikumi Beach'], short: ['生見', '이쿠미', 'Ikumi'], city: ['高知県 東洋町', '고치현 도요초', 'Toyo, Kochi'],
    lead: ['四国を代表する、白い砂のサーフィンの海。', '시코쿠를 대표하는, 하얀 모래의 서핑 바다.', 'Shikoku’s best-known surf beach, with white sand.'],
    has: ['park', 'toilet', 'shower'], gear: ['駐車場（有料もあり）、トイレ、シャワー（有料）', '주차장(일부 유료), 화장실, 샤워(유료)', 'Parking (some paid), toilets, showers (paid)'],
    access: ['阿佐海岸鉄道 甲浦駅からバス約10分', '아사 해안철도 간노우라역에서 버스 약 10분', 'About 10 min by bus from Kannoura Station (Asa Coast Railway)'],
    note: ['まんなかの岸近くに、岩が出る所がある', '가운데 물가에 바위가 드러나는 곳이 있음', 'Rocks are exposed near the shore in the middle of the beach']
  },
  {
    slug: 'aoshima', region: 'miyazaki', area: 'miyazaki_s', tide: 'MG', at: [31.808, 131.468], facing: 85, side: '東', levels: [0, 1], pose: 'puka', bottom: 'flat',
    name: ['青島海岸', '아오시마 해변', 'Aoshima Beach'], short: ['青島', '아오시마', 'Aoshima'], city: ['宮崎県 宮崎市', '미야자키현 미야자키시', 'Miyazaki City, Miyazaki'],
    lead: ['小さな島をながめる、遠浅の砂浜。', '작은 섬을 바라보는, 얕은 모래 해변.', 'A shallow beach looking out on a small island.'],
    has: ['walk', 'park', 'toilet', 'shower', 'shallow', 'school'], gear: ['駐車場（駅前など）、トイレ、シャワー', '주차장(역 앞 등), 화장실, 샤워', 'Parking (by the station), toilets, showers'],
    access: ['JR日南線 青島駅から徒歩約10分', 'JR 니치난선 아오시마역에서 도보 약 10분', 'About 10 min on foot from Aoshima Station (JR)'],
    note: ['7月〜8月は、海水浴場が開く', '7~8월에는 해수욕장이 열림', 'A swimming beach is open in July and August']
  },
  {
    slug: 'kisakihama', region: 'miyazaki', area: 'miyazaki_s', tide: 'MG', at: [31.838, 131.455], facing: 90, side: '東', levels: [1, 2, 3], pose: 'gan', bottom: 'sand',
    name: ['木崎浜', '기사키하마', 'Kisakihama'], short: ['木崎浜', '기사키하마', 'Kisakihama'], city: ['宮崎県 宮崎市', '미야자키현 미야자키시', 'Miyazaki City, Miyazaki'],
    lead: ['世界大会も開かれた、宮崎の波の名所。', '세계 대회도 열린, 미야자키의 파도 명소.', 'Miyazaki’s famous break, once a world championship venue.'],
    has: ['park', 'toilet', 'shower'], gear: ['駐車場、トイレ、シャワー（温水は有料）', '주차장, 화장실, 샤워(온수는 유료)', 'Parking, toilets, showers (hot water paid)'],
    access: ['JR日南線 木花駅から徒歩約28分、宮崎空港から車で約15分', 'JR 니치난선 기바나역에서 도보 약 28분, 미야자키 공항에서 차로 약 15분', 'About 28 min on foot from Kibana Station (JR), or 15 min by car from Miyazaki Airport']
  }
].map((b) => ({ ...b, tone: TONES[b.pose], map: REGIONS[b.region].map }));

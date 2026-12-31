// 第24弾・理科・生活・家庭の基礎基本を補う追加問題（四択）
// 理科44問（観察器具・星座と月・花から実へ・実験の条件・電気の利用）、生活12問（年中行事と季節の行事）、家庭26問（家庭生活と消費・環境、調理と裁縫）。
window.QUESTION_BANK_EXTRA = window.QUESTION_BANK_EXTRA || {};
const ROUND24_QUESTIONS = [
  {
    "id": "g3-round24-science-001",
    "grade": 3,
    "subject": "理科",
    "cat": "観察器具",
    "type": "choice",
    "question": "虫めがねで花を大きく見るとき、虫めがねは目にどうして持つ？",
    "choices": [
      "目に近づけて持つ",
      "目から遠く離して持つ",
      "頭の上にのせる",
      "花にくっつけて持つ"
    ],
    "answer": "目に近づけて持つ",
    "explanation": "虫めがねは目に近づけ、見るものを前後に動かして、はっきり見える位置を探すよ。"
  },
  {
    "id": "g3-round24-science-002",
    "grade": 3,
    "subject": "理科",
    "cat": "観察器具",
    "type": "choice",
    "question": "虫めがねで見てはいけないものはどれ？",
    "choices": [
      "花びら",
      "葉のすじ",
      "小さな虫",
      "太陽"
    ],
    "answer": "太陽",
    "explanation": "虫めがねで太陽の光を集めると目を痛めるので、太陽は見てはいけないよ。"
  },
  {
    "id": "g3-round24-science-003",
    "grade": 3,
    "subject": "理科",
    "cat": "観察器具",
    "type": "choice",
    "question": "方位磁針を使うとき、正しい置き方はどれ？",
    "choices": [
      "手で振り続ける",
      "磁石の上に置く",
      "平らな所に置く",
      "斜めに傾けて置く"
    ],
    "answer": "平らな所に置く",
    "explanation": "方位磁針は平らな所に置くと、針が正しい向きを指すよ。"
  },
  {
    "id": "g3-round24-science-004",
    "grade": 3,
    "subject": "理科",
    "cat": "観察器具",
    "type": "choice",
    "question": "方位磁針の色のついた針の先（N）が指す方角は？",
    "choices": [
      "西",
      "北",
      "南",
      "東"
    ],
    "answer": "北",
    "explanation": "色のついた針の先は北を指すよ。"
  },
  {
    "id": "g4-round24-science-005",
    "grade": 4,
    "subject": "理科",
    "cat": "観察器具",
    "type": "choice",
    "question": "方位磁針の近くに置くと、針の向きが乱れるものはどれ？",
    "choices": [
      "磁石",
      "木の定規",
      "紙",
      "消しゴム"
    ],
    "answer": "磁石",
    "explanation": "磁石が近いと針が引きつけられて、方角が正しく分からなくなるよ。"
  },
  {
    "id": "g3-round24-science-006",
    "grade": 3,
    "subject": "理科",
    "cat": "観察器具",
    "type": "choice",
    "question": "懐中電灯を物に近づけると、その物の影はどうなる？",
    "choices": [
      "小さくなる",
      "消える",
      "色が変わる",
      "大きくなる"
    ],
    "answer": "大きくなる",
    "explanation": "光を出すものを物に近づけると、影は大きくなるよ。"
  },
  {
    "id": "g3-round24-science-007",
    "grade": 3,
    "subject": "理科",
    "cat": "観察器具",
    "type": "choice",
    "question": "暗い所で物の形や色を観察するときに使う道具はどれ？",
    "choices": [
      "温度計",
      "虫めがね",
      "懐中電灯",
      "方位磁針"
    ],
    "answer": "懐中電灯",
    "explanation": "懐中電灯で光を当てると、暗い所でも物を観察できるよ。"
  },
  {
    "id": "g4-round24-science-008",
    "grade": 4,
    "subject": "理科",
    "cat": "観察器具",
    "type": "choice",
    "question": "水の温度をはかるとき、温度計の先の液だまりはどうする？",
    "choices": [
      "手で温める",
      "水の中に入れる",
      "水の上に出す",
      "容器の底に強く押しつける"
    ],
    "answer": "水の中に入れる",
    "explanation": "液だまりを水の中に入れると、水の温度をはかれるよ。"
  },
  {
    "id": "g4-round24-science-009",
    "grade": 4,
    "subject": "理科",
    "cat": "観察器具",
    "type": "choice",
    "question": "温度計の目盛りを読むとき、目線はどうする？",
    "choices": [
      "液の先の高さに合わせる",
      "上から見下ろす",
      "下から見上げる",
      "斜めから見る"
    ],
    "answer": "液の先の高さに合わせる",
    "explanation": "目線を液の先の高さに合わせると、目盛りを正しく読めるよ。"
  },
  {
    "id": "g4-round24-science-010",
    "grade": 4,
    "subject": "理科",
    "cat": "観察器具",
    "type": "choice",
    "question": "温度計を水に入れたら、目盛りがどうなってから読む？",
    "choices": [
      "動いている間すぐ",
      "上がりきる前",
      "下がりきる前",
      "止まって安定してから"
    ],
    "answer": "止まって安定してから",
    "explanation": "液の先が止まって安定してから読むと、正しい温度が分かるよ。"
  },
  {
    "id": "g4-round24-science-011",
    "grade": 4,
    "subject": "理科",
    "cat": "星座と月",
    "type": "choice",
    "question": "夏の大三角をつくる星の組み合わせはどれ？",
    "choices": [
      "ベガ・シリウス・デネブ",
      "アルタイル・プロキオン・ベガ",
      "ベガ・アルタイル・デネブ",
      "ベテルギウス・シリウス・プロキオン"
    ],
    "answer": "ベガ・アルタイル・デネブ",
    "explanation": "夏の大三角はベガ、アルタイル、デネブの3つの星でできているよ。"
  },
  {
    "id": "g4-round24-science-012",
    "grade": 4,
    "subject": "理科",
    "cat": "星座と月",
    "type": "choice",
    "question": "冬の大三角をつくる星の組み合わせはどれ？",
    "choices": [
      "デネブ・アルタイル・シリウス",
      "ベテルギウス・シリウス・プロキオン",
      "ベガ・アルタイル・デネブ",
      "シリウス・ベガ・プロキオン"
    ],
    "answer": "ベテルギウス・シリウス・プロキオン",
    "explanation": "冬の大三角はベテルギウス、シリウス、プロキオンの3つの星でできているよ。"
  },
  {
    "id": "g4-round24-science-013",
    "grade": 4,
    "subject": "理科",
    "cat": "星座と月",
    "type": "choice",
    "question": "オリオン座の真ん中に斜めに並ぶ、明るい3つの星を何という？",
    "choices": [
      "三つ星",
      "夏の大三角",
      "北斗七星",
      "カシオペヤ座"
    ],
    "answer": "三つ星",
    "explanation": "オリオン座の真ん中には、三つ星が斜めに並んでいるよ。"
  },
  {
    "id": "g4-round24-science-014",
    "grade": 4,
    "subject": "理科",
    "cat": "星座と月",
    "type": "choice",
    "question": "カシオペヤ座の星の並びに近い形はどれ？",
    "choices": [
      "円の形",
      "十字の形",
      "四角の形",
      "WやMの形"
    ],
    "answer": "WやMの形",
    "explanation": "カシオペヤ座の星は、WやMのような形に並んで見えるよ。"
  },
  {
    "id": "g4-round24-science-015",
    "grade": 4,
    "subject": "理科",
    "cat": "星座と月",
    "type": "choice",
    "question": "北斗七星は、どの星座の一部？",
    "choices": [
      "はくちょう座",
      "こと座",
      "おおぐま座",
      "オリオン座"
    ],
    "answer": "おおぐま座",
    "explanation": "北斗七星は、おおぐま座の一部だよ。"
  },
  {
    "id": "g4-round24-science-016",
    "grade": 4,
    "subject": "理科",
    "cat": "星座と月",
    "type": "choice",
    "question": "北斗七星を使って見つけられる、北の方角の目印になる星は？",
    "choices": [
      "アルタイル",
      "北極星",
      "ベガ",
      "シリウス"
    ],
    "answer": "北極星",
    "explanation": "北斗七星を目印にすると、北の空の北極星を見つけられるよ。"
  },
  {
    "id": "g4-round24-science-017",
    "grade": 4,
    "subject": "理科",
    "cat": "星座と月",
    "type": "choice",
    "question": "満月の形は、どのように見える？",
    "choices": [
      "まん丸",
      "右半分だけ",
      "左半分だけ",
      "細い三日月"
    ],
    "answer": "まん丸",
    "explanation": "満月は、月全体が光ってまん丸に見えるよ。"
  },
  {
    "id": "g4-round24-science-018",
    "grade": 4,
    "subject": "理科",
    "cat": "星座と月",
    "type": "choice",
    "question": "上弦の月で光って見えるのは、主にどちら側？",
    "choices": [
      "左半分",
      "上半分",
      "下半分",
      "右半分"
    ],
    "answer": "右半分",
    "explanation": "日本から南の空を見たとき、上弦の月は右半分が光って見えるよ。"
  },
  {
    "id": "g4-round24-science-019",
    "grade": 4,
    "subject": "理科",
    "cat": "星座と月",
    "type": "choice",
    "question": "下弦の月で光って見えるのは、主にどちら側？",
    "choices": [
      "上半分",
      "下半分",
      "左半分",
      "右半分"
    ],
    "answer": "左半分",
    "explanation": "日本から南の空を見たとき、下弦の月は左半分が光って見えるよ。"
  },
  {
    "id": "g4-round24-science-020",
    "grade": 4,
    "subject": "理科",
    "cat": "星座と月",
    "type": "choice",
    "question": "満月は夕方ごろ、どの方角の空からのぼってくる？",
    "choices": [
      "南",
      "東",
      "西",
      "北"
    ],
    "answer": "東",
    "explanation": "満月は夕方ごろ、東の空からのぼってくるよ。"
  },
  {
    "id": "g5-round24-science-021",
    "grade": 5,
    "subject": "理科",
    "cat": "花から実へ",
    "type": "choice",
    "question": "受粉のあと、花の子房はどうなることが多い？",
    "choices": [
      "ふくらんで実になる",
      "しぼんで種子になる",
      "花粉になる",
      "葉になる"
    ],
    "answer": "ふくらんで実になる",
    "explanation": "受粉すると子房がふくらんで、実になることが多いよ。"
  },
  {
    "id": "g5-round24-science-022",
    "grade": 5,
    "subject": "理科",
    "cat": "花から実へ",
    "type": "choice",
    "question": "子房の中の胚珠は、受粉のあと何になる？",
    "choices": [
      "実の皮",
      "花びら",
      "根",
      "種子"
    ],
    "answer": "種子",
    "explanation": "子房の中の胚珠が育って、種子になるよ。"
  },
  {
    "id": "g5-round24-science-023",
    "grade": 5,
    "subject": "理科",
    "cat": "花から実へ",
    "type": "choice",
    "question": "花粉を運ぶ手助けをするものの組み合わせはどれ？",
    "choices": [
      "土だけ",
      "石だけ",
      "昆虫や風",
      "雨だけ"
    ],
    "answer": "昆虫や風",
    "explanation": "花粉は昆虫の体についたり、風に運ばれたりしてめしべにつくよ。"
  },
  {
    "id": "g5-round24-science-024",
    "grade": 5,
    "subject": "理科",
    "cat": "花から実へ",
    "type": "choice",
    "question": "雌花と雄花がある植物で、実ができるのは主にどちら？",
    "choices": [
      "どちらもできない",
      "雌花",
      "雄花",
      "両方とも必ずできる"
    ],
    "answer": "雌花",
    "explanation": "実は、めしべのある雌花の子房が育ってできるよ。"
  },
  {
    "id": "g5-round24-science-025",
    "grade": 5,
    "subject": "理科",
    "cat": "花から実へ",
    "type": "choice",
    "question": "昆虫が花から花へ移動すると、体についた何が運ばれる？",
    "choices": [
      "花粉",
      "水",
      "土",
      "種子だけ"
    ],
    "answer": "花粉",
    "explanation": "昆虫の体についた花粉が、別の花のめしべに運ばれるよ。"
  },
  {
    "id": "g5-round24-science-026",
    "grade": 5,
    "subject": "理科",
    "cat": "花から実へ",
    "type": "choice",
    "question": "花びらがしぼんだあと、残って大きくなる部分はどれ？",
    "choices": [
      "おしべの先",
      "花粉",
      "がく",
      "子房"
    ],
    "answer": "子房",
    "explanation": "子房が残って大きく育ち、実になるよ。"
  },
  {
    "id": "g5-round24-science-027",
    "grade": 5,
    "subject": "理科",
    "cat": "実験の条件",
    "type": "choice",
    "question": "発芽に水が必要か調べる実験で、変える条件はどれ？",
    "choices": [
      "置く場所の温度",
      "容器の大きさ",
      "水を与えるかどうか",
      "種子の数"
    ],
    "answer": "水を与えるかどうか",
    "explanation": "水の条件だけを変えて、ほかの条件はそろえるよ。"
  },
  {
    "id": "g5-round24-science-028",
    "grade": 5,
    "subject": "理科",
    "cat": "実験の条件",
    "type": "choice",
    "question": "発芽に水が必要か調べる実験で、そろえる条件はどれ？",
    "choices": [
      "実験の結論",
      "種子の数と置く場所の温度",
      "水を与えるかどうか",
      "芽の長さ"
    ],
    "answer": "種子の数と置く場所の温度",
    "explanation": "比べる条件以外はそろえると、水の働きが分かるよ。"
  },
  {
    "id": "g5-round24-science-029",
    "grade": 5,
    "subject": "理科",
    "cat": "実験の条件",
    "type": "choice",
    "question": "発芽と温度の関係を調べる実験で、変える条件はどれ？",
    "choices": [
      "置く場所の温度",
      "水の量",
      "種子の種類",
      "容器の大きさ"
    ],
    "answer": "置く場所の温度",
    "explanation": "温度だけを変えて、ほかの条件はそろえるよ。"
  },
  {
    "id": "g5-round24-science-030",
    "grade": 5,
    "subject": "理科",
    "cat": "実験の条件",
    "type": "choice",
    "question": "発芽に空気が必要か調べる実験で、変える条件はどれ？",
    "choices": [
      "種子の色",
      "水の色",
      "容器の形",
      "種子が空気にふれるかどうか"
    ],
    "answer": "種子が空気にふれるかどうか",
    "explanation": "空気にふれるかどうかだけを変えて比べるよ。"
  },
  {
    "id": "g5-round24-science-031",
    "grade": 5,
    "subject": "理科",
    "cat": "実験の条件",
    "type": "choice",
    "question": "ふりこの長さと1往復の時間の関係を調べる実験で、変える条件はどれ？",
    "choices": [
      "振れ幅",
      "はかる往復の回数",
      "ふりこの長さ",
      "おもりの重さ"
    ],
    "answer": "ふりこの長さ",
    "explanation": "ふりこの長さだけを変えて、ほかの条件はそろえるよ。"
  },
  {
    "id": "g5-round24-science-032",
    "grade": 5,
    "subject": "理科",
    "cat": "実験の条件",
    "type": "choice",
    "question": "ふりこの長さと時間の関係を調べる実験で、そろえる条件はどれ？",
    "choices": [
      "実験の結論",
      "おもりの重さと振れ幅",
      "ふりこの長さ",
      "1往復の時間"
    ],
    "answer": "おもりの重さと振れ幅",
    "explanation": "長さ以外をそろえると、長さの影響が分かるよ。"
  },
  {
    "id": "g5-round24-science-033",
    "grade": 5,
    "subject": "理科",
    "cat": "実験の条件",
    "type": "choice",
    "question": "ふりこのおもりの重さと時間の関係を調べる実験で、変える条件はどれ？",
    "choices": [
      "おもりの重さ",
      "ふりこの長さ",
      "振れ幅",
      "糸の色"
    ],
    "answer": "おもりの重さ",
    "explanation": "おもりの重さだけを変えて、ほかの条件はそろえるよ。"
  },
  {
    "id": "g5-round24-science-034",
    "grade": 5,
    "subject": "理科",
    "cat": "実験の条件",
    "type": "choice",
    "question": "ふりこの振れ幅と時間の関係を調べる実験で、そろえる条件はどれ？",
    "choices": [
      "振れ幅",
      "1往復の時間",
      "記録する紙",
      "ふりこの長さとおもりの重さ"
    ],
    "answer": "ふりこの長さとおもりの重さ",
    "explanation": "振れ幅以外をそろえると、振れ幅の影響が分かるよ。"
  },
  {
    "id": "g5-round24-science-035",
    "grade": 5,
    "subject": "理科",
    "cat": "実験の条件",
    "type": "choice",
    "question": "水の量と、とける食塩の量の関係を調べる実験で、変える条件はどれ？",
    "choices": [
      "食塩を入れる一さじの量",
      "かき混ぜ方",
      "水の量",
      "水の温度"
    ],
    "answer": "水の量",
    "explanation": "水の量だけを変えて、ほかの条件はそろえるよ。"
  },
  {
    "id": "g5-round24-science-036",
    "grade": 5,
    "subject": "理科",
    "cat": "実験の条件",
    "type": "choice",
    "question": "水の温度と、とけるミョウバンの量の関係を調べる実験で、そろえる条件はどれ？",
    "choices": [
      "できた結晶の数",
      "水の量",
      "水の温度",
      "とけた量"
    ],
    "answer": "水の量",
    "explanation": "水の量をそろえると、温度の影響が分かるよ。"
  },
  {
    "id": "g5-round24-science-037",
    "grade": 5,
    "subject": "理科",
    "cat": "実験の条件",
    "type": "choice",
    "question": "食塩とミョウバンのどちらが多くとけるか比べる実験で、そろえる条件はどれ？",
    "choices": [
      "水の量と温度",
      "物の種類",
      "とけた量",
      "とけ残った量"
    ],
    "answer": "水の量と温度",
    "explanation": "水の量と温度をそろえて、物の種類だけを変えるよ。"
  },
  {
    "id": "g5-round24-science-038",
    "grade": 5,
    "subject": "理科",
    "cat": "実験の条件",
    "type": "choice",
    "question": "植物の成長と日光の関係を調べる実験で、変える条件はどれ？",
    "choices": [
      "水の量",
      "肥料の量",
      "鉢の大きさ",
      "日光に当てるかどうか"
    ],
    "answer": "日光に当てるかどうか",
    "explanation": "日光の条件だけを変えて、ほかの条件はそろえるよ。"
  },
  {
    "id": "g6-round24-science-039",
    "grade": 6,
    "subject": "理科",
    "cat": "電気の利用",
    "type": "choice",
    "question": "火力発電でタービンを回すのに使うものはどれ？",
    "choices": [
      "流れ落ちる水の力",
      "太陽の光そのもの",
      "水蒸気の力",
      "風の力"
    ],
    "answer": "水蒸気の力",
    "explanation": "火力発電では、水を熱してできた水蒸気の力でタービンを回すよ。"
  },
  {
    "id": "g6-round24-science-040",
    "grade": 6,
    "subject": "理科",
    "cat": "電気の利用",
    "type": "choice",
    "question": "風力発電で電気をつくる仕組みはどれ？",
    "choices": [
      "電池を充電する",
      "風で羽根を回して発電機を回す",
      "水を沸騰させる",
      "光を集める"
    ],
    "answer": "風で羽根を回して発電機を回す",
    "explanation": "風力発電は、風の力で羽根と発電機を回して電気をつくるよ。"
  },
  {
    "id": "g6-round24-science-041",
    "grade": 6,
    "subject": "理科",
    "cat": "電気の利用",
    "type": "choice",
    "question": "充電池（蓄電池）の役目はどれ？",
    "choices": [
      "電気をためて、くり返し使えるようにする",
      "電気を光に変えるだけ",
      "音を出す",
      "熱を出すだけ"
    ],
    "answer": "電気をためて、くり返し使えるようにする",
    "explanation": "充電池は電気をためておき、くり返し使うことができるよ。"
  },
  {
    "id": "g6-round24-science-042",
    "grade": 6,
    "subject": "理科",
    "cat": "電気の利用",
    "type": "choice",
    "question": "コンデンサーにためた電気でできることはどれ？",
    "choices": [
      "家全体を何日も動かす",
      "水を沸騰させ続ける",
      "太陽を動かす",
      "豆電球をしばらく光らせる"
    ],
    "answer": "豆電球をしばらく光らせる",
    "explanation": "コンデンサーにためた電気で、豆電球などをしばらく動かせるよ。"
  },
  {
    "id": "g6-round24-science-043",
    "grade": 6,
    "subject": "理科",
    "cat": "電気の利用",
    "type": "choice",
    "question": "LEDが電気を主に変えるものはどれ？",
    "choices": [
      "運動",
      "磁力",
      "光",
      "音"
    ],
    "answer": "光",
    "explanation": "LEDは電気を光に変えて光るよ。"
  },
  {
    "id": "g6-round24-science-044",
    "grade": 6,
    "subject": "理科",
    "cat": "電気の利用",
    "type": "choice",
    "question": "電気自動車のモーターは、電気を何に変えて車を動かす？",
    "choices": [
      "熱だけ",
      "運動（回る力）",
      "光",
      "音"
    ],
    "answer": "運動（回る力）",
    "explanation": "モーターは電気を運動に変えて、車輪を回すよ。"
  },
  {
    "id": "g1-round24-life-001",
    "grade": 1,
    "subject": "生活",
    "cat": "きせつのおいわい",
    "type": "choice",
    "question": "1がつ 1にちの おいわいは どれ？",
    "choices": [
      "たなばた",
      "せつぶん",
      "クリスマス",
      "おしょうがつ"
    ],
    "answer": "おしょうがつ",
    "explanation": "1がつ 1にちは あたらしい としの はじまりの おしょうがつだよ。",
    "hint": "としのはじめの おいわいだよ。"
  },
  {
    "id": "g1-round24-life-002",
    "grade": 1,
    "subject": "生活",
    "cat": "きせつのおいわい",
    "type": "choice",
    "question": "せつぶんに まくものは どれ？",
    "choices": [
      "まめ",
      "ゆき",
      "はなびら",
      "すな"
    ],
    "answer": "まめ",
    "explanation": "せつぶんには まめを まいて、おにを そとへ おいだすよ。",
    "hint": "「おには そと」と いうよ。"
  },
  {
    "id": "g1-round24-life-003",
    "grade": 1,
    "subject": "生活",
    "cat": "きせつのおいわい",
    "type": "choice",
    "question": "3がつ 3にちに ひなにんぎょうを かざる おいわいは どれ？",
    "choices": [
      "おぼん",
      "ひなまつり",
      "じゅうごや",
      "こどものひ"
    ],
    "answer": "ひなまつり",
    "explanation": "3がつ 3にちは ひなまつりで、ひなにんぎょうを かざるよ。",
    "hint": "ももの はなの ころの おいわいだよ。"
  },
  {
    "id": "g2-round24-life-004",
    "grade": 2,
    "subject": "生活",
    "cat": "きせつ",
    "type": "choice",
    "question": "5がつ5かに こいのぼりを たてる ひは？",
    "choices": [
      "せつぶん",
      "ひなまつり",
      "たなばた",
      "こどもの ひ"
    ],
    "answer": "こどもの ひ",
    "explanation": "5がつ5かは こどもの ひだよ。",
    "hint": "こいのぼりを たてる ひだよ。"
  },
  {
    "id": "g2-round24-life-005",
    "grade": 2,
    "subject": "生活",
    "cat": "きせつ",
    "type": "choice",
    "question": "7がつ7かに たんざくを つるす ひは？",
    "choices": [
      "たなばた",
      "おしょうがつ",
      "おぼん",
      "せつぶん"
    ],
    "answer": "たなばた",
    "explanation": "7がつ7かは たなばただよ。",
    "hint": "ねがいごとを かく ひだよ。"
  },
  {
    "id": "g2-round24-life-006",
    "grade": 2,
    "subject": "生活",
    "cat": "きせつ",
    "type": "choice",
    "question": "なつまつりで わに なって おどる ものは？",
    "choices": [
      "まめまき",
      "ぼんおどり",
      "もちつき",
      "こいのぼりあげ"
    ],
    "answer": "ぼんおどり",
    "explanation": "ぼんおどりは みんなで わに なって おどるよ。",
    "hint": "なつまつりの おどりだよ。"
  },
  {
    "id": "g2-round24-life-007",
    "grade": 2,
    "subject": "生活",
    "cat": "きせつ",
    "type": "choice",
    "question": "おぼんに おもいだす ひとは だれ？",
    "choices": [
      "がっこうの せんせい",
      "どうぶつえんの どうぶつ",
      "なくなった かぞく",
      "おみせの ひと"
    ],
    "answer": "なくなった かぞく",
    "explanation": "おぼんは なくなった かぞくを おもいだす ひだよ。",
    "hint": "おはかに いく ひとも いるよ。"
  },
  {
    "id": "g2-round24-life-008",
    "grade": 2,
    "subject": "生活",
    "cat": "きせつ",
    "type": "choice",
    "question": "あきの よるに おつきさまを みながら たべる ものは？",
    "choices": [
      "こいのぼり",
      "まめ",
      "たんざく",
      "だんご"
    ],
    "answer": "だんご",
    "explanation": "おつきさまを みながら だんごを たべるよ。",
    "hint": "まるい おかしだよ。"
  },
  {
    "id": "g1-round24-life-009",
    "grade": 1,
    "subject": "生活",
    "cat": "きせつのおいわい",
    "type": "choice",
    "question": "9がつに おじいさんや おばあさんに かんしゃする ひは どれ？",
    "choices": [
      "こどものひ",
      "ひなまつり",
      "けいろうのひ",
      "たなばた"
    ],
    "answer": "けいろうのひ",
    "explanation": "けいろうのひは おじいさんや おばあさんに ありがとうを つたえる ひだよ。",
    "hint": "おとしよりに かんしゃする ひだよ。"
  },
  {
    "id": "g2-round24-life-010",
    "grade": 2,
    "subject": "生活",
    "cat": "きせつ",
    "type": "choice",
    "question": "ふゆの さむい ひに はいる ゆずの おふろは？",
    "choices": [
      "ゆずゆ",
      "しょうぶゆ",
      "りんごゆ",
      "はなびらの ゆ"
    ],
    "answer": "ゆずゆ",
    "explanation": "ゆずゆに はいると あたたかく なるよ。",
    "hint": "ゆずを うかべる おふろだよ。"
  },
  {
    "id": "g1-round24-life-011",
    "grade": 1,
    "subject": "生活",
    "cat": "きせつのおいわい",
    "type": "choice",
    "question": "12がつ 25にちの おいわいは どれ？",
    "choices": [
      "せつぶん",
      "たなばた",
      "おしょうがつ",
      "クリスマス"
    ],
    "answer": "クリスマス",
    "explanation": "12がつ 25にちは クリスマスだよ。",
    "hint": "ふゆの おいわいで、ツリーを かざるよ。"
  },
  {
    "id": "g2-round24-life-012",
    "grade": 2,
    "subject": "生活",
    "cat": "きせつ",
    "type": "choice",
    "question": "12がつ31かの よるは なんと いう？",
    "choices": [
      "たなばた",
      "おおみそか",
      "がんじつ",
      "せつぶん"
    ],
    "answer": "おおみそか",
    "explanation": "12がつ31かの よるが おおみそかだよ。",
    "hint": "1ねんの さいごの ひだよ。"
  },
  {
    "id": "g6-round24-home-001",
    "grade": 6,
    "subject": "家庭",
    "cat": "家庭生活と消費・環境",
    "type": "choice",
    "question": "買ったあとにレシートを取っておくと役立つのは、なぜ？",
    "choices": [
      "金額や買った物を確認できるから",
      "値段が下がるから",
      "商品が増えるから",
      "期限がのびるから"
    ],
    "answer": "金額や買った物を確認できるから",
    "explanation": "レシートで、買った物や金額をあとから確認できるよ。"
  },
  {
    "id": "g6-round24-home-002",
    "grade": 6,
    "subject": "家庭",
    "cat": "家庭生活と消費・環境",
    "type": "choice",
    "question": "食品の賞味期限が表すのはどれ？",
    "choices": [
      "作られた日",
      "売り始めた日",
      "安くなる日",
      "おいしく食べられる目安の期限"
    ],
    "answer": "おいしく食べられる目安の期限",
    "explanation": "賞味期限は、おいしく食べられる目安の期限だよ。"
  },
  {
    "id": "g6-round24-home-003",
    "grade": 6,
    "subject": "家庭",
    "cat": "家庭生活と消費・環境",
    "type": "choice",
    "question": "食品の消費期限が表すのはどれ？",
    "choices": [
      "安くなる日",
      "作るのにかかる日数",
      "安全に食べられる期限",
      "おいしさの目安だけ"
    ],
    "answer": "安全に食べられる期限",
    "explanation": "消費期限は、安全に食べられる期限だよ。"
  },
  {
    "id": "g6-round24-home-004",
    "grade": 6,
    "subject": "家庭",
    "cat": "家庭生活と消費・環境",
    "type": "choice",
    "question": "同じ食品で量が違うとき、安さを比べる方法はどれ？",
    "choices": [
      "袋の形を比べる",
      "100gあたりの値段を比べる",
      "大きい方だけを見る",
      "色を比べる"
    ],
    "answer": "100gあたりの値段を比べる",
    "explanation": "同じ量あたりの値段を比べると、どちらが安いか分かるよ。"
  },
  {
    "id": "g6-round24-home-005",
    "grade": 6,
    "subject": "家庭",
    "cat": "家庭生活と消費・環境",
    "type": "choice",
    "question": "買い物で必要な物と欲しい物を見分ける理由はどれ？",
    "choices": [
      "無駄な買い物を減らすため",
      "たくさん買うため",
      "値段を上げるため",
      "ごみを増やすため"
    ],
    "answer": "無駄な買い物を減らすため",
    "explanation": "必要な物を先に考えると、無駄な買い物を減らせるよ。"
  },
  {
    "id": "g6-round24-home-006",
    "grade": 6,
    "subject": "家庭",
    "cat": "家庭生活と消費・環境",
    "type": "choice",
    "question": "3Rの「リデュース」が表すのはどれ？",
    "choices": [
      "物をくり返し使うこと",
      "使い終わった物を資源に戻すこと",
      "物をたくさん買うこと",
      "ごみになる物を減らすこと"
    ],
    "answer": "ごみになる物を減らすこと",
    "explanation": "リデュースは、ごみになる物を減らすことだよ。"
  },
  {
    "id": "g6-round24-home-007",
    "grade": 6,
    "subject": "家庭",
    "cat": "家庭生活と消費・環境",
    "type": "choice",
    "question": "3Rの「リユース」が表すのはどれ？",
    "choices": [
      "使い終わった物を資源に戻すこと",
      "物をたくさん買うこと",
      "物をくり返し使うこと",
      "ごみになる物を減らすこと"
    ],
    "answer": "物をくり返し使うこと",
    "explanation": "リユースは、物をくり返し使うことだよ。"
  },
  {
    "id": "g6-round24-home-008",
    "grade": 6,
    "subject": "家庭",
    "cat": "家庭生活と消費・環境",
    "type": "choice",
    "question": "3Rの「リサイクル」が表すのはどれ？",
    "choices": [
      "物をたくさん買うこと",
      "使い終わった物を資源として再び使うこと",
      "ごみになる物を減らすこと",
      "物をくり返し使うこと"
    ],
    "answer": "使い終わった物を資源として再び使うこと",
    "explanation": "リサイクルは、使い終わった物を資源として再び使うことだよ。"
  },
  {
    "id": "g6-round24-home-009",
    "grade": 6,
    "subject": "家庭",
    "cat": "家庭生活と消費・環境",
    "type": "choice",
    "question": "地産地消のよい点はどれ？",
    "choices": [
      "運ぶ距離が短く、地域の農業を支えられる",
      "必ず無料になる",
      "期限がなくなる",
      "ごみがゼロになる"
    ],
    "answer": "運ぶ距離が短く、地域の農業を支えられる",
    "explanation": "地産地消は運ぶ距離が短く、地域の生産者を支えられるよ。"
  },
  {
    "id": "g6-round24-home-010",
    "grade": 6,
    "subject": "家庭",
    "cat": "家庭生活と消費・環境",
    "type": "choice",
    "question": "旬の野菜や果物を選ぶよい点はどれ？",
    "choices": [
      "一年中同じ味になる",
      "必ず大きくなる",
      "保存が不要になる",
      "おいしく、値段も手ごろなことが多い"
    ],
    "answer": "おいしく、値段も手ごろなことが多い",
    "explanation": "旬のものはおいしく、値段も手ごろなことが多いよ。"
  },
  {
    "id": "g6-round24-home-011",
    "grade": 6,
    "subject": "家庭",
    "cat": "家庭生活と消費・環境",
    "type": "choice",
    "question": "食品ロスを減らす工夫はどれ？",
    "choices": [
      "期限を見ない",
      "冷蔵庫に入れない",
      "食べ切れる量を買う",
      "多めに買って捨てる"
    ],
    "answer": "食べ切れる量を買う",
    "explanation": "食べ切れる量を買うと、食品ロスを減らせるよ。"
  },
  {
    "id": "g6-round24-home-012",
    "grade": 6,
    "subject": "家庭",
    "cat": "家庭生活と消費・環境",
    "type": "choice",
    "question": "買い物袋を持っていくことは、何につながる？",
    "choices": [
      "食品を長持ちさせること",
      "使い捨ての袋を減らすこと",
      "ごみを増やすこと",
      "値段を上げること"
    ],
    "answer": "使い捨ての袋を減らすこと",
    "explanation": "買い物袋を持っていくと、使い捨ての袋を減らせるよ。"
  },
  {
    "id": "g6-round24-home-013",
    "grade": 6,
    "subject": "家庭",
    "cat": "家庭生活と消費・環境",
    "type": "choice",
    "question": "電子マネーで支払うときに気をつけることはどれ？",
    "choices": [
      "使った金額を確認すること",
      "いくら使っても減らないと思うこと",
      "暗証番号を人に教えること",
      "残高を見ないこと"
    ],
    "answer": "使った金額を確認すること",
    "explanation": "電子マネーでもお金は減るので、使った金額を確認しよう。"
  },
  {
    "id": "g6-round24-home-014",
    "grade": 6,
    "subject": "家庭",
    "cat": "家庭生活と消費・環境",
    "type": "choice",
    "question": "地域の清掃活動に参加することは、何につながる？",
    "choices": [
      "ごみを増やすこと",
      "家庭の仕事をなくすこと",
      "買い物を減らすことだけ",
      "住む場所をきれいに保つこと"
    ],
    "answer": "住む場所をきれいに保つこと",
    "explanation": "地域の清掃に参加すると、住む場所をきれいに保てるよ。"
  },
  {
    "id": "g6-round24-home-015",
    "grade": 6,
    "subject": "家庭",
    "cat": "家庭生活と消費・環境",
    "type": "choice",
    "question": "高齢の家族が安全に暮らすための工夫はどれ？",
    "choices": [
      "通り道に物を置くこと",
      "手すりを外すこと",
      "通り道の段差や物を減らすこと",
      "部屋を暗くすること"
    ],
    "answer": "通り道の段差や物を減らすこと",
    "explanation": "通り道を安全にすると、高齢の家族も安心して暮らせるよ。"
  },
  {
    "id": "g6-round24-home-016",
    "grade": 6,
    "subject": "家庭",
    "cat": "家庭生活と消費・環境",
    "type": "choice",
    "question": "災害に備えて家庭で用意しておくとよいものはどれ？",
    "choices": [
      "花火",
      "飲み水や保存できる食べ物",
      "おもちゃだけ",
      "新しい服だけ"
    ],
    "answer": "飲み水や保存できる食べ物",
    "explanation": "災害に備えて、飲み水や保存できる食べ物を用意しておこう。"
  },
  {
    "id": "g5-round24-home-017",
    "grade": 5,
    "subject": "家庭",
    "cat": "調理と裁縫",
    "type": "choice",
    "question": "米をとぎ終わったあと、水にひたして置くのは何のため？",
    "choices": [
      "米に水を吸わせるため",
      "米を乾かすため",
      "米を冷やすため",
      "米を小さくするため"
    ],
    "answer": "米に水を吸わせるため",
    "explanation": "炊く前に米に水を吸わせると、ふっくら炊けるよ。"
  },
  {
    "id": "g5-round24-home-018",
    "grade": 5,
    "subject": "家庭",
    "cat": "調理と裁縫",
    "type": "choice",
    "question": "ご飯が炊き上がったあと、ふたを開けずにしばらく置くことを何という？",
    "choices": [
      "とぐこと",
      "冷ますこと",
      "かき混ぜること",
      "蒸らすこと"
    ],
    "answer": "蒸らすこと",
    "explanation": "炊き上がったあと蒸らすと、ご飯がふっくらするよ。"
  },
  {
    "id": "g5-round24-home-019",
    "grade": 5,
    "subject": "家庭",
    "cat": "調理と裁縫",
    "type": "choice",
    "question": "みそ汁にみそを入れる時期としてよいのはどれ？",
    "choices": [
      "具を切る前",
      "食べ終わったあと",
      "具が煮えたあとの仕上げ",
      "最初に水と一緒"
    ],
    "answer": "具が煮えたあとの仕上げ",
    "explanation": "みそは仕上げに入れると、香りや味がよく残るよ。"
  },
  {
    "id": "g5-round24-home-020",
    "grade": 5,
    "subject": "家庭",
    "cat": "調理と裁縫",
    "type": "choice",
    "question": "計量スプーンで粉をはかるとき、正しい方法はどれ？",
    "choices": [
      "手で押さえる",
      "すりきりではかる",
      "山盛りにする",
      "振って落とす"
    ],
    "answer": "すりきりではかる",
    "explanation": "粉はすりきりではかると、量がそろうよ。"
  },
  {
    "id": "g5-round24-home-021",
    "grade": 5,
    "subject": "家庭",
    "cat": "調理と裁縫",
    "type": "choice",
    "question": "計量カップで水をはかるとき、目線はどうする？",
    "choices": [
      "目盛りの高さに合わせる",
      "上から見る",
      "下から見る",
      "斜めから見る"
    ],
    "answer": "目盛りの高さに合わせる",
    "explanation": "目線を目盛りの高さに合わせると、正しく読めるよ。"
  },
  {
    "id": "g6-round24-home-022",
    "grade": 6,
    "subject": "家庭",
    "cat": "調理と裁縫",
    "type": "choice",
    "question": "野菜を炒める前にフライパンで油を熱するのは、なぜ？",
    "choices": [
      "油を減らすため",
      "野菜を冷やすため",
      "味を消すため",
      "食材がくっつきにくく、火が通りやすくなるから"
    ],
    "answer": "食材がくっつきにくく、火が通りやすくなるから",
    "explanation": "油を熱しておくと、食材がくっつきにくく炒めやすいよ。"
  },
  {
    "id": "g5-round24-home-023",
    "grade": 5,
    "subject": "家庭",
    "cat": "調理と裁縫",
    "type": "choice",
    "question": "なみ縫いで布を縫うとき、針の進め方はどれ？",
    "choices": [
      "糸を切って結ぶ",
      "布を折るだけ",
      "布の表と裏に交互に針を出す",
      "ずっと表だけを進む"
    ],
    "answer": "布の表と裏に交互に針を出す",
    "explanation": "なみ縫いは、布の表と裏に交互に針を出して進めるよ。"
  },
  {
    "id": "g5-round24-home-024",
    "grade": 5,
    "subject": "家庭",
    "cat": "調理と裁縫",
    "type": "choice",
    "question": "本返し縫いが丈夫な理由はどれ？",
    "choices": [
      "針が大きいから",
      "縫い目が重なって、すき間ができにくいから",
      "糸を使わないから",
      "布を切るから"
    ],
    "answer": "縫い目が重なって、すき間ができにくいから",
    "explanation": "本返し縫いは縫い目が重なるので、丈夫に縫えるよ。"
  },
  {
    "id": "g6-round24-home-025",
    "grade": 6,
    "subject": "家庭",
    "cat": "調理と裁縫",
    "type": "choice",
    "question": "ミシンで縫い始めと縫い終わりに返し縫いをするのは、なぜ？",
    "choices": [
      "糸がほどけにくくするため",
      "布を大きくするため",
      "針を冷やすため",
      "糸の色を変えるため"
    ],
    "answer": "糸がほどけにくくするため",
    "explanation": "返し縫いをすると、縫い目がほどけにくくなるよ。"
  },
  {
    "id": "g6-round24-home-026",
    "grade": 6,
    "subject": "家庭",
    "cat": "調理と裁縫",
    "type": "choice",
    "question": "ボタンを付けるとき、布とボタンの間に少し糸の余裕を作るのは、なぜ？",
    "choices": [
      "ボタンを落としやすくするため",
      "糸を短くするため",
      "布を切るため",
      "布地が重なっても留めやすくするため"
    ],
    "answer": "布地が重なっても留めやすくするため",
    "explanation": "糸に余裕があると、布地が重なってもボタンを留めやすいよ。"
  }
];
const ROUND24_SUBJECT_KEYS = {"国語":"japanese","算数":"math","生活":"life","理科":"science","社会":"social","英語":"english","家庭":"home"};
ROUND24_QUESTIONS.forEach((q) => {
  const key = String(q.grade) + '-' + ROUND24_SUBJECT_KEYS[q.subject];
  if (!window.QUESTION_BANK_EXTRA[key]) window.QUESTION_BANK_EXTRA[key] = [];
  window.QUESTION_BANK_EXTRA[key].push(q);
});

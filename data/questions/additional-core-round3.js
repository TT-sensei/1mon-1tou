// 小学1〜6年生の基礎基本を補う追加問題・第3弾
// 発展・先取りではなく、各学年の基礎的な知識・技能の確認に限定する。
window.QUESTION_BANK_EXTRA = window.QUESTION_BANK_EXTRA || {};
const ROUND3_QUESTIONS = [
  {
    "id": "g1-round3-japanese-001",
    "grade": 1,
    "subject": "国語",
    "cat": "ことば",
    "type": "text",
    "question": "「あ・い・う・え・お」のように、一つ一つの音を表す文字を何という？",
    "answer": "ひらがな",
    "explanation": "答えは「ひらがな」。ことばの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g1-round3-japanese-002",
    "grade": 1,
    "subject": "国語",
    "cat": "ことば",
    "type": "text",
    "question": "「ねこが ねる。」の文で、動きを表す言葉は？",
    "answer": "ねる",
    "explanation": "答えは「ねる」。ことばの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g1-round3-math-003",
    "grade": 1,
    "subject": "算数",
    "cat": "かたち",
    "type": "text",
    "question": "円の形をした図形を何という？",
    "answer": "円",
    "explanation": "答えは「3本」。かたちの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g1-round3-math-004",
    "grade": 1,
    "subject": "算数",
    "cat": "かたち",
    "type": "text",
    "question": "四角形の頂点はいくつ？",
    "answer": "4つ",
    "explanation": "答えは「4つ」。かたちの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g1-round3-math-005",
    "grade": 1,
    "subject": "算数",
    "cat": "かず",
    "type": "text",
    "question": "20は10がいくつ集まった数？",
    "answer": "2",
    "explanation": "答えは「10が2つ」。かずの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g1-round3-math-006",
    "grade": 1,
    "subject": "算数",
    "cat": "とけい",
    "type": "text",
    "question": "時計の長い針が12、短い針が3を指す時刻は？",
    "answer": "3時",
    "explanation": "答えは「3時」。とけいの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g1-round3-life-007",
    "grade": 1,
    "subject": "生活",
    "cat": "学校生活",
    "type": "text",
    "question": "学校で使う道具を使い終わったら、どうする？",
    "answer": "もとの場所に片付ける",
    "explanation": "答えは「もとの場所に片付ける」。学校生活の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g1-round3-life-008",
    "grade": 1,
    "subject": "生活",
    "cat": "自然と季節",
    "type": "text",
    "question": "秋に葉の色が変わり、地面に落ちる木を何という？",
    "answer": "落葉樹",
    "explanation": "答えは「落葉樹」。自然と季節の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g1-round3-life-009",
    "grade": 1,
    "subject": "生活",
    "cat": "生き物",
    "type": "text",
    "question": "生きものを観察するとき、むやみにしてはいけないことは？",
    "answer": "傷つけること",
    "explanation": "答えは「傷つけること」。生き物の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g1-round3-life-010",
    "grade": 1,
    "subject": "生活",
    "cat": "安全",
    "type": "text",
    "question": "知らない人に声をかけられたとき、どうする？",
    "answer": "近くの大人に知らせる",
    "explanation": "答えは「近くの大人に知らせる」。安全の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g2-round3-japanese-011",
    "grade": 2,
    "subject": "国語",
    "cat": "文のきまり",
    "type": "text",
    "question": "文の途中で意味の切れ目を表す「、」を何という？",
    "answer": "読点",
    "explanation": "答えは「読点」。文のきまりの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g2-round3-japanese-012",
    "grade": 2,
    "subject": "国語",
    "cat": "読む",
    "type": "text",
    "question": "物語で、出来事が起こる場所や時を何という？",
    "answer": "場面",
    "explanation": "答えは「場面」。読むの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g2-round3-math-013",
    "grade": 2,
    "subject": "算数",
    "cat": "長さ",
    "type": "text",
    "question": "1mは何cm？",
    "answer": "100cm",
    "explanation": "答えは「100cm」。長さの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g2-round3-math-014",
    "grade": 2,
    "subject": "算数",
    "cat": "かさ",
    "type": "text",
    "question": "1Lは何dL？",
    "answer": "10dL",
    "explanation": "答えは「10dL」。かさの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g2-round3-math-015",
    "grade": 2,
    "subject": "算数",
    "cat": "時刻と時間",
    "type": "text",
    "question": "午前8時から午前9時までは何時間？",
    "answer": "1時間",
    "explanation": "答えは「1時間」。時刻と時間の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g2-round3-math-016",
    "grade": 2,
    "subject": "算数",
    "cat": "図形",
    "type": "text",
    "question": "2本の直線が交わってできる角を何という？",
    "answer": "角",
    "explanation": "答えは「等しい」。図形の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g2-round3-life-017",
    "grade": 2,
    "subject": "生活",
    "cat": "町たんけん",
    "type": "text",
    "question": "町の様子を調べるとき、見つけたことを絵や言葉で記録するものは？",
    "answer": "メモ",
    "explanation": "答えは「地図やメモ」。町たんけんの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g2-round3-life-018",
    "grade": 2,
    "subject": "生活",
    "cat": "自分の成長",
    "type": "text",
    "question": "生まれたときから今までの成長を順にまとめたものを何という？",
    "answer": "成長の記録",
    "explanation": "答えは「成長の記録」。自分の成長の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g2-round3-life-019",
    "grade": 2,
    "subject": "生活",
    "cat": "生き物と植物",
    "type": "text",
    "question": "植物を育てるとき、毎日同じように確かめたいことの一つは？",
    "answer": "水やりや育ち方",
    "explanation": "答えは「水やりや育ち方」。生き物と植物の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g2-round3-life-020",
    "grade": 2,
    "subject": "生活",
    "cat": "安全",
    "type": "text",
    "question": "横断歩道のない場所で道路を横切らず、どこを渡る？",
    "answer": "横断歩道",
    "explanation": "答えは「横断歩道」。安全の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round3-japanese-021",
    "grade": 3,
    "subject": "国語",
    "cat": "ことば",
    "type": "text",
    "question": "「速く走る」の「速く」は、どんな様子を表す言葉？",
    "answer": "走る様子",
    "explanation": "答えは「走る様子」。ことばの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round3-japanese-022",
    "grade": 3,
    "subject": "国語",
    "cat": "読む",
    "type": "text",
    "question": "物語の中で、人物が話した言葉を何という？",
    "answer": "会話文",
    "explanation": "答えは「会話文」。読むの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round3-math-023",
    "grade": 3,
    "subject": "算数",
    "cat": "わり算",
    "type": "text",
    "question": "24÷6の答えは？",
    "answer": "4",
    "explanation": "答えは「4」。わり算の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round3-math-024",
    "grade": 3,
    "subject": "算数",
    "cat": "単位",
    "type": "text",
    "question": "1kmは何m？",
    "answer": "1000m",
    "explanation": "答えは「1000m」。単位の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round3-math-025",
    "grade": 3,
    "subject": "算数",
    "cat": "分数",
    "type": "text",
    "question": "1/2と同じ大きさを表す分数は？",
    "answer": "2/4",
    "explanation": "答えは「2/4」。分数の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round3-math-026",
    "grade": 3,
    "subject": "算数",
    "cat": "重さ",
    "type": "text",
    "question": "1kgは何g？",
    "answer": "1000g",
    "explanation": "答えは「1000g」。重さの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round3-science-027",
    "grade": 3,
    "subject": "理科",
    "cat": "音",
    "type": "text",
    "question": "音が出ているとき、音を出すものはどうなっている？",
    "answer": "ふるえている",
    "explanation": "答えは「ふるえている」。音の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round3-science-028",
    "grade": 3,
    "subject": "理科",
    "cat": "太陽",
    "type": "text",
    "question": "かげは、太陽の位置が変わると向きや長さがどうなる？",
    "answer": "変わる",
    "explanation": "答えは「変わる」。太陽の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round3-social-029",
    "grade": 3,
    "subject": "社会",
    "cat": "地図",
    "type": "text",
    "question": "地図の縮尺は、実際の距離を地図上でどのように表したもの？",
    "answer": "縮めた割合",
    "explanation": "答えは「縮めた割合」。地図の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round3-social-030",
    "grade": 3,
    "subject": "社会",
    "cat": "地域の安全",
    "type": "text",
    "question": "けが人や急病人を病院へ運ぶ車は？",
    "answer": "救急車",
    "explanation": "答えは「救急車」。地域の安全の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round3-english-031",
    "grade": 3,
    "subject": "英語",
    "cat": "数",
    "type": "text",
    "question": "英語で「3」は？",
    "answer": "three",
    "explanation": "答えは「three」。数の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round3-english-032",
    "grade": 3,
    "subject": "英語",
    "cat": "色",
    "type": "text",
    "question": "英語で「赤」は？",
    "answer": "red",
    "explanation": "答えは「red」。色の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round3-japanese-033",
    "grade": 4,
    "subject": "国語",
    "cat": "言葉",
    "type": "text",
    "question": "漢字の部首を調べるときに使う辞典は？",
    "answer": "漢字辞典",
    "explanation": "答えは「漢字辞典」。言葉の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round3-japanese-034",
    "grade": 4,
    "subject": "国語",
    "cat": "読む",
    "type": "text",
    "question": "文章の大事なところを短くまとめたものを何という？",
    "answer": "要約",
    "explanation": "答えは「要約」。読むの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round3-math-035",
    "grade": 4,
    "subject": "算数",
    "cat": "計算",
    "type": "text",
    "question": "0.7は0.1がいくつ分？",
    "answer": "7つ分",
    "explanation": "答えは「7つ分」。計算の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round3-math-036",
    "grade": 4,
    "subject": "算数",
    "cat": "分数",
    "type": "text",
    "question": "1/4が4つ集まるといくつ？",
    "answer": "1",
    "explanation": "答えは「1」。分数の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round3-math-037",
    "grade": 4,
    "subject": "算数",
    "cat": "角度",
    "type": "text",
    "question": "一回転した角は何度？",
    "answer": "360度",
    "explanation": "答えは「90度」。角度の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round3-math-038",
    "grade": 4,
    "subject": "算数",
    "cat": "面積",
    "type": "text",
    "question": "1平方メートルは何平方センチメートル？",
    "answer": "10000cm²",
    "explanation": "答えは「たて×横」。面積の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round3-science-039",
    "grade": 4,
    "subject": "理科",
    "cat": "電気",
    "type": "text",
    "question": "乾電池を2個、同じ向きにつないで電流を強くするつなぎ方は？",
    "answer": "直列つなぎ",
    "explanation": "答えは「直列つなぎ」。電気の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round3-science-040",
    "grade": 4,
    "subject": "理科",
    "cat": "人の体",
    "type": "text",
    "question": "食べ物をかみくだく口の中の器官は？",
    "answer": "歯",
    "explanation": "答えは「歯」。人の体の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round3-social-041",
    "grade": 4,
    "subject": "社会",
    "cat": "都道府県",
    "type": "text",
    "question": "日本のいちばん北にある都道府県は？",
    "answer": "北海道",
    "explanation": "答えは「47」。都道府県の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round3-social-042",
    "grade": 4,
    "subject": "社会",
    "cat": "地図",
    "type": "text",
    "question": "地図で、土地の高さを線で表したものを何という？",
    "answer": "等高線",
    "explanation": "答えは「等高線」。地図の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round3-english-043",
    "grade": 4,
    "subject": "英語",
    "cat": "曜日",
    "type": "text",
    "question": "英語で「月曜日」は？",
    "answer": "Monday",
    "explanation": "答えは「Monday」。曜日の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round3-japanese-044",
    "grade": 5,
    "subject": "国語",
    "cat": "言葉",
    "type": "text",
    "question": "話し手が自分の考えを伝えるとき、理由を表すためによく使う言葉は？",
    "answer": "なぜなら",
    "explanation": "答えは「なぜなら」。言葉の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round3-japanese-045",
    "grade": 5,
    "subject": "国語",
    "cat": "読む",
    "type": "text",
    "question": "説明文で、筆者が最も伝えたい考えを何という？",
    "answer": "筆者の主張",
    "explanation": "答えは「筆者の主張」。読むの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round3-math-046",
    "grade": 5,
    "subject": "算数",
    "cat": "小数",
    "type": "text",
    "question": "0.1を10倍するといくつ？",
    "answer": "1",
    "explanation": "答えは「1」。小数の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round3-math-047",
    "grade": 5,
    "subject": "算数",
    "cat": "平均",
    "type": "text",
    "question": "平均を求めるとき、合計を何で割る？",
    "answer": "個数",
    "explanation": "答えは「個数」。平均の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round3-math-048",
    "grade": 5,
    "subject": "算数",
    "cat": "体積",
    "type": "text",
    "question": "1立方センチメートルは、一辺が何cmの立方体の体積？",
    "answer": "1cm",
    "explanation": "答えは「たて×横×高さ」。体積の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round3-math-049",
    "grade": 5,
    "subject": "算数",
    "cat": "割合",
    "type": "text",
    "question": "割合を求める式は？",
    "answer": "比べられる量÷もとにする量",
    "explanation": "答えは「比べられる量÷もとにする量」。割合の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round3-science-050",
    "grade": 5,
    "subject": "理科",
    "cat": "植物",
    "type": "text",
    "question": "植物が発芽するために必要な条件の一つは？",
    "answer": "水",
    "explanation": "答えは「水」。植物の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round3-science-051",
    "grade": 5,
    "subject": "理科",
    "cat": "ものの溶け方",
    "type": "text",
    "question": "水に食塩をとかしたとき、食塩はどうなる？",
    "answer": "見えなくなり水全体に広がる",
    "explanation": "答えは「見えなくなり水全体に広がる」。ものの溶け方の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round3-social-052",
    "grade": 5,
    "subject": "社会",
    "cat": "国土",
    "type": "text",
    "question": "日本の国土を囲む海は何と呼ばれる？",
    "answer": "海洋",
    "explanation": "答えは「海洋」。国土の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round3-social-053",
    "grade": 5,
    "subject": "社会",
    "cat": "農業",
    "type": "text",
    "question": "米づくりで、田に苗を植える作業を何という？",
    "answer": "田植え",
    "explanation": "答えは「田植え」。農業の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round3-english-054",
    "grade": 5,
    "subject": "英語",
    "cat": "自己紹介",
    "type": "text",
    "question": "英語で「わたしの名前は〜です。」は？",
    "answer": "My name is ～.",
    "explanation": "答えは「My name is ～.」。自己紹介の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round3-home-055",
    "grade": 5,
    "subject": "家庭",
    "cat": "食生活",
    "type": "text",
    "question": "食品を買うとき、原材料や期限などを確かめる表示を何という？",
    "answer": "食品表示",
    "explanation": "答えは「食品表示」。食生活の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round3-japanese-056",
    "grade": 6,
    "subject": "国語",
    "cat": "言葉",
    "type": "text",
    "question": "文章から必要な部分をそのまま取り出して示すことを何という？",
    "answer": "引用",
    "explanation": "答えは「引用」。言葉の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round3-japanese-057",
    "grade": 6,
    "subject": "国語",
    "cat": "文のきまり",
    "type": "text",
    "question": "文章の終わりに、書いた人の名前や資料名などを示すことを何という？",
    "answer": "出典",
    "explanation": "答えは「出典」。文のきまりの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round3-math-058",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "text",
    "question": "分数のわり算は、わる数をどうして計算する？",
    "answer": "逆数にしてかける",
    "explanation": "答えは「逆数にしてかける」。分数の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round3-math-059",
    "grade": 6,
    "subject": "算数",
    "cat": "円の面積",
    "type": "text",
    "question": "底面が三角形の角柱を何という？",
    "answer": "三角柱",
    "explanation": "答えは「半径×半径×円周率」。円の面積の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round3-math-060",
    "grade": 6,
    "subject": "算数",
    "cat": "比",
    "type": "text",
    "question": "比を簡単にするときは、2つの数を同じ数で何する？",
    "answer": "割る",
    "explanation": "答えは「割る」。比の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round3-math-061",
    "grade": 6,
    "subject": "算数",
    "cat": "データ",
    "type": "text",
    "question": "データを小さい順に並べたとき、中央にくる値を何という？",
    "answer": "中央値",
    "explanation": "答えは「中央値」。データの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round3-science-062",
    "grade": 6,
    "subject": "理科",
    "cat": "生物と環境",
    "type": "text",
    "question": "生き物どうしが食べる・食べられる関係でつながっていることを何という？",
    "answer": "食物連鎖",
    "explanation": "答えは「食物連鎖」。生物と環境の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round3-social-063",
    "grade": 6,
    "subject": "社会",
    "cat": "歴史",
    "type": "text",
    "question": "江戸幕府を開いた人物は？",
    "answer": "徳川家康",
    "explanation": "答えは「徳川家康」。歴史の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round3-social-064",
    "grade": 6,
    "subject": "社会",
    "cat": "歴史",
    "type": "text",
    "question": "江戸を改めた新しい都の名前は？",
    "answer": "東京",
    "explanation": "答えは「明治時代」。歴史の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round3-social-065",
    "grade": 6,
    "subject": "社会",
    "cat": "政治",
    "type": "text",
    "question": "国会は、国の何をつくるところ？",
    "answer": "法律",
    "explanation": "答えは「法律」。政治の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round3-social-066",
    "grade": 6,
    "subject": "社会",
    "cat": "政治",
    "type": "text",
    "question": "日本国憲法の三つの原則の一つで、政治のあり方を国民が決めることを何という？",
    "answer": "国民主権",
    "explanation": "答えは「国民主権」。政治の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round3-english-067",
    "grade": 6,
    "subject": "英語",
    "cat": "表現",
    "type": "text",
    "question": "英語で「私は〜したいです。」は？",
    "answer": "I want to ～.",
    "explanation": "答えは「I want to ～.」。表現の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round3-home-068",
    "grade": 6,
    "subject": "家庭",
    "cat": "衣生活",
    "type": "text",
    "question": "衣服を洗濯するとき、洗い方などを確かめるために見る表示は？",
    "answer": "洗濯表示",
    "explanation": "答えは「洗濯表示」。衣生活の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round3-home-069",
    "grade": 6,
    "subject": "家庭",
    "cat": "住生活",
    "type": "text",
    "question": "地震に備えて、家具が倒れないようにすることを何という？",
    "answer": "家具の固定",
    "explanation": "答えは「家具の固定」。住生活の基礎として、くり返し確かめよう。"
  }
];
const ROUND3_SUBJECT_KEYS = { '国語':'japanese', '算数':'math', '生活':'life', '理科':'science', '社会':'social', '英語':'english', '家庭':'home' };
ROUND3_QUESTIONS.forEach((q) => {
  const key = String(q.grade) + '-' + ROUND3_SUBJECT_KEYS[q.subject];
  if (!window.QUESTION_BANK_EXTRA[key]) window.QUESTION_BANK_EXTRA[key] = [];
  window.QUESTION_BANK_EXTRA[key].push(q);
});

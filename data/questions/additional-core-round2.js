// 小学1〜6年生の基礎基本を補う追加問題・第2弾
// 発展問題や先取りではなく、各学年で身に付けたい知識・技能の確認に限定する。
window.QUESTION_BANK_EXTRA = window.QUESTION_BANK_EXTRA || {};
const ROUND2_QUESTIONS = [
  {
    "id": "g1-round2-math-001",
    "grade": 1,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "8といくつで10になる？",
    "choices": [
      "2",
      "0",
      "4",
      "1"
    ],
    "answer": "2",
    "explanation": "8と2をあわせると10になるよ。",
    "hint": "8から10までいくつかな。"
  },
  {
    "id": "g1-round2-math-002",
    "grade": 1,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "6といくつで10になる？",
    "choices": [
      "5",
      "3",
      "4",
      "6"
    ],
    "answer": "4",
    "explanation": "6と4をあわせると10になるよ。",
    "hint": "6から10までいくつかな。"
  },
  {
    "id": "g1-round2-math-003",
    "grade": 1,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "14のじゅうのくらいのかずは？",
    "choices": [
      "4",
      "11",
      "3",
      "1"
    ],
    "answer": "1",
    "explanation": "14は10が1つと1が4つ。じゅうのくらいは1だよ。",
    "hint": "ひだりのかずをみよう。"
  },
  {
    "id": "g1-round2-math-004",
    "grade": 1,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "18のいちのくらいのかずは？",
    "choices": [
      "8",
      "7",
      "6",
      "10"
    ],
    "answer": "8",
    "explanation": "18は10が1つと1が8つ。いちのくらいは8だよ。",
    "hint": "みぎのかずをみよう。"
  },
  {
    "id": "g1-round2-math-005",
    "grade": 1,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "13と17、どちらがおおきい？",
    "choices": [
      "17",
      "27",
      "12",
      "13"
    ],
    "answer": "17",
    "explanation": "17は13よりあとのかずでおおきいよ。",
    "hint": "いちのくらいをくらべよう。"
  },
  {
    "id": "g1-round2-math-006",
    "grade": 1,
    "subject": "算数",
    "cat": "ひきざん",
    "type": "choice",
    "question": "13－6は いくつ？",
    "choices": [
      "10",
      "5",
      "4",
      "7"
    ],
    "answer": "7",
    "explanation": "13から3をひくと10。さらに3をひくと7だよ。",
    "hint": "まず13から3をひいて10にしよう。"
  },
  {
    "id": "g1-round2-math-007",
    "grade": 1,
    "subject": "算数",
    "cat": "ひきざん",
    "type": "choice",
    "question": "15－6は いくつ？",
    "choices": [
      "6",
      "9",
      "19",
      "12"
    ],
    "answer": "9",
    "explanation": "15から5をひくと10。さらに1をひくと9だよ。",
    "hint": "まず15から5をひいて10にしよう。"
  },
  {
    "id": "g1-round2-math-008",
    "grade": 1,
    "subject": "算数",
    "cat": "ひきざん",
    "type": "choice",
    "question": "16－8は いくつ？",
    "choices": [
      "24",
      "8",
      "5",
      "18"
    ],
    "answer": "8",
    "explanation": "16から6をひくと10。さらに2をひくと8だよ。",
    "hint": "まず16から6をひいて10にしよう。"
  },
  {
    "id": "g1-round2-life-001",
    "grade": 1,
    "subject": "生活",
    "cat": "あんぜん",
    "type": "choice",
    "question": "みちを わたる しろい しまもようの ばしょは どれ？",
    "choices": [
      "しゃどう",
      "おうだんほどう",
      "せんろ",
      "こうてい"
    ],
    "answer": "おうだんほどう",
    "explanation": "おうだんほどうを わたると、くるまの ひとにも わかりやすいよ。",
    "hint": "しろい しまもようを さがそう。"
  },
  {
    "id": "g1-round2-life-002",
    "grade": 1,
    "subject": "生活",
    "cat": "あんぜん",
    "type": "choice",
    "question": "しんごうが あおでも、わたる まえに たしかめるのは どれ？",
    "choices": [
      "そらの いろ",
      "くつの いろ",
      "みぎと ひだりに くるまが こないか",
      "かばんの おもさ"
    ],
    "answer": "みぎと ひだりに くるまが こないか",
    "explanation": "あおでも くるまが くることが あるので、りょうがわを みよう。",
    "hint": "くるまが こないか みよう。"
  },
  {
    "id": "g1-round2-life-003",
    "grade": 1,
    "subject": "生活",
    "cat": "あんぜん",
    "type": "choice",
    "question": "かじや じこを みたら、おとなに つたえるのは どれ？",
    "choices": [
      "すきな たべもの",
      "くつの サイズ",
      "きのうの ゆめ",
      "ばしょと ようす"
    ],
    "answer": "ばしょと ようす",
    "explanation": "ばしょと ようすを つたえると、おとなが すぐに たすけに いけるよ。",
    "hint": "どこで なにが あったか つたえよう。"
  },
  {
    "id": "g1-round2-life-004",
    "grade": 1,
    "subject": "生活",
    "cat": "いきもの",
    "type": "choice",
    "question": "しょくぶつに みずを あげるとき、どこに かける？",
    "choices": [
      "つち",
      "はなだけ",
      "はだけ",
      "そら"
    ],
    "answer": "つち",
    "explanation": "つちに かけると、ねが みずを すえるよ。",
    "hint": "じめんの ところに かけよう。"
  },
  {
    "id": "g1-round2-life-005",
    "grade": 1,
    "subject": "生活",
    "cat": "いきもの",
    "type": "choice",
    "question": "いきものを みおわったら、どうする？",
    "choices": [
      "すてる",
      "もとの ばしょに かえす",
      "みずに いれたままに する",
      "いえに もってかえる"
    ],
    "answer": "もとの ばしょに かえす",
    "explanation": "もとの ばしょに かえすと、いきものが あんしんして くらせるよ。",
    "hint": "みつけた ところへ もどそう。"
  },
  {
    "id": "g1-round2-life-006",
    "grade": 1,
    "subject": "生活",
    "cat": "きせつ",
    "type": "choice",
    "question": "さくらの はなが おわった あと、きに ふえるものは どれ？",
    "choices": [
      "ゆき",
      "どんぐり",
      "はっぱ",
      "せみ"
    ],
    "answer": "はっぱ",
    "explanation": "はなが おわると、さくらの きに みどりの はが ふえるよ。",
    "hint": "みどりいろの ぶぶんだよ。"
  },
  {
    "id": "g2-round2-japanese-001",
    "grade": 2,
    "subject": "国語",
    "cat": "ぶん",
    "type": "choice",
    "question": "「たのしかったね！」の おわりの しるしは？",
    "choices": [
      "？",
      "。",
      "、",
      "！"
    ],
    "answer": "！",
    "explanation": "おどろきや よろこびの ときは「！」を つかうよ。",
    "hint": "げんきな こえの かんじが する しるしだよ。"
  },
  {
    "id": "g2-round2-japanese-002",
    "grade": 2,
    "subject": "国語",
    "cat": "ことば",
    "type": "choice",
    "question": "「おおきな いぬが はしる。」いぬの ようすを いう ことばは？",
    "choices": [
      "はしる",
      "げんきな",
      "おおきな",
      "いぬ"
    ],
    "answer": "おおきな",
    "explanation": "いぬの すがたを いっているのは「おおきな」だよ。",
    "hint": "いぬが どんな すがたかを みよう。"
  },
  {
    "id": "g2-round2-japanese-003",
    "grade": 2,
    "subject": "国語",
    "cat": "はんたいのことば",
    "type": "choice",
    "question": "「ちいさい」の はんたいの ことばは？",
    "choices": [
      "おそい",
      "かるい",
      "ほそい",
      "おおきい"
    ],
    "answer": "おおきい",
    "explanation": "ちいさいの はんたいは「おおきい」だよ。",
    "hint": "ものの おおきさを くらべてみよう。"
  },
  {
    "id": "g2-round2-japanese-004",
    "grade": 2,
    "subject": "国語",
    "cat": "はんたいのことば",
    "type": "choice",
    "question": "「はやい」の はんたいの ことばは？",
    "choices": [
      "ほそい",
      "おおい",
      "おそい",
      "かなしい"
    ],
    "answer": "おそい",
    "explanation": "はやいの はんたいは「おそい」だよ。",
    "hint": "はやさの はんたいだよ。"
  },
  {
    "id": "g2-round2-math-001",
    "grade": 2,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "10が 10こ あつまると いくつ？",
    "choices": [
      "200",
      "50",
      "100",
      "110"
    ],
    "answer": "100",
    "explanation": "10が 10こで 100に なるよ。",
    "hint": "10ずつ かぞえよう。"
  },
  {
    "id": "g2-round2-math-002",
    "grade": 2,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "46 ＋ 28 は いくつ？",
    "choices": [
      "64",
      "74",
      "84",
      "47"
    ],
    "answer": "74",
    "explanation": "1の くらいは 6＋8＝14で、1 くりあがるよ。こたえは 74だよ。",
    "hint": "28を わけて、46に たしてみよう。"
  },
  {
    "id": "g2-round2-math-003",
    "grade": 2,
    "subject": "算数",
    "cat": "ひきざん",
    "type": "choice",
    "question": "83 － 27 は いくつ？",
    "choices": [
      "56",
      "66",
      "46",
      "65"
    ],
    "answer": "56",
    "explanation": "1の くらいが ひけないので、10を かりて ひくよ。こたえは 56だよ。",
    "hint": "83から 27を ひくよ。くらいに きをつけよう。"
  },
  {
    "id": "g2-round2-math-004",
    "grade": 2,
    "subject": "算数",
    "cat": "けいさん",
    "type": "choice",
    "question": "□ ＋ 35 ＝ 70。□に はいる かずは？",
    "choices": [
      "45",
      "25",
      "105",
      "35"
    ],
    "answer": "35",
    "explanation": "70から 35を ひくと 35だよ。",
    "hint": "70－35を かんがえよう。"
  },
  {
    "id": "g2-round2-math-005",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "6 × 8 は いくつ？",
    "choices": [
      "42",
      "54",
      "48",
      "40"
    ],
    "answer": "48",
    "explanation": "6の だんの 8ばんめは 48だよ。",
    "hint": "6の だんで かんがえよう。"
  },
  {
    "id": "g2-round2-math-006",
    "grade": 2,
    "subject": "算数",
    "cat": "ながさ",
    "type": "choice",
    "question": "2mは なんcm？",
    "choices": [
      "200cm",
      "2000cm",
      "120cm",
      "20cm"
    ],
    "answer": "200cm",
    "explanation": "1mが 100cmだから、2mは 200cmだよ。",
    "hint": "100cmが 2こ あるよ。"
  },
  {
    "id": "g2-round2-math-007",
    "grade": 2,
    "subject": "算数",
    "cat": "とけい",
    "type": "choice",
    "question": "ごぜん10じから ごぜん11じ30ぷんまでは、なんじかん なんぷん？",
    "choices": [
      "2じかん30ぷん",
      "30ぷん",
      "1じかん30ぷん",
      "1じかん"
    ],
    "answer": "1じかん30ぷん",
    "explanation": "10じから 11じまで 1じかん、そこから 30ぷんだよ。",
    "hint": "11じまでと、その あとに わけよう。"
  },
  {
    "id": "g2-round2-math-008",
    "grade": 2,
    "subject": "算数",
    "cat": "かたち",
    "type": "choice",
    "question": "ちょっかくは、どんな かど？",
    "choices": [
      "とがった かど",
      "ノートの かどの ような かど",
      "まるい かど",
      "へんな かど"
    ],
    "answer": "ノートの かどの ような かど",
    "explanation": "ちょっかくは、ノートや まどの かどの ような かどだよ。",
    "hint": "きょうしつの まどを みよう。"
  },
  {
    "id": "g2-round2-life-001",
    "grade": 2,
    "subject": "生活",
    "cat": "まちたんけん",
    "type": "choice",
    "question": "まちの みちや たてものの ばしょが わかる ものは？",
    "choices": [
      "メモ",
      "てがみ",
      "しゃしん",
      "ちず"
    ],
    "answer": "ちず",
    "explanation": "ちずを みると ばしょが わかるよ。",
    "hint": "みちが かいてある ものだよ。"
  },
  {
    "id": "g2-round2-life-002",
    "grade": 2,
    "subject": "生活",
    "cat": "まちたんけん",
    "type": "choice",
    "question": "まちの ひとの はなしを きくとき どうする？",
    "choices": [
      "さいごまで きく",
      "とちゅうで あるきだす",
      "おおきな こえを だす",
      "よそを みる"
    ],
    "answer": "さいごまで きく",
    "explanation": "さいごまで きくと よく わかるよ。",
    "hint": "はなしが おわるまで きこう。"
  },
  {
    "id": "g2-round2-life-003",
    "grade": 2,
    "subject": "生活",
    "cat": "いきもの",
    "type": "choice",
    "question": "いきものを かうとき えさと いっしょに よういする ものは？",
    "choices": [
      "はさみ",
      "すみか",
      "くつ",
      "ほん"
    ],
    "answer": "すみか",
    "explanation": "すみかが あると いきものが あんしんして くらせるよ。",
    "hint": "ねたり かくれたり する ばしょだよ。"
  },
  {
    "id": "g2-round2-life-004",
    "grade": 2,
    "subject": "生活",
    "cat": "きせつ",
    "type": "choice",
    "question": "なつの あつい ひに そとで あそぶとき する ことは？",
    "choices": [
      "あつい コートを きる",
      "まどを しめる",
      "みずを のむ",
      "ふとんに はいる"
    ],
    "answer": "みずを のむ",
    "explanation": "みずを のむと からだが らくに なるよ。",
    "hint": "のどが かわく まえに のもう。"
  },
  {
    "id": "g2-round2-life-005",
    "grade": 2,
    "subject": "生活",
    "cat": "じぶんのせいちょう",
    "type": "choice",
    "question": "むかしの さくひんと いまの さくひんを みると わかる ことは？",
    "choices": [
      "あしたの てんき",
      "まちの みち",
      "きせつの なまえ",
      "じょうずに なった こと"
    ],
    "answer": "じょうずに なった こと",
    "explanation": "くらべると じょうずに なった ことが わかるよ。",
    "hint": "むかしの えと いまの えを みよう。"
  },
  {
    "id": "g3-round2-japanese-001",
    "grade": 3,
    "subject": "国語",
    "cat": "文のきまり",
    "type": "text",
    "question": "文の中で「だれが・何が」にあたる部分を何という？",
    "answer": "主語",
    "explanation": "答えは「主語」。文のきまりの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round2-japanese-002",
    "grade": 3,
    "subject": "国語",
    "cat": "文のきまり",
    "type": "text",
    "question": "文の中で「どうする・どんなだ」にあたる部分を何という？",
    "answer": "述語",
    "explanation": "答えは「述語」。文のきまりの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round2-japanese-003",
    "grade": 3,
    "subject": "国語",
    "cat": "言葉",
    "type": "text",
    "question": "国語辞典で言葉を調べるとき、ふつう何の順に探す？",
    "answer": "五十音順",
    "explanation": "答えは「五十音順」。言葉の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round2-japanese-004",
    "grade": 3,
    "subject": "国語",
    "cat": "書く",
    "type": "text",
    "question": "段落のはじめは、行の最初をどうして書き始める？",
    "answer": "一字下げる",
    "explanation": "答えは「一字下げる」。書くの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round2-math-001",
    "grade": 3,
    "subject": "算数",
    "cat": "小数",
    "type": "text",
    "question": "0.1を6こ集めた数は？",
    "answer": "0.6",
    "explanation": "答えは「0.6」。小数の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round2-math-002",
    "grade": 3,
    "subject": "算数",
    "cat": "小数",
    "type": "text",
    "question": "1.3は1と0.1が何こ分を合わせた数？",
    "answer": "3",
    "explanation": "答えは「3」。小数の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round2-math-003",
    "grade": 3,
    "subject": "算数",
    "cat": "分数",
    "type": "text",
    "question": "1/4を3こ集めた分数は？",
    "answer": "3/4",
    "explanation": "答えは「3/4」。分数の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round2-math-004",
    "grade": 3,
    "subject": "算数",
    "cat": "分数",
    "type": "text",
    "question": "1/5と3/5では、どちらが大きい？",
    "answer": "3/5",
    "explanation": "答えは「3/5」。分数の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round2-math-005",
    "grade": 3,
    "subject": "算数",
    "cat": "計算",
    "type": "text",
    "question": "63÷7は？",
    "answer": "9",
    "explanation": "答えは「9」。計算の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round2-math-006",
    "grade": 3,
    "subject": "算数",
    "cat": "計算",
    "type": "text",
    "question": "あまりのあるわり算で、わる数が6のとき、あまりとしてありえる数は？",
    "answer": "1、2、3、4、5",
    "explanation": "答えは「1、2、3、4、5」。計算の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round2-math-007",
    "grade": 3,
    "subject": "算数",
    "cat": "重さ",
    "type": "text",
    "question": "2kgは何g？",
    "answer": "2000",
    "explanation": "答えは「2000」。重さの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round2-science-001",
    "grade": 3,
    "subject": "理科",
    "cat": "音",
    "type": "text",
    "question": "音が出ているとき、音を出すものはどのようになっている？",
    "answer": "ふるえている",
    "explanation": "答えは「ふるえている」。音の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round2-science-002",
    "grade": 3,
    "subject": "理科",
    "cat": "磁石",
    "type": "text",
    "question": "磁石につく金属の一つは？",
    "answer": "鉄",
    "explanation": "答えは「鉄」。磁石の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round2-science-003",
    "grade": 3,
    "subject": "理科",
    "cat": "磁石",
    "type": "text",
    "question": "磁石の二つの極を何という？",
    "answer": "N極とS極",
    "explanation": "答えは「N極とS極」。磁石の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round2-science-004",
    "grade": 3,
    "subject": "理科",
    "cat": "電気",
    "type": "text",
    "question": "豆電球を光らせるには、電池と導線で何をつくる？",
    "answer": "回路",
    "explanation": "答えは「回路」。電気の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round2-science-005",
    "grade": 3,
    "subject": "理科",
    "cat": "植物",
    "type": "text",
    "question": "植物のからだで、花がさいたあとにできるものは？",
    "answer": "実や種子",
    "explanation": "答えは「実や種子」。植物の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round2-science-006",
    "grade": 3,
    "subject": "理科",
    "cat": "昆虫",
    "type": "text",
    "question": "昆虫のからだは、頭・むね・何に分かれる？",
    "answer": "はら",
    "explanation": "答えは「はら」。昆虫の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round2-social-001",
    "grade": 3,
    "subject": "社会",
    "cat": "地図",
    "type": "text",
    "question": "地図で、北を上にしたとき、右の方位は？",
    "answer": "東",
    "explanation": "答えは「東」。地図の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round2-social-002",
    "grade": 3,
    "subject": "社会",
    "cat": "地図",
    "type": "text",
    "question": "地図で、土地の高さや土地の使われ方を表す記号は？",
    "answer": "地図記号",
    "explanation": "答えは「地図記号」。地図の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round2-social-003",
    "grade": 3,
    "subject": "社会",
    "cat": "地域の安全",
    "type": "text",
    "question": "火事が起きたとき、消火や救助をするところは？",
    "answer": "消防署",
    "explanation": "答えは「消防署」。地域の安全の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round2-social-004",
    "grade": 3,
    "subject": "社会",
    "cat": "地域の安全",
    "type": "text",
    "question": "火事のとき、消防署から出動する車は？",
    "answer": "消防車",
    "explanation": "答えは「消防車」。地域の安全の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round2-social-005",
    "grade": 3,
    "subject": "社会",
    "cat": "地域のくらし",
    "type": "text",
    "question": "地域の人々が利用する、郵便物を扱う施設は？",
    "answer": "郵便局",
    "explanation": "答えは「郵便局」。地域のくらしの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round2-social-006",
    "grade": 3,
    "subject": "社会",
    "cat": "地域のくらし",
    "type": "text",
    "question": "地域の人々が健康を守るために利用する施設の一つは？",
    "answer": "病院",
    "explanation": "答えは「病院」。地域のくらしの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round2-english-001",
    "grade": 3,
    "subject": "英語",
    "cat": "あいさつ",
    "type": "text",
    "question": "朝に会った人にする英語のあいさつは？",
    "answer": "Good morning.",
    "explanation": "答えは「Good morning.」。あいさつの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round2-english-002",
    "grade": 3,
    "subject": "英語",
    "cat": "あいさつ",
    "type": "text",
    "question": "「元気ですか。」を英語で言うと？",
    "answer": "How are you?",
    "explanation": "答えは「How are you?」。あいさつの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round2-english-003",
    "grade": 3,
    "subject": "英語",
    "cat": "あいさつ",
    "type": "text",
    "question": "「ありがとう。」を英語で言うと？",
    "answer": "Thank you.",
    "explanation": "答えは「Thank you.」。あいさつの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round2-english-004",
    "grade": 3,
    "subject": "英語",
    "cat": "あいさつ",
    "type": "text",
    "question": "別れるときに使う「さようなら」を英語で言うと？",
    "answer": "Goodbye.",
    "explanation": "答えは「Goodbye.」。あいさつの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round2-japanese-001",
    "grade": 4,
    "subject": "国語",
    "cat": "言葉",
    "type": "text",
    "question": "言葉の意味や使い方を調べるときに使うものは？",
    "answer": "国語辞典",
    "explanation": "答えは「国語辞典」。言葉の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round2-japanese-002",
    "grade": 4,
    "subject": "国語",
    "cat": "文のきまり",
    "type": "text",
    "question": "文と文をつなぎ、前後の関係を表す言葉を何という？",
    "answer": "接続語",
    "explanation": "答えは「接続語」。文のきまりの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round2-japanese-003",
    "grade": 4,
    "subject": "国語",
    "cat": "読む",
    "type": "text",
    "question": "文章の中で、段落ごとの中心となる内容を何という？",
    "answer": "中心となる文",
    "explanation": "答えは「中心となる文」。読むの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round2-math-001",
    "grade": 4,
    "subject": "算数",
    "cat": "数のしくみ",
    "type": "text",
    "question": "1億は1000万が何こ集まった数？",
    "answer": "10",
    "explanation": "答えは「10」。数のしくみの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round2-math-002",
    "grade": 4,
    "subject": "算数",
    "cat": "計算",
    "type": "text",
    "question": "3.6×10は？",
    "answer": "36",
    "explanation": "答えは「36」。計算の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round2-math-003",
    "grade": 4,
    "subject": "算数",
    "cat": "計算",
    "type": "text",
    "question": "4.8÷10は？",
    "answer": "0.48",
    "explanation": "答えは「0.48」。計算の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round2-math-004",
    "grade": 4,
    "subject": "算数",
    "cat": "角度",
    "type": "text",
    "question": "直角2つ分の角は何度？",
    "answer": "180度",
    "explanation": "答えは「180度」。角度の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round2-math-005",
    "grade": 4,
    "subject": "算数",
    "cat": "面積",
    "type": "text",
    "question": "一辺が1cmの正方形の面積は何cm²？",
    "answer": "1cm²",
    "explanation": "答えは「1cm²」。面積の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round2-math-006",
    "grade": 4,
    "subject": "算数",
    "cat": "図形",
    "type": "text",
    "question": "正方形は、辺の長さと角の大きさがそれぞれどうなっている？",
    "answer": "4つの辺の長さが等しく、4つの角がすべて直角",
    "explanation": "正方形は、4つの辺の長さが等しく、4つの角がすべて直角だよ。"
  },
  {
    "id": "g4-round2-science-001",
    "grade": 4,
    "subject": "理科",
    "cat": "空気と水",
    "type": "text",
    "question": "空気は温められると、体積がどうなる？",
    "answer": "大きくなる",
    "explanation": "答えは「大きくなる」。空気と水の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round2-science-002",
    "grade": 4,
    "subject": "理科",
    "cat": "空気と水",
    "type": "text",
    "question": "水は冷やされて0℃より低くなると、何になる？",
    "answer": "氷",
    "explanation": "答えは「氷」。空気と水の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round2-science-003",
    "grade": 4,
    "subject": "理科",
    "cat": "水のすがた",
    "type": "text",
    "question": "水が水蒸気に変わることを何という？",
    "answer": "蒸発",
    "explanation": "答えは「蒸発」。水のすがたの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round2-science-004",
    "grade": 4,
    "subject": "理科",
    "cat": "水のすがた",
    "type": "text",
    "question": "水蒸気が冷やされると、何に戻る？",
    "answer": "水",
    "explanation": "答えは「水」。水のすがたの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round2-science-005",
    "grade": 4,
    "subject": "理科",
    "cat": "星",
    "type": "text",
    "question": "星の明るさや色は、星によって同じ？ちがう？",
    "answer": "ちがう",
    "explanation": "答えは「ちがう」。星の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round2-social-001",
    "grade": 4,
    "subject": "社会",
    "cat": "水のゆくえ",
    "type": "text",
    "question": "川などから水を取り入れて、浄水場へ送ることを何という？",
    "answer": "取水",
    "explanation": "答えは「取水」。水のゆくえの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round2-social-002",
    "grade": 4,
    "subject": "社会",
    "cat": "水のゆくえ",
    "type": "text",
    "question": "家庭や学校で使った水を集めて処理場へ送るしくみは？",
    "answer": "下水道",
    "explanation": "答えは「下水道」。水のゆくえの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round2-social-003",
    "grade": 4,
    "subject": "社会",
    "cat": "ごみの処理",
    "type": "text",
    "question": "ごみを燃やして量を減らす施設は？",
    "answer": "清掃工場",
    "explanation": "答えは「清掃工場」。ごみの処理の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round2-social-004",
    "grade": 4,
    "subject": "社会",
    "cat": "水のゆくえ",
    "type": "text",
    "question": "使った水をきれいにして川や海へ戻す施設は？",
    "answer": "下水処理場",
    "explanation": "答えは「下水処理場」。水のゆくえの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round2-social-005",
    "grade": 4,
    "subject": "社会",
    "cat": "ごみの処理",
    "type": "text",
    "question": "使い終わったものを資源としてもう一度使うことを何という？",
    "answer": "再利用",
    "explanation": "答えは「再利用」。ごみの処理の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round2-english-001",
    "grade": 4,
    "subject": "英語",
    "cat": "あいさつ",
    "type": "text",
    "question": "「こんにちは。」を英語で言うと？",
    "answer": "Hello.",
    "explanation": "答えは「Hello.」。あいさつの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round2-english-002",
    "grade": 4,
    "subject": "英語",
    "cat": "気持ち",
    "type": "text",
    "question": "「うれしい」を英語で言うと？",
    "answer": "happy",
    "explanation": "答えは「happy」。気持ちの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round2-english-003",
    "grade": 4,
    "subject": "英語",
    "cat": "あいさつ",
    "type": "text",
    "question": "「どういたしまして。」を英語で言うと？",
    "answer": "You’re welcome.",
    "explanation": "答えは「You’re welcome.」。お礼を言われたときの返事として使うよ。"
  },
  {
    "id": "g5-round2-japanese-001",
    "grade": 5,
    "subject": "国語",
    "cat": "読む",
    "type": "text",
    "question": "文章の中で、事実と意見を見分けるとき、筆者の考えを表す部分は？",
    "answer": "意見",
    "explanation": "答えは「意見」。読むの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round2-japanese-002",
    "grade": 5,
    "subject": "国語",
    "cat": "言葉",
    "type": "text",
    "question": "同じ意味の言葉を別の言葉で言い表すことを何という？",
    "answer": "言い換え",
    "explanation": "答えは「言い換え」。言葉の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round2-japanese-003",
    "grade": 5,
    "subject": "国語",
    "cat": "言葉",
    "type": "text",
    "question": "文章や話の中で、最も伝えたい大切な内容を何という？",
    "answer": "要旨",
    "explanation": "答えは「要旨」。言葉の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round2-japanese-004",
    "grade": 5,
    "subject": "国語",
    "cat": "書く",
    "type": "text",
    "question": "調べたことを文章にまとめるとき、情報の出どころとして示すものは？",
    "answer": "出典",
    "explanation": "答えは「出典」。書くの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round2-math-001",
    "grade": 5,
    "subject": "算数",
    "cat": "小数",
    "type": "text",
    "question": "3.4×10は？",
    "answer": "34",
    "explanation": "答えは「34」。小数の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round2-math-002",
    "grade": 5,
    "subject": "算数",
    "cat": "小数",
    "type": "text",
    "question": "3.4×100は？",
    "answer": "340",
    "explanation": "答えは「340」。小数の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round2-math-003",
    "grade": 5,
    "subject": "算数",
    "cat": "小数",
    "type": "text",
    "question": "56.8÷10は？",
    "answer": "5.68",
    "explanation": "答えは「5.68」。小数の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round2-math-004",
    "grade": 5,
    "subject": "算数",
    "cat": "割合",
    "type": "text",
    "question": "百分率で50%を小数で表すと？",
    "answer": "0.5",
    "explanation": "答えは「0.5」。割合の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round2-math-005",
    "grade": 5,
    "subject": "算数",
    "cat": "平均",
    "type": "text",
    "question": "4、6、8の平均は？",
    "answer": "6",
    "explanation": "答えは「6」。平均の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round2-math-006",
    "grade": 5,
    "subject": "算数",
    "cat": "単位量",
    "type": "text",
    "question": "1mあたり80円のリボンを5m買うと、代金はいくら？",
    "answer": "400円",
    "explanation": "答えは「400円」。単位量の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round2-science-001",
    "grade": 5,
    "subject": "理科",
    "cat": "もののとけ方",
    "type": "text",
    "question": "食塩が水にとけた液を何という？",
    "answer": "食塩水",
    "explanation": "答えは「食塩水」。もののとけ方の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round2-science-002",
    "grade": 5,
    "subject": "理科",
    "cat": "もののとけ方",
    "type": "text",
    "question": "水にとけて見えなくなった食塩は、なくなったといえる？",
    "answer": "いえない",
    "explanation": "答えは「いえない」。もののとけ方の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round2-science-003",
    "grade": 5,
    "subject": "理科",
    "cat": "もののとけ方",
    "type": "text",
    "question": "水の温度を上げると、とける食塩の量は大きく変わる？",
    "answer": "あまり変わらない",
    "explanation": "食塩は、水の温度を上げてもとける量があまり変わらないよ。砂糖など、物質によって変わり方はちがうよ。"
  },
  {
    "id": "g5-round2-science-004",
    "grade": 5,
    "subject": "理科",
    "cat": "ふりこ",
    "type": "text",
    "question": "ふりこの1往復にかかる時間を何という？",
    "answer": "周期",
    "explanation": "答えは「周期」。ふりこの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round2-science-005",
    "grade": 5,
    "subject": "理科",
    "cat": "電磁石",
    "type": "text",
    "question": "電磁石の磁力を強くする方法の一つは？",
    "answer": "コイルの巻き数を増やす",
    "explanation": "答えは「コイルの巻き数を増やす」。電磁石の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round2-science-006",
    "grade": 5,
    "subject": "理科",
    "cat": "電磁石",
    "type": "text",
    "question": "コイルに流れる電流の向きを反対にすると、電磁石の極はどうなる？",
    "answer": "N極とS極が入れかわる",
    "explanation": "答えは「N極とS極が入れかわる」。電磁石の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round2-social-001",
    "grade": 5,
    "subject": "社会",
    "cat": "農業",
    "type": "text",
    "question": "米を育てる農業を何という？",
    "answer": "稲作",
    "explanation": "答えは「稲作」。農業の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round2-social-002",
    "grade": 5,
    "subject": "社会",
    "cat": "水産業",
    "type": "text",
    "question": "魚や貝などをとる仕事を何という？",
    "answer": "漁業",
    "explanation": "答えは「漁業」。水産業の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round2-social-003",
    "grade": 5,
    "subject": "社会",
    "cat": "水産業",
    "type": "text",
    "question": "魚や貝をとるために使う船を何という？",
    "answer": "漁船",
    "explanation": "答えは「漁船」。水産業の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round2-social-004",
    "grade": 5,
    "subject": "社会",
    "cat": "工業",
    "type": "text",
    "question": "工場が多く集まっている地域を何という？",
    "answer": "工業地帯・工業地域",
    "explanation": "答えは「工業地帯・工業地域」。工業の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round2-social-005",
    "grade": 5,
    "subject": "社会",
    "cat": "情報",
    "type": "text",
    "question": "情報を集めたり伝えたりするために使うものの一つは？",
    "answer": "メディア",
    "explanation": "答えは「メディア」。情報の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round2-social-006",
    "grade": 5,
    "subject": "社会",
    "cat": "農業",
    "type": "text",
    "question": "農作物を育てるために、田や畑に水を送る施設は？",
    "answer": "用水路",
    "explanation": "答えは「用水路」。農業の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round2-english-001",
    "grade": 5,
    "subject": "英語",
    "cat": "あいさつ",
    "type": "text",
    "question": "「私は〜が好きです。」を英語で言うと？",
    "answer": "I like ... .",
    "explanation": "答えは「I like ... .」。あいさつの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round2-english-002",
    "grade": 5,
    "subject": "英語",
    "cat": "教科",
    "type": "text",
    "question": "英語で「算数」は？",
    "answer": "math",
    "explanation": "答えは「math」。教科の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round2-english-003",
    "grade": 5,
    "subject": "英語",
    "cat": "できること",
    "type": "text",
    "question": "「私は泳ぐことができます。」を英語で言うと？",
    "answer": "I can swim.",
    "explanation": "答えは「I can swim.」。できることの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round2-english-004",
    "grade": 5,
    "subject": "英語",
    "cat": "日常生活",
    "type": "text",
    "question": "「私は朝7時に起きます。」のように、毎日の習慣を伝えるときの文の例は？",
    "answer": "I get up at seven.",
    "explanation": "答えは「I get up at seven.」。日常生活の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round2-home-001",
    "grade": 5,
    "subject": "家庭",
    "cat": "食生活",
    "type": "text",
    "question": "ご飯・パンなどに多く含まれ、体を動かすエネルギーになる栄養素は？",
    "answer": "炭水化物",
    "explanation": "答えは「炭水化物」。食生活の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round2-home-002",
    "grade": 5,
    "subject": "家庭",
    "cat": "食生活",
    "type": "text",
    "question": "肉・魚・卵・大豆などに多く含まれ、体をつくるもとになる栄養素は？",
    "answer": "たんぱく質",
    "explanation": "答えは「たんぱく質」。食生活の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round2-home-003",
    "grade": 5,
    "subject": "家庭",
    "cat": "衣生活",
    "type": "text",
    "question": "衣服についた汚れを落とすために行うことは？",
    "answer": "洗たく",
    "explanation": "答えは「洗たく」。衣生活の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round2-home-004",
    "grade": 5,
    "subject": "家庭",
    "cat": "住生活",
    "type": "text",
    "question": "部屋の空気を入れかえることを何という？",
    "answer": "換気",
    "explanation": "答えは「換気」。住生活の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round2-home-005",
    "grade": 5,
    "subject": "家庭",
    "cat": "家庭生活",
    "type": "text",
    "question": "家族の一員として、家庭の仕事を分担することは大切？",
    "answer": "大切",
    "explanation": "答えは「大切」。家庭生活の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-japanese-001",
    "grade": 6,
    "subject": "国語",
    "cat": "読む",
    "type": "text",
    "question": "筆者の考えと、それを支える理由や事例を結び付けるとき、理由や事例を何という？",
    "answer": "根拠",
    "explanation": "答えは「根拠」。読むの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-japanese-002",
    "grade": 6,
    "subject": "国語",
    "cat": "言葉",
    "type": "text",
    "question": "相手や場面に応じて、言葉づかいを選ぶことを何という？",
    "answer": "敬語の使い分け",
    "explanation": "答えは「敬語の使い分け」。言葉の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-japanese-003",
    "grade": 6,
    "subject": "国語",
    "cat": "書く",
    "type": "text",
    "question": "引用した文章と自分の文章を区別するために付ける記号は？",
    "answer": "かぎかっこ",
    "explanation": "答えは「かぎかっこ」。書くの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-japanese-004",
    "grade": 6,
    "subject": "国語",
    "cat": "読む",
    "type": "text",
    "question": "複数の資料を比べるとき、共通するところと異なるところを何という？",
    "answer": "共通点と相違点",
    "explanation": "答えは「共通点と相違点」。読むの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-math-001",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "text",
    "question": "2/3＋1/6は？",
    "answer": "5/6",
    "explanation": "答えは「5/6」。分数の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-math-002",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "text",
    "question": "3/4－1/2は？",
    "answer": "1/4",
    "explanation": "答えは「1/4」。分数の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-math-003",
    "grade": 6,
    "subject": "算数",
    "cat": "比",
    "type": "text",
    "question": "比2:3の前の数が10になるように表すと？",
    "answer": "10:15",
    "explanation": "答えは「10:15」。比の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-math-004",
    "grade": 6,
    "subject": "算数",
    "cat": "比例",
    "type": "text",
    "question": "比例の式 y＝5x で、x＝4 のとき y はいくつ？",
    "answer": "20",
    "explanation": "答えは「20」。比例の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-math-005",
    "grade": 6,
    "subject": "算数",
    "cat": "対称",
    "type": "text",
    "question": "線対称な図形で、対称の軸は対応する2点を結ぶ線分をどのように分ける？",
    "answer": "垂直に二等分する",
    "explanation": "答えは「垂直に二等分する」。対称の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-math-006",
    "grade": 6,
    "subject": "算数",
    "cat": "データ",
    "type": "text",
    "question": "度数分布表の各階級の度数をすべて足すと、何と等しくなる？",
    "answer": "データの個数",
    "explanation": "答えは「データの個数」。データの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-science-003",
    "grade": 6,
    "subject": "理科",
    "cat": "水溶液",
    "type": "text",
    "question": "赤色リトマス紙を青色に変える水溶液の性質は？",
    "answer": "アルカリ性",
    "explanation": "答えは「アルカリ性」。水溶液の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-social-001",
    "grade": 6,
    "subject": "社会",
    "cat": "歴史",
    "type": "text",
    "question": "奈良時代に聖武天皇が建立を命じた大仏がある寺は？",
    "answer": "東大寺",
    "explanation": "答えは「東大寺」。歴史の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-social-002",
    "grade": 6,
    "subject": "社会",
    "cat": "歴史",
    "type": "text",
    "question": "平安時代に『源氏物語』を書いた人物は？",
    "answer": "紫式部",
    "explanation": "答えは「紫式部」。歴史の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-social-003",
    "grade": 6,
    "subject": "社会",
    "cat": "歴史",
    "type": "text",
    "question": "平安時代に『枕草子』を書いた人物は？",
    "answer": "清少納言",
    "explanation": "答えは「清少納言」。歴史の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-social-004",
    "grade": 6,
    "subject": "社会",
    "cat": "歴史",
    "type": "text",
    "question": "鎌倉幕府で、御成敗式目を定めた人物は？",
    "answer": "北条泰時",
    "explanation": "答えは「北条泰時」。歴史の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-social-005",
    "grade": 6,
    "subject": "社会",
    "cat": "歴史",
    "type": "text",
    "question": "室町時代に金閣を建てた将軍は？",
    "answer": "足利義満",
    "explanation": "答えは「足利義満」。歴史の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-social-006",
    "grade": 6,
    "subject": "社会",
    "cat": "歴史",
    "type": "text",
    "question": "明治政府が全国に学校を広めるために出した制度は？",
    "answer": "学制",
    "explanation": "答えは「学制」。歴史の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-social-007",
    "grade": 6,
    "subject": "社会",
    "cat": "歴史",
    "type": "text",
    "question": "明治政府が土地にかかる税を現金で納めるようにした改革は？",
    "answer": "地租改正",
    "explanation": "答えは「地租改正」。歴史の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-english-001",
    "grade": 6,
    "subject": "英語",
    "cat": "過去のこと",
    "type": "text",
    "question": "「私は昨日、サッカーをしました。」を英語で言うと？",
    "answer": "I played soccer yesterday.",
    "explanation": "答えは「I played soccer yesterday.」。過去のことの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-english-002",
    "grade": 6,
    "subject": "英語",
    "cat": "将来の夢",
    "type": "text",
    "question": "「私は先生になりたいです。」を英語で言うと？",
    "answer": "I want to be a teacher.",
    "explanation": "答えは「I want to be a teacher.」。将来の夢の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-english-003",
    "grade": 6,
    "subject": "英語",
    "cat": "思い出",
    "type": "text",
    "question": "「私の一番の思い出は修学旅行でした。」を英語で言うと？",
    "answer": "My best memory was the school trip.",
    "explanation": "答えは「My best memory was the school trip.」。思い出の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-english-004",
    "grade": 6,
    "subject": "英語",
    "cat": "町の紹介",
    "type": "text",
    "question": "「ここは私の町です。」を英語で言うと？",
    "answer": "This is my town.",
    "explanation": "答えは「This is my town.」。町の紹介の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-home-001",
    "grade": 6,
    "subject": "家庭",
    "cat": "食生活",
    "type": "text",
    "question": "主食・主菜・副菜をそろえると、栄養のバランスはどうなる？",
    "answer": "整いやすくなる",
    "explanation": "答えは「整いやすくなる」。食生活の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-home-002",
    "grade": 6,
    "subject": "家庭",
    "cat": "食生活",
    "type": "text",
    "question": "食品を買うとき、原材料や期限などを確かめる表示は？",
    "answer": "食品表示",
    "explanation": "答えは「食品表示」。食生活の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-home-003",
    "grade": 6,
    "subject": "家庭",
    "cat": "衣生活",
    "type": "text",
    "question": "衣服の洗たく表示を確認するのはなぜ？",
    "answer": "適切な洗い方を知るため",
    "explanation": "答えは「適切な洗い方を知るため」。衣生活の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-home-004",
    "grade": 6,
    "subject": "家庭",
    "cat": "住生活",
    "type": "text",
    "question": "部屋を安全で快適に保つため、床や机の上をどうする？",
    "answer": "整理整とんする",
    "explanation": "答えは「整理整とんする」。住生活の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-home-005",
    "grade": 6,
    "subject": "家庭",
    "cat": "消費生活",
    "type": "text",
    "question": "買い物をするとき、必要かどうかや予算を考えて選ぶことは大切？",
    "answer": "大切",
    "explanation": "答えは「大切」。消費生活の基礎として、くり返し確かめよう。"
  }
];
ROUND2_QUESTIONS.forEach((question) => {
  const key = question.grade + '-' + ({'国語':'japanese','算数':'math','生活':'life','理科':'science','社会':'social','英語':'english','家庭':'home'}[question.subject]);
  window.QUESTION_BANK_EXTRA[key] = window.QUESTION_BANK_EXTRA[key] || [];
  window.QUESTION_BANK_EXTRA[key].push(question);
});

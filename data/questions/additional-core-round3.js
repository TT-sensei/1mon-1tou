// 小学1〜6年生の基礎基本を補う追加問題・第3弾
// 発展・先取りではなく、各学年の基礎的な知識・技能の確認に限定する。
window.QUESTION_BANK_EXTRA = window.QUESTION_BANK_EXTRA || {};
const ROUND3_QUESTIONS = [
  {
    "id": "g1-round3-japanese-001",
    "grade": 1,
    "subject": "国語",
    "cat": "ひらがな",
    "type": "choice",
    "question": "つぎの うち、ひらがなは どれ？",
    "choices": [
      "ア",
      "1",
      "○",
      "あ"
    ],
    "answer": "あ",
    "explanation": "「あ」は ひらがなだよ。「ア」は かたかなだよ。",
    "hint": "まるい かたちの もじを さがそう。"
  },
  {
    "id": "g1-round3-japanese-002",
    "grade": 1,
    "subject": "国語",
    "cat": "ことば",
    "type": "choice",
    "question": "「いぬが はしる。」で、どうするを あらわす ことばは？",
    "choices": [
      "はしる",
      "いぬ",
      "が",
      "いぬが"
    ],
    "answer": "はしる",
    "explanation": "「はしる」が どうするを あらわすよ。",
    "hint": "いぬが なにを するか みよう。"
  },
  {
    "id": "g1-round3-math-003",
    "grade": 1,
    "subject": "算数",
    "cat": "かたち",
    "type": "choice",
    "question": "○のかたちをなんという？",
    "choices": [
      "まる",
      "ほん",
      "はこ",
      "さんかく"
    ],
    "answer": "まる",
    "explanation": "○はまるというかたちだよ。",
    "hint": "かどがないかたちだよ。"
  },
  {
    "id": "g1-round3-math-004",
    "grade": 1,
    "subject": "算数",
    "cat": "かたち",
    "type": "choice",
    "question": "まるのかどはいくつ？",
    "choices": [
      "2つ",
      "4つ",
      "0つ",
      "3つ"
    ],
    "answer": "0つ",
    "explanation": "まるにはかどがないので0つだよ。",
    "hint": "かどをさがしてみよう。"
  },
  {
    "id": "g1-round3-math-005",
    "grade": 1,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "30は10がいくつあつまったかず？",
    "choices": [
      "2",
      "4",
      "3",
      "13"
    ],
    "answer": "3",
    "explanation": "10が3つで30になるよ。",
    "hint": "10、20、30とかぞえよう。"
  },
  {
    "id": "g1-round3-math-006",
    "grade": 1,
    "subject": "算数",
    "cat": "とけい",
    "type": "choice",
    "question": "みじかいはりが12、ながいはりが12。なんじ？",
    "choices": [
      "12じはん",
      "12じ",
      "6じ",
      "1じ"
    ],
    "answer": "12じ",
    "explanation": "ながいはりもみじかいはりも12。12じだよ。",
    "hint": "りょうほうのはりをみよう。"
  },
  {
    "id": "g1-round3-life-007",
    "grade": 1,
    "subject": "生活",
    "cat": "がっこうとまち",
    "type": "choice",
    "question": "ボールを つかった あとは、どうする？",
    "choices": [
      "そのまま おいておく",
      "かくす",
      "もって かえる",
      "もとの ばしょに かたづける"
    ],
    "answer": "もとの ばしょに かたづける",
    "explanation": "かたづけておくと、つぎに つかう ひとが すぐに みつけられるよ。",
    "hint": "つぎの ひとの ことを かんがえよう。"
  },
  {
    "id": "g1-round3-life-008",
    "grade": 1,
    "subject": "生活",
    "cat": "きせつ",
    "type": "choice",
    "question": "あきに さく コスモスの はなの いろは どれ？",
    "choices": [
      "ピンクや しろ",
      "くろ",
      "あおだけ",
      "みどりだけ"
    ],
    "answer": "ピンクや しろ",
    "explanation": "コスモスは あきに ピンクや しろの はなが さくよ。",
    "hint": "あきの はなばたけで みる はなだよ。"
  },
  {
    "id": "g1-round3-life-009",
    "grade": 1,
    "subject": "生活",
    "cat": "いきもの",
    "type": "choice",
    "question": "いきものを みるとき、してはいけないのは どれ？",
    "choices": [
      "そっと みる",
      "きずつける",
      "はなれて みる",
      "えに かく"
    ],
    "answer": "きずつける",
    "explanation": "いきものを きずつけると、いたい おもいを させてしまうよ。",
    "hint": "やさしく みる ほうを えらぼう。"
  },
  {
    "id": "g1-round3-life-010",
    "grade": 1,
    "subject": "生活",
    "cat": "あんぜん",
    "type": "choice",
    "question": "しらない ひとが こわいと おもったら、だれに しらせる？",
    "choices": [
      "しらない ひと",
      "ともだちだけ",
      "ちかくのおとな",
      "だれにも しらせない"
    ],
    "answer": "ちかくのおとな",
    "explanation": "ちかくのおとなに しらせると、たすけてもらえるよ。",
    "hint": "せんせいや おみせの ひとに いおう。"
  },
  {
    "id": "g2-round3-japanese-011",
    "grade": 2,
    "subject": "国語",
    "cat": "ぶん",
    "type": "choice",
    "question": "「あした、こうえんへ いく。」で「、」は どこに ある？",
    "choices": [
      "ぶんの はじめ",
      "ぶんの おわり",
      "ぶんの とちゅう",
      "ことばの うえ"
    ],
    "answer": "ぶんの とちゅう",
    "explanation": "「、」は ぶんの とちゅうで きるときに つかうよ。",
    "hint": "ぶんを よんで しるしの ばしょを みよう。"
  },
  {
    "id": "g2-round3-japanese-012",
    "grade": 2,
    "subject": "国語",
    "cat": "よみとり",
    "type": "choice",
    "question": "「ゆきの ひ、ぼくは そとで あそんだ。」いつ あそんだ？",
    "choices": [
      "はれの ひ",
      "ゆきの ひ",
      "かぜの ひ",
      "あめの ひ"
    ],
    "answer": "ゆきの ひ",
    "explanation": "ぶんの はじめに「ゆきの ひ」と あるよ。",
    "hint": "ぶんの はじめを よんでみよう。"
  },
  {
    "id": "g2-round3-math-013",
    "grade": 2,
    "subject": "算数",
    "cat": "ながさ",
    "type": "choice",
    "question": "1mは なんcm？",
    "choices": [
      "10cm",
      "100cm",
      "50cm",
      "1000cm"
    ],
    "answer": "100cm",
    "explanation": "1mは 100cmと おなじ ながさだよ。",
    "hint": "ものさしの 100cmを おもいだそう。"
  },
  {
    "id": "g2-round3-math-014",
    "grade": 2,
    "subject": "算数",
    "cat": "かさ",
    "type": "choice",
    "question": "1Lは なんdL？",
    "choices": [
      "10dL",
      "100dL",
      "5dL",
      "2dL"
    ],
    "answer": "10dL",
    "explanation": "1Lは 10dLと おなじ かさだよ。",
    "hint": "1dLが なんこで 1Lか おもいだそう。"
  },
  {
    "id": "g2-round3-math-015",
    "grade": 2,
    "subject": "算数",
    "cat": "とけい",
    "type": "choice",
    "question": "ごぜん8じから ごぜん9じまでは、なんじかん？",
    "choices": [
      "1じかん",
      "2じかん",
      "30ぷん",
      "3じかん"
    ],
    "answer": "1じかん",
    "explanation": "8じから 9じまで、みじかい はりが 1つ すすむよ。",
    "hint": "みじかい はりの うごきを みよう。"
  },
  {
    "id": "g2-round3-math-016",
    "grade": 2,
    "subject": "算数",
    "cat": "かたち",
    "type": "choice",
    "question": "へんが 3ほんの かたちは どれ？",
    "choices": [
      "しかくけい",
      "ちょうほうけい",
      "せいほうけい",
      "さんかくけい"
    ],
    "answer": "さんかくけい",
    "explanation": "へんが 3ほんの かたちは さんかくけいだよ。",
    "hint": "へんの かずで かんがえよう。"
  },
  {
    "id": "g2-round3-life-017",
    "grade": 2,
    "subject": "生活",
    "cat": "まちたんけん",
    "type": "choice",
    "question": "まちたんけんで みつけた ことを かく ものは？",
    "choices": [
      "メモ",
      "ちず",
      "てがみ",
      "きっぷ"
    ],
    "answer": "メモ",
    "explanation": "メモに かくと あとで つたえられるよ。",
    "hint": "そのばで かく ものだよ。"
  },
  {
    "id": "g2-round3-life-018",
    "grade": 2,
    "subject": "生活",
    "cat": "じぶんのせいちょう",
    "type": "choice",
    "question": "ちいさい ときからの しゃしんを ならべると わかる ことは？",
    "choices": [
      "まちの ようす",
      "おおきく なった ようす",
      "やさいの そだち",
      "あしたの よてい"
    ],
    "answer": "おおきく なった ようす",
    "explanation": "しゃしんを ならべると おおきく なった ことが わかるよ。",
    "hint": "ちいさい ときの しゃしんを みよう。"
  },
  {
    "id": "g2-round3-life-019",
    "grade": 2,
    "subject": "生活",
    "cat": "しょくぶつ",
    "type": "choice",
    "question": "やさいを そだてるとき まいにち たしかめる ことは？",
    "choices": [
      "そらの いろ",
      "ともだちの くつ",
      "つちが かわいて いないか",
      "きょうしつの とけい"
    ],
    "answer": "つちが かわいて いないか",
    "explanation": "つちを たしかめると みずやりの ひが わかるよ。",
    "hint": "つちを さわって みよう。"
  },
  {
    "id": "g2-round3-life-020",
    "grade": 2,
    "subject": "生活",
    "cat": "あんぜん",
    "type": "choice",
    "question": "みちを わたるとき とおる ばしょは？",
    "choices": [
      "みちの まんなか",
      "くるまの うしろ",
      "こうえんの なか",
      "おうだんほどう"
    ],
    "answer": "おうだんほどう",
    "explanation": "おうだんほどうを わたると あんぜんだよ。",
    "hint": "しろい せんが ある ばしょだよ。"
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
    "explanation": "答えは「360度」。角度の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round3-math-038",
    "grade": 4,
    "subject": "算数",
    "cat": "面積",
    "type": "text",
    "question": "1平方メートルは何平方センチメートル？",
    "answer": "10000cm²",
    "explanation": "答えは「10000cm²」。面積の基礎として、くり返し確かめよう。"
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
    "explanation": "答えは「北海道」。都道府県の基礎として、くり返し確かめよう。"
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
    "question": "体積が1立方センチメートル（1cm³）の立方体は、一辺が何cm？",
    "answer": "1cm",
    "explanation": "一辺が1cmの立方体の体積が1cm³だよ。"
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
    "cat": "立体",
    "type": "text",
    "question": "底面が三角形の角柱を何という？",
    "answer": "三角柱",
    "explanation": "答えは「三角柱」。立体の基礎として、くり返し確かめよう。"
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
    "explanation": "答えは「東京」。歴史の基礎として、くり返し確かめよう。"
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

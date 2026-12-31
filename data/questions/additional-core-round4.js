// 小学1〜6年生の基礎基本を補う追加問題・第4弾
// 発展・先取りではなく、各学年の基礎的な知識・技能の確認に限定する。
window.QUESTION_BANK_EXTRA = window.QUESTION_BANK_EXTRA || {};
const ROUND4_QUESTIONS = [
  {
    "id": "g1-round4-japanese-001",
    "grade": 1,
    "subject": "国語",
    "cat": "ことば",
    "type": "choice",
    "question": "「りんご」は どんな もの？",
    "choices": [
      "いろ",
      "たべもの",
      "どうぶつ",
      "のりもの"
    ],
    "answer": "たべもの",
    "explanation": "りんごは たべるものだよ。",
    "hint": "あまくて たべられるよ。"
  },
  {
    "id": "g1-round4-japanese-002",
    "grade": 1,
    "subject": "国語",
    "cat": "ことば",
    "type": "choice",
    "question": "「あかい はな」の「あかい」は なにを あらわす？",
    "choices": [
      "あじ",
      "おおきさ",
      "いろ",
      "おと"
    ],
    "answer": "いろ",
    "explanation": "「あかい」は はなの いろを あらわすよ。",
    "hint": "めで みえる ようすだよ。"
  },
  {
    "id": "g1-round4-math-003",
    "grade": 1,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "8＋6は いくつ？",
    "choices": [
      "14",
      "16",
      "17",
      "24"
    ],
    "answer": "14",
    "explanation": "8に2をたすと10。のこりの4をたすと14だよ。",
    "hint": "8にいくつたすと10になるかな。"
  },
  {
    "id": "g1-round4-math-004",
    "grade": 1,
    "subject": "算数",
    "cat": "ひきざん",
    "type": "choice",
    "question": "14－7は いくつ？",
    "choices": [
      "5",
      "10",
      "4",
      "7"
    ],
    "answer": "7",
    "explanation": "14から4をひくと10。さらに3をひくと7だよ。",
    "hint": "まず14から4をひいて10にしよう。"
  },
  {
    "id": "g1-round4-math-005",
    "grade": 1,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "10より1おおきいかずは？",
    "choices": [
      "8",
      "11",
      "20",
      "14"
    ],
    "answer": "11",
    "explanation": "10のつぎのかずは11だよ。",
    "hint": "10から1つすすもう。"
  },
  {
    "id": "g1-round4-math-006",
    "grade": 1,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "じゅうのくらいが2、いちのくらいが7のかずは？",
    "choices": [
      "72",
      "27",
      "17",
      "24"
    ],
    "answer": "27",
    "explanation": "10が2つと1が7つで27だよ。",
    "hint": "じゅうのくらいからかんがえよう。"
  },
  {
    "id": "g1-round4-life-007",
    "grade": 1,
    "subject": "生活",
    "cat": "きせつ",
    "type": "choice",
    "question": "はるに なく うぐいすの こえは どれ？",
    "choices": [
      "ワンワン",
      "ニャーニャー",
      "モーモー",
      "ホーホケキョ"
    ],
    "answer": "ホーホケキョ",
    "explanation": "うぐいすは はるに 「ホーホケキョ」と なくよ。",
    "hint": "はるの とりの こえだよ。"
  },
  {
    "id": "g1-round4-life-008",
    "grade": 1,
    "subject": "生活",
    "cat": "あんぜん",
    "type": "choice",
    "question": "ほどうが ある みちでは、どこを あるく？",
    "choices": [
      "ほどう",
      "しゃどう",
      "みちの まんなか",
      "せんろ"
    ],
    "answer": "ほどう",
    "explanation": "ほどうは ひとが あるくための ところだよ。",
    "hint": "くるまの とおらない ところだよ。"
  },
  {
    "id": "g1-round4-life-009",
    "grade": 1,
    "subject": "生活",
    "cat": "いきもの",
    "type": "choice",
    "question": "あさがおの めが でるのに ひつようなのは どれ？",
    "choices": [
      "はな",
      "みず",
      "はっぱ",
      "ゆき"
    ],
    "answer": "みず",
    "explanation": "たねは みずを もらうと めを だしやすく なるよ。",
    "hint": "つちを しめらせるものだよ。"
  },
  {
    "id": "g1-round4-life-010",
    "grade": 1,
    "subject": "生活",
    "cat": "がっこうとまち",
    "type": "choice",
    "question": "ともだちの ものを かりるとき、まず どうする？",
    "choices": [
      "だまって とる",
      "かくす",
      "かしてと ことわる",
      "なげる"
    ],
    "answer": "かしてと ことわる",
    "explanation": "ことわってから かりると、ともだちも あんしんするよ。",
    "hint": "あいてに きいてから つかおう。"
  },
  {
    "id": "g2-round4-japanese-011",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「森」は「木」が いくつ あつまった かたち？",
    "choices": [
      "3つ",
      "4つ",
      "5つ",
      "2つ"
    ],
    "answer": "3つ",
    "explanation": "「もり」は きが 3つ あつまった かたちだよ。",
    "hint": "かたちを よく みて かぞえよう。"
  },
  {
    "id": "g2-round4-japanese-012",
    "grade": 2,
    "subject": "国語",
    "cat": "ぶん",
    "type": "choice",
    "question": "「ぼくは がっこうへ いく」の おわりに つける しるしは？",
    "choices": [
      "。",
      "？",
      "、",
      "！"
    ],
    "answer": "。",
    "explanation": "ぶんの おわりには「。」を つけるよ。",
    "hint": "ぶんが おわるときの しるしだよ。"
  },
  {
    "id": "g2-round4-math-013",
    "grade": 2,
    "subject": "算数",
    "cat": "かけざん",
    "type": "choice",
    "question": "9 × 4 の こたえは？",
    "choices": [
      "27",
      "45",
      "36",
      "32"
    ],
    "answer": "36",
    "explanation": "9を 4かい たすと 36に なるよ。",
    "hint": "くくの ひょうを おもいだそう。"
  },
  {
    "id": "g2-round4-math-014",
    "grade": 2,
    "subject": "算数",
    "cat": "かけざん",
    "type": "choice",
    "question": "7 × 8 の こたえは？",
    "choices": [
      "49",
      "56",
      "63",
      "48"
    ],
    "answer": "56",
    "explanation": "7の だんの 8ばんめは 56だよ。",
    "hint": "7の だんで かんがえよう。"
  },
  {
    "id": "g2-round4-math-015",
    "grade": 2,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "300は、10が なんこ あつまった かず？",
    "choices": [
      "30こ",
      "3こ",
      "13こ",
      "100こ"
    ],
    "answer": "30こ",
    "explanation": "10が 30こ あつまると 300に なるよ。",
    "hint": "10が 10こで 100だよ。"
  },
  {
    "id": "g2-round4-math-016",
    "grade": 2,
    "subject": "算数",
    "cat": "かたち",
    "type": "choice",
    "question": "さんかくけいの ちょうてんは なんこ？",
    "choices": [
      "2こ",
      "5こ",
      "6こ",
      "3こ"
    ],
    "answer": "3こ",
    "explanation": "さんかくけいには、へんが であう ちょうてんが 3こ あるよ。",
    "hint": "とがった ところを かぞえよう。"
  },
  {
    "id": "g2-round4-life-017",
    "grade": 2,
    "subject": "生活",
    "cat": "まちたんけん",
    "type": "choice",
    "question": "まちの ひとに しつもんして はなしを きく ことは？",
    "choices": [
      "インタビュー",
      "メモ",
      "ちず",
      "あいさつだけ"
    ],
    "answer": "インタビュー",
    "explanation": "しつもんして きくのが インタビューだよ。",
    "hint": "おみせの ひとに きく ことだよ。"
  },
  {
    "id": "g2-round4-life-018",
    "grade": 2,
    "subject": "生活",
    "cat": "きせつ",
    "type": "choice",
    "question": "ふゆに そらから ふる しろい ものは？",
    "choices": [
      "あめ",
      "ゆき",
      "はなびら",
      "おちば"
    ],
    "answer": "ゆき",
    "explanation": "ゆきは ふゆに ふる しろい ものだよ。",
    "hint": "つめたくて とける ものだよ。"
  },
  {
    "id": "g2-round4-life-019",
    "grade": 2,
    "subject": "生活",
    "cat": "いきもの",
    "type": "choice",
    "question": "むしを みた あとは どうする？",
    "choices": [
      "いえに もって かえる",
      "みちに おく",
      "みつけた ばしょに かえす",
      "みずに いれる"
    ],
    "answer": "みつけた ばしょに かえす",
    "explanation": "みつけた ばしょに かえすと むしが くらせるよ。",
    "hint": "もとの ばしょに もどそう。"
  },
  {
    "id": "g2-round4-life-020",
    "grade": 2,
    "subject": "生活",
    "cat": "あんぜん",
    "type": "choice",
    "question": "ひの ちかくで こどもだけで しては いけない ことは？",
    "choices": [
      "てを あらう こと",
      "ほんを よむ こと",
      "うたを うたう こと",
      "ひを つかう こと"
    ],
    "answer": "ひを つかう こと",
    "explanation": "ひは あぶないので おとなと いっしょに つかおう。",
    "hint": "やけどに きをつけよう。"
  },
  {
    "id": "g3-round4-japanese-021",
    "grade": 3,
    "subject": "国語",
    "cat": "漢字",
    "type": "text",
    "question": "「去年」の読み方は？",
    "answer": "きょねん",
    "explanation": "答えは「きょねん」。漢字の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round4-japanese-022",
    "grade": 3,
    "subject": "国語",
    "cat": "言葉",
    "type": "text",
    "question": "「大きい」の反対の意味に近い言葉は？",
    "answer": "小さい",
    "explanation": "答えは「小さい」。言葉の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round4-math-023",
    "grade": 3,
    "subject": "算数",
    "cat": "かけ算",
    "type": "text",
    "question": "12×3の答えは？",
    "answer": "36",
    "explanation": "答えは「36」。かけ算の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round4-math-024",
    "grade": 3,
    "subject": "算数",
    "cat": "わり算",
    "type": "text",
    "question": "35÷5の答えは？",
    "answer": "7",
    "explanation": "答えは「7」。わり算の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round4-math-025",
    "grade": 3,
    "subject": "算数",
    "cat": "時刻と時間",
    "type": "text",
    "question": "午前9時15分から午前10時までは何分？",
    "answer": "45分",
    "explanation": "答えは「45分」。時刻と時間の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round4-math-026",
    "grade": 3,
    "subject": "算数",
    "cat": "図形",
    "type": "text",
    "question": "正方形の4つの角は、すべて何度？",
    "answer": "90度",
    "explanation": "答えは「90度」。図形の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round4-science-027",
    "grade": 3,
    "subject": "理科",
    "cat": "植物",
    "type": "text",
    "question": "植物のからだで、水を取り入れる部分は？",
    "answer": "根",
    "explanation": "答えは「根」。植物の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round4-science-028",
    "grade": 3,
    "subject": "理科",
    "cat": "昆虫",
    "type": "text",
    "question": "昆虫のあしは何本？",
    "answer": "6本",
    "explanation": "答えは「6本」。昆虫の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round4-social-029",
    "grade": 3,
    "subject": "社会",
    "cat": "地図",
    "type": "text",
    "question": "地図記号で、学校を表す記号は？",
    "answer": "文",
    "explanation": "答えは「文」。地図の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round4-social-030",
    "grade": 3,
    "subject": "社会",
    "cat": "地域",
    "type": "text",
    "question": "消防署で働く人たちが行う仕事の一つは？",
    "answer": "火事を消す",
    "explanation": "答えは「火事を消す」。地域の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round4-english-031",
    "grade": 3,
    "subject": "英語",
    "cat": "あいさつ",
    "type": "text",
    "question": "英語で「おはよう」は？",
    "answer": "Good morning.",
    "explanation": "答えは「Good morning.」。あいさつの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round4-english-032",
    "grade": 3,
    "subject": "英語",
    "cat": "数",
    "type": "text",
    "question": "英語で「5」は？",
    "answer": "five",
    "explanation": "答えは「five」。数の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round4-japanese-033",
    "grade": 4,
    "subject": "国語",
    "cat": "漢字",
    "type": "text",
    "question": "「季節」の読み方は？",
    "answer": "きせつ",
    "explanation": "答えは「きせつ」。漢字の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round4-japanese-034",
    "grade": 4,
    "subject": "国語",
    "cat": "言葉",
    "type": "text",
    "question": "「しかし」は、前の内容と反対の内容をつなぐときに使う言葉？",
    "answer": "接続語",
    "explanation": "答えは「接続語」。言葉の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round4-math-035",
    "grade": 4,
    "subject": "算数",
    "cat": "計算",
    "type": "text",
    "question": "36÷4の答えは？",
    "answer": "9",
    "explanation": "答えは「9」。計算の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round4-math-036",
    "grade": 4,
    "subject": "算数",
    "cat": "小数",
    "type": "text",
    "question": "0.3＋0.5の答えは？",
    "answer": "0.8",
    "explanation": "答えは「0.8」。小数の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round4-math-037",
    "grade": 4,
    "subject": "算数",
    "cat": "角度",
    "type": "text",
    "question": "半回転した角は何度？",
    "answer": "180度",
    "explanation": "答えは「180度」。角度の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round4-math-038",
    "grade": 4,
    "subject": "算数",
    "cat": "単位",
    "type": "text",
    "question": "1Lは何mL？",
    "answer": "1000mL",
    "explanation": "答えは「1000mL」。単位の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round4-science-039",
    "grade": 4,
    "subject": "理科",
    "cat": "天気",
    "type": "text",
    "question": "冷たいコップの外側につく水滴は、空気中の何が冷えてできた？",
    "answer": "水蒸気",
    "explanation": "答えは「水蒸気」。水蒸気が冷えて水滴になるよ。"
  },
  {
    "id": "g4-round4-science-040",
    "grade": 4,
    "subject": "理科",
    "cat": "電気",
    "type": "text",
    "question": "乾電池の＋極と－極をつなぐ導線の輪を何という？",
    "answer": "回路",
    "explanation": "答えは「回路」。電気の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round4-social-041",
    "grade": 4,
    "subject": "社会",
    "cat": "都道府県",
    "type": "text",
    "question": "日本でいちばん面積が小さい都道府県は？",
    "answer": "香川県",
    "explanation": "答えは「香川県」。都道府県の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round4-social-042",
    "grade": 4,
    "subject": "社会",
    "cat": "くらし",
    "type": "text",
    "question": "火事のときに電話する番号は？",
    "answer": "119",
    "explanation": "答えは「119」。くらしの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round4-english-043",
    "grade": 4,
    "subject": "英語",
    "cat": "あいさつ",
    "type": "text",
    "question": "英語で「ありがとう」は？",
    "answer": "Thank you.",
    "explanation": "答えは「Thank you.」。あいさつの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round4-japanese-044",
    "grade": 5,
    "subject": "国語",
    "cat": "漢字",
    "type": "text",
    "question": "「輸送」の読み方は？",
    "answer": "ゆそう",
    "explanation": "答えは「ゆそう」。漢字の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round4-japanese-045",
    "grade": 5,
    "subject": "国語",
    "cat": "言葉",
    "type": "text",
    "question": "「たとえば」は、具体例を示すときに使う言葉？",
    "answer": "例を示す言葉",
    "explanation": "答えは「例を示す言葉」。言葉の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round4-math-046",
    "grade": 5,
    "subject": "算数",
    "cat": "小数",
    "type": "text",
    "question": "2.4×10の答えは？",
    "answer": "24",
    "explanation": "答えは「24」。小数の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round4-math-047",
    "grade": 5,
    "subject": "算数",
    "cat": "分数",
    "type": "text",
    "question": "3/5は、1/5がいくつ分？",
    "answer": "3つ分",
    "explanation": "答えは「3つ分」。分数の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round4-math-048",
    "grade": 5,
    "subject": "算数",
    "cat": "単位",
    "type": "text",
    "question": "1haは何m²？",
    "answer": "10000m²",
    "explanation": "答えは「10000m²」。単位の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round4-math-049",
    "grade": 5,
    "subject": "算数",
    "cat": "図形",
    "type": "text",
    "question": "平行四辺形の高さは、底辺に対してどのようになっている？",
    "answer": "垂直",
    "explanation": "平行四辺形の高さは、底辺に垂直な長さだよ。"
  },
  {
    "id": "g5-round4-science-050",
    "grade": 5,
    "subject": "理科",
    "cat": "天気",
    "type": "text",
    "question": "雲の量が少なく、空がよく晴れている天気を何という？",
    "answer": "晴れ",
    "explanation": "答えは「晴れ」。天気の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round4-science-051",
    "grade": 5,
    "subject": "理科",
    "cat": "植物",
    "type": "text",
    "question": "花粉をつくる花の部分は？",
    "answer": "おしべ",
    "explanation": "答えは「おしべ」。植物の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round4-social-052",
    "grade": 5,
    "subject": "社会",
    "cat": "国土",
    "type": "text",
    "question": "日本の領土のうち、最も北に位置する島は？",
    "answer": "択捉島",
    "explanation": "日本の領土のうち、最も北に位置する島は択捉島だよ。"
  },
  {
    "id": "g5-round4-social-053",
    "grade": 5,
    "subject": "社会",
    "cat": "工業",
    "type": "text",
    "question": "工場で製品をつくる産業を何という？",
    "answer": "工業",
    "explanation": "答えは「工業」。工業の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round4-english-054",
    "grade": 5,
    "subject": "英語",
    "cat": "曜日",
    "type": "text",
    "question": "英語で「日曜日」は？",
    "answer": "Sunday",
    "explanation": "答えは「Sunday」。曜日の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g5-round4-home-055",
    "grade": 5,
    "subject": "家庭",
    "cat": "食生活",
    "type": "text",
    "question": "食事の前に、衛生のためにすることは？",
    "answer": "手を洗う",
    "explanation": "答えは「手を洗う」。食生活の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round4-japanese-056",
    "grade": 6,
    "subject": "国語",
    "cat": "漢字",
    "type": "text",
    "question": "「憲法」の読み方は？",
    "answer": "けんぽう",
    "explanation": "答えは「けんぽう」。漢字の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round4-japanese-057",
    "grade": 6,
    "subject": "国語",
    "cat": "読む",
    "type": "text",
    "question": "説明文で、筆者の考えを支える具体的な事実や例を何という？",
    "answer": "根拠",
    "explanation": "答えは「根拠」。読むの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round4-math-058",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "text",
    "question": "2/3＋1/3の答えは？",
    "answer": "1",
    "explanation": "答えは「1」。分数の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round4-math-059",
    "grade": 6,
    "subject": "算数",
    "cat": "比例",
    "type": "text",
    "question": "比例の関係では、xが2倍になるとyは何倍になる？",
    "answer": "2倍",
    "explanation": "答えは「2倍」。比例の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round4-math-060",
    "grade": 6,
    "subject": "算数",
    "cat": "図形",
    "type": "text",
    "question": "円の直径は、半径の何倍？",
    "answer": "2倍",
    "explanation": "答えは「2倍」。図形の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round4-math-061",
    "grade": 6,
    "subject": "算数",
    "cat": "体積",
    "type": "text",
    "question": "一辺が1cmの立方体の体積は何cm³？",
    "answer": "1cm³",
    "explanation": "答えは「1cm³」。体積の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round4-science-062",
    "grade": 6,
    "subject": "理科",
    "cat": "生物と環境",
    "type": "text",
    "question": "人や動物が呼吸で取り入れる気体は？",
    "answer": "酸素",
    "explanation": "答えは「酸素」。生物と環境の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round4-social-063",
    "grade": 6,
    "subject": "社会",
    "cat": "歴史",
    "type": "text",
    "question": "大化の改新が始まったころの中心人物の一人は？",
    "answer": "中大兄皇子",
    "explanation": "答えは「中大兄皇子」。歴史の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round4-social-064",
    "grade": 6,
    "subject": "社会",
    "cat": "歴史",
    "type": "text",
    "question": "江戸時代に鎖国政策のもとで、オランダや中国との貿易が行われた場所は？",
    "answer": "長崎",
    "explanation": "答えは「長崎」。歴史の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round4-social-065",
    "grade": 6,
    "subject": "社会",
    "cat": "政治",
    "type": "text",
    "question": "国会を構成する二つの議院は？",
    "answer": "衆議院と参議院",
    "explanation": "答えは「衆議院と参議院」。政治の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round4-social-066",
    "grade": 6,
    "subject": "社会",
    "cat": "歴史",
    "type": "text",
    "question": "日本で最初の内閣総理大臣は？",
    "answer": "伊藤博文",
    "explanation": "答えは「伊藤博文」。歴史の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round4-english-067",
    "grade": 6,
    "subject": "英語",
    "cat": "表現",
    "type": "text",
    "question": "英語で「私は〜が好きです。」は？",
    "answer": "I like ～.",
    "explanation": "答えは「I like ～.」。表現の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round4-home-068",
    "grade": 6,
    "subject": "家庭",
    "cat": "食生活",
    "type": "text",
    "question": "たんぱく質・脂質・炭水化物・無機質・ビタミンをまとめて何という？",
    "answer": "五大栄養素",
    "explanation": "答えは「五大栄養素」。家庭の基礎として、くり返し確かめよう。"
  }
];
const ROUND4_SUBJECT_KEYS = {"国語":"japanese","算数":"math","生活":"life","理科":"science","社会":"social","英語":"english","家庭":"home"};
ROUND4_QUESTIONS.forEach((q) => {
  const key = String(q.grade) + '-' + ROUND4_SUBJECT_KEYS[q.subject];
  if (!window.QUESTION_BANK_EXTRA[key]) window.QUESTION_BANK_EXTRA[key] = [];
  window.QUESTION_BANK_EXTRA[key].push(q);
});

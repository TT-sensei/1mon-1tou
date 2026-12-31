// 小学1〜6年生の基礎基本を補う追加問題・第6弾
// 国語は追加対象から外し、算数・生活・理科・社会・英語・家庭科を補う。
window.QUESTION_BANK_EXTRA = window.QUESTION_BANK_EXTRA || {};
const ROUND6_QUESTIONS = [
  {
    "id": "g1-round6-math-001",
    "grade": 1,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "8＋7は いくつ？",
    "choices": [
      "16",
      "17",
      "15",
      "14"
    ],
    "answer": "15",
    "explanation": "8に2をたすと10。のこりの5をたすと15だよ。",
    "hint": "8にいくつたすと10になるかな。"
  },
  {
    "id": "g1-round6-math-002",
    "grade": 1,
    "subject": "算数",
    "cat": "ひきざん",
    "type": "choice",
    "question": "13－4は いくつ？",
    "choices": [
      "9",
      "7",
      "8",
      "12"
    ],
    "answer": "9",
    "explanation": "13から3をひくと10。さらに1をひくと9だよ。",
    "hint": "まず13から3をひいて10にしよう。"
  },
  {
    "id": "g1-round6-math-003",
    "grade": 1,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "10と5でできるかずは？",
    "choices": [
      "15",
      "5",
      "18",
      "25"
    ],
    "answer": "15",
    "explanation": "10に5をたすと15だよ。",
    "hint": "10とのこりをあわせよう。"
  },
  {
    "id": "g1-round6-math-004",
    "grade": 1,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "18は10といくつにわけられる？",
    "choices": [
      "5",
      "8",
      "28",
      "11"
    ],
    "answer": "8",
    "explanation": "18から10をひくと8。18は10と8だよ。",
    "hint": "18を10とのこりにわけよう。"
  },
  {
    "id": "g1-round6-math-006",
    "grade": 1,
    "subject": "算数",
    "cat": "なんばんめ",
    "type": "choice",
    "question": "まえから4にんめのつぎのひとは、なんにんめ？",
    "choices": [
      "6にんめ",
      "5にんめ",
      "3にんめ",
      "8にんめ"
    ],
    "answer": "5にんめ",
    "explanation": "4にんめのつぎは5にんめだよ。",
    "hint": "4のつぎのかずだよ。"
  },
  {
    "id": "g1-round6-life-007",
    "grade": 1,
    "subject": "生活",
    "cat": "きせつ",
    "type": "choice",
    "question": "はるに さくらの きに ピンクいろで さくものは どれ？",
    "choices": [
      "はっぱ",
      "み",
      "ね",
      "はな"
    ],
    "answer": "はな",
    "explanation": "さくらの きには はるに ピンクの はなが さくよ。",
    "hint": "きれいな いろの ぶぶんだよ。"
  },
  {
    "id": "g1-round6-life-008",
    "grade": 1,
    "subject": "生活",
    "cat": "いきもの",
    "type": "choice",
    "question": "あさがおの たねを まいた あとに する せわは どれ？",
    "choices": [
      "みずを あげる",
      "はなを とる",
      "つちを すてる",
      "ふみつける"
    ],
    "answer": "みずを あげる",
    "explanation": "みずを あげると、たねが めを だしやすく なるよ。",
    "hint": "つちが かわかないように しよう。"
  },
  {
    "id": "g1-round6-life-009",
    "grade": 1,
    "subject": "生活",
    "cat": "あんぜん",
    "type": "choice",
    "question": "あめの ひに かさを さして あるくとき、たしかめるのは どれ？",
    "choices": [
      "そらの いろだけ",
      "まわりの くるまや ひと",
      "くつの いろ",
      "かばんの おもさ"
    ],
    "answer": "まわりの くるまや ひと",
    "explanation": "かさで まわりが みえにくいので、くるまや ひとを よく みよう。",
    "hint": "かさの そとを よく みよう。"
  },
  {
    "id": "g1-round6-life-010",
    "grade": 1,
    "subject": "生活",
    "cat": "がっこうとまち",
    "type": "choice",
    "question": "みんなで つかう はさみを つかった あとは、どうする？",
    "choices": [
      "つくえに おいたまま",
      "かくす",
      "もとの ばしょに かたづける",
      "もって かえる"
    ],
    "answer": "もとの ばしょに かたづける",
    "explanation": "かたづけておくと、つぎの ひとが すぐに つかえるよ。",
    "hint": "つぎの ひとの ことを かんがえよう。"
  },
  {
    "id": "g2-round6-math-011",
    "grade": 2,
    "subject": "算数",
    "cat": "ながさ",
    "type": "choice",
    "question": "5mは なんcm？",
    "choices": [
      "50cm",
      "105cm",
      "500cm",
      "5000cm"
    ],
    "answer": "500cm",
    "explanation": "1mが 100cmだから、5mは 500cmだよ。",
    "hint": "100cmが 5こ あるよ。"
  },
  {
    "id": "g2-round6-math-012",
    "grade": 2,
    "subject": "算数",
    "cat": "かさ",
    "type": "choice",
    "question": "20dLは なんL？",
    "choices": [
      "20L",
      "2L",
      "12L",
      "200L"
    ],
    "answer": "2L",
    "explanation": "10dLが 1Lだから、20dLは 2Lだよ。",
    "hint": "10dLの まとまりを かぞえよう。"
  },
  {
    "id": "g2-round6-math-013",
    "grade": 2,
    "subject": "算数",
    "cat": "とけい",
    "type": "choice",
    "question": "ごぜん9じから ごぜん10じまでは、なんじかん？",
    "choices": [
      "1じかん",
      "2じかん",
      "30ぷん",
      "9じかん"
    ],
    "answer": "1じかん",
    "explanation": "9じから 10じまで 1じかんだよ。",
    "hint": "みじかい はりが 1つ すすむよ。"
  },
  {
    "id": "g2-round6-math-014",
    "grade": 2,
    "subject": "算数",
    "cat": "かけざん",
    "type": "choice",
    "question": "6 × 7 の こたえは？",
    "choices": [
      "36",
      "48",
      "35",
      "42"
    ],
    "answer": "42",
    "explanation": "6を 7かい たすと 42に なるよ。",
    "hint": "くくの ひょうを おもいだそう。"
  },
  {
    "id": "g2-round6-math-015",
    "grade": 2,
    "subject": "算数",
    "cat": "かたち",
    "type": "choice",
    "question": "3ほんの へんで かこまれた かたちを なんと いう？",
    "choices": [
      "しかくけい",
      "ちょうほうけい",
      "さんかくけい",
      "せいほうけい"
    ],
    "answer": "さんかくけい",
    "explanation": "へんが 3ほんの かたちは さんかくけいだよ。",
    "hint": "へんを かぞえよう。"
  },
  {
    "id": "g2-round6-math-016",
    "grade": 2,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "100の くらいが 3、10の くらいが 2、1の くらいが 5の かずは？",
    "choices": [
      "235",
      "325",
      "532",
      "320"
    ],
    "answer": "325",
    "explanation": "100が 3こ、10が 2こ、1が 5こで 325だよ。",
    "hint": "くらいごとに かこう。"
  },
  {
    "id": "g2-round6-life-017",
    "grade": 2,
    "subject": "生活",
    "cat": "まちたんけん",
    "type": "choice",
    "question": "まちの ひとに しつもんするとき はじめに する ことは？",
    "choices": [
      "おおごえで さけぶ",
      "だまって みる",
      "はしって いく",
      "あいさつを して はなす"
    ],
    "answer": "あいさつを して はなす",
    "explanation": "あいさつを してから はなすと よいよ。",
    "hint": "こんにちはと いおう。"
  },
  {
    "id": "g2-round6-life-018",
    "grade": 2,
    "subject": "生活",
    "cat": "しょくぶつ",
    "type": "choice",
    "question": "あさがおの はなが さいた あとに できる ものは？",
    "choices": [
      "たね",
      "め",
      "ゆき",
      "おちば"
    ],
    "answer": "たね",
    "explanation": "はなが さいた あとに たねが できるよ。",
    "hint": "つぎの としに まける ものだよ。"
  },
  {
    "id": "g2-round6-life-019",
    "grade": 2,
    "subject": "生活",
    "cat": "しょくぶつ",
    "type": "choice",
    "question": "はたけの くさを ぬく ことは？",
    "choices": [
      "みずやり",
      "くさとり",
      "たねまき",
      "はなつみ"
    ],
    "answer": "くさとり",
    "explanation": "くさを ぬくのが くさとりだよ。",
    "hint": "やさいの まわりの くさを とろう。"
  },
  {
    "id": "g2-round6-life-020",
    "grade": 2,
    "subject": "生活",
    "cat": "じぶんのせいちょう",
    "type": "choice",
    "question": "ちいさい ときの ようすを しるには なにを みる？",
    "choices": [
      "ちず",
      "てがみ",
      "しゃしん",
      "しんぶん"
    ],
    "answer": "しゃしん",
    "explanation": "しゃしんを みると ちいさい ときの ようすが わかるよ。",
    "hint": "いえの ひとに みせて もらおう。"
  },
  {
    "id": "g3-round6-math-021",
    "grade": 3,
    "subject": "算数",
    "cat": "筆算",
    "type": "text",
    "question": "236＋152の答えは？",
    "answer": "388",
    "explanation": "答えは「388」。一の位、十の位、百の位をそろえて計算しよう。"
  },
  {
    "id": "g3-round6-math-022",
    "grade": 3,
    "subject": "算数",
    "cat": "わり算",
    "type": "text",
    "question": "56個のあめを8人で同じ数ずつ分けると、1人分は何個？",
    "answer": "7個",
    "explanation": "答えは「7個」。56÷8で求められるよ。"
  },
  {
    "id": "g3-round6-math-023",
    "grade": 3,
    "subject": "算数",
    "cat": "分数",
    "type": "text",
    "question": "1を4等分したうちの1つ分を表す分数は？",
    "answer": "4分の1",
    "explanation": "答えは「4分の1」。同じ大きさに4つに分けた1つ分が4分の1だよ。"
  },
  {
    "id": "g3-round6-science-024",
    "grade": 3,
    "subject": "理科",
    "cat": "光",
    "type": "text",
    "question": "鏡に日光を当てると、光はどうなる？",
    "answer": "はね返る",
    "explanation": "答えは「はね返る」。光が鏡ではね返ることを反射というよ。"
  },
  {
    "id": "g3-round6-science-025",
    "grade": 3,
    "subject": "理科",
    "cat": "音",
    "type": "text",
    "question": "音が出ている太鼓の表面に触れると、どんなことが分かる？",
    "answer": "ふるえている",
    "explanation": "答えは「ふるえている」。音が出ているものは、細かくふるえているよ。"
  },
  {
    "id": "g3-round6-social-026",
    "grade": 3,
    "subject": "社会",
    "cat": "市のようす",
    "type": "text",
    "question": "市の中で、火事が起きたときに消火や救助をするところは？",
    "answer": "消防署",
    "explanation": "答えは「消防署」。消防署では、火事を消したり人を助けたりするよ。"
  },
  {
    "id": "g3-round6-social-027",
    "grade": 3,
    "subject": "社会",
    "cat": "地図",
    "type": "text",
    "question": "地図で、北を上にしたとき、南はどちら側？",
    "answer": "下",
    "explanation": "答えは「下」。北が上なら、南は下側だよ。"
  },
  {
    "id": "g3-round6-english-028",
    "grade": 3,
    "subject": "英語",
    "cat": "あいさつ",
    "type": "text",
    "question": "英語で、感謝の気持ちを伝えるときの表現は？",
    "answer": "Thank you.",
    "explanation": "答えは「Thank you.」。ありがとうを伝えるときの表現だよ。"
  },
  {
    "id": "g3-round6-english-029",
    "grade": 3,
    "subject": "英語",
    "cat": "色",
    "type": "text",
    "question": "英語で、りんごの色の一つ「赤」は？",
    "answer": "red",
    "explanation": "答えは「red」。身の回りの色を英語で言ってみよう。"
  },
  {
    "id": "g3-round6-math-030",
    "grade": 3,
    "subject": "算数",
    "cat": "時刻と時間",
    "type": "text",
    "question": "午前10時15分から午前10時45分までは何分？",
    "answer": "30分",
    "explanation": "答えは「30分」。10時15分から45分までは30分だよ。"
  },
  {
    "id": "g4-round6-math-031",
    "grade": 4,
    "subject": "算数",
    "cat": "分数",
    "type": "text",
    "question": "1/2と同じ大きさの分数はどれ？ 2/4、1/4、3/4",
    "answer": "2/4",
    "explanation": "答えは「2/4」。分子と分母に同じ数をかけると、同じ大きさの分数になるよ。"
  },
  {
    "id": "g4-round6-math-032",
    "grade": 4,
    "subject": "算数",
    "cat": "角度",
    "type": "text",
    "question": "直角を2つ合わせた角は何度？",
    "answer": "180度",
    "explanation": "答えは「180度」。直角は90度なので、2つ分で180度だよ。"
  },
  {
    "id": "g4-round6-math-033",
    "grade": 4,
    "subject": "算数",
    "cat": "わり算",
    "type": "text",
    "question": "96÷3の答えは？",
    "answer": "32",
    "explanation": "答えは「32」。96を90と6に分けて考えてもいいよ。"
  },
  {
    "id": "g4-round6-science-034",
    "grade": 4,
    "subject": "理科",
    "cat": "空気と水",
    "type": "text",
    "question": "閉じこめた空気をおすと、体積はどうなる？",
    "answer": "小さくなる",
    "explanation": "答えは「小さくなる」。空気はおすと体積が小さくなるよ。"
  },
  {
    "id": "g4-round6-science-035",
    "grade": 4,
    "subject": "理科",
    "cat": "天気",
    "type": "text",
    "question": "雨が降ったあと、地面にしみこんだり流れたりする水は、やがて何になる？",
    "answer": "川や地下水など",
    "explanation": "答えは「川や地下水など」。雨水は地面にしみこんだり、川へ流れたりするよ。"
  },
  {
    "id": "g4-round6-social-036",
    "grade": 4,
    "subject": "社会",
    "cat": "都道府県",
    "type": "text",
    "question": "日本の都道府県の数はいくつ？",
    "answer": "47",
    "explanation": "答えは「47」。1都1道2府43県で、全部で47だよ。"
  },
  {
    "id": "g4-round6-social-037",
    "grade": 4,
    "subject": "社会",
    "cat": "水の供給",
    "type": "text",
    "question": "使った水を集めて、きれいにしてから川や海へ戻す施設は？",
    "answer": "下水処理場",
    "explanation": "答えは「下水処理場」。下水処理場では、使った水を処理してから自然に戻すよ。"
  },
  {
    "id": "g4-round6-english-038",
    "grade": 4,
    "subject": "英語",
    "cat": "表現",
    "type": "text",
    "question": "英語で「あなたは何が好きですか。」は？",
    "answer": "What do you like?",
    "explanation": "答えは「What do you like?」。好きなものをたずねる表現だよ。"
  },
  {
    "id": "g4-round6-english-039",
    "grade": 4,
    "subject": "英語",
    "cat": "表現",
    "type": "text",
    "question": "英語で「わたしは青が好きです。」は？",
    "answer": "I like blue.",
    "explanation": "答えは「I like blue.」。好きな色を伝える表現だよ。"
  },
  {
    "id": "g4-round6-math-040",
    "grade": 4,
    "subject": "算数",
    "cat": "面積",
    "type": "text",
    "question": "たて5cm、横3cmの長方形の面積は何平方センチメートル？",
    "answer": "15平方センチメートル",
    "explanation": "答えは「15平方センチメートル」。たて×横で面積を求めるよ。"
  },
  {
    "id": "g5-round6-math-041",
    "grade": 5,
    "subject": "算数",
    "cat": "小数",
    "type": "text",
    "question": "3.6×10の答えは？",
    "answer": "36",
    "explanation": "答えは「36」。10倍すると、小数点が右に1けた動くよ。"
  },
  {
    "id": "g5-round6-math-042",
    "grade": 5,
    "subject": "算数",
    "cat": "分数",
    "type": "text",
    "question": "分母が同じ分数どうしをたすとき、分母はどうする？",
    "answer": "そのままにする",
    "explanation": "答えは「そのままにする」。分母はそのままにして、分子どうしをたすよ。"
  },
  {
    "id": "g5-round6-science-043",
    "grade": 5,
    "subject": "理科",
    "cat": "もののとけ方",
    "type": "text",
    "question": "食塩が水にとけた水溶液を何という？",
    "answer": "食塩水",
    "explanation": "答えは「食塩水」。食塩が水にとけたものを食塩水というよ。"
  },
  {
    "id": "g5-round6-science-044",
    "grade": 5,
    "subject": "理科",
    "cat": "ふりこ",
    "type": "text",
    "question": "ふりこの1往復する時間を変える主な条件は、ふりこの何？",
    "answer": "長さ",
    "explanation": "答えは「長さ」。ふりこの長さが変わると、1往復する時間が変わるよ。"
  },
  {
    "id": "g5-round6-social-045",
    "grade": 5,
    "subject": "社会",
    "cat": "農業",
    "type": "text",
    "question": "日本で、米を多く生産するために使われる農地は？",
    "answer": "水田",
    "explanation": "答えは「水田」。米づくりには水を張った水田が使われるよ。"
  },
  {
    "id": "g5-round6-social-046",
    "grade": 5,
    "subject": "社会",
    "cat": "工業",
    "type": "text",
    "question": "自動車を組み立てる工場が多く集まる工業地帯の一つは？",
    "answer": "中京工業地帯",
    "explanation": "答えは「中京工業地帯」。愛知県を中心に自動車工業がさかんな地域だよ。"
  },
  {
    "id": "g5-round6-english-047",
    "grade": 5,
    "subject": "英語",
    "cat": "表現",
    "type": "text",
    "question": "英語で「これは何ですか。」は？",
    "answer": "What is this?",
    "explanation": "答えは「What is this?」。目の前にあるものをたずねる表現だよ。"
  },
  {
    "id": "g5-round6-home-048",
    "grade": 5,
    "subject": "家庭",
    "cat": "食生活",
    "type": "text",
    "question": "食品を買うとき、消費期限は何を確かめるための表示？",
    "answer": "安全に食べられる期限",
    "explanation": "答えは「安全に食べられる期限」。消費期限は、傷みやすい食品を安全に食べられる期限の目安だよ。"
  },
  {
    "id": "g5-round6-home-049",
    "grade": 5,
    "subject": "家庭",
    "cat": "衣生活",
    "type": "text",
    "question": "ボタンを付けるとき、針に通して使うものは？",
    "answer": "糸",
    "explanation": "答えは「糸」。ボタン付けは針と糸を使って行う基本の手ぬいだよ。"
  },
  {
    "id": "g5-round6-math-050",
    "grade": 5,
    "subject": "算数",
    "cat": "単位量あたり",
    "type": "text",
    "question": "1分間に60m進む人が、2分間に進む道のりは？",
    "answer": "120m",
    "explanation": "答えは「120m」。速さ×時間で道のりを求めるよ。"
  },
  {
    "id": "g6-round6-math-051",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "text",
    "question": "3/4÷2の答えは？",
    "answer": "3/8",
    "explanation": "答えは「3/8」。整数でわるときは、その数の逆数をかけるよ。"
  },
  {
    "id": "g6-round6-math-052",
    "grade": 6,
    "subject": "算数",
    "cat": "比例",
    "type": "text",
    "question": "yがxに比例し、xが2のときyが6です。xが4のときyはいくつ？",
    "answer": "12",
    "explanation": "答えは「12」。xが2倍になると、yも2倍になるよ。"
  },
  {
    "id": "g6-round6-science-053",
    "grade": 6,
    "subject": "理科",
    "cat": "電気",
    "type": "text",
    "question": "電気をつくる発電機は、何エネルギーを電気エネルギーに変える？",
    "answer": "運動エネルギー",
    "explanation": "答えは「運動エネルギー」。発電機は、回転などの運動を利用して電気をつくるよ。"
  },
  {
    "id": "g6-round6-science-054",
    "grade": 6,
    "subject": "理科",
    "cat": "月と太陽",
    "type": "text",
    "question": "月が光って見えるのは、何の光を反射しているから？",
    "answer": "太陽の光",
    "explanation": "答えは「太陽の光」。月は自分で光っているのではなく、太陽の光を反射しているよ。"
  },
  {
    "id": "g6-round6-social-055",
    "grade": 6,
    "subject": "社会",
    "cat": "歴史",
    "type": "text",
    "question": "江戸幕府を開いた人物はだれ？",
    "answer": "徳川家康",
    "explanation": "答えは「徳川家康」。徳川家康は1603年に江戸幕府を開いたよ。"
  },
  {
    "id": "g6-round6-social-056",
    "grade": 6,
    "subject": "社会",
    "cat": "歴史",
    "type": "text",
    "question": "明治時代のはじめに行われた、政治や社会の大きな改革を何という？",
    "answer": "明治維新",
    "explanation": "答えは「明治維新」。明治維新によって、日本の政治や社会が大きく変わったよ。"
  },
  {
    "id": "g6-round6-english-057",
    "grade": 6,
    "subject": "英語",
    "cat": "表現",
    "type": "text",
    "question": "英語で「わたしは昨日、サッカーをしました。」は？",
    "answer": "I played soccer yesterday.",
    "explanation": "答えは「I played soccer yesterday.」。過去の出来事を伝える表現だよ。"
  },
  {
    "id": "g6-round6-home-058",
    "grade": 6,
    "subject": "家庭",
    "cat": "食生活",
    "type": "text",
    "question": "食品の栄養成分表示で、エネルギーの単位として使われるものは？",
    "answer": "kcal",
    "explanation": "答えは「kcal」。エネルギーはキロカロリー（kcal）で表されるよ。"
  },
  {
    "id": "g6-round6-home-059",
    "grade": 6,
    "subject": "家庭",
    "cat": "住生活",
    "type": "text",
    "question": "地震に備えて、家具が倒れないようにしておくことを何という？",
    "answer": "家具の固定",
    "explanation": "答えは「家具の固定」。家具を固定すると、地震のときに倒れる危険を減らせるよ。"
  },
  {
    "id": "g6-round6-math-060",
    "grade": 6,
    "subject": "算数",
    "cat": "文字と式",
    "type": "text",
    "question": "1個x円のノートを3冊買ったときの代金を表す式は？",
    "answer": "3x",
    "explanation": "答えは「3x」。同じ値段のものを3個買うので、xを3倍するよ。"
  }
];
const ROUND6_SUBJECT_KEYS = {"国語":"japanese","算数":"math","生活":"life","理科":"science","社会":"social","英語":"english","家庭":"home"};
ROUND6_QUESTIONS.forEach((q) => {
  const key = String(q.grade) + '-' + ROUND6_SUBJECT_KEYS[q.subject];
  if (!window.QUESTION_BANK_EXTRA[key]) window.QUESTION_BANK_EXTRA[key] = [];
  window.QUESTION_BANK_EXTRA[key].push(q);
});

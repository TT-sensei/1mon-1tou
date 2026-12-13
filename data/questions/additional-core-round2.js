// 小学1〜6年生の基礎基本を補う追加問題・第2弾
// 発展問題や先取りではなく、各学年で身に付けたい知識・技能の確認に限定する。
window.QUESTION_BANK_EXTRA = window.QUESTION_BANK_EXTRA || {};
const ROUND2_QUESTIONS = [
  {
    "id": "g1-round2-math-001",
    "grade": 1,
    "subject": "算数",
    "cat": "数の合成",
    "type": "text",
    "question": "8といくつで10になる？",
    "answer": "2",
    "explanation": "答えは「2」。数の合成の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g1-round2-math-002",
    "grade": 1,
    "subject": "算数",
    "cat": "数の合成",
    "type": "text",
    "question": "6といくつで10になる？",
    "answer": "4",
    "explanation": "答えは「4」。数の合成の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g1-round2-math-003",
    "grade": 1,
    "subject": "算数",
    "cat": "数のしくみ",
    "type": "text",
    "question": "14の十のくらいの数字は？",
    "answer": "1",
    "explanation": "答えは「1」。数のしくみの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g1-round2-math-004",
    "grade": 1,
    "subject": "算数",
    "cat": "数のしくみ",
    "type": "text",
    "question": "18の一のくらいの数字は？",
    "answer": "8",
    "explanation": "答えは「8」。数のしくみの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g1-round2-math-005",
    "grade": 1,
    "subject": "算数",
    "cat": "計算",
    "type": "text",
    "question": "7＋8は？",
    "answer": "15",
    "explanation": "答えは「15」。計算の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g1-round2-math-006",
    "grade": 1,
    "subject": "算数",
    "cat": "計算",
    "type": "text",
    "question": "13－6は？",
    "answer": "7",
    "explanation": "答えは「7」。計算の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g1-round2-math-007",
    "grade": 1,
    "subject": "算数",
    "cat": "計算",
    "type": "text",
    "question": "9＋6は？",
    "answer": "15",
    "explanation": "答えは「15」。計算の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g1-round2-math-008",
    "grade": 1,
    "subject": "算数",
    "cat": "計算",
    "type": "text",
    "question": "16－8は？",
    "answer": "8",
    "explanation": "答えは「8」。計算の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g1-round2-life-001",
    "grade": 1,
    "subject": "生活",
    "cat": "安全",
    "type": "text",
    "question": "道路をわたるときに歩く、人がわたるための場所は？",
    "answer": "横断歩道",
    "explanation": "答えは「横断歩道」。安全の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g1-round2-life-002",
    "grade": 1,
    "subject": "生活",
    "cat": "安全",
    "type": "text",
    "question": "信号が青になったときも、道路をわたる前に何を確かめる？",
    "answer": "右と左の安全",
    "explanation": "答えは「右と左の安全」。安全の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g1-round2-life-003",
    "grade": 1,
    "subject": "生活",
    "cat": "安全",
    "type": "text",
    "question": "火事や事故を見つけたとき、近くの大人に何を伝える？",
    "answer": "場所と様子",
    "explanation": "答えは「場所と様子」。安全の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g1-round2-life-004",
    "grade": 1,
    "subject": "生活",
    "cat": "植物",
    "type": "text",
    "question": "植物に水をあげるとき、どこに水をかける？",
    "answer": "土",
    "explanation": "答えは「土」。植物の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g1-round2-life-005",
    "grade": 1,
    "subject": "生活",
    "cat": "生きもの",
    "type": "text",
    "question": "生きものをつかまえたあと、観察が終わったらどうする？",
    "answer": "もとの場所に返す",
    "explanation": "答えは「もとの場所に返す」。生きものの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g1-round2-life-006",
    "grade": 1,
    "subject": "生活",
    "cat": "季節",
    "type": "text",
    "question": "春にさく桜の花が終わったあと、木にできるものは？",
    "answer": "葉",
    "explanation": "答えは「葉」。季節の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g2-round2-japanese-001",
    "grade": 2,
    "subject": "国語",
    "cat": "文のきまり",
    "type": "text",
    "question": "文の終わりに使う「。」を何という？",
    "answer": "句点",
    "explanation": "答えは「句点」。文のきまりの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g2-round2-japanese-002",
    "grade": 2,
    "subject": "国語",
    "cat": "文のきまり",
    "type": "text",
    "question": "文の途中で言葉を区切る「、」を何という？",
    "answer": "読点",
    "explanation": "答えは「読点」。文のきまりの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g2-round2-japanese-003",
    "grade": 2,
    "subject": "国語",
    "cat": "言葉",
    "type": "text",
    "question": "「大きい」の反対の意味の言葉は？",
    "answer": "小さい",
    "explanation": "答えは「小さい」。言葉の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g2-round2-japanese-004",
    "grade": 2,
    "subject": "国語",
    "cat": "言葉",
    "type": "text",
    "question": "「早い」の反対の意味の言葉は？",
    "answer": "おそい",
    "explanation": "答えは「おそい」。言葉の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g2-round2-math-001",
    "grade": 2,
    "subject": "算数",
    "cat": "数のしくみ",
    "type": "text",
    "question": "10が10こ集まるといくつ？",
    "answer": "100",
    "explanation": "答えは「100」。数のしくみの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g2-round2-math-002",
    "grade": 2,
    "subject": "算数",
    "cat": "計算",
    "type": "text",
    "question": "46＋28は？",
    "answer": "74",
    "explanation": "答えは「74」。計算の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g2-round2-math-003",
    "grade": 2,
    "subject": "算数",
    "cat": "計算",
    "type": "text",
    "question": "83－27は？",
    "answer": "56",
    "explanation": "答えは「56」。計算の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g2-round2-math-004",
    "grade": 2,
    "subject": "算数",
    "cat": "計算",
    "type": "text",
    "question": "□＋35＝70。□に入る数は？",
    "answer": "35",
    "explanation": "答えは「35」。計算の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g2-round2-math-005",
    "grade": 2,
    "subject": "算数",
    "cat": "かけ算",
    "type": "text",
    "question": "6×8は？",
    "answer": "48",
    "explanation": "答えは「48」。かけ算の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g2-round2-math-006",
    "grade": 2,
    "subject": "算数",
    "cat": "長さ",
    "type": "text",
    "question": "2mは何cm？",
    "answer": "200",
    "explanation": "答えは「200」。長さの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g2-round2-math-007",
    "grade": 2,
    "subject": "算数",
    "cat": "時こくと時間",
    "type": "text",
    "question": "午前10時から午前11時30分までは何時間何分？",
    "answer": "1時間30分",
    "explanation": "答えは「1時間30分」。時こくと時間の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g2-round2-math-008",
    "grade": 2,
    "subject": "算数",
    "cat": "図形",
    "type": "text",
    "question": "直角は、何度の角？",
    "answer": "90度",
    "explanation": "答えは「90度」。図形の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g2-round2-life-001",
    "grade": 2,
    "subject": "生活",
    "cat": "町たんけん",
    "type": "text",
    "question": "町の様子を調べるとき、道や建物の位置を表すものは？",
    "answer": "地図",
    "explanation": "答えは「地図」。町たんけんの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g2-round2-life-002",
    "grade": 2,
    "subject": "生活",
    "cat": "町の人",
    "type": "text",
    "question": "町の人に話を聞くとき、相手の話を最後までどうする？",
    "answer": "聞く",
    "explanation": "答えは「聞く」。町の人の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g2-round2-life-003",
    "grade": 2,
    "subject": "生活",
    "cat": "生きもの",
    "type": "text",
    "question": "生きものを育てるとき、えさとともに用意するものは？",
    "answer": "すみか",
    "explanation": "答えは「すみか」。生きものの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g2-round2-life-004",
    "grade": 2,
    "subject": "生活",
    "cat": "季節",
    "type": "text",
    "question": "夏の暑い日に、外で活動するときに気を付けることは？",
    "answer": "水分補給",
    "explanation": "答えは「水分補給」。季節の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g2-round2-life-005",
    "grade": 2,
    "subject": "生活",
    "cat": "自分の成長",
    "type": "text",
    "question": "自分の成長を振り返るとき、昔の作品と今の作品を何する？",
    "answer": "比べる",
    "explanation": "答えは「比べる」。自分の成長の基礎として、くり返し確かめよう。"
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
    "question": "文章のまとまりごとに、行の初めを一字下げることを何という？",
    "answer": "段落の書き始め",
    "explanation": "答えは「段落の書き始め」。書くの基礎として、くり返し確かめよう。"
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
    "answer": "0、1、2、3、4、5",
    "explanation": "答えは「0、1、2、3、4、5」。計算の基礎として、くり返し確かめよう。"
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
    "question": "磁石の同じ極どうしを近づけると、どうなる？",
    "answer": "しりぞけ合う",
    "explanation": "答えは「しりぞけ合う」。磁石の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g3-round2-science-003",
    "grade": 3,
    "subject": "理科",
    "cat": "磁石",
    "type": "text",
    "question": "磁石のちがう極どうしを近づけると、どうなる？",
    "answer": "引き合う",
    "explanation": "答えは「引き合う」。磁石の基礎として、くり返し確かめよう。"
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
    "question": "地図で、東西南北を表すものを何という？",
    "answer": "方位",
    "explanation": "答えは「方位」。地図の基礎として、くり返し確かめよう。"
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
    "question": "事件や事故を防ぎ、地域の安全を守るところは？",
    "answer": "警察署",
    "explanation": "答えは「警察署」。地域の安全の基礎として、くり返し確かめよう。"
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
    "cat": "数",
    "type": "text",
    "question": "英語で「5」は？",
    "answer": "five",
    "explanation": "答えは「five」。数の基礎として、くり返し確かめよう。"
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
    "question": "1m²は何cm²？",
    "answer": "10000",
    "explanation": "答えは「10000」。面積の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round2-math-006",
    "grade": 4,
    "subject": "算数",
    "cat": "図形",
    "type": "text",
    "question": "正方形は、辺の長さと角の大きさがそれぞれどうなっている？",
    "answer": "すべて等しい",
    "explanation": "答えは「すべて等しい」。図形の基礎として、くり返し確かめよう。"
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
    "question": "水蒸気が冷えて水のつぶに変わることを何という？",
    "answer": "結露",
    "explanation": "答えは「結露」。水のすがたの基礎として、くり返し確かめよう。"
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
    "cat": "都道府県",
    "type": "text",
    "question": "日本の都道府県は全部でいくつ？",
    "answer": "47",
    "explanation": "答えは「47」。都道府県の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round2-social-002",
    "grade": 4,
    "subject": "社会",
    "cat": "都道府県",
    "type": "text",
    "question": "日本で最も北にある都道府県は？",
    "answer": "北海道",
    "explanation": "答えは「北海道」。都道府県の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g4-round2-social-003",
    "grade": 4,
    "subject": "社会",
    "cat": "都道府県",
    "type": "text",
    "question": "日本で最も南にある都道府県は？",
    "answer": "沖縄県",
    "explanation": "答えは「沖縄県」。都道府県の基礎として、くり返し確かめよう。"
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
    "question": "ごみを種類ごとに分けて出すことを何という？",
    "answer": "分別",
    "explanation": "答えは「分別」。ごみの処理の基礎として、くり返し確かめよう。"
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
    "cat": "曜日",
    "type": "text",
    "question": "英語で「月曜日」は？",
    "answer": "Monday",
    "explanation": "答えは「Monday」。曜日の基礎として、くり返し確かめよう。"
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
    "explanation": "答えは「あまり変わらない」。もののとけ方の基礎として、くり返し確かめよう。"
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
    "explanation": "答えは「N極とS極が入れかわる」。電磁石の極は電流の向きによって決まるよ。"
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
    "cat": "工業",
    "type": "text",
    "question": "原料を加工して製品をつくる産業は？",
    "answer": "工業",
    "explanation": "答えは「工業」。工業の基礎として、くり返し確かめよう。"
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
    "cat": "教科",
    "type": "text",
    "question": "英語で「理科」は？",
    "answer": "science",
    "explanation": "答えは「science」。教科の基礎として、くり返し確かめよう。"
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
    "question": "文章を読み返し、表現や内容をよりよく直すことを何という？",
    "answer": "推敲",
    "explanation": "答えは「推敲」。書くの基礎として、くり返し確かめよう。"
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
    "question": "比4:6を、最も簡単な整数の比にすると？",
    "answer": "2:3",
    "explanation": "答えは「2:3」。比の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-math-004",
    "grade": 6,
    "subject": "算数",
    "cat": "比例",
    "type": "text",
    "question": "比例の関係で、xが3倍になるとyは何倍になる？",
    "answer": "3倍",
    "explanation": "答えは「3倍」。比例の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-math-005",
    "grade": 6,
    "subject": "算数",
    "cat": "対称",
    "type": "text",
    "question": "線対称な図形を対称の軸で折ると、二つの部分はどうなる？",
    "answer": "ぴったり重なる",
    "explanation": "答えは「ぴったり重なる」。対称の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-math-006",
    "grade": 6,
    "subject": "算数",
    "cat": "データ",
    "type": "text",
    "question": "データの最大値と最小値の差を何という？",
    "answer": "範囲",
    "explanation": "答えは「範囲」。データの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-science-001",
    "grade": 6,
    "subject": "理科",
    "cat": "燃焼",
    "type": "text",
    "question": "ものが燃えるために必要な気体は？",
    "answer": "酸素",
    "explanation": "答えは「酸素」。燃焼の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-science-002",
    "grade": 6,
    "subject": "理科",
    "cat": "水溶液",
    "type": "text",
    "question": "青色リトマス紙を赤色に変える水溶液の性質は？",
    "answer": "酸性",
    "explanation": "答えは「酸性」。水溶液の基礎として、くり返し確かめよう。"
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
    "id": "g6-round2-science-004",
    "grade": 6,
    "subject": "理科",
    "cat": "てこ",
    "type": "text",
    "question": "てこで、小さな力で重いものを動かせるかどうかに関係するものは？",
    "answer": "支点・力点・作用点の位置",
    "explanation": "答えは「支点・力点・作用点の位置」。てこの基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-science-005",
    "grade": 6,
    "subject": "理科",
    "cat": "電気",
    "type": "text",
    "question": "発電機は、何エネルギーを電気エネルギーに変える？",
    "answer": "運動エネルギー",
    "explanation": "答えは「運動エネルギー」。電気の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-science-006",
    "grade": 6,
    "subject": "理科",
    "cat": "生物と環境",
    "type": "text",
    "question": "植物が光合成をするときに必要なエネルギーは？",
    "answer": "日光",
    "explanation": "答えは「日光」。生物と環境の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-social-001",
    "grade": 6,
    "subject": "社会",
    "cat": "日本国憲法",
    "type": "text",
    "question": "日本国憲法の三つの原則の一つで、国の政治のあり方を最終的に決めるのはだれかという原則は？",
    "answer": "国民主権",
    "explanation": "答えは「国民主権」。日本国憲法の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-social-002",
    "grade": 6,
    "subject": "社会",
    "cat": "日本国憲法",
    "type": "text",
    "question": "日本国憲法の三つの原則の一つで、人間らしく生きる権利を大切にする原則は？",
    "answer": "基本的人権の尊重",
    "explanation": "答えは「基本的人権の尊重」。日本国憲法の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-social-003",
    "grade": 6,
    "subject": "社会",
    "cat": "政治",
    "type": "text",
    "question": "国会は、国の政治のしくみの中で何を行う機関？",
    "answer": "法律をつくる",
    "explanation": "答えは「法律をつくる」。政治の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-social-004",
    "grade": 6,
    "subject": "社会",
    "cat": "政治",
    "type": "text",
    "question": "内閣は、国の政治のしくみの中で何を行う機関？",
    "answer": "行政を行う",
    "explanation": "答えは「行政を行う」。政治の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-social-005",
    "grade": 6,
    "subject": "社会",
    "cat": "政治",
    "type": "text",
    "question": "裁判所は、法律や憲法に基づいて何を行う機関？",
    "answer": "裁判を行う",
    "explanation": "答えは「裁判を行う」。政治の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-social-006",
    "grade": 6,
    "subject": "社会",
    "cat": "政治",
    "type": "text",
    "question": "国や地方公共団体が公共の仕事をするために集めるお金は？",
    "answer": "税金",
    "explanation": "答えは「税金」。政治の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round2-social-007",
    "grade": 6,
    "subject": "社会",
    "cat": "歴史",
    "type": "text",
    "question": "江戸幕府を開いた人物は？",
    "answer": "徳川家康",
    "explanation": "答えは「徳川家康」。歴史の基礎として、くり返し確かめよう。"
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
    "question": "「私の一番の思い出」を英語で言うと？",
    "answer": "My best memory",
    "explanation": "答えは「My best memory」。思い出の基礎として、くり返し確かめよう。"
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

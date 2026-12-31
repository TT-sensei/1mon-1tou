// 小学1〜6年生の基礎基本を補う追加問題・第5弾
// 発展・先取りではなく、各学年の基礎的な知識・技能の確認に限定する。
window.QUESTION_BANK_EXTRA = window.QUESTION_BANK_EXTRA || {};
const ROUND5_QUESTIONS = [
  {
    "id": "g1-round5-japanese-001",
    "grade": 1,
    "subject": "国語",
    "cat": "ことば",
    "type": "choice",
    "question": "「きのう」は きょうより まえの ひ？",
    "choices": [
      "あとの ひ",
      "おなじ ひ",
      "どちらでも ない",
      "まえの ひ"
    ],
    "answer": "まえの ひ",
    "explanation": "きのうは きょうより まえの ひだよ。",
    "hint": "きのう、きょう、あしたの じゅんばんだよ。"
  },
  {
    "id": "g1-round5-japanese-002",
    "grade": 1,
    "subject": "国語",
    "cat": "よみとり",
    "type": "choice",
    "question": "「あめが ふる。」で、ふるものは？",
    "choices": [
      "あめ",
      "あさ",
      "そら",
      "くも"
    ],
    "answer": "あめ",
    "explanation": "「あめが ふる」と あるよ。ふるものは あめだよ。",
    "hint": "「が」の まえを みよう。"
  },
  {
    "id": "g1-round5-math-003",
    "grade": 1,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "9＋3は いくつ？",
    "choices": [
      "6",
      "10",
      "2",
      "12"
    ],
    "answer": "12",
    "explanation": "9に1をたすと10。のこりの2をたすと12だよ。",
    "hint": "9にいくつたすと10になるかな。"
  },
  {
    "id": "g1-round5-math-004",
    "grade": 1,
    "subject": "算数",
    "cat": "ひきざん",
    "type": "choice",
    "question": "12－7は いくつ？",
    "choices": [
      "5",
      "6",
      "7",
      "19"
    ],
    "answer": "5",
    "explanation": "12から2をひくと10。さらに5をひくと5だよ。",
    "hint": "まず12から2をひいて10にしよう。"
  },
  {
    "id": "g1-round5-math-005",
    "grade": 1,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "20より3ちいさいかずは？",
    "choices": [
      "15",
      "17",
      "19",
      "18"
    ],
    "answer": "17",
    "explanation": "20から3つもどると17だよ。",
    "hint": "20からもどってかぞえよう。"
  },
  {
    "id": "g1-round5-life-006",
    "grade": 1,
    "subject": "生活",
    "cat": "がっこうとまち",
    "type": "choice",
    "question": "かえる まえに、わすれものが ないか たしかめるものは どれ？",
    "choices": [
      "たんけんカード",
      "ことわり",
      "かたづけ",
      "もちもの"
    ],
    "answer": "もちもの",
    "explanation": "もちものを たしかめると、わすれものに きづけるよ。",
    "hint": "かばんの なかを みよう。"
  },
  {
    "id": "g1-round5-life-007",
    "grade": 1,
    "subject": "生活",
    "cat": "からだ",
    "type": "choice",
    "question": "なつに そとで あそぶとき、たいせつなのは どれ？",
    "choices": [
      "みずを のんで やすむ",
      "ずっと はしりつづける",
      "ぼうしを とる",
      "みずを のまない"
    ],
    "answer": "みずを のんで やすむ",
    "explanation": "みずを のんで やすむと、あつさで ぐあいが わるく なりにくいよ。",
    "hint": "かげで やすむことも たいせつだよ。"
  },
  {
    "id": "g1-round5-life-008",
    "grade": 1,
    "subject": "生活",
    "cat": "いきもの",
    "type": "choice",
    "question": "つちに みずを あげるのは、なぜ？",
    "choices": [
      "はなが のむから",
      "ねが みずを すうから",
      "そらが ほしがるから",
      "つちが なくなるから"
    ],
    "answer": "ねが みずを すうから",
    "explanation": "ねは つちの なかから みずを すって、しょくぶつを そだてるよ。",
    "hint": "じめんの したの ぶぶんを おもいだそう。"
  },
  {
    "id": "g1-round5-life-009",
    "grade": 1,
    "subject": "生活",
    "cat": "あんぜん",
    "type": "choice",
    "question": "みちを わたる まえに、たしかめるのは どれ？",
    "choices": [
      "そらの いろ",
      "くつの いろ",
      "くるまや じてんしゃが こないか",
      "かばんの いろ"
    ],
    "answer": "くるまや じてんしゃが こないか",
    "explanation": "くるまや じてんしゃが こないか みてから わたると あんぜんだよ。",
    "hint": "りょうがわを よく みよう。"
  },
  {
    "id": "g1-round5-japanese-010",
    "grade": 1,
    "subject": "国語",
    "cat": "ひらがな",
    "type": "choice",
    "question": "「きって」の「っ」は どんな もじ？",
    "choices": [
      "まる",
      "ちいさい「つ」",
      "おおきい「つ」",
      "てんてん"
    ],
    "answer": "ちいさい「つ」",
    "explanation": "「きって」の「っ」は ちいさい「つ」だよ。",
    "hint": "「つ」と おおきさを くらべよう。"
  },
  {
    "id": "g2-round5-japanese-011",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「午前」の よみかたは どれ？",
    "choices": [
      "こぜん",
      "ぜごん",
      "ごぜん",
      "ごぜ"
    ],
    "answer": "ごぜん",
    "explanation": "ひるの まえの じかんは「ごぜん」だよ。",
    "hint": "ひるの まえの じかんだよ。"
  },
  {
    "id": "g2-round5-japanese-012",
    "grade": 2,
    "subject": "国語",
    "cat": "ことば",
    "type": "choice",
    "question": "「はしる」「たべる」は どんな ことば？",
    "choices": [
      "ばしょの なまえ",
      "いろの なまえ",
      "ひとの なまえ",
      "うごきを あらわす ことば"
    ],
    "answer": "うごきを あらわす ことば",
    "explanation": "はしる、たべるは うごきを いう ことばだよ。",
    "hint": "なにを しているかを かんがえよう。"
  },
  {
    "id": "g2-round5-math-013",
    "grade": 2,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "100が 10こ あつまると いくつ？",
    "choices": [
      "100",
      "1100",
      "1000",
      "2000"
    ],
    "answer": "1000",
    "explanation": "100が 10こで 1000に なるよ。",
    "hint": "100ずつ かぞえよう。"
  },
  {
    "id": "g2-round5-math-014",
    "grade": 2,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "38 ＋ 27 は いくつ？",
    "choices": [
      "55",
      "65",
      "75",
      "56"
    ],
    "answer": "65",
    "explanation": "1の くらいは 8＋7＝15で、1 くりあがるよ。こたえは 65だよ。",
    "hint": "27を わけて、38に たしてみよう。"
  },
  {
    "id": "g2-round5-math-015",
    "grade": 2,
    "subject": "算数",
    "cat": "ひきざん",
    "type": "choice",
    "question": "72 － 38 は いくつ？",
    "choices": [
      "34",
      "44",
      "24",
      "43"
    ],
    "answer": "34",
    "explanation": "1の くらいが ひけないので、10を かりて ひくよ。こたえは 34だよ。",
    "hint": "72から 38を ひくよ。くらいに きをつけよう。"
  },
  {
    "id": "g2-round5-math-016",
    "grade": 2,
    "subject": "算数",
    "cat": "かけざん",
    "type": "choice",
    "question": "4 × 9 の こたえは？",
    "choices": [
      "32",
      "40",
      "27",
      "36"
    ],
    "answer": "36",
    "explanation": "4×9は、4が 9こで 36だよ。",
    "hint": "4が 9こ あると かんがえよう。"
  },
  {
    "id": "g2-round5-life-017",
    "grade": 2,
    "subject": "生活",
    "cat": "まちたんけん",
    "type": "choice",
    "question": "まちたんけんで みつけた ことを あとで つたえるには？",
    "choices": [
      "そのばで メモに かく",
      "わすれて しまう",
      "かくして おく",
      "すぐに かえる"
    ],
    "answer": "そのばで メモに かく",
    "explanation": "メモに かくと あとで つたえられるよ。",
    "hint": "みつけた ことを のこそう。"
  },
  {
    "id": "g2-round5-life-018",
    "grade": 2,
    "subject": "生活",
    "cat": "いきもの",
    "type": "choice",
    "question": "メダカの すいそうは どんな ばしょに する？",
    "choices": [
      "くらい ばしょ",
      "メダカが くらしやすい ばしょ",
      "あつい ばしょ",
      "せまい ばしょ"
    ],
    "answer": "メダカが くらしやすい ばしょ",
    "explanation": "くらしやすい ばしょに すると メダカが げんきに なるよ。",
    "hint": "みずくさや かくれる ばしょが あるよ。"
  },
  {
    "id": "g2-round5-life-019",
    "grade": 2,
    "subject": "生活",
    "cat": "あんぜん",
    "type": "choice",
    "question": "しらない ひとに つれて いかれそうに なったら？",
    "choices": [
      "だまって ついて いく",
      "かくれるだけ",
      "おおごえで たすけを よぶ",
      "わらって ついて いく"
    ],
    "answer": "おおごえで たすけを よぶ",
    "explanation": "おおごえを だすと まわりの ひとが きづくよ。",
    "hint": "たすけてと さけぼう。"
  },
  {
    "id": "g2-round5-japanese-020",
    "grade": 2,
    "subject": "国語",
    "cat": "ぶん",
    "type": "choice",
    "question": "あたらしい まとまりを かくとき、はじめは どうする？",
    "choices": [
      "いろを つける",
      "ひとます あける",
      "おおきく かく",
      "まるを かく"
    ],
    "answer": "ひとます あける",
    "explanation": "はじめは ひとます あけて かくよ。",
    "hint": "ノートに かくときの やくそくだよ。"
  },
  {
    "id": "g3-round5-japanese-021",
    "grade": 3,
    "subject": "国語",
    "cat": "漢字",
    "type": "text",
    "question": "「農業」の読み方は？",
    "answer": "のうぎょう",
    "explanation": "答えは「のうぎょう」。「農業」は、作物を育てる仕事などのことだよ。"
  },
  {
    "id": "g3-round5-japanese-022",
    "grade": 3,
    "subject": "国語",
    "cat": "ことば",
    "type": "text",
    "question": "「たとえば」のあとには、どんな内容が続くことが多い？",
    "answer": "例",
    "explanation": "答えは「例」。具体的な例を挙げるときに使う言葉だよ。"
  },
  {
    "id": "g3-round5-math-023",
    "grade": 3,
    "subject": "算数",
    "cat": "わり算",
    "type": "text",
    "question": "42÷6の答えは？",
    "answer": "7",
    "explanation": "答えは「7」。6の段の九九を使って考えよう。"
  },
  {
    "id": "g3-round5-math-024",
    "grade": 3,
    "subject": "算数",
    "cat": "時刻と時間",
    "type": "text",
    "question": "午後1時40分から午後2時10分までは何分？",
    "answer": "30分",
    "explanation": "答えは「30分」。1時40分から2時までが20分、そのあと10分だよ。"
  },
  {
    "id": "g3-round5-science-025",
    "grade": 3,
    "subject": "理科",
    "cat": "電気",
    "type": "text",
    "question": "豆電球と乾電池を導線でつなぎ、電気が流れるひと続きの道を何という？",
    "answer": "回路",
    "explanation": "答えは「回路」。電気が流れる道すじを回路というよ。"
  },
  {
    "id": "g3-round5-science-026",
    "grade": 3,
    "subject": "理科",
    "cat": "磁石",
    "type": "text",
    "question": "磁石のN極とS極を近づけると、どうなる？",
    "answer": "引き合う",
    "explanation": "答えは「引き合う」。ちがう極どうしは引き合うよ。"
  },
  {
    "id": "g3-round5-social-027",
    "grade": 3,
    "subject": "社会",
    "cat": "地図",
    "type": "text",
    "question": "地図で、東はふつうどちら側にある？",
    "answer": "右",
    "explanation": "答えは「右」。地図の上が北なら、東は右側だよ。"
  },
  {
    "id": "g3-round5-social-028",
    "grade": 3,
    "subject": "社会",
    "cat": "地域",
    "type": "text",
    "question": "地域の人々が火事を防ぐために協力して行う活動の一つは？",
    "answer": "防火パトロール",
    "explanation": "答えは「防火パトロール」。地域の人々は、火事を防ぐために見回りなどを行うことがあるよ。"
  },
  {
    "id": "g3-round5-english-029",
    "grade": 3,
    "subject": "英語",
    "cat": "動物",
    "type": "text",
    "question": "英語で「犬」は？",
    "answer": "dog",
    "explanation": "答えは「dog」。身近な動物の名前を英語で言ってみよう。"
  },
  {
    "id": "g3-round5-english-030",
    "grade": 3,
    "subject": "英語",
    "cat": "数",
    "type": "text",
    "question": "英語で「10」は？",
    "answer": "ten",
    "explanation": "答えは「ten」。数を表す英語も声に出して覚えよう。"
  },
  {
    "id": "g4-round5-japanese-031",
    "grade": 4,
    "subject": "国語",
    "cat": "漢字",
    "type": "text",
    "question": "「県庁」の読み方は？",
    "answer": "けんちょう",
    "explanation": "答えは「けんちょう」。都道府県の役所を県庁というよ。"
  },
  {
    "id": "g4-round5-japanese-032",
    "grade": 4,
    "subject": "国語",
    "cat": "ことば",
    "type": "text",
    "question": "「だから」は、前の文のどんな内容を受けて使うことが多い？",
    "answer": "理由",
    "explanation": "答えは「理由」。理由を受けて、その結果を伝えるときに使うよ。"
  },
  {
    "id": "g4-round5-math-033",
    "grade": 4,
    "subject": "算数",
    "cat": "小数",
    "type": "text",
    "question": "0.6を10倍するといくつ？",
    "answer": "6",
    "explanation": "答えは「6」。小数点の位置が1けた右に動くよ。"
  },
  {
    "id": "g4-round5-math-034",
    "grade": 4,
    "subject": "算数",
    "cat": "面積",
    "type": "text",
    "question": "1平方キロメートルは何平方メートル？",
    "answer": "1000000",
    "explanation": "答えは「1000000」。1kmは1000mなので、面積は1000m×1000mだよ。"
  },
  {
    "id": "g4-round5-science-035",
    "grade": 4,
    "subject": "理科",
    "cat": "水のすがた",
    "type": "text",
    "question": "水がこおり始める温度は、ふつう何℃？",
    "answer": "0℃",
    "explanation": "答えは「0℃」。水は0℃でこおり始めるよ。"
  },
  {
    "id": "g4-round5-science-036",
    "grade": 4,
    "subject": "理科",
    "cat": "電気",
    "type": "text",
    "question": "乾電池の向きを変えると、モーターの回る向きはどうなる？",
    "answer": "反対になる",
    "explanation": "答えは「反対になる」。電流の向きが変わると、モーターの回る向きも反対になるよ。"
  },
  {
    "id": "g4-round5-social-037",
    "grade": 4,
    "subject": "社会",
    "cat": "都道府県",
    "type": "text",
    "question": "県庁所在地とは、どのような市のこと？",
    "answer": "県庁がある市",
    "explanation": "答えは「県庁がある市」。県の仕事を行う県庁が置かれている市だよ。"
  },
  {
    "id": "g4-round5-social-038",
    "grade": 4,
    "subject": "社会",
    "cat": "水の供給",
    "type": "text",
    "question": "浄水場できれいにした水を、家庭や学校へ送る管を何という？",
    "answer": "水道管",
    "explanation": "答えは「水道管」。浄水場の水は水道管を通って届けられるよ。"
  },
  {
    "id": "g4-round5-english-039",
    "grade": 4,
    "subject": "英語",
    "cat": "曜日",
    "type": "text",
    "question": "英語で「水曜日」は？",
    "answer": "Wednesday",
    "explanation": "答えは「Wednesday」。曜日の名前を英語で言ってみよう。"
  },
  {
    "id": "g4-round5-english-040",
    "grade": 4,
    "subject": "英語",
    "cat": "表現",
    "type": "text",
    "question": "英語で「わたしは〜が好きです。」は？",
    "answer": "I like ～.",
    "explanation": "答えは「I like ～.」。好きなものを伝える表現だよ。"
  },
  {
    "id": "g5-round5-japanese-041",
    "grade": 5,
    "subject": "国語",
    "cat": "漢字",
    "type": "text",
    "question": "「資料」の読み方は？",
    "answer": "しりょう",
    "explanation": "答えは「しりょう」。調べたり考えたりするときに使う材料を資料というよ。"
  },
  {
    "id": "g5-round5-japanese-042",
    "grade": 5,
    "subject": "国語",
    "cat": "ことば",
    "type": "text",
    "question": "文章の中で、実際に起きたことや確かめられることを何という？",
    "answer": "事実",
    "explanation": "答えは「事実」。事実と、書き手の考えを区別して読もう。"
  },
  {
    "id": "g5-round5-math-043",
    "grade": 5,
    "subject": "算数",
    "cat": "割合",
    "type": "text",
    "question": "百分率で25％を小数で表すと？",
    "answer": "0.25",
    "explanation": "答えは「0.25」。百分率を小数にするときは100で割るよ。"
  },
  {
    "id": "g5-round5-math-044",
    "grade": 5,
    "subject": "算数",
    "cat": "平均",
    "type": "text",
    "question": "5、7、9の平均はいくつ？",
    "answer": "7",
    "explanation": "答えは「7」。合計を個数で割るのが平均だよ。"
  },
  {
    "id": "g5-round5-science-045",
    "grade": 5,
    "subject": "理科",
    "cat": "発芽",
    "type": "text",
    "question": "種子が発芽するとき、子葉にたくわえられた養分は何のために使われる？",
    "answer": "芽や根が育つため",
    "explanation": "答えは「芽や根が育つため」。発芽したばかりの植物は、種子の養分を使って育つよ。"
  },
  {
    "id": "g5-round5-science-046",
    "grade": 5,
    "subject": "理科",
    "cat": "天気",
    "type": "text",
    "question": "雲の動きを調べるとき、観察するものは何？",
    "answer": "雲の向きや速さ",
    "explanation": "答えは「雲の向きや速さ」。雲の向きや動く速さを時間をおいて観察しよう。"
  },
  {
    "id": "g5-round5-social-047",
    "grade": 5,
    "subject": "社会",
    "cat": "国土",
    "type": "text",
    "question": "日本の国土は、主にいくつの大きな島からできている？",
    "answer": "4つ",
    "explanation": "答えは「4つ」。北海道・本州・四国・九州の4つが主な島だよ。"
  },
  {
    "id": "g5-round5-social-048",
    "grade": 5,
    "subject": "社会",
    "cat": "農業",
    "type": "text",
    "question": "米づくりで、田に水を入れて土をならす作業を何という？",
    "answer": "しろかき",
    "explanation": "答えは「しろかき」。田植えの前に、田に水を入れて土をならすよ。"
  },
  {
    "id": "g5-round5-english-049",
    "grade": 5,
    "subject": "英語",
    "cat": "月",
    "type": "text",
    "question": "英語で「4月」は？",
    "answer": "April",
    "explanation": "答えは「April」。月の名前は、最初の文字を大文字で書くよ。"
  },
  {
    "id": "g5-round5-home-050",
    "grade": 5,
    "subject": "家庭",
    "cat": "衣生活",
    "type": "text",
    "question": "衣服のほつれを直すとき、針と糸を使って布をぬい合わせることを何という？",
    "answer": "手ぬい",
    "explanation": "答えは「手ぬい」。手ぬいは、針と糸を使って布をつなぐ基本の技能だよ。"
  },
  {
    "id": "g6-round5-japanese-051",
    "grade": 6,
    "subject": "国語",
    "cat": "話し合い",
    "type": "text",
    "question": "話し合いで意見が分かれたとき、考えを比べるために確かめたいことは？",
    "answer": "理由や根拠",
    "explanation": "答えは「理由や根拠」。意見だけでなく、その理由や根拠を確かめよう。"
  },
  {
    "id": "g6-round5-japanese-052",
    "grade": 6,
    "subject": "国語",
    "cat": "ことば",
    "type": "text",
    "question": "文章や本から必要な部分をそのまま抜き出して示すことを何という？",
    "answer": "引用",
    "explanation": "答えは「引用」。引用した部分と自分の文章を区別し、出典も示そう。"
  },
  {
    "id": "g6-round5-math-053",
    "grade": 6,
    "subject": "算数",
    "cat": "比",
    "type": "text",
    "question": "比3：4の前の数と後ろの数に同じ数をかけて、6：□にするとき、□はいくつ？",
    "answer": "8",
    "explanation": "答えは「8」。3を6にするには2をかけるので、4にも2をかけるよ。"
  },
  {
    "id": "g6-round5-math-054",
    "grade": 6,
    "subject": "算数",
    "cat": "体積",
    "type": "text",
    "question": "1立方メートルは何立方センチメートル？",
    "answer": "1000000",
    "explanation": "答えは「1000000」。1mは100cmなので、100cm×100cm×100cmだよ。"
  },
  {
    "id": "g6-round5-science-055",
    "grade": 6,
    "subject": "理科",
    "cat": "人体",
    "type": "text",
    "question": "食べ物の養分を体に取り入れるはたらきをする器官のまとまりを何という？",
    "answer": "消化器官",
    "explanation": "答えは「消化器官」。口から始まり、食べ物を消化して養分を吸収するよ。"
  },
  {
    "id": "g6-round5-science-056",
    "grade": 6,
    "subject": "理科",
    "cat": "生物と環境",
    "type": "text",
    "question": "植物が日光を受けて、でんぷんなどの養分をつくるはたらきを何という？",
    "answer": "光合成",
    "explanation": "答えは「光合成」。植物は日光を利用して養分をつくるよ。"
  },
  {
    "id": "g6-round5-social-057",
    "grade": 6,
    "subject": "社会",
    "cat": "政治",
    "type": "text",
    "question": "国会で選ばれ、内閣の長となる人を何という？",
    "answer": "内閣総理大臣",
    "explanation": "答えは「内閣総理大臣」。国会は、国会議員の中から内閣総理大臣を指名するよ。"
  },
  {
    "id": "g6-round5-social-058",
    "grade": 6,
    "subject": "社会",
    "cat": "政治",
    "type": "text",
    "question": "裁判所は、争いごとを何に基づいて判断する？",
    "answer": "法律",
    "explanation": "答えは「法律」。裁判所は、法律に基づいて争いごとを判断するよ。"
  },
  {
    "id": "g6-round5-english-059",
    "grade": 6,
    "subject": "英語",
    "cat": "表現",
    "type": "text",
    "question": "英語で「わたしは〜になりたいです。」は？",
    "answer": "I want to be ～.",
    "explanation": "答えは「I want to be ～.」。英語の基礎として、くり返し確かめよう。"
  },
  {
    "id": "g6-round5-home-060",
    "grade": 6,
    "subject": "家庭",
    "cat": "消費生活",
    "type": "text",
    "question": "買い物をするとき、商品の品質や安全などを確かめるために見るものの一つは？",
    "answer": "品質表示",
    "explanation": "答えは「品質表示」。表示を見て、材料や使い方などを確かめよう。"
  }
];
const ROUND5_SUBJECT_KEYS = {"国語":"japanese","算数":"math","生活":"life","理科":"science","社会":"social","英語":"english","家庭":"home"};
ROUND5_QUESTIONS.forEach((q) => {
  const key = String(q.grade) + '-' + ROUND5_SUBJECT_KEYS[q.subject];
  if (!window.QUESTION_BANK_EXTRA[key]) window.QUESTION_BANK_EXTRA[key] = [];
  window.QUESTION_BANK_EXTRA[key].push(q);
});

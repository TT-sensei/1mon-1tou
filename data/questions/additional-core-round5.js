// 小学1〜6年生の基礎基本を補う追加問題・第5弾
// 発展・先取りではなく、各学年の基礎的な知識・技能の確認に限定する。
window.QUESTION_BANK_EXTRA = window.QUESTION_BANK_EXTRA || {};
const ROUND5_QUESTIONS = [
  {
    "id": "g1-round5-japanese-001",
    "grade": 1,
    "subject": "国語",
    "cat": "ことば",
    "type": "text",
    "question": "「きのう」は、今日より前の日？後の日？",
    "answer": "前の日",
    "explanation": "答えは「前の日」。「きのう」は、今日より前の日を表すよ。"
  },
  {
    "id": "g1-round5-japanese-002",
    "grade": 1,
    "subject": "国語",
    "cat": "ことば",
    "type": "text",
    "question": "「あめが ふる。」の文で、何がふるの？",
    "answer": "あめ",
    "explanation": "答えは「あめ」。文の中から、何がどうするのかを見つけよう。"
  },
  {
    "id": "g1-round5-math-003",
    "grade": 1,
    "subject": "算数",
    "cat": "たし算",
    "type": "text",
    "question": "9＋6の答えは？",
    "answer": "15",
    "explanation": "答えは「15」。10をつくるように考えると計算しやすいよ。"
  },
  {
    "id": "g1-round5-math-004",
    "grade": 1,
    "subject": "算数",
    "cat": "ひき算",
    "type": "text",
    "question": "12－7の答えは？",
    "answer": "5",
    "explanation": "答えは「5」。12から7をひく計算を、ブロックや図でも確かめよう。"
  },
  {
    "id": "g1-round5-math-005",
    "grade": 1,
    "subject": "算数",
    "cat": "かず",
    "type": "text",
    "question": "20より3小さい数は？",
    "answer": "17",
    "explanation": "答えは「17」。20から3つ戻った数を考えよう。"
  },
  {
    "id": "g1-round5-life-006",
    "grade": 1,
    "subject": "生活",
    "cat": "学校生活",
    "type": "text",
    "question": "学校から帰るとき、忘れ物をしないために何を確かめる？",
    "answer": "持ち物",
    "explanation": "答えは「持ち物」。帰る前に持ち物を確かめよう。"
  },
  {
    "id": "g1-round5-life-007",
    "grade": 1,
    "subject": "生活",
    "cat": "季節",
    "type": "text",
    "question": "夏に外で遊ぶとき、熱中症を防ぐために必要なことは？",
    "answer": "水分をとる",
    "explanation": "答えは「水分をとる」。暑い日は水分をとり、休けいもしよう。"
  },
  {
    "id": "g1-round5-life-008",
    "grade": 1,
    "subject": "生活",
    "cat": "生きもの",
    "type": "text",
    "question": "植物の葉に水をかけるだけでなく、土に水をあげるのはなぜ？",
    "answer": "根から水を取り入れるため",
    "explanation": "答えは「根から水を取り入れるため」。植物は主に根から水を取り入れるよ。"
  },
  {
    "id": "g1-round5-life-009",
    "grade": 1,
    "subject": "生活",
    "cat": "安全",
    "type": "text",
    "question": "道路を渡る前に、左右のほかに確かめることは？",
    "answer": "車が来ていないか",
    "explanation": "答えは「車が来ていないか」。車や自転車が来ていないか、よく確かめよう。"
  },
  {
    "id": "g1-round5-japanese-010",
    "grade": 1,
    "subject": "国語",
    "cat": "文字",
    "type": "text",
    "question": "「っ」のように、小さく書く「つ」を何という？",
    "answer": "小さい「つ」",
    "explanation": "答えは「小さい「つ」」。小さい「つ」は、つまる音を表すよ。"
  },
  {
    "id": "g2-round5-japanese-011",
    "grade": 2,
    "subject": "国語",
    "cat": "漢字",
    "type": "text",
    "question": "「午前」の読み方は？",
    "answer": "ごぜん",
    "explanation": "答えは「ごぜん」。「午前」は、正午より前の時間だよ。"
  },
  {
    "id": "g2-round5-japanese-012",
    "grade": 2,
    "subject": "国語",
    "cat": "ことば",
    "type": "text",
    "question": "「走っている」のように、動きを表す言葉を何という？",
    "answer": "動きを表す言葉",
    "explanation": "答えは「動きを表す言葉」。文の中で、何をしているかを表す言葉に注目しよう。"
  },
  {
    "id": "g2-round5-math-013",
    "grade": 2,
    "subject": "算数",
    "cat": "数のしくみ",
    "type": "text",
    "question": "100が10こ集まるといくつ？",
    "answer": "1000",
    "explanation": "答えは「1000」。100を10こ集めると1000になるよ。"
  },
  {
    "id": "g2-round5-math-014",
    "grade": 2,
    "subject": "算数",
    "cat": "たし算",
    "type": "text",
    "question": "38＋27の答えは？",
    "answer": "65",
    "explanation": "答えは「65」。一の位と十の位に分けて計算しよう。"
  },
  {
    "id": "g2-round5-math-015",
    "grade": 2,
    "subject": "算数",
    "cat": "ひき算",
    "type": "text",
    "question": "72－38の答えは？",
    "answer": "34",
    "explanation": "答えは「34」。十の位からくり下げる計算を確かめよう。"
  },
  {
    "id": "g2-round5-math-016",
    "grade": 2,
    "subject": "算数",
    "cat": "かけ算",
    "type": "text",
    "question": "4×9の答えは？",
    "answer": "36",
    "explanation": "答えは「36」。九九の四九を思い出そう。"
  },
  {
    "id": "g2-round5-life-017",
    "grade": 2,
    "subject": "生活",
    "cat": "町たんけん",
    "type": "text",
    "question": "町たんけんで見つけたことを、あとで伝えるためにその場でしておくとよいことは？",
    "answer": "記録する",
    "explanation": "答えは「記録する」。見たことや聞いたことを、絵や言葉で記録しよう。"
  },
  {
    "id": "g2-round5-life-018",
    "grade": 2,
    "subject": "生活",
    "cat": "生きもの",
    "type": "text",
    "question": "生きものを育てるとき、すみかをその生きものに合うようにすることは大切？",
    "answer": "大切",
    "explanation": "答えは「大切」。生きもののすみかや食べ物を調べて世話をしよう。"
  },
  {
    "id": "g2-round5-life-019",
    "grade": 2,
    "subject": "生活",
    "cat": "安全",
    "type": "text",
    "question": "知らない人に連れて行かれそうになったとき、どうする？",
    "answer": "大声で助けを呼ぶ",
    "explanation": "答えは「大声で助けを呼ぶ」。近くの大人や周りの人に助けを求めよう。"
  },
  {
    "id": "g2-round5-japanese-020",
    "grade": 2,
    "subject": "国語",
    "cat": "書き方",
    "type": "text",
    "question": "文のはじめを一ます下げて書くのは、何のはじめ？",
    "answer": "段落",
    "explanation": "答えは「段落」。新しい段落のはじめは、一ます下げて書くよ。"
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
    "question": "水が氷になるとき、水の温度はふつう何℃より低くなる？",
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
    "question": "英語で「わたしの将来の夢は〜です。」は？",
    "answer": "My dream is to be ～.",
    "explanation": "答えは「My dream is to be ～.」。将来なりたいものを伝える表現だよ。"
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

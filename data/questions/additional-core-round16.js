// 小学2〜6年生の算数の基礎基本を補う追加問題・第16弾
// 筆算・倍数と約数・図形・単位・小数・分数・比・比例・円と体積・データの確認に限定する。
window.QUESTION_BANK_EXTRA = window.QUESTION_BANK_EXTRA || {};
const ROUND16_QUESTIONS = [
  {
    "id": "g2-round16-math-001",
    "grade": 2,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "58 ＋ 37 は いくつ？",
    "choices": [
      "95",
      "85",
      "105",
      "59"
    ],
    "answer": "95",
    "explanation": "1の くらいは 8＋7＝15で、1 くりあがるよ。こたえは 95だよ。",
    "hint": "37を わけて、58に たしてみよう。"
  },
  {
    "id": "g3-round16-math-002",
    "grade": 3,
    "subject": "算数",
    "cat": "計算",
    "type": "choice",
    "question": "436 + 258 は？",
    "answer": "694",
    "choices": ["649", "684", "694", "704"],
    "hint": "一のくらい、十のくらい、百のくらいの じゅんに たそう。",
    "explanation": "6 + 8 = 14。十のくらいに1を くり上げて、400 + 200 + 90 + 4 = 694だよ。"
  },
  {
    "id": "g2-round16-math-003",
    "grade": 2,
    "subject": "算数",
    "cat": "ひきざん",
    "type": "choice",
    "question": "82 － 49 は いくつ？",
    "choices": [
      "43",
      "23",
      "35",
      "33"
    ],
    "answer": "33",
    "explanation": "1の くらいが ひけないので、10を かりて ひくよ。こたえは 33だよ。",
    "hint": "82から 49を ひくよ。くらいに きをつけよう。"
  },
  {
    "id": "g3-round16-math-004",
    "grade": 3,
    "subject": "算数",
    "cat": "計算",
    "type": "choice",
    "question": "512 - 276 は？",
    "answer": "236",
    "choices": ["263", "236", "326", "364"],
    "hint": "位を そろえて、くり下がりに 気をつけよう。",
    "explanation": "512 - 200 = 312。312 - 76 = 236だから、答えは236だよ。"
  },
  {
    "id": "g3-round16-math-005",
    "grade": 3,
    "subject": "算数",
    "cat": "計算",
    "type": "choice",
    "question": "46 × 7 は？",
    "answer": "322",
    "choices": ["232", "312", "282", "322"],
    "hint": "40 × 7 と 6 × 7 に 分けて考えよう。",
    "explanation": "40 × 7 = 280、6 × 7 = 42。280 + 42 = 322だよ。"
  },
  {
    "id": "g3-round16-math-006",
    "grade": 3,
    "subject": "算数",
    "cat": "計算",
    "type": "choice",
    "question": "38 × 6 は？",
    "answer": "228",
    "choices": ["282", "218", "228", "188"],
    "hint": "30 × 6 と 8 × 6 に 分けて考えよう。",
    "explanation": "30 × 6 = 180、8 × 6 = 48。180 + 48 = 228だよ。"
  },
  {
    "id": "g3-round16-math-007",
    "grade": 3,
    "subject": "算数",
    "cat": "計算",
    "type": "choice",
    "question": "84 ÷ 6 は？",
    "answer": "14",
    "choices": ["14", "41", "16", "12"],
    "hint": "6のだんで、84に なる かけ算を さがそう。",
    "explanation": "6 × 14 = 84だから、84 ÷ 6 = 14だよ。"
  },
  {
    "id": "g3-round16-math-008",
    "grade": 3,
    "subject": "算数",
    "cat": "計算",
    "type": "choice",
    "question": "78 ÷ 6 は？",
    "answer": "13",
    "choices": ["13", "31", "11", "12"],
    "hint": "6に 何を かけると 78に なるかな。",
    "explanation": "6 × 13 = 78だから、78 ÷ 6 = 13だよ。"
  },
  {
    "id": "g4-round16-math-009",
    "grade": 4,
    "subject": "算数",
    "cat": "計算",
    "type": "choice",
    "question": "952 ÷ 4 は？",
    "answer": "238",
    "choices": ["228", "238", "283", "328"],
    "hint": "百のくらいから じゅんに わっていこう。",
    "explanation": "800 ÷ 4 = 200、120 ÷ 4 = 30、32 ÷ 4 = 8。200 + 30 + 8 = 238だよ。"
  },
  {
    "id": "g4-round16-math-010",
    "grade": 4,
    "subject": "算数",
    "cat": "計算",
    "type": "choice",
    "question": "735 ÷ 5 は？",
    "answer": "147",
    "choices": ["147", "137", "174", "417"],
    "hint": "百のくらいから じゅんに わっていこう。",
    "explanation": "500 ÷ 5 = 100、200 ÷ 5 = 40、35 ÷ 5 = 7。100 + 40 + 7 = 147だよ。"
  },
  {
    "id": "g5-round16-math-011",
    "grade": 5,
    "subject": "算数",
    "cat": "整数",
    "type": "choice",
    "question": "4と6の最小公倍数は？",
    "answer": "12",
    "choices": ["24", "12", "10", "21"],
    "hint": "4の倍数と 6の倍数を ならべて、共通する いちばん小さい数を さがそう。",
    "explanation": "4の倍数は4、8、12…、6の倍数は6、12…。共通するいちばん小さい数は12だよ。"
  },
  {
    "id": "g5-round16-math-012",
    "grade": 5,
    "subject": "算数",
    "cat": "整数",
    "type": "choice",
    "question": "9と12の最小公倍数は？",
    "answer": "36",
    "choices": ["36", "72", "21", "63"],
    "hint": "9の倍数と 12の倍数を ならべて、共通する いちばん小さい数を さがそう。",
    "explanation": "9の倍数は9、18、27、36…、12の倍数は12、24、36…。共通するいちばん小さい数は36だよ。"
  },
  {
    "id": "g5-round16-math-013",
    "grade": 5,
    "subject": "算数",
    "cat": "整数",
    "type": "choice",
    "question": "8と12の最大公約数は？",
    "answer": "4",
    "choices": ["2", "4", "24", "6"],
    "hint": "8の約数と 12の約数を ならべて、共通する いちばん大きい数を さがそう。",
    "explanation": "8の約数は1、2、4、8。12の約数は1、2、3、4、6、12。共通するいちばん大きい数は4だよ。"
  },
  {
    "id": "g5-round16-math-014",
    "grade": 5,
    "subject": "算数",
    "cat": "整数",
    "type": "choice",
    "question": "15と20の最大公約数は？",
    "answer": "5",
    "choices": ["60", "3", "5", "10"],
    "hint": "15の約数と 20の約数を ならべて、共通する いちばん大きい数を さがそう。",
    "explanation": "15の約数は1、3、5、15。20の約数は1、2、4、5、10、20。共通するいちばん大きい数は5だよ。"
  },
  {
    "id": "g4-round16-math-015",
    "grade": 4,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "直方体の見取り図で、見えない辺はどのようにかく？",
    "choices": [
      "点線でかく",
      "太い線でかく",
      "かかない",
      "色をぬる"
    ],
    "answer": "点線でかく",
    "hint": "見える辺と 見えない辺を 区別して かくよ。",
    "explanation": "直方体の見取り図では、見えない辺は点線でかくよ。"
  },
  {
    "id": "g4-round16-math-016",
    "grade": 4,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "立方体の見取り図で、見える面はいくつ？",
    "choices": [
      "1つ",
      "2つ",
      "3つ",
      "6つ"
    ],
    "answer": "3つ",
    "hint": "上・前・横の 3つの面が 見えるよ。",
    "explanation": "立方体の見取り図では、上・前・横の3つの面が見えるよ。"
  },
  {
    "id": "g5-round16-math-017",
    "grade": 5,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "円柱の見取り図で、上の面はどんな形に見える？",
    "choices": [
      "円",
      "だ円",
      "長方形",
      "三角形"
    ],
    "answer": "だ円",
    "hint": "ななめから 見ると、円は つぶれた形に 見えるよ。",
    "explanation": "円柱の見取り図では、上の円の面はだ円に見えるよ。"
  },
  {
    "id": "g4-round16-math-018",
    "grade": 4,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "直方体の展開図で、向かい合う2つの面の大きさは？",
    "choices": [
      "同じ",
      "ちがう",
      "半分",
      "2倍"
    ],
    "answer": "同じ",
    "hint": "向かい合う面は、ぴったり 重なるよ。",
    "explanation": "直方体の向かい合う面は、同じ大きさの長方形だよ。"
  },
  {
    "id": "g5-round16-math-019",
    "grade": 5,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "三角柱の展開図にある三角形の面は、全部でいくつ？",
    "choices": [
      "1つ",
      "2つ",
      "3つ",
      "4つ"
    ],
    "answer": "2つ",
    "hint": "三角柱の底面は 三角形が 2つだよ。",
    "explanation": "三角柱の展開図では、三角形の面が2つあるよ。"
  },
  {
    "id": "g6-round16-math-020",
    "grade": 6,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "円柱の展開図にある円の面は、全部でいくつ？",
    "choices": [
      "1つ",
      "2つ",
      "3つ",
      "4つ"
    ],
    "answer": "2つ",
    "hint": "円柱の底面は 円が 2つだよ。",
    "explanation": "円柱の展開図では、円の面が2つあるよ。"
  },
  {
    "id": "g3-round16-math-021",
    "grade": 3,
    "subject": "算数",
    "cat": "単位・量",
    "type": "choice",
    "question": "1分は何秒？",
    "answer": "60",
    "choices": ["90", "100", "30", "60"],
    "hint": "時計の秒針が 1周すると 何秒かな。",
    "explanation": "秒針が1周すると60秒。1分は60秒だよ。"
  },
  {
    "id": "g2-round16-math-022",
    "grade": 2,
    "subject": "算数",
    "cat": "とけい",
    "type": "choice",
    "question": "ごご8じの 1じかん あとは？",
    "choices": [
      "ごご7じ",
      "ごぜん9じ",
      "ごご9じ",
      "ごご10じ"
    ],
    "answer": "ごご9じ",
    "explanation": "8じから 1じかん たつと 9じだよ。",
    "hint": "みじかい はりが 1つ すすむよ。"
  },
  {
    "id": "g3-round16-math-023",
    "grade": 3,
    "subject": "算数",
    "cat": "単位・量",
    "type": "choice",
    "question": "150秒は何分何秒？",
    "choices": [
      "1分30秒",
      "1分50秒",
      "2分30秒",
      "2分50秒"
    ],
    "answer": "2分30秒",
    "hint": "60秒で 1分だよ。",
    "explanation": "150秒は、60秒が2つで120秒。のこり30秒で、2分30秒だよ。"
  },
  {
    "id": "g3-round16-math-024",
    "grade": 3,
    "subject": "算数",
    "cat": "単位・量",
    "type": "choice",
    "question": "2tは何kg？",
    "answer": "2000",
    "choices": ["1000", "2200", "2000", "200"],
    "hint": "1tは 1000kgだよ。",
    "explanation": "1tは1000kg。2tは1000kgの2つ分で2000kgだよ。"
  },
  {
    "id": "g3-round16-math-025",
    "grade": 3,
    "subject": "算数",
    "cat": "単位・量",
    "type": "choice",
    "question": "3000kgは何t？",
    "answer": "3",
    "choices": ["30", "2", "3", "6"],
    "hint": "1000kgで 1tだよ。",
    "explanation": "1000kgで1t。3000kgは1000kgの3つ分で3tだよ。"
  },
  {
    "id": "g4-round16-math-026",
    "grade": 4,
    "subject": "算数",
    "cat": "単位・量",
    "type": "choice",
    "question": "7m²は何cm²？",
    "answer": "70000",
    "choices": ["7000", "70700", "70000", "77000"],
    "hint": "1m²は 10000cm²だよ。",
    "explanation": "1m²は10000cm²。7m²は10000cm²の7つ分で70000cm²だよ。"
  },
  {
    "id": "g4-round16-math-027",
    "grade": 4,
    "subject": "算数",
    "cat": "単位・量",
    "type": "choice",
    "question": "80000cm²は何m²？",
    "answer": "8",
    "choices": ["8", "80", "4", "7"],
    "hint": "10000cm²で 1m²だよ。",
    "explanation": "10000cm²で1m²。80000cm²は10000cm²の8つ分で8m²だよ。"
  },
  {
    "id": "g5-round16-math-028",
    "grade": 5,
    "subject": "算数",
    "cat": "単位・量",
    "type": "choice",
    "question": "2m³は何L？",
    "answer": "2000",
    "choices": ["200", "1000", "2000", "2200"],
    "hint": "1m³は 1000Lだよ。",
    "explanation": "1m³は1000L。2m³は1000Lの2つ分で2000Lだよ。"
  },
  {
    "id": "g5-round16-math-029",
    "grade": 5,
    "subject": "算数",
    "cat": "単位・量",
    "type": "choice",
    "question": "3000cm³は何L？",
    "answer": "3",
    "choices": ["6", "30", "3", "2"],
    "hint": "1000cm³で 1Lだよ。",
    "explanation": "1000cm³で1L。3000cm³は1000cm³の3つ分で3Lだよ。"
  },
  {
    "id": "g3-round16-math-030",
    "grade": 3,
    "subject": "算数",
    "cat": "小数",
    "type": "choice",
    "question": "0.4 + 0.7 は？",
    "answer": "1.1",
    "choices": ["1.2", "0.3", "1.4", "1.1"],
    "hint": "0.1が 何こ分かで 考えよう。",
    "explanation": "0.4は0.1が4こ分、0.7は0.1が7こ分。あわせて0.1が11こ分で1.1だよ。"
  },
  {
    "id": "g3-round16-math-031",
    "grade": 3,
    "subject": "算数",
    "cat": "小数",
    "type": "choice",
    "question": "0.9 - 0.4 は？",
    "answer": "0.5",
    "choices": ["0.6", "1.3", "0.1", "0.5"],
    "hint": "0.1が 何こ分かで 考えよう。",
    "explanation": "0.9は0.1が9こ分、0.4は0.1が4こ分。9 - 4 = 5で、0.5だよ。"
  },
  {
    "id": "g4-round16-math-032",
    "grade": 4,
    "subject": "算数",
    "cat": "小数",
    "type": "choice",
    "question": "1.2 + 0.8 は？",
    "answer": "2",
    "choices": ["2", "2.8", "1", "0.4"],
    "hint": "小数点の位置を そろえて計算しよう。",
    "explanation": "1.2 + 0.8 = 2.0。答えは2だよ。"
  },
  {
    "id": "g4-round16-math-033",
    "grade": 4,
    "subject": "算数",
    "cat": "小数",
    "type": "choice",
    "question": "2.5 - 1.3 は？",
    "answer": "1.2",
    "choices": ["1.8", "2.1", "1.2", "3.8"],
    "hint": "小数点の位置を そろえて計算しよう。",
    "explanation": "2.5 - 1.3 = 1.2だよ。"
  },
  {
    "id": "g6-round16-math-034",
    "grade": 6,
    "subject": "算数",
    "cat": "小数",
    "type": "choice",
    "question": "3.6 + 2.4 は？",
    "answer": "6",
    "choices": ["5", "12", "1.2", "6"],
    "hint": "小数点の位置を そろえて計算しよう。",
    "explanation": "3.6 + 2.4 = 6.0。答えは6だよ。"
  },
  {
    "id": "g6-round16-math-035",
    "grade": 6,
    "subject": "算数",
    "cat": "小数",
    "type": "choice",
    "question": "5.8 - 2.3 は？",
    "answer": "3.5",
    "choices": ["8.1", "3.5", "3.3", "5.3"],
    "hint": "小数点の位置を そろえて計算しよう。",
    "explanation": "5.8 - 2.3 = 3.5だよ。"
  },
  {
    "id": "g6-round16-math-036",
    "grade": 6,
    "subject": "算数",
    "cat": "小数",
    "type": "choice",
    "question": "1.25 + 0.75 は？",
    "answer": "2",
    "choices": ["2", "0.5", "2.5", "1"],
    "hint": "100分の1の くらいまで そろえて計算しよう。",
    "explanation": "1.25 + 0.75 = 2.00。答えは2だよ。"
  },
  {
    "id": "g6-round16-math-037",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "1/2 + 1/3 は？",
    "choices": [
      "2/5",
      "5/6",
      "1/6",
      "1"
    ],
    "answer": "5/6",
    "hint": "分母を 6に そろえて通分しよう。",
    "explanation": "1/2 = 3/6、1/3 = 2/6。3/6 + 2/6 = 5/6だよ。"
  },
  {
    "id": "g6-round16-math-038",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "1/4 + 1/2 は？",
    "choices": [
      "1/6",
      "2/6",
      "3/4",
      "1/2"
    ],
    "answer": "3/4",
    "hint": "分母を 4に そろえて通分しよう。",
    "explanation": "1/2 = 2/4。1/4 + 2/4 = 3/4だよ。"
  },
  {
    "id": "g6-round16-math-039",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "2/3 - 1/6 は？",
    "choices": [
      "1/6",
      "1/3",
      "1/2",
      "5/6"
    ],
    "answer": "1/2",
    "hint": "分母を 6に そろえて通分しよう。",
    "explanation": "2/3 = 4/6。4/6 - 1/6 = 3/6 = 1/2だよ。"
  },
  {
    "id": "g6-round16-math-040",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "3/4 - 1/3 は？",
    "choices": [
      "1/3",
      "1/2",
      "5/12",
      "2/7"
    ],
    "answer": "5/12",
    "hint": "分母を 12に そろえて通分しよう。",
    "explanation": "3/4 = 9/12、1/3 = 4/12。9/12 - 4/12 = 5/12だよ。"
  },
  {
    "id": "g5-round16-math-041",
    "grade": 5,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "1 2/5 + 2 1/5 は？",
    "choices": [
      "3 1/5",
      "3 3/5",
      "4 3/5",
      "3 2/5"
    ],
    "answer": "3 3/5",
    "hint": "整数どうし、分数どうしで たそう。",
    "explanation": "1 + 2 = 3、2/5 + 1/5 = 3/5。あわせて3 3/5だよ。"
  },
  {
    "id": "g5-round16-math-042",
    "grade": 5,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "3 3/4 - 1 1/4 は？",
    "choices": [
      "2 1/4",
      "2 1/2",
      "2 3/4",
      "1 1/2"
    ],
    "answer": "2 1/2",
    "hint": "整数どうし、分数どうしで ひこう。",
    "explanation": "3 - 1 = 2、3/4 - 1/4 = 2/4 = 1/2。あわせて2 1/2だよ。"
  },
  {
    "id": "g6-round16-math-043",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "3/4 × 4 は？",
    "choices": [
      "3",
      "4",
      "3/16",
      "12/4"
    ],
    "answer": "3",
    "hint": "分子に 整数を かけよう。",
    "explanation": "3/4 × 4 = 12/4 = 3だよ。"
  },
  {
    "id": "g6-round16-math-044",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "4/5 ÷ 2 は？",
    "choices": [
      "2/5",
      "4/10",
      "8/5",
      "2/10"
    ],
    "answer": "2/5",
    "hint": "分母に 整数を かけよう。",
    "explanation": "4/5 ÷ 2 = 4/10 = 2/5だよ。"
  },
  {
    "id": "g6-round16-math-045",
    "grade": 6,
    "subject": "算数",
    "cat": "比",
    "type": "choice",
    "question": "4:10 の比の値は？",
    "choices": [
      "2/5",
      "5/2",
      "2/3",
      "4/5"
    ],
    "answer": "2/5",
    "hint": "前の数を 後ろの数で わろう。",
    "explanation": "4 ÷ 10 = 2/5。比の値は2/5だよ。"
  },
  {
    "id": "g6-round16-math-046",
    "grade": 6,
    "subject": "算数",
    "cat": "比",
    "type": "choice",
    "question": "9:12 の比の値は？",
    "choices": [
      "3/4",
      "4/3",
      "2/3",
      "3/2"
    ],
    "answer": "3/4",
    "hint": "前の数を 後ろの数で わろう。",
    "explanation": "9 ÷ 12 = 3/4。比の値は3/4だよ。"
  },
  {
    "id": "g6-round16-math-047",
    "grade": 6,
    "subject": "算数",
    "cat": "比",
    "type": "choice",
    "question": "5:7 と等しい比は？",
    "choices": [
      "10:12",
      "10:14",
      "15:17",
      "5:14"
    ],
    "answer": "10:14",
    "hint": "両方の数に 同じ数を かけよう。",
    "explanation": "5と7に2をかけると10:14。等しい比は10:14だよ。"
  },
  {
    "id": "g6-round16-math-048",
    "grade": 6,
    "subject": "算数",
    "cat": "比",
    "type": "choice",
    "question": "4:5 と等しい比は？",
    "choices": [
      "8:9",
      "12:15",
      "4:10",
      "9:10"
    ],
    "answer": "12:15",
    "hint": "両方の数に 同じ数を かけよう。",
    "explanation": "4と5に3をかけると12:15。等しい比は12:15だよ。"
  },
  {
    "id": "g6-round16-math-049",
    "grade": 6,
    "subject": "算数",
    "cat": "比",
    "type": "choice",
    "question": "4:5 の比で、合計が36のとき、小さい方はいくつ？",
    "answer": "16",
    "choices": ["9", "16", "61", "20"],
    "hint": "4 + 5 = 9。36を 9で わって、1つ分を 求めよう。",
    "explanation": "1つ分は36 ÷ 9 = 4。小さい方は4 × 4 = 16だよ。"
  },
  {
    "id": "g6-round16-math-050",
    "grade": 6,
    "subject": "算数",
    "cat": "比",
    "type": "choice",
    "question": "5:3 の比で、合計が32のとき、大きい方はいくつ？",
    "answer": "20",
    "choices": ["15", "20", "27", "12"],
    "hint": "5 + 3 = 8。32を 8で わって、1つ分を 求めよう。",
    "explanation": "1つ分は32 ÷ 8 = 4。大きい方は5 × 4 = 20だよ。"
  },
  {
    "id": "g6-round16-math-051",
    "grade": 6,
    "subject": "算数",
    "cat": "比例",
    "type": "choice",
    "question": "表で、xが1のときyが4、xが2のときyが8です。xが5のとき、yはいくつ？",
    "answer": "20",
    "choices": ["20", "9", "16", "25"],
    "hint": "yは xの何倍に なっているかな。",
    "explanation": "yはxの4倍になっているよ。4 × 5 = 20だよ。"
  },
  {
    "id": "g6-round16-math-052",
    "grade": 6,
    "subject": "算数",
    "cat": "比例",
    "type": "choice",
    "question": "表で、xが2のときyが6、xが3のときyが9です。xが7のとき、yはいくつ？",
    "answer": "21",
    "choices": ["12", "28", "21", "10"],
    "hint": "yは xの何倍に なっているかな。",
    "explanation": "yはxの3倍になっているよ。3 × 7 = 21だよ。"
  },
  {
    "id": "g6-round16-math-053",
    "grade": 6,
    "subject": "算数",
    "cat": "比例",
    "type": "choice",
    "question": "比例のグラフで、xが2のときyが4です。xが5のとき、yはいくつ？",
    "answer": "10",
    "choices": ["20", "7", "12", "10"],
    "hint": "グラフから、yは xの何倍か 読み取ろう。",
    "explanation": "yはxの2倍になっているよ。2 × 5 = 10だよ。"
  },
  {
    "id": "g6-round16-math-054",
    "grade": 6,
    "subject": "算数",
    "cat": "比例",
    "type": "choice",
    "question": "比例のグラフで、xが1のときyが5です。xが3のとき、yはいくつ？",
    "answer": "15",
    "choices": ["10", "15", "8", "51"],
    "hint": "グラフから、yは xの何倍か 読み取ろう。",
    "explanation": "yはxの5倍になっているよ。5 × 3 = 15だよ。"
  },
  {
    "id": "g6-round16-math-055",
    "grade": 6,
    "subject": "算数",
    "cat": "比例",
    "type": "choice",
    "question": "2mのリボンが100円のとき、同じリボン5mでは何円？",
    "answer": "250",
    "choices": ["200", "520", "250", "500"],
    "hint": "1mの ねだんを 求めてから、5m分を 計算しよう。",
    "explanation": "1mは100 ÷ 2 = 50円。5mでは50 × 5 = 250円だよ。"
  },
  {
    "id": "g6-round16-math-056",
    "grade": 6,
    "subject": "算数",
    "cat": "比例",
    "type": "choice",
    "question": "3個で240円のりんごを、同じねだんで7個買うと何円？",
    "answer": "560",
    "choices": ["650", "480", "560", "1680"],
    "hint": "1個の ねだんを 求めてから、7個分を 計算しよう。",
    "explanation": "1個は240 ÷ 3 = 80円。7個では80 × 7 = 560円だよ。"
  },
  {
    "id": "g6-round16-math-057",
    "grade": 6,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "半径4cmの円の面積は？（円周率3.14）",
    "choices": [
      "12.56cm²",
      "25.12cm²",
      "50.24cm²",
      "200.96cm²"
    ],
    "answer": "50.24cm²",
    "hint": "半径×半径×3.14で 求めよう。",
    "explanation": "4 × 4 × 3.14 = 50.24。面積は50.24cm²だよ。"
  },
  {
    "id": "g6-round16-math-058",
    "grade": 6,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "半径2cmの円の面積は？（円周率3.14）",
    "choices": [
      "6.28cm²",
      "12.56cm²",
      "25.12cm²",
      "50.24cm²"
    ],
    "answer": "12.56cm²",
    "hint": "半径×半径×3.14で 求めよう。",
    "explanation": "2 × 2 × 3.14 = 12.56。面積は12.56cm²だよ。"
  },
  {
    "id": "g6-round16-math-059",
    "grade": 6,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "底面の半径が3cm、高さが5cmの円柱の体積は？（円周率3.14）",
    "choices": [
      "47.1cm³",
      "94.2cm³",
      "141.3cm³",
      "282.6cm³"
    ],
    "answer": "141.3cm³",
    "hint": "底面積×高さで 求めよう。",
    "explanation": "底面積は3 × 3 × 3.14 = 28.26。28.26 × 5 = 141.3cm³だよ。"
  },
  {
    "id": "g6-round16-math-060",
    "grade": 6,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "底面の半径が4cm、高さが10cmの円柱の体積は？（円周率3.14）",
    "choices": [
      "125.6cm³",
      "251.2cm³",
      "502.4cm³",
      "1004.8cm³"
    ],
    "answer": "502.4cm³",
    "hint": "底面積×高さで 求めよう。",
    "explanation": "底面積は4 × 4 × 3.14 = 50.24。50.24 × 10 = 502.4cm³だよ。"
  },
  {
    "id": "g6-round16-math-061",
    "grade": 6,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "半径10cmの円の形をした花だんの面積は？（円周率3.14）",
    "choices": [
      "31.4cm²",
      "62.8cm²",
      "314cm²",
      "628cm²"
    ],
    "answer": "314cm²",
    "hint": "半径×半径×3.14で 求めよう。",
    "explanation": "10 × 10 × 3.14 = 314。面積は314cm²だよ。"
  },
  {
    "id": "g6-round16-math-062",
    "grade": 6,
    "subject": "算数",
    "cat": "データ",
    "type": "choice",
    "question": "テストの点数の度数分布表で、50点以上60点未満が4人、60点以上70点未満が9人、70点以上80点未満が6人です。60点以上80点未満は何人？",
    "answer": "15",
    "choices": ["19", "13", "51", "15"],
    "hint": "60点以上70点未満と、70点以上80点未満を あわせよう。",
    "explanation": "9 + 6 = 15。60点以上80点未満は15人だよ。"
  },
  {
    "id": "g6-round16-math-063",
    "grade": 6,
    "subject": "算数",
    "cat": "データ",
    "type": "choice",
    "question": "テストの点数の度数分布表で、50点以上60点未満が4人、60点以上70点未満が9人、70点以上80点未満が6人です。テストを受けた人はぜんぶで何人？",
    "answer": "19",
    "choices": ["13", "19", "91", "15"],
    "hint": "3つの階級の度数を あわせよう。",
    "explanation": "4 + 9 + 6 = 19。ぜんぶで19人だよ。"
  },
  {
    "id": "g5-round16-math-064",
    "grade": 5,
    "subject": "算数",
    "cat": "データ",
    "type": "choice",
    "question": "70点、80点、90点のテストの平均点は何点？",
    "answer": "80",
    "choices": ["85", "240", "80", "75"],
    "hint": "3つの点数を たして、3で わろう。",
    "explanation": "(70 + 80 + 90) ÷ 3 = 240 ÷ 3 = 80。平均は80点だよ。"
  },
  {
    "id": "g5-round16-math-065",
    "grade": 5,
    "subject": "算数",
    "cat": "データ",
    "type": "choice",
    "question": "5点、10点、15点、20点、25点の平均は何点？",
    "answer": "15",
    "choices": ["15", "20", "25", "51"],
    "hint": "5つの数を たして、5で わろう。",
    "explanation": "(5 + 10 + 15 + 20 + 25) ÷ 5 = 75 ÷ 5 = 15。平均は15点だよ。"
  },
  {
    "id": "g3-round16-math-066",
    "grade": 3,
    "subject": "算数",
    "cat": "データ",
    "type": "choice",
    "question": "棒グラフで、りんごの棒は30、みかんの棒は20を表しています。りんごはみかんより何こ多い？",
    "answer": "10",
    "choices": ["50", "9", "10", "20"],
    "hint": "棒の長さの ちがいを くらべよう。",
    "explanation": "30 - 20 = 10。りんごはみかんより10こ多いよ。"
  },
  {
    "id": "g5-round16-math-067",
    "grade": 5,
    "subject": "算数",
    "cat": "データ",
    "type": "choice",
    "question": "円グラフで、すきな動物は、犬が40%、猫が35%です。犬と猫を合わせると何%？",
    "answer": "75",
    "choices": ["5", "57", "65", "75"],
    "hint": "2つの割合を たそう。",
    "explanation": "40 + 35 = 75。犬と猫を合わせると75%だよ。"
  },
  {
    "id": "g5-round16-math-068",
    "grade": 5,
    "subject": "算数",
    "cat": "データ",
    "type": "choice",
    "question": "帯グラフで、全体が50人のクラスで、女の子が40%です。女の子は何人？",
    "answer": "20",
    "choices": ["40", "20", "25", "30"],
    "hint": "50人の 40%を 求めよう。",
    "explanation": "50 × 0.4 = 20。女の子は20人だよ。"
  }
];
const ROUND16_SUBJECT_KEYS = {"国語":"japanese","算数":"math","生活":"life","理科":"science","社会":"social","英語":"english","家庭":"home"};
ROUND16_QUESTIONS.forEach((q) => {
  const key = String(q.grade) + '-' + ROUND16_SUBJECT_KEYS[q.subject];
  if (!window.QUESTION_BANK_EXTRA[key]) window.QUESTION_BANK_EXTRA[key] = [];
  window.QUESTION_BANK_EXTRA[key].push(q);
});

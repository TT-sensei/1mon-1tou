// 第26弾・算数の基礎基本の抜けを補う追加問題（四択200問）
// 計算80問、単位・時刻40問、図形・面積・体積・角度40問、割合・比・比例・平均・データ40問。小学校の範囲で、薄い分野を優先した。
window.QUESTION_BANK_EXTRA = window.QUESTION_BANK_EXTRA || {};
const ROUND26_QUESTIONS = [
  {
    "id": "g1-round26-math-001",
    "grade": 1,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "4＋5＋6は いくつ？",
    "choices": [
      "15",
      "18",
      "25",
      "5"
    ],
    "answer": "15",
    "explanation": "4と6で10。10に5をたすと15だよ。",
    "hint": "10になるくみあわせをさがそう。"
  },
  {
    "id": "g1-round26-math-002",
    "grade": 1,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "7＋3＋5は いくつ？",
    "choices": [
      "18",
      "12",
      "15",
      "16"
    ],
    "answer": "15",
    "explanation": "7と3で10。10に5をたすと15だよ。",
    "hint": "はじめの2つをたそう。"
  },
  {
    "id": "g1-round26-math-003",
    "grade": 1,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "6＋6＋4は いくつ？",
    "choices": [
      "16",
      "12",
      "13",
      "20"
    ],
    "answer": "16",
    "explanation": "6と4で10。10に6をたすと16だよ。",
    "hint": "10になるくみあわせをさがそう。"
  },
  {
    "id": "g1-round26-math-004",
    "grade": 1,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "9＋8＋3は いくつ？",
    "choices": [
      "22",
      "19",
      "20",
      "21"
    ],
    "answer": "20",
    "explanation": "9に1をたすと10。のこりの8と2でも10。あわせて20だよ。",
    "hint": "10のかたまりを2つつくろう。"
  },
  {
    "id": "g1-round26-math-005",
    "grade": 1,
    "subject": "算数",
    "cat": "けいさん",
    "type": "choice",
    "question": "□＋5＝12。□にはいるかずは？",
    "choices": [
      "10",
      "5",
      "7",
      "9"
    ],
    "answer": "7",
    "explanation": "7に5をたすと12になるよ。",
    "hint": "5から12までいくつかな。"
  },
  {
    "id": "g1-round26-math-006",
    "grade": 1,
    "subject": "算数",
    "cat": "けいさん",
    "type": "choice",
    "question": "□＋7＝14。□にはいるかずは？",
    "choices": [
      "17",
      "10",
      "5",
      "7"
    ],
    "answer": "7",
    "explanation": "7に7をたすと14になるよ。",
    "hint": "7から14までいくつかな。"
  },
  {
    "id": "g1-round26-math-007",
    "grade": 1,
    "subject": "算数",
    "cat": "けいさん",
    "type": "choice",
    "question": "□＋8＝11。□にはいるかずは？",
    "choices": [
      "6",
      "13",
      "3",
      "0"
    ],
    "answer": "3",
    "explanation": "3に8をたすと11になるよ。",
    "hint": "8から11までいくつかな。"
  },
  {
    "id": "g1-round26-math-008",
    "grade": 1,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "9＋5は いくつ？",
    "choices": [
      "17",
      "11",
      "4",
      "14"
    ],
    "answer": "14",
    "explanation": "9に1をたすと10。のこりの4をたすと14だよ。",
    "hint": "9にいくつたすと10になるかな。"
  },
  {
    "id": "g1-round26-math-009",
    "grade": 1,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "9＋4は いくつ？",
    "choices": [
      "12",
      "15",
      "23",
      "13"
    ],
    "answer": "13",
    "explanation": "9に1をたすと10。のこりの3をたすと13だよ。",
    "hint": "9にいくつたすと10になるかな。"
  },
  {
    "id": "g1-round26-math-010",
    "grade": 1,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "5＋8は いくつ？",
    "choices": [
      "11",
      "3",
      "14",
      "13"
    ],
    "answer": "13",
    "explanation": "5に5をたすと10。のこりの3をたすと13だよ。",
    "hint": "5にいくつたすと10になるかな。"
  },
  {
    "id": "g1-round26-math-011",
    "grade": 1,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "7＋6は いくつ？",
    "choices": [
      "13",
      "23",
      "16",
      "10"
    ],
    "answer": "13",
    "explanation": "7に3をたすと10。のこりの3をたすと13だよ。",
    "hint": "7にいくつたすと10になるかな。"
  },
  {
    "id": "g1-round26-math-012",
    "grade": 1,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "9＋7は いくつ？",
    "choices": [
      "16",
      "19",
      "6",
      "13"
    ],
    "answer": "16",
    "explanation": "9に1をたすと10。のこりの6をたすと16だよ。",
    "hint": "9にいくつたすと10になるかな。"
  },
  {
    "id": "g1-round26-math-013",
    "grade": 1,
    "subject": "算数",
    "cat": "とけい",
    "type": "choice",
    "question": "みじかいはりが3をすぎ、ながいはりが6。なんじ？",
    "choices": [
      "3じ",
      "3じはん",
      "6じ",
      "6じはん"
    ],
    "answer": "3じはん",
    "explanation": "ながいはりが6のときは「はん」。3じはんだよ。",
    "hint": "みじかいはりは3をすぎたよ。"
  },
  {
    "id": "g1-round26-math-014",
    "grade": 1,
    "subject": "算数",
    "cat": "とけい",
    "type": "choice",
    "question": "みじかいはりが7、ながいはりが12。なんじ？",
    "choices": [
      "7じはん",
      "12じ",
      "5じ",
      "7じ"
    ],
    "answer": "7じ",
    "explanation": "ながいはりが12で、みじかいはりが7。7じだよ。",
    "hint": "みじかいはりをみよう。"
  },
  {
    "id": "g1-round26-math-015",
    "grade": 1,
    "subject": "算数",
    "cat": "とけい",
    "type": "choice",
    "question": "みじかいはりが10、ながいはりが12。なんじ？",
    "choices": [
      "8じ",
      "10じはん",
      "12じ",
      "10じ"
    ],
    "answer": "10じ",
    "explanation": "ながいはりが12で、みじかいはりが10。10じだよ。",
    "hint": "みじかいはりをみよう。"
  },
  {
    "id": "g1-round26-math-016",
    "grade": 1,
    "subject": "算数",
    "cat": "ながさ",
    "type": "choice",
    "question": "3つぶんより5つぶんながいは、なんつぶん？",
    "choices": [
      "5つぶん",
      "8つぶん",
      "11つぶん",
      "2つぶん"
    ],
    "answer": "8つぶん",
    "explanation": "3＋5＝8。8つぶんだよ。",
    "hint": "3つぶんに5つぶんをたそう。"
  },
  {
    "id": "g1-round26-math-017",
    "grade": 1,
    "subject": "算数",
    "cat": "かさ",
    "type": "choice",
    "question": "こっぷ3はいぶんに2はいぶんたすと、なんはいぶん？",
    "choices": [
      "1はいぶん",
      "5はいぶん",
      "6はいぶん",
      "2はいぶん"
    ],
    "answer": "5はいぶん",
    "explanation": "3＋2＝5。あわせて5はいぶんだよ。",
    "hint": "はいのかずをあわせよう。"
  },
  {
    "id": "g1-round26-math-018",
    "grade": 1,
    "subject": "算数",
    "cat": "かたち",
    "type": "choice",
    "question": "ながしかくのへんはなんぼん？",
    "choices": [
      "5ぼん",
      "3ぼん",
      "4ぼん",
      "2ぼん"
    ],
    "answer": "4ぼん",
    "explanation": "ながしかくのへんをかぞえると4ぼんだよ。",
    "hint": "へんをゆびでかぞえよう。"
  },
  {
    "id": "g1-round26-math-019",
    "grade": 1,
    "subject": "算数",
    "cat": "かたち",
    "type": "choice",
    "question": "さんかくのかどはいくつ？",
    "choices": [
      "6つ",
      "2つ",
      "4つ",
      "3つ"
    ],
    "answer": "3つ",
    "explanation": "さんかくのかどをかぞえると3つだよ。",
    "hint": "かどをゆびでかぞえよう。"
  },
  {
    "id": "g1-round26-math-020",
    "grade": 1,
    "subject": "算数",
    "cat": "かたち",
    "type": "choice",
    "question": "まっすぐなせんでかこまれたかたちは？",
    "choices": [
      "ぼう",
      "まるいかたち",
      "まる",
      "さんかく"
    ],
    "answer": "さんかく",
    "explanation": "さんかくはまっすぐなせんでかこまれているよ。",
    "hint": "せんがまっすぐかみよう。"
  },
  {
    "id": "g1-round26-math-021",
    "grade": 1,
    "subject": "算数",
    "cat": "かたち",
    "type": "choice",
    "question": "つみきがたてに3こ、よこに2れつ。ぜんぶでなんこ？",
    "choices": [
      "9こ",
      "5こ",
      "4こ",
      "6こ"
    ],
    "answer": "6こ",
    "explanation": "3こが2れつあるよ。3＋3＝6で6こだよ。",
    "hint": "1れつずつかぞえよう。"
  },
  {
    "id": "g1-round26-math-022",
    "grade": 1,
    "subject": "算数",
    "cat": "かたち",
    "type": "choice",
    "question": "つみやすいかたちはどれ？",
    "choices": [
      "さんかく",
      "まる",
      "はこのかたち",
      "たま"
    ],
    "answer": "はこのかたち",
    "explanation": "はこのかたちはたいらなめんがあってつみやすいよ。",
    "hint": "たいらなめんがあるかみよう。"
  },
  {
    "id": "g2-round26-math-023",
    "grade": 2,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "46 ＋ 37 は いくつ？",
    "choices": [
      "73",
      "83",
      "93",
      "38"
    ],
    "answer": "83",
    "explanation": "1の くらいは 6＋7＝13で、1 くりあがるよ。こたえは 83だよ。",
    "hint": "37を わけて、46に たしてみよう。"
  },
  {
    "id": "g2-round26-math-024",
    "grade": 2,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "58 ＋ 26 は いくつ？",
    "choices": [
      "84",
      "74",
      "94",
      "48"
    ],
    "answer": "84",
    "explanation": "1の くらいは 8＋6＝14で、1 くりあがるよ。こたえは 84だよ。",
    "hint": "26を わけて、58に たしてみよう。"
  },
  {
    "id": "g2-round26-math-025",
    "grade": 2,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "69 ＋ 24 は いくつ？",
    "choices": [
      "83",
      "103",
      "39",
      "93"
    ],
    "answer": "93",
    "explanation": "1の くらいは 9＋4＝13で、1 くりあがるよ。こたえは 93だよ。",
    "hint": "24を わけて、69に たしてみよう。"
  },
  {
    "id": "g2-round26-math-026",
    "grade": 2,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "37 ＋ 48 は いくつ？",
    "choices": [
      "75",
      "95",
      "85",
      "58"
    ],
    "answer": "85",
    "explanation": "1の くらいは 7＋8＝15で、1 くりあがるよ。こたえは 85だよ。",
    "hint": "48を わけて、37に たしてみよう。"
  },
  {
    "id": "g2-round26-math-027",
    "grade": 2,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "75 ＋ 18 は いくつ？",
    "choices": [
      "83",
      "93",
      "103",
      "39"
    ],
    "answer": "93",
    "explanation": "1の くらいは 5＋8＝13で、1 くりあがるよ。こたえは 93だよ。",
    "hint": "18を わけて、75に たしてみよう。"
  },
  {
    "id": "g2-round26-math-028",
    "grade": 2,
    "subject": "算数",
    "cat": "ひきざん",
    "type": "choice",
    "question": "82 － 47 は いくつ？",
    "choices": [
      "35",
      "45",
      "25",
      "53"
    ],
    "answer": "35",
    "explanation": "1の くらいが ひけないので、10を かりて ひくよ。こたえは 35だよ。",
    "hint": "82から 47を ひくよ。くらいに きをつけよう。"
  },
  {
    "id": "g2-round26-math-029",
    "grade": 2,
    "subject": "算数",
    "cat": "ひきざん",
    "type": "choice",
    "question": "73 － 38 は いくつ？",
    "choices": [
      "45",
      "25",
      "53",
      "35"
    ],
    "answer": "35",
    "explanation": "1の くらいが ひけないので、10を かりて ひくよ。こたえは 35だよ。",
    "hint": "73から 38を ひくよ。くらいに きをつけよう。"
  },
  {
    "id": "g2-round26-math-030",
    "grade": 2,
    "subject": "算数",
    "cat": "ひきざん",
    "type": "choice",
    "question": "91 － 48 は いくつ？",
    "choices": [
      "53",
      "33",
      "43",
      "34"
    ],
    "answer": "43",
    "explanation": "1の くらいが ひけないので、10を かりて ひくよ。こたえは 43だよ。",
    "hint": "91から 48を ひくよ。くらいに きをつけよう。"
  },
  {
    "id": "g2-round26-math-031",
    "grade": 2,
    "subject": "算数",
    "cat": "ひきざん",
    "type": "choice",
    "question": "64 － 29 は いくつ？",
    "choices": [
      "45",
      "35",
      "25",
      "53"
    ],
    "answer": "35",
    "explanation": "1の くらいが ひけないので、10を かりて ひくよ。こたえは 35だよ。",
    "hint": "64から 29を ひくよ。くらいに きをつけよう。"
  },
  {
    "id": "g2-round26-math-032",
    "grade": 2,
    "subject": "算数",
    "cat": "かけざん",
    "type": "choice",
    "question": "1ふくろに 6こずつ、4ふくろ ある。ぜんぶで なんこ？",
    "choices": [
      "24こ",
      "10こ",
      "18こ",
      "30こ"
    ],
    "answer": "24こ",
    "explanation": "6×4＝24で、24こだよ。",
    "hint": "6が 4こ あるよ。"
  },
  {
    "id": "g2-round26-math-033",
    "grade": 2,
    "subject": "算数",
    "cat": "かけざん",
    "type": "choice",
    "question": "1ふくろに 7こずつ、5ふくろ ある。ぜんぶで なんこ？",
    "choices": [
      "12こ",
      "28こ",
      "42こ",
      "35こ"
    ],
    "answer": "35こ",
    "explanation": "7×5＝35で、35こだよ。",
    "hint": "7が 5こ あるよ。"
  },
  {
    "id": "g2-round26-math-034",
    "grade": 2,
    "subject": "算数",
    "cat": "かけざん",
    "type": "choice",
    "question": "1ふくろに 8こずつ、6ふくろ ある。ぜんぶで なんこ？",
    "choices": [
      "14こ",
      "40こ",
      "48こ",
      "56こ"
    ],
    "answer": "48こ",
    "explanation": "8×6＝48で、48こだよ。",
    "hint": "8が 6こ あるよ。"
  },
  {
    "id": "g2-round26-math-035",
    "grade": 2,
    "subject": "算数",
    "cat": "けいさん",
    "type": "choice",
    "question": "□ － 28 ＝ 34。□に はいる かずは？",
    "choices": [
      "52",
      "62",
      "72",
      "6"
    ],
    "answer": "62",
    "explanation": "34に 28を たすと 62だよ。",
    "hint": "34＋28を かんがえよう。"
  },
  {
    "id": "g2-round26-math-036",
    "grade": 2,
    "subject": "算数",
    "cat": "けいさん",
    "type": "choice",
    "question": "□ － 35 ＝ 47。□に はいる かずは？",
    "choices": [
      "82",
      "72",
      "92",
      "12"
    ],
    "answer": "82",
    "explanation": "47に 35を たすと 82だよ。",
    "hint": "47＋35を かんがえよう。"
  },
  {
    "id": "g2-round26-math-037",
    "grade": 2,
    "subject": "算数",
    "cat": "ながさ",
    "type": "choice",
    "question": "7cmは なんmm？",
    "choices": [
      "7mm",
      "700mm",
      "17mm",
      "70mm"
    ],
    "answer": "70mm",
    "explanation": "1cmが 10mmだから、7cmは 70mmだよ。",
    "hint": "10mmが 7こ あるよ。"
  },
  {
    "id": "g2-round26-math-038",
    "grade": 2,
    "subject": "算数",
    "cat": "ながさ",
    "type": "choice",
    "question": "9cmは なんmm？",
    "choices": [
      "9mm",
      "900mm",
      "90mm",
      "19mm"
    ],
    "answer": "90mm",
    "explanation": "1cmが 10mmだから、9cmは 90mmだよ。",
    "hint": "10mmが 9こ あるよ。"
  },
  {
    "id": "g2-round26-math-039",
    "grade": 2,
    "subject": "算数",
    "cat": "ながさ",
    "type": "choice",
    "question": "12cmは なんmm？",
    "choices": [
      "12mm",
      "120mm",
      "1200mm",
      "102mm"
    ],
    "answer": "120mm",
    "explanation": "1cmが 10mmだから、12cmは 120mmだよ。",
    "hint": "10mmが 12こ あるよ。"
  },
  {
    "id": "g2-round26-math-040",
    "grade": 2,
    "subject": "算数",
    "cat": "ながさ",
    "type": "choice",
    "question": "15cmは なんmm？",
    "choices": [
      "150mm",
      "15mm",
      "1500mm",
      "105mm"
    ],
    "answer": "150mm",
    "explanation": "1cmが 10mmだから、15cmは 150mmだよ。",
    "hint": "10mmが 15こ あるよ。"
  },
  {
    "id": "g2-round26-math-041",
    "grade": 2,
    "subject": "算数",
    "cat": "かさ",
    "type": "choice",
    "question": "2Lは なんdL？",
    "choices": [
      "2dL",
      "12dL",
      "200dL",
      "20dL"
    ],
    "answer": "20dL",
    "explanation": "1Lが 10dLだから、2Lは 20dLだよ。",
    "hint": "10dLが 2こ あるよ。"
  },
  {
    "id": "g2-round26-math-042",
    "grade": 2,
    "subject": "算数",
    "cat": "かさ",
    "type": "choice",
    "question": "35dLは、なんL なんdL？",
    "choices": [
      "35L",
      "4L5dL",
      "5L3dL",
      "3L5dL"
    ],
    "answer": "3L5dL",
    "explanation": "10dLが 1Lだから、35dLは 3L5dLだよ。",
    "hint": "30dLを Lに なおそう。"
  },
  {
    "id": "g2-round26-math-043",
    "grade": 2,
    "subject": "算数",
    "cat": "とけい",
    "type": "choice",
    "question": "2じ40ぷんの 35ふん あとは？",
    "choices": [
      "2じ75ふん",
      "3じ25ふん",
      "3じ15ふん",
      "4じ15ふん"
    ],
    "answer": "3じ15ふん",
    "explanation": "40ぷんに 35ふん たすと 75ふん、1じかん15ふんだよ。",
    "hint": "60ぷんで 1じかんに なるよ。"
  },
  {
    "id": "g2-round26-math-044",
    "grade": 2,
    "subject": "算数",
    "cat": "とけい",
    "type": "choice",
    "question": "3じ25ふんの 50ぷん あとは？",
    "choices": [
      "3じ75ふん",
      "4じ15ふん",
      "4じ25ふん",
      "5じ15ふん"
    ],
    "answer": "4じ15ふん",
    "explanation": "25ふんに 50ぷん たすと 75ふん、1じかん15ふんだよ。",
    "hint": "60ぷんを こえたら じが すすむよ。"
  },
  {
    "id": "g2-round26-math-045",
    "grade": 2,
    "subject": "算数",
    "cat": "かたち",
    "type": "choice",
    "question": "ちょうほうけいの ちょうてんは なんこ？",
    "choices": [
      "4こ",
      "3こ",
      "6こ",
      "8こ"
    ],
    "answer": "4こ",
    "explanation": "ちょうほうけいには ちょうてんが 4こ あるよ。",
    "hint": "かどを かぞえよう。"
  },
  {
    "id": "g2-round26-math-046",
    "grade": 2,
    "subject": "算数",
    "cat": "かたち",
    "type": "choice",
    "question": "しかくけいの ちょうてんは なんこ？",
    "choices": [
      "3こ",
      "6こ",
      "2こ",
      "4こ"
    ],
    "answer": "4こ",
    "explanation": "しかくけいには ちょうてんが 4こ あるよ。",
    "hint": "へんが であう ところを かぞえよう。"
  },
  {
    "id": "g2-round26-math-047",
    "grade": 2,
    "subject": "算数",
    "cat": "かたち",
    "type": "choice",
    "question": "ちょうほうけいで、むかいあう へんは どうなっている？",
    "choices": [
      "いつも ちがう ながさ",
      "まじわっている",
      "おなじ ながさ",
      "まがっている"
    ],
    "answer": "おなじ ながさ",
    "explanation": "ちょうほうけいの むかいあう へんは おなじ ながさだよ。",
    "hint": "うえと したの へんを くらべよう。"
  },
  {
    "id": "g2-round26-math-048",
    "grade": 2,
    "subject": "算数",
    "cat": "かたち",
    "type": "choice",
    "question": "ちょうほうけいと せいほうけいに おなじ ところは？",
    "choices": [
      "へんが ぜんぶ おなじ",
      "かどが ちょっかく",
      "かどが 3こ",
      "まるい かたち"
    ],
    "answer": "かどが ちょっかく",
    "explanation": "どちらも かどは 4ことも ちょっかくだよ。",
    "hint": "かどを みてみよう。"
  },
  {
    "id": "g2-round26-math-049",
    "grade": 2,
    "subject": "算数",
    "cat": "ながさ",
    "type": "choice",
    "question": "テープを 6cmと 6cmに きった。もとの ながさは？",
    "choices": [
      "12cm",
      "6cm",
      "18cm",
      "36cm"
    ],
    "answer": "12cm",
    "explanation": "6＋6＝12で、12cmだよ。",
    "hint": "2つを たそう。"
  },
  {
    "id": "g2-round26-math-050",
    "grade": 2,
    "subject": "算数",
    "cat": "ながさ",
    "type": "choice",
    "question": "4cmの ひもと 7cmの ひもを つなぐと、なんcm？",
    "choices": [
      "28cm",
      "3cm",
      "18cm",
      "11cm"
    ],
    "answer": "11cm",
    "explanation": "4＋7＝11で、11cmだよ。",
    "hint": "ながさを たそう。"
  },
  {
    "id": "g2-round26-math-051",
    "grade": 2,
    "subject": "算数",
    "cat": "ながさ",
    "type": "choice",
    "question": "5cmの テープと 9cmの テープを あわせると、なんcm？",
    "choices": [
      "45cm",
      "4cm",
      "14cm",
      "24cm"
    ],
    "answer": "14cm",
    "explanation": "5＋9＝14で、14cmだよ。",
    "hint": "2つの ながさを たそう。"
  },
  {
    "id": "g3-round26-math-052",
    "grade": 3,
    "subject": "算数",
    "cat": "計算",
    "type": "choice",
    "question": "47×3は いくつ？",
    "choices": [
      "126",
      "151",
      "141",
      "94"
    ],
    "answer": "141",
    "explanation": "47×3＝141だよ。位ごとに分けてかけよう。"
  },
  {
    "id": "g3-round26-math-053",
    "grade": 3,
    "subject": "算数",
    "cat": "計算",
    "type": "choice",
    "question": "58×5は いくつ？",
    "choices": [
      "265",
      "300",
      "232",
      "290"
    ],
    "answer": "290",
    "explanation": "58×5＝290だよ。位ごとに分けてかけよう。"
  },
  {
    "id": "g3-round26-math-054",
    "grade": 3,
    "subject": "算数",
    "cat": "計算",
    "type": "choice",
    "question": "69×4は いくつ？",
    "choices": [
      "276",
      "256",
      "286",
      "207"
    ],
    "answer": "276",
    "explanation": "69×4＝276だよ。位ごとに分けてかけよう。"
  },
  {
    "id": "g3-round26-math-055",
    "grade": 3,
    "subject": "算数",
    "cat": "計算",
    "type": "choice",
    "question": "76×3は いくつ？",
    "choices": [
      "213",
      "228",
      "238",
      "152"
    ],
    "answer": "228",
    "explanation": "76×3＝228だよ。位ごとに分けてかけよう。"
  },
  {
    "id": "g3-round26-math-056",
    "grade": 3,
    "subject": "算数",
    "cat": "計算",
    "type": "choice",
    "question": "84×6は いくつ？",
    "choices": [
      "474",
      "514",
      "504",
      "420"
    ],
    "answer": "504",
    "explanation": "84×6＝504だよ。位ごとに分けてかけよう。"
  },
  {
    "id": "g3-round26-math-057",
    "grade": 3,
    "subject": "算数",
    "cat": "計算",
    "type": "choice",
    "question": "125×4は いくつ？",
    "choices": [
      "480",
      "510",
      "375",
      "500"
    ],
    "answer": "500",
    "explanation": "125×4＝500だよ。位ごとに分けてかけよう。"
  },
  {
    "id": "g3-round26-math-058",
    "grade": 3,
    "subject": "算数",
    "cat": "わり算",
    "type": "choice",
    "question": "85÷4の商とあまりは？",
    "choices": [
      "商21、あまり1",
      "商22、あまり1",
      "商21、あまり3",
      "商19、あまり1"
    ],
    "answer": "商21、あまり1",
    "explanation": "4×21＝84で、85－84＝1。商21、あまり1だよ。"
  },
  {
    "id": "g3-round26-math-059",
    "grade": 3,
    "subject": "算数",
    "cat": "わり算",
    "type": "choice",
    "question": "97÷3の商とあまりは？",
    "choices": [
      "商33、あまり1",
      "商32、あまり1",
      "商32、あまり3",
      "商30、あまり1"
    ],
    "answer": "商32、あまり1",
    "explanation": "3×32＝96で、97－96＝1。商32、あまり1だよ。"
  },
  {
    "id": "g3-round26-math-060",
    "grade": 3,
    "subject": "算数",
    "cat": "わり算",
    "type": "choice",
    "question": "76÷5の商とあまりは？",
    "choices": [
      "商16、あまり1",
      "商15、あまり3",
      "商15、あまり1",
      "商13、あまり1"
    ],
    "answer": "商15、あまり1",
    "explanation": "5×15＝75で、76－75＝1。商15、あまり1だよ。"
  },
  {
    "id": "g3-round26-math-061",
    "grade": 3,
    "subject": "算数",
    "cat": "小数",
    "type": "choice",
    "question": "2.4＋1.5は いくつ？",
    "choices": [
      "2.9",
      "4.1",
      "3.7",
      "3.9"
    ],
    "answer": "3.9",
    "explanation": "小数点をそろえてたすと3.9だよ。"
  },
  {
    "id": "g3-round26-math-062",
    "grade": 3,
    "subject": "算数",
    "cat": "小数",
    "type": "choice",
    "question": "5.2＋2.7は いくつ？",
    "choices": [
      "7.9",
      "6.9",
      "8.1",
      "7.7"
    ],
    "answer": "7.9",
    "explanation": "小数点をそろえてたすと7.9だよ。"
  },
  {
    "id": "g3-round26-math-063",
    "grade": 3,
    "subject": "算数",
    "cat": "小数",
    "type": "choice",
    "question": "6.3＋3.8は いくつ？",
    "choices": [
      "9.1",
      "10.1",
      "10.3",
      "9.9"
    ],
    "answer": "10.1",
    "explanation": "小数点をそろえてたすと10.1だよ。"
  },
  {
    "id": "g3-round26-math-064",
    "grade": 3,
    "subject": "算数",
    "cat": "小数",
    "type": "choice",
    "question": "5.3－2.8は いくつ？",
    "choices": [
      "3.5",
      "2.7",
      "2.5",
      "2.3"
    ],
    "answer": "2.5",
    "explanation": "小数点をそろえて引くと2.5だよ。"
  },
  {
    "id": "g3-round26-math-065",
    "grade": 3,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "2/7＋3/7は いくつ？",
    "choices": [
      "5/14",
      "6/7",
      "4/7",
      "5/7"
    ],
    "answer": "5/7",
    "explanation": "分母はそのままで、分子どうしをたすと5/7だよ。"
  },
  {
    "id": "g3-round26-math-066",
    "grade": 3,
    "subject": "算数",
    "cat": "単位・量",
    "type": "choice",
    "question": "4kmは 何m？",
    "choices": [
      "4000m",
      "400m",
      "40000m",
      "5000m"
    ],
    "answer": "4000m",
    "explanation": "1km＝1000mだから、4×1000＝4000mだよ。"
  },
  {
    "id": "g3-round26-math-067",
    "grade": 3,
    "subject": "算数",
    "cat": "単位・量",
    "type": "choice",
    "question": "7kmは 何m？",
    "choices": [
      "700m",
      "7000m",
      "70000m",
      "8000m"
    ],
    "answer": "7000m",
    "explanation": "1km＝1000mだから、7×1000＝7000mだよ。"
  },
  {
    "id": "g3-round26-math-068",
    "grade": 3,
    "subject": "算数",
    "cat": "単位・量",
    "type": "choice",
    "question": "2500mは 何km何m？",
    "choices": [
      "2km50m",
      "3km500m",
      "2km500m",
      "2km600m"
    ],
    "answer": "2km500m",
    "explanation": "1000mで1kmだから、2500mは2km500mだよ。"
  },
  {
    "id": "g3-round26-math-069",
    "grade": 3,
    "subject": "算数",
    "cat": "単位・量",
    "type": "choice",
    "question": "3800mは 何km何m？",
    "choices": [
      "3km80m",
      "4km800m",
      "3km900m",
      "3km800m"
    ],
    "answer": "3km800m",
    "explanation": "1000mで1kmだから、3800mは3km800mだよ。"
  },
  {
    "id": "g3-round26-math-070",
    "grade": 3,
    "subject": "算数",
    "cat": "重さ",
    "type": "choice",
    "question": "3kgは 何g？",
    "choices": [
      "3000g",
      "300g",
      "30000g",
      "4000g"
    ],
    "answer": "3000g",
    "explanation": "1kg＝1000gだから、3×1000＝3000gだよ。"
  },
  {
    "id": "g3-round26-math-071",
    "grade": 3,
    "subject": "算数",
    "cat": "重さ",
    "type": "choice",
    "question": "6kgは 何g？",
    "choices": [
      "600g",
      "6000g",
      "60000g",
      "7000g"
    ],
    "answer": "6000g",
    "explanation": "1kg＝1000gだから、6×1000＝6000gだよ。"
  },
  {
    "id": "g3-round26-math-072",
    "grade": 3,
    "subject": "算数",
    "cat": "かさ",
    "type": "choice",
    "question": "3Lは 何mL？",
    "choices": [
      "300mL",
      "30000mL",
      "3000mL",
      "4000mL"
    ],
    "answer": "3000mL",
    "explanation": "1L＝1000mLだから、3×1000＝3000mLだよ。"
  },
  {
    "id": "g3-round26-math-073",
    "grade": 3,
    "subject": "算数",
    "cat": "かさ",
    "type": "choice",
    "question": "6Lは 何mL？",
    "choices": [
      "600mL",
      "60000mL",
      "7000mL",
      "6000mL"
    ],
    "answer": "6000mL",
    "explanation": "1L＝1000mLだから、6×1000＝6000mLだよ。"
  },
  {
    "id": "g3-round26-math-074",
    "grade": 3,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "半径5cmの円の直径は？",
    "choices": [
      "5cm",
      "10cm",
      "12cm",
      "7cm"
    ],
    "answer": "10cm",
    "explanation": "直径は半径の2倍で、5×2＝10cmだよ。"
  },
  {
    "id": "g3-round26-math-075",
    "grade": 3,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "半径8cmの円の直径は？",
    "choices": [
      "8cm",
      "18cm",
      "16cm",
      "10cm"
    ],
    "answer": "16cm",
    "explanation": "直径は半径の2倍で、8×2＝16cmだよ。"
  },
  {
    "id": "g3-round26-math-076",
    "grade": 3,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "直径14cmの円の半径は？",
    "choices": [
      "14cm",
      "9cm",
      "5cm",
      "7cm"
    ],
    "answer": "7cm",
    "explanation": "半径は直径の半分で、14÷2＝7cmだよ。"
  },
  {
    "id": "g3-round26-math-077",
    "grade": 3,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "2つの辺の長さが同じ三角形を何という？",
    "choices": [
      "二等辺三角形",
      "正三角形",
      "直角三角形",
      "四角形"
    ],
    "answer": "二等辺三角形",
    "explanation": "2つの辺が同じ長さの三角形は二等辺三角形だよ。"
  },
  {
    "id": "g3-round26-math-078",
    "grade": 3,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "3つの辺が全部同じ長さの三角形を何という？",
    "choices": [
      "二等辺三角形",
      "正三角形",
      "直角三角形",
      "台形"
    ],
    "answer": "正三角形",
    "explanation": "3つの辺が全部同じ三角形は正三角形だよ。"
  },
  {
    "id": "g3-round26-math-079",
    "grade": 3,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "1辺が9cmの正三角形のまわりの長さは？",
    "choices": [
      "18cm",
      "36cm",
      "27cm",
      "24cm"
    ],
    "answer": "27cm",
    "explanation": "9×3＝27で、27cmだよ。"
  },
  {
    "id": "g3-round26-math-080",
    "grade": 3,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "1つの角が直角の三角形を何という？",
    "choices": [
      "正三角形",
      "二等辺三角形",
      "台形",
      "直角三角形"
    ],
    "answer": "直角三角形",
    "explanation": "直角がある三角形は直角三角形だよ。"
  },
  {
    "id": "g3-round26-math-081",
    "grade": 3,
    "subject": "算数",
    "cat": "表とグラフ",
    "type": "choice",
    "question": "棒グラフで、りんごの棒は8、みかんの棒は5を表しています。りんごはみかんより何こ多い？",
    "choices": [
      "13こ",
      "2こ",
      "3こ",
      "5こ"
    ],
    "answer": "3こ",
    "explanation": "8－5＝3で、3こ多いよ。"
  },
  {
    "id": "g3-round26-math-082",
    "grade": 3,
    "subject": "算数",
    "cat": "表とグラフ",
    "type": "choice",
    "question": "表で、月曜に本を借りた人は12人、火曜は9人でした。2日で何人？",
    "choices": [
      "3人",
      "108人",
      "19人",
      "21人"
    ],
    "answer": "21人",
    "explanation": "12＋9＝21で、21人だよ。"
  },
  {
    "id": "g3-round26-math-083",
    "grade": 3,
    "subject": "算数",
    "cat": "倍の計算",
    "type": "choice",
    "question": "赤いテープは6cm、青いテープはその3倍です。青いテープは何cm？",
    "choices": [
      "18cm",
      "9cm",
      "2cm",
      "24cm"
    ],
    "answer": "18cm",
    "explanation": "6×3＝18で、18cmだよ。"
  },
  {
    "id": "g3-round26-math-084",
    "grade": 3,
    "subject": "算数",
    "cat": "倍の計算",
    "type": "choice",
    "question": "24このあめは、8この何倍？",
    "choices": [
      "16倍",
      "3倍",
      "32倍",
      "4倍"
    ],
    "answer": "3倍",
    "explanation": "24÷8＝3で、3倍だよ。"
  },
  {
    "id": "g3-round26-math-085",
    "grade": 3,
    "subject": "算数",
    "cat": "データ",
    "type": "choice",
    "question": "テストの点数が70点、80点、90点の3人です。一番高い点と一番低い点の差は？",
    "choices": [
      "160点",
      "10点",
      "20点",
      "30点"
    ],
    "answer": "20点",
    "explanation": "90－70＝20で、差は20点だよ。"
  },
  {
    "id": "g4-round26-math-086",
    "grade": 4,
    "subject": "算数",
    "cat": "計算のきまり",
    "type": "choice",
    "question": "25×37×4を、くふうして計算すると？",
    "choices": [
      "3700",
      "370",
      "37000",
      "3625"
    ],
    "answer": "3700",
    "explanation": "25×4＝100を先に作ると、100×37＝3700だよ。"
  },
  {
    "id": "g4-round26-math-087",
    "grade": 4,
    "subject": "算数",
    "cat": "計算のきまり",
    "type": "choice",
    "question": "99×36を、くふうして計算すると？",
    "choices": [
      "3600",
      "3564",
      "3636",
      "3492"
    ],
    "answer": "3564",
    "explanation": "(100－1)×36＝3600－36＝3564だよ。"
  },
  {
    "id": "g4-round26-math-088",
    "grade": 4,
    "subject": "算数",
    "cat": "計算のきまり",
    "type": "choice",
    "question": "102×45を、くふうして計算すると？",
    "choices": [
      "4545",
      "4500",
      "4590",
      "4635"
    ],
    "answer": "4590",
    "explanation": "(100＋2)×45＝4500＋90＝4590だよ。"
  },
  {
    "id": "g4-round26-math-089",
    "grade": 4,
    "subject": "算数",
    "cat": "計算のきまり",
    "type": "choice",
    "question": "36＋47＋53を、くふうして計算すると？",
    "choices": [
      "126",
      "146",
      "83",
      "136"
    ],
    "answer": "136",
    "explanation": "47＋53＝100を先に作ると、36＋100＝136だよ。"
  },
  {
    "id": "g4-round26-math-090",
    "grade": 4,
    "subject": "算数",
    "cat": "小数",
    "type": "choice",
    "question": "2.7×6は いくつ？",
    "choices": [
      "16.2",
      "162",
      "1.62",
      "16.4"
    ],
    "answer": "16.2",
    "explanation": "2.7×6＝16.2だよ。小数点の位置に気をつけよう。"
  },
  {
    "id": "g4-round26-math-091",
    "grade": 4,
    "subject": "算数",
    "cat": "小数",
    "type": "choice",
    "question": "0.48×7は いくつ？",
    "choices": [
      "33.6",
      "3.36",
      "0.336",
      "3.56"
    ],
    "answer": "3.36",
    "explanation": "0.48×7＝3.36だよ。小数点の位置に気をつけよう。"
  },
  {
    "id": "g4-round26-math-092",
    "grade": 4,
    "subject": "算数",
    "cat": "小数",
    "type": "choice",
    "question": "9.6÷4は いくつ？",
    "choices": [
      "24",
      "0.24",
      "2.4",
      "2.6"
    ],
    "answer": "2.4",
    "explanation": "9.6÷4＝2.4だよ。"
  },
  {
    "id": "g4-round26-math-093",
    "grade": 4,
    "subject": "算数",
    "cat": "小数",
    "type": "choice",
    "question": "7.5÷5は いくつ？",
    "choices": [
      "15",
      "0.15",
      "1.7",
      "1.5"
    ],
    "answer": "1.5",
    "explanation": "7.5÷5＝1.5だよ。"
  },
  {
    "id": "g4-round26-math-094",
    "grade": 4,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "7/9－4/9は いくつ？",
    "choices": [
      "1/3",
      "3/4",
      "4/9",
      "11/9"
    ],
    "answer": "1/3",
    "explanation": "分母はそのままで、分子どうしを引くと1/3だよ。"
  },
  {
    "id": "g4-round26-math-095",
    "grade": 4,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "8/11－5/11は いくつ？",
    "choices": [
      "3/5",
      "3/11",
      "4/11",
      "13/11"
    ],
    "answer": "3/11",
    "explanation": "分母はそのままで、分子どうしを引くと3/11だよ。"
  },
  {
    "id": "g4-round26-math-096",
    "grade": 4,
    "subject": "算数",
    "cat": "計算",
    "type": "choice",
    "question": "347×28は いくつ？",
    "choices": [
      "9616",
      "9816",
      "9716",
      "9369"
    ],
    "answer": "9716",
    "explanation": "347×28＝9716だよ。"
  },
  {
    "id": "g4-round26-math-097",
    "grade": 4,
    "subject": "算数",
    "cat": "計算",
    "type": "choice",
    "question": "256×34は いくつ？",
    "choices": [
      "8604",
      "8804",
      "8448",
      "8704"
    ],
    "answer": "8704",
    "explanation": "256×34＝8704だよ。"
  },
  {
    "id": "g4-round26-math-098",
    "grade": 4,
    "subject": "算数",
    "cat": "計算",
    "type": "choice",
    "question": "418×26は いくつ？",
    "choices": [
      "10868",
      "10768",
      "10968",
      "10450"
    ],
    "answer": "10868",
    "explanation": "418×26＝10868だよ。"
  },
  {
    "id": "g4-round26-math-099",
    "grade": 4,
    "subject": "算数",
    "cat": "計算",
    "type": "choice",
    "question": "936÷24は いくつ？",
    "choices": [
      "49",
      "39",
      "29",
      "41"
    ],
    "answer": "39",
    "explanation": "24×39＝936だから、答えは39だよ。"
  },
  {
    "id": "g4-round26-math-100",
    "grade": 4,
    "subject": "算数",
    "cat": "単位・量",
    "type": "choice",
    "question": "4㎡は 何c㎡？",
    "choices": [
      "40000c㎡",
      "400c㎡",
      "4000c㎡",
      "400000c㎡"
    ],
    "answer": "40000c㎡",
    "explanation": "1㎡＝10000c㎡だから、4×10000＝40000c㎡だよ。"
  },
  {
    "id": "g4-round26-math-101",
    "grade": 4,
    "subject": "算数",
    "cat": "単位・量",
    "type": "choice",
    "question": "7㎡は 何c㎡？",
    "choices": [
      "700c㎡",
      "70000c㎡",
      "7000c㎡",
      "700000c㎡"
    ],
    "answer": "70000c㎡",
    "explanation": "1㎡＝10000c㎡だから、7×10000＝70000c㎡だよ。"
  },
  {
    "id": "g4-round26-math-102",
    "grade": 4,
    "subject": "算数",
    "cat": "単位・量",
    "type": "choice",
    "question": "1aは 何㎡？",
    "choices": [
      "10㎡",
      "1000㎡",
      "100㎡",
      "10000㎡"
    ],
    "answer": "100㎡",
    "explanation": "1aは100㎡だよ。"
  },
  {
    "id": "g4-round26-math-103",
    "grade": 4,
    "subject": "算数",
    "cat": "単位・量",
    "type": "choice",
    "question": "1haは 何a？",
    "choices": [
      "10a",
      "1000a",
      "10000a",
      "100a"
    ],
    "answer": "100a",
    "explanation": "1haは100aだよ。"
  },
  {
    "id": "g4-round26-math-104",
    "grade": 4,
    "subject": "算数",
    "cat": "単位・量",
    "type": "choice",
    "question": "3haは 何㎡？",
    "choices": [
      "30000㎡",
      "300㎡",
      "3000㎡",
      "300000㎡"
    ],
    "answer": "30000㎡",
    "explanation": "1ha＝10000㎡だから、3×10000＝30000㎡だよ。"
  },
  {
    "id": "g4-round26-math-105",
    "grade": 4,
    "subject": "算数",
    "cat": "時刻と時間",
    "type": "choice",
    "question": "午前9時40分から午前11時15分までは 何時間何分？",
    "choices": [
      "2時間35分",
      "1時間35分",
      "1時間25分",
      "1時間45分"
    ],
    "answer": "1時間35分",
    "explanation": "9時40分から10時40分で1時間、そこから11時15分まで35分。合わせて1時間35分だよ。"
  },
  {
    "id": "g4-round26-math-106",
    "grade": 4,
    "subject": "算数",
    "cat": "時刻と時間",
    "type": "choice",
    "question": "午後2時20分の50分後は 何時何分？",
    "choices": [
      "午後2時70分",
      "午後3時20分",
      "午後3時10分",
      "午後4時10分"
    ],
    "answer": "午後3時10分",
    "explanation": "20分＋50分＝70分で、1時間10分進むので午後3時10分だよ。"
  },
  {
    "id": "g4-round26-math-107",
    "grade": 4,
    "subject": "算数",
    "cat": "角度",
    "type": "choice",
    "question": "直角を35度と□度に分けました。□に入る数は？",
    "choices": [
      "55度",
      "125度",
      "145度",
      "65度"
    ],
    "answer": "55度",
    "explanation": "90－35＝55で、□は55だよ。"
  },
  {
    "id": "g4-round26-math-108",
    "grade": 4,
    "subject": "算数",
    "cat": "角度",
    "type": "choice",
    "question": "直角を48度と□度に分けました。□に入る数は？",
    "choices": [
      "138度",
      "42度",
      "132度",
      "52度"
    ],
    "answer": "42度",
    "explanation": "90－48＝42で、□は42だよ。"
  },
  {
    "id": "g4-round26-math-109",
    "grade": 4,
    "subject": "算数",
    "cat": "角度",
    "type": "choice",
    "question": "直角を67度と□度に分けました。□に入る数は？",
    "choices": [
      "157度",
      "113度",
      "23度",
      "33度"
    ],
    "answer": "23度",
    "explanation": "90－67＝23で、□は23だよ。"
  },
  {
    "id": "g4-round26-math-110",
    "grade": 4,
    "subject": "算数",
    "cat": "角度",
    "type": "choice",
    "question": "まっすぐな線の上に110度の角と□度の角があります。□に入る数は？",
    "choices": [
      "20度",
      "80度",
      "60度",
      "70度"
    ],
    "answer": "70度",
    "explanation": "まっすぐな線は180度で、180－110＝70だよ。"
  },
  {
    "id": "g4-round26-math-111",
    "grade": 4,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "2本の直線が直角に交わるとき、その2本はどういう関係？",
    "choices": [
      "垂直",
      "平行",
      "同じ直線",
      "曲線"
    ],
    "answer": "垂直",
    "explanation": "直角に交わる2本の直線は垂直だよ。"
  },
  {
    "id": "g4-round26-math-112",
    "grade": 4,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "どこまで伸ばしても交わらない2本の直線はどういう関係？",
    "choices": [
      "垂直",
      "平行",
      "交わる",
      "重なる"
    ],
    "answer": "平行",
    "explanation": "交わらない2本の直線は平行だよ。"
  },
  {
    "id": "g4-round26-math-113",
    "grade": 4,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "向かい合う辺が両方とも平行な四角形を何という？",
    "choices": [
      "台形",
      "三角形",
      "平行四辺形",
      "円"
    ],
    "answer": "平行四辺形",
    "explanation": "向かい合う辺が両方とも平行な四角形は平行四辺形だよ。"
  },
  {
    "id": "g4-round26-math-114",
    "grade": 4,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "1組の向かい合う辺だけが平行な四角形を何という？",
    "choices": [
      "平行四辺形",
      "ひし形",
      "正方形",
      "台形"
    ],
    "answer": "台形",
    "explanation": "1組だけ平行な四角形は台形だよ。"
  },
  {
    "id": "g4-round26-math-115",
    "grade": 4,
    "subject": "算数",
    "cat": "表とグラフ",
    "type": "choice",
    "question": "折れ線グラフで、気温が午前9時に18度、午後3時に26度でした。何度上がった？",
    "choices": [
      "44度",
      "6度",
      "10度",
      "8度"
    ],
    "answer": "8度",
    "explanation": "26－18＝8で、8度上がったよ。"
  },
  {
    "id": "g4-round26-math-116",
    "grade": 4,
    "subject": "算数",
    "cat": "変わり方",
    "type": "choice",
    "question": "1辺が1cmの正方形のまわりは4cm、2cmでは8cmです。1辺が6cmでは何cm？",
    "choices": [
      "24cm",
      "10cm",
      "12cm",
      "36cm"
    ],
    "answer": "24cm",
    "explanation": "まわりの長さは1辺の4倍で、6×4＝24cmだよ。"
  },
  {
    "id": "g4-round26-math-117",
    "grade": 4,
    "subject": "算数",
    "cat": "倍の計算",
    "type": "choice",
    "question": "36mのリボンは、9mの何倍？",
    "choices": [
      "27倍",
      "4倍",
      "45倍",
      "6倍"
    ],
    "answer": "4倍",
    "explanation": "36÷9＝4で、4倍だよ。"
  },
  {
    "id": "g4-round26-math-118",
    "grade": 4,
    "subject": "算数",
    "cat": "データ",
    "type": "choice",
    "question": "調べた人数が、サッカー14人、野球11人、水泳9人でした。全部で何人？",
    "choices": [
      "23人",
      "25人",
      "34人",
      "44人"
    ],
    "answer": "34人",
    "explanation": "14＋11＋9＝34で、34人だよ。"
  },
  {
    "id": "g4-round26-math-119",
    "grade": 4,
    "subject": "算数",
    "cat": "表とグラフ",
    "type": "choice",
    "question": "棒グラフで一番長い棒が表すのは、どういうもの？",
    "choices": [
      "一番少ないもの",
      "一番重いもの",
      "一番新しいもの",
      "一番多いもの"
    ],
    "answer": "一番多いもの",
    "explanation": "棒が長いほど数が多いので、一番長い棒は一番多いものを表すよ。"
  },
  {
    "id": "g4-round26-math-120",
    "grade": 4,
    "subject": "算数",
    "cat": "変わり方",
    "type": "choice",
    "question": "あめを1ふくろ買うと8こ、2ふくろで16こです。7ふくろでは何こ？",
    "choices": [
      "56こ",
      "15こ",
      "48こ",
      "64こ"
    ],
    "answer": "56こ",
    "explanation": "1ふくろ8こだから、8×7＝56こだよ。"
  },
  {
    "id": "g4-round26-math-121",
    "grade": 4,
    "subject": "算数",
    "cat": "データ",
    "type": "choice",
    "question": "50点以上60点未満が6人、60点以上70点未満が9人です。50点以上70点未満は何人？",
    "choices": [
      "3人",
      "15人",
      "54人",
      "13人"
    ],
    "answer": "15人",
    "explanation": "6＋9＝15で、15人だよ。"
  },
  {
    "id": "g5-round26-math-122",
    "grade": 5,
    "subject": "算数",
    "cat": "小数の計算",
    "type": "choice",
    "question": "2.4×3.5は いくつ？",
    "choices": [
      "84",
      "0.84",
      "8.4",
      "10.4"
    ],
    "answer": "8.4",
    "explanation": "2.4×3.5＝8.4だよ。小数点の位置を確かめよう。"
  },
  {
    "id": "g5-round26-math-123",
    "grade": 5,
    "subject": "算数",
    "cat": "小数の計算",
    "type": "choice",
    "question": "3.6×2.5は いくつ？",
    "choices": [
      "90",
      "0.9",
      "11",
      "9"
    ],
    "answer": "9",
    "explanation": "3.6×2.5＝9だよ。小数点の位置を確かめよう。"
  },
  {
    "id": "g5-round26-math-124",
    "grade": 5,
    "subject": "算数",
    "cat": "小数の計算",
    "type": "choice",
    "question": "4.8×1.5は いくつ？",
    "choices": [
      "7.2",
      "72",
      "0.72",
      "9.2"
    ],
    "answer": "7.2",
    "explanation": "4.8×1.5＝7.2だよ。小数点の位置を確かめよう。"
  },
  {
    "id": "g5-round26-math-125",
    "grade": 5,
    "subject": "算数",
    "cat": "小数の計算",
    "type": "choice",
    "question": "1.25×3.2は いくつ？",
    "choices": [
      "40",
      "4",
      "0.4",
      "6"
    ],
    "answer": "4",
    "explanation": "1.25×3.2＝4だよ。小数点の位置を確かめよう。"
  },
  {
    "id": "g5-round26-math-126",
    "grade": 5,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "1/3＋1/4は いくつ？",
    "choices": [
      "2/7",
      "2/3",
      "7/12",
      "1/2"
    ],
    "answer": "7/12",
    "explanation": "通分して計算すると7/12だよ。"
  },
  {
    "id": "g5-round26-math-127",
    "grade": 5,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "2/5＋1/3は いくつ？",
    "choices": [
      "3/8",
      "49/60",
      "13/20",
      "11/15"
    ],
    "answer": "11/15",
    "explanation": "通分して計算すると11/15だよ。"
  },
  {
    "id": "g5-round26-math-128",
    "grade": 5,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "3/8＋1/6は いくつ？",
    "choices": [
      "13/24",
      "2/7",
      "5/8",
      "11/24"
    ],
    "answer": "13/24",
    "explanation": "通分して計算すると13/24だよ。"
  },
  {
    "id": "g5-round26-math-129",
    "grade": 5,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "5/12＋1/4は いくつ？",
    "choices": [
      "3/8",
      "2/3",
      "3/4",
      "7/12"
    ],
    "answer": "2/3",
    "explanation": "通分して計算すると2/3だよ。"
  },
  {
    "id": "g5-round26-math-130",
    "grade": 5,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "5/6－1/4は いくつ？",
    "choices": [
      "2/5",
      "2/3",
      "7/12",
      "1/2"
    ],
    "answer": "7/12",
    "explanation": "通分して計算すると7/12だよ。"
  },
  {
    "id": "g5-round26-math-131",
    "grade": 5,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "7/8－1/3は いくつ？",
    "choices": [
      "6/11",
      "5/8",
      "11/24",
      "13/24"
    ],
    "answer": "13/24",
    "explanation": "通分して計算すると13/24だよ。"
  },
  {
    "id": "g5-round26-math-132",
    "grade": 5,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "18/24を約分すると？",
    "choices": [
      "3/4",
      "3/8",
      "3/2",
      "1"
    ],
    "answer": "3/4",
    "explanation": "分子と分母を同じ数で割ると3/4になるよ。"
  },
  {
    "id": "g5-round26-math-133",
    "grade": 5,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "20/30を約分すると？",
    "choices": [
      "1/3",
      "2/3",
      "4/3",
      "1"
    ],
    "answer": "2/3",
    "explanation": "分子と分母を同じ数で割ると2/3になるよ。"
  },
  {
    "id": "g5-round26-math-134",
    "grade": 5,
    "subject": "算数",
    "cat": "整数",
    "type": "choice",
    "question": "18の約数を全部並べたものはどれ？",
    "choices": [
      "1、2、3、6、9",
      "2、3、6、9、18",
      "1、2、3、6、9、18",
      "1、3、6、9、18"
    ],
    "answer": "1、2、3、6、9、18",
    "explanation": "18を割り切れる数は1、2、3、6、9、18だよ。"
  },
  {
    "id": "g5-round26-math-135",
    "grade": 5,
    "subject": "算数",
    "cat": "単位・量",
    "type": "choice",
    "question": "2㎥は 何c㎥？",
    "choices": [
      "2000c㎥",
      "20000c㎥",
      "2000000c㎥",
      "200000c㎥"
    ],
    "answer": "2000000c㎥",
    "explanation": "1㎥＝1000000c㎥だから、2×1000000＝2000000c㎥だよ。"
  },
  {
    "id": "g5-round26-math-136",
    "grade": 5,
    "subject": "算数",
    "cat": "単位・量",
    "type": "choice",
    "question": "5㎥は 何c㎥？",
    "choices": [
      "5000c㎥",
      "50000c㎥",
      "500000c㎥",
      "5000000c㎥"
    ],
    "answer": "5000000c㎥",
    "explanation": "1㎥＝1000000c㎥だから、5×1000000＝5000000c㎥だよ。"
  },
  {
    "id": "g5-round26-math-137",
    "grade": 5,
    "subject": "算数",
    "cat": "単位・量",
    "type": "choice",
    "question": "1Lは 何c㎥？",
    "choices": [
      "1000c㎥",
      "100c㎥",
      "10000c㎥",
      "10c㎥"
    ],
    "answer": "1000c㎥",
    "explanation": "1Lは1000c㎥だよ。"
  },
  {
    "id": "g5-round26-math-138",
    "grade": 5,
    "subject": "算数",
    "cat": "単位・量",
    "type": "choice",
    "question": "2500c㎥の水は 何L？",
    "choices": [
      "25L",
      "2.5L",
      "250L",
      "0.25L"
    ],
    "answer": "2.5L",
    "explanation": "1000c㎥で1Lだから、2500÷1000＝2.5Lだよ。"
  },
  {
    "id": "g5-round26-math-139",
    "grade": 5,
    "subject": "算数",
    "cat": "速さ",
    "type": "choice",
    "question": "時速36kmは、分速何m？",
    "choices": [
      "360m",
      "60m",
      "600m",
      "6000m"
    ],
    "answer": "600m",
    "explanation": "36km＝36000mを60分で割ると、36000÷60＝600m。分速600mだよ。"
  },
  {
    "id": "g5-round26-math-140",
    "grade": 5,
    "subject": "算数",
    "cat": "速さ",
    "type": "choice",
    "question": "分速80mは、時速何km？",
    "choices": [
      "48km",
      "0.8km",
      "480km",
      "4.8km"
    ],
    "answer": "4.8km",
    "explanation": "80×60＝4800m＝4.8kmで、時速4.8kmだよ。"
  },
  {
    "id": "g5-round26-math-141",
    "grade": 5,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "底辺14cm、高さ9cmの三角形の面積は？",
    "choices": [
      "63c㎡",
      "126c㎡",
      "73c㎡",
      "53c㎡"
    ],
    "answer": "63c㎡",
    "explanation": "14×9÷2＝63で、面積は63c㎡だよ。"
  },
  {
    "id": "g5-round26-math-142",
    "grade": 5,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "底辺18cm、高さ7cmの三角形の面積は？",
    "choices": [
      "126c㎡",
      "63c㎡",
      "73c㎡",
      "53c㎡"
    ],
    "answer": "63c㎡",
    "explanation": "18×7÷2＝63で、面積は63c㎡だよ。"
  },
  {
    "id": "g5-round26-math-143",
    "grade": 5,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "底辺15cm、高さ8cmの平行四辺形の面積は？",
    "choices": [
      "60c㎡",
      "130c㎡",
      "120c㎡",
      "110c㎡"
    ],
    "answer": "120c㎡",
    "explanation": "15×8＝120で、面積は120c㎡だよ。"
  },
  {
    "id": "g5-round26-math-144",
    "grade": 5,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "上底8cm、下底14cm、高さ6cmの台形の面積は？",
    "choices": [
      "132c㎡",
      "76c㎡",
      "56c㎡",
      "66c㎡"
    ],
    "answer": "66c㎡",
    "explanation": "(8＋14)×6÷2＝66で、面積は66c㎡だよ。"
  },
  {
    "id": "g5-round26-math-145",
    "grade": 5,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "対角線が12cmと9cmのひし形の面積は？",
    "choices": [
      "54c㎡",
      "108c㎡",
      "64c㎡",
      "44c㎡"
    ],
    "answer": "54c㎡",
    "explanation": "12×9÷2＝54で、面積は54c㎡だよ。"
  },
  {
    "id": "g5-round26-math-146",
    "grade": 5,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "5角形の角の大きさの合計は？",
    "choices": [
      "900度",
      "540度",
      "720度",
      "360度"
    ],
    "answer": "540度",
    "explanation": "三角形3つに分けられるので、180×3＝540度だよ。"
  },
  {
    "id": "g5-round26-math-147",
    "grade": 5,
    "subject": "算数",
    "cat": "体積",
    "type": "choice",
    "question": "たて6cm、よこ8cm、高さ5cmの直方体の体積は？",
    "choices": [
      "120c㎥",
      "48c㎥",
      "240c㎥",
      "19c㎥"
    ],
    "answer": "240c㎥",
    "explanation": "6×8×5＝240で、体積は240c㎥だよ。"
  },
  {
    "id": "g5-round26-math-148",
    "grade": 5,
    "subject": "算数",
    "cat": "割合",
    "type": "choice",
    "question": "60人のうち15人が女子です。その割合は百分率で何％？",
    "choices": [
      "75％",
      "35％",
      "25％",
      "15％"
    ],
    "answer": "25％",
    "explanation": "15÷60＝0.25で、百分率では25％だよ。"
  },
  {
    "id": "g5-round26-math-149",
    "grade": 5,
    "subject": "算数",
    "cat": "割合",
    "type": "choice",
    "question": "80人のうち24人が男子です。その割合は百分率で何％？",
    "choices": [
      "70％",
      "40％",
      "20％",
      "30％"
    ],
    "answer": "30％",
    "explanation": "24÷80＝0.3で、百分率では30％だよ。"
  },
  {
    "id": "g5-round26-math-150",
    "grade": 5,
    "subject": "算数",
    "cat": "割合",
    "type": "choice",
    "question": "45人のうち18人が参加した人です。その割合は百分率で何％？",
    "choices": [
      "40％",
      "60％",
      "50％",
      "30％"
    ],
    "answer": "40％",
    "explanation": "18÷45＝0.4で、百分率では40％だよ。"
  },
  {
    "id": "g5-round26-math-151",
    "grade": 5,
    "subject": "算数",
    "cat": "割合",
    "type": "choice",
    "question": "50人のうち35人が給食を全部食べた人です。その割合は百分率で何％？",
    "choices": [
      "30％",
      "70％",
      "80％",
      "60％"
    ],
    "answer": "70％",
    "explanation": "35÷50＝0.7で、百分率では70％だよ。"
  },
  {
    "id": "g5-round26-math-152",
    "grade": 5,
    "subject": "算数",
    "cat": "歩合",
    "type": "choice",
    "question": "割合0.3を歩合で表すと何割？",
    "choices": [
      "30割",
      "0.3割",
      "3割",
      "13割"
    ],
    "answer": "3割",
    "explanation": "0.1が1割だから、0.3は3割だよ。"
  },
  {
    "id": "g5-round26-math-153",
    "grade": 5,
    "subject": "算数",
    "cat": "歩合",
    "type": "choice",
    "question": "5割を百分率で表すと何％？",
    "choices": [
      "5％",
      "500％",
      "15％",
      "50％"
    ],
    "answer": "50％",
    "explanation": "1割は10％だから、5割は50％だよ。"
  },
  {
    "id": "g5-round26-math-154",
    "grade": 5,
    "subject": "算数",
    "cat": "歩合",
    "type": "choice",
    "question": "2000円の3割は何円？",
    "choices": [
      "600円",
      "60円",
      "6000円",
      "1400円"
    ],
    "answer": "600円",
    "explanation": "2000×0.3＝600で、600円だよ。"
  },
  {
    "id": "g5-round26-math-155",
    "grade": 5,
    "subject": "算数",
    "cat": "平均",
    "type": "choice",
    "question": "点数が72点、84点、90点の3人の平均は何点？",
    "choices": [
      "92点",
      "82点",
      "72点",
      "246点"
    ],
    "answer": "82点",
    "explanation": "合計246点を3人で割ると、246÷3＝82点だよ。"
  },
  {
    "id": "g5-round26-math-156",
    "grade": 5,
    "subject": "算数",
    "cat": "平均",
    "type": "choice",
    "question": "点数が65点、75点、85点、95点の4人の平均は何点？",
    "choices": [
      "90点",
      "70点",
      "80点",
      "320点"
    ],
    "answer": "80点",
    "explanation": "合計320点を4人で割ると、320÷4＝80点だよ。"
  },
  {
    "id": "g5-round26-math-157",
    "grade": 5,
    "subject": "算数",
    "cat": "平均",
    "type": "choice",
    "question": "点数が48点、56点、64点の3人の平均は何点？",
    "choices": [
      "66点",
      "46点",
      "168点",
      "56点"
    ],
    "answer": "56点",
    "explanation": "合計168点を3人で割ると、168÷3＝56点だよ。"
  },
  {
    "id": "g5-round26-math-158",
    "grade": 5,
    "subject": "算数",
    "cat": "単位量あたり",
    "type": "choice",
    "question": "8mで640円のリボンは、1m何円？",
    "choices": [
      "80円",
      "5120円",
      "72円",
      "90円"
    ],
    "answer": "80円",
    "explanation": "640÷8＝80で、1m80円だよ。"
  },
  {
    "id": "g5-round26-math-159",
    "grade": 5,
    "subject": "算数",
    "cat": "単位量あたり",
    "type": "choice",
    "question": "面積30㎡に90人います。1㎡あたり何人？",
    "choices": [
      "2700人",
      "3人",
      "60人",
      "5人"
    ],
    "answer": "3人",
    "explanation": "90÷30＝3で、1㎡あたり3人だよ。"
  },
  {
    "id": "g5-round26-math-160",
    "grade": 5,
    "subject": "算数",
    "cat": "データ",
    "type": "choice",
    "question": "円グラフで全体が200人のとき、25％の部分は何人を表す？",
    "choices": [
      "25人",
      "150人",
      "50人",
      "75人"
    ],
    "answer": "50人",
    "explanation": "200×0.25＝50で、50人だよ。"
  },
  {
    "id": "g5-round26-math-161",
    "grade": 5,
    "subject": "算数",
    "cat": "データ",
    "type": "choice",
    "question": "帯グラフで、好きな教科が算数35％、国語25％でした。合わせると何％？",
    "choices": [
      "10％",
      "50％",
      "70％",
      "60％"
    ],
    "answer": "60％",
    "explanation": "35＋25＝60で、60％だよ。"
  },
  {
    "id": "g6-round26-math-162",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "2/3×3/5は いくつ？",
    "choices": [
      "5/8",
      "1/2",
      "3/4",
      "2/5"
    ],
    "answer": "2/5",
    "explanation": "分子どうし、分母どうしをかけると2/5だよ。"
  },
  {
    "id": "g6-round26-math-163",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "4/7×7/8は いくつ？",
    "choices": [
      "1/2",
      "11/15",
      "3/5",
      "28/15"
    ],
    "answer": "1/2",
    "explanation": "分子どうし、分母どうしをかけると1/2だよ。"
  },
  {
    "id": "g6-round26-math-164",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "3/8×4/9は いくつ？",
    "choices": [
      "7/17",
      "1/6",
      "4/15",
      "12/17"
    ],
    "answer": "1/6",
    "explanation": "分子どうし、分母どうしをかけると1/6だよ。"
  },
  {
    "id": "g6-round26-math-165",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "3/4÷3/8は いくつ？",
    "choices": [
      "9/32",
      "5/2",
      "2",
      "3/2"
    ],
    "answer": "2",
    "explanation": "わる数の逆数をかけると2だよ。"
  },
  {
    "id": "g6-round26-math-166",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "5/6÷5/12は いくつ？",
    "choices": [
      "25/72",
      "5/2",
      "3/2",
      "2"
    ],
    "answer": "2",
    "explanation": "わる数の逆数をかけると2だよ。"
  },
  {
    "id": "g6-round26-math-167",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "2/3÷4/9は いくつ？",
    "choices": [
      "3/2",
      "8/27",
      "2",
      "1"
    ],
    "answer": "3/2",
    "explanation": "わる数の逆数をかけると3/2だよ。"
  },
  {
    "id": "g6-round26-math-168",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "7/10÷7/15は いくつ？",
    "choices": [
      "49/150",
      "3/2",
      "2",
      "1"
    ],
    "answer": "3/2",
    "explanation": "わる数の逆数をかけると3/2だよ。"
  },
  {
    "id": "g6-round26-math-169",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "3/7の逆数は？",
    "choices": [
      "3/7",
      "4/7",
      "7/3",
      "7/4"
    ],
    "answer": "7/3",
    "explanation": "分子と分母を入れかえると7/3だよ。かけると1になるね。"
  },
  {
    "id": "g6-round26-math-170",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "5/8の逆数は？",
    "choices": [
      "5/8",
      "3/4",
      "4/3",
      "8/5"
    ],
    "answer": "8/5",
    "explanation": "分子と分母を入れかえると8/5だよ。かけると1になるね。"
  },
  {
    "id": "g6-round26-math-171",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "4/9の逆数は？",
    "choices": [
      "9/4",
      "4/9",
      "5/9",
      "9/5"
    ],
    "answer": "9/4",
    "explanation": "分子と分母を入れかえると9/4だよ。かけると1になるね。"
  },
  {
    "id": "g6-round26-math-172",
    "grade": 6,
    "subject": "算数",
    "cat": "文字と式",
    "type": "choice",
    "question": "1個x円のあめを5個買ったときの代金は？",
    "choices": [
      "x＋5円",
      "5x円",
      "x÷5円",
      "5÷x円"
    ],
    "answer": "5x円",
    "explanation": "x円が5個分で、x×5＝5x円だよ。"
  },
  {
    "id": "g6-round26-math-173",
    "grade": 6,
    "subject": "算数",
    "cat": "文字と式",
    "type": "choice",
    "question": "x＋18＝45のとき、xはいくつ？",
    "choices": [
      "63",
      "37",
      "27",
      "17"
    ],
    "answer": "27",
    "explanation": "45－18＝27だから、xは27だよ。"
  },
  {
    "id": "g6-round26-math-174",
    "grade": 6,
    "subject": "算数",
    "cat": "計算",
    "type": "choice",
    "question": "3/4＋0.25は いくつ？",
    "choices": [
      "1/2",
      "5/4",
      "3/2",
      "1"
    ],
    "answer": "1",
    "explanation": "0.25＝1/4だから、3/4＋1/4＝1だよ。"
  },
  {
    "id": "g6-round26-math-175",
    "grade": 6,
    "subject": "算数",
    "cat": "拡大図と縮図",
    "type": "choice",
    "question": "縮尺1/5000の地図で3cmの長さは、実際には何m？",
    "choices": [
      "150m",
      "15m",
      "1500m",
      "300m"
    ],
    "answer": "150m",
    "explanation": "3×5000＝15000cm＝150mだよ。"
  },
  {
    "id": "g6-round26-math-176",
    "grade": 6,
    "subject": "算数",
    "cat": "拡大図と縮図",
    "type": "choice",
    "question": "実際の長さ200mを縮尺1/4000の地図に表すと何cm？",
    "choices": [
      "50cm",
      "5cm",
      "20cm",
      "8cm"
    ],
    "answer": "5cm",
    "explanation": "200m＝20000cmで、20000÷4000＝5cmだよ。"
  },
  {
    "id": "g6-round26-math-177",
    "grade": 6,
    "subject": "算数",
    "cat": "速さ",
    "type": "choice",
    "question": "秒速15mは、分速何m？",
    "choices": [
      "150m",
      "90m",
      "900m",
      "9000m"
    ],
    "answer": "900m",
    "explanation": "15×60＝900で、分速900mだよ。"
  },
  {
    "id": "g6-round26-math-178",
    "grade": 6,
    "subject": "算数",
    "cat": "速さ",
    "type": "choice",
    "question": "時速54kmは、秒速何m？",
    "choices": [
      "54m",
      "9m",
      "150m",
      "15m"
    ],
    "answer": "15m",
    "explanation": "54km＝54000m、1時間＝3600秒で、54000÷3600＝15m。秒速15mだよ。"
  },
  {
    "id": "g6-round26-math-179",
    "grade": 6,
    "subject": "算数",
    "cat": "単位・量",
    "type": "choice",
    "question": "2.5haは 何㎡？",
    "choices": [
      "25000㎡",
      "250㎡",
      "2500㎡",
      "250000㎡"
    ],
    "answer": "25000㎡",
    "explanation": "1ha＝10000㎡だから、2.5×10000＝25000㎡だよ。"
  },
  {
    "id": "g6-round26-math-180",
    "grade": 6,
    "subject": "算数",
    "cat": "単位・量",
    "type": "choice",
    "question": "0.8㎥は 何L？",
    "choices": [
      "80L",
      "800L",
      "8000L",
      "8L"
    ],
    "answer": "800L",
    "explanation": "1㎥＝1000Lだから、0.8×1000＝800Lだよ。"
  },
  {
    "id": "g6-round26-math-181",
    "grade": 6,
    "subject": "算数",
    "cat": "円",
    "type": "choice",
    "question": "半径6cmの円の面積は？（円周率は3.14）",
    "choices": [
      "37.68c㎡",
      "123.04c㎡",
      "103.04c㎡",
      "113.04c㎡"
    ],
    "answer": "113.04c㎡",
    "explanation": "6×6×3.14＝113.04で、面積は113.04c㎡だよ。"
  },
  {
    "id": "g6-round26-math-182",
    "grade": 6,
    "subject": "算数",
    "cat": "円",
    "type": "choice",
    "question": "半径9cmの円の面積は？（円周率は3.14）",
    "choices": [
      "254.34c㎡",
      "56.52c㎡",
      "264.34c㎡",
      "244.34c㎡"
    ],
    "answer": "254.34c㎡",
    "explanation": "9×9×3.14＝254.34で、面積は254.34c㎡だよ。"
  },
  {
    "id": "g6-round26-math-183",
    "grade": 6,
    "subject": "算数",
    "cat": "円",
    "type": "choice",
    "question": "直径12cmの円の円周は？（円周率は3.14）",
    "choices": [
      "75.36cm",
      "37.68cm",
      "47.68cm",
      "27.68cm"
    ],
    "answer": "37.68cm",
    "explanation": "12×3.14＝37.68で、円周は37.68cmだよ。"
  },
  {
    "id": "g6-round26-math-184",
    "grade": 6,
    "subject": "算数",
    "cat": "円",
    "type": "choice",
    "question": "直径20cmの円の円周は？（円周率は3.14）",
    "choices": [
      "125.6cm",
      "72.8cm",
      "62.8cm",
      "52.8cm"
    ],
    "answer": "62.8cm",
    "explanation": "20×3.14＝62.8で、円周は62.8cmだよ。"
  },
  {
    "id": "g6-round26-math-185",
    "grade": 6,
    "subject": "算数",
    "cat": "体積",
    "type": "choice",
    "question": "底面積40c㎡、高さ9cmの角柱の体積は？",
    "choices": [
      "49c㎥",
      "180c㎥",
      "400c㎥",
      "360c㎥"
    ],
    "answer": "360c㎥",
    "explanation": "底面積×高さで、40×9＝360c㎥だよ。"
  },
  {
    "id": "g6-round26-math-186",
    "grade": 6,
    "subject": "算数",
    "cat": "対称",
    "type": "choice",
    "question": "正方形の対称の軸は何本？",
    "choices": [
      "4本",
      "2本",
      "1本",
      "8本"
    ],
    "answer": "4本",
    "explanation": "正方形はたて・よこ・ななめ2本で、対称の軸が4本あるよ。"
  },
  {
    "id": "g6-round26-math-187",
    "grade": 6,
    "subject": "算数",
    "cat": "比",
    "type": "choice",
    "question": "12:18を簡単な比にすると？",
    "choices": [
      "2:3",
      "3:2",
      "3:3",
      "2:4"
    ],
    "answer": "2:3",
    "explanation": "両方を6で割ると2:3になるよ。"
  },
  {
    "id": "g6-round26-math-188",
    "grade": 6,
    "subject": "算数",
    "cat": "比",
    "type": "choice",
    "question": "20:30を簡単な比にすると？",
    "choices": [
      "3:2",
      "2:3",
      "3:3",
      "2:4"
    ],
    "answer": "2:3",
    "explanation": "両方を10で割ると2:3になるよ。"
  },
  {
    "id": "g6-round26-math-189",
    "grade": 6,
    "subject": "算数",
    "cat": "比",
    "type": "choice",
    "question": "15:25を簡単な比にすると？",
    "choices": [
      "5:3",
      "4:5",
      "3:5",
      "3:6"
    ],
    "answer": "3:5",
    "explanation": "両方を5で割ると3:5になるよ。"
  },
  {
    "id": "g6-round26-math-190",
    "grade": 6,
    "subject": "算数",
    "cat": "比",
    "type": "choice",
    "question": "24:36を簡単な比にすると？",
    "choices": [
      "3:2",
      "3:3",
      "2:4",
      "2:3"
    ],
    "answer": "2:3",
    "explanation": "両方を12で割ると2:3になるよ。"
  },
  {
    "id": "g6-round26-math-191",
    "grade": 6,
    "subject": "算数",
    "cat": "比",
    "type": "choice",
    "question": "64こを3:5に分けると、3の方は何こ？",
    "choices": [
      "24こ",
      "40こ",
      "32こ",
      "16こ"
    ],
    "answer": "24こ",
    "explanation": "全部で8等分で、1つ分は64÷8＝8こ。3つ分は24こだよ。"
  },
  {
    "id": "g6-round26-math-192",
    "grade": 6,
    "subject": "算数",
    "cat": "比",
    "type": "choice",
    "question": "72こを2:7に分けると、2の方は何こ？",
    "choices": [
      "56こ",
      "16こ",
      "24こ",
      "8こ"
    ],
    "answer": "16こ",
    "explanation": "全部で9等分で、1つ分は72÷9＝8こ。2つ分は16こだよ。"
  },
  {
    "id": "g6-round26-math-193",
    "grade": 6,
    "subject": "算数",
    "cat": "比例",
    "type": "choice",
    "question": "yはxに比例し、xが4のときyは28です。xが7のときyは？",
    "choices": [
      "35",
      "56",
      "49",
      "42"
    ],
    "answer": "49",
    "explanation": "yはxの7倍だから、xが7のときyは7×7＝49だよ。"
  },
  {
    "id": "g6-round26-math-194",
    "grade": 6,
    "subject": "算数",
    "cat": "比例",
    "type": "choice",
    "question": "yはxに比例し、xが6のときyは42です。xが9のときyは？",
    "choices": [
      "51",
      "70",
      "56",
      "63"
    ],
    "answer": "63",
    "explanation": "yはxの7倍だから、xが9のときyは9×7＝63だよ。"
  },
  {
    "id": "g6-round26-math-195",
    "grade": 6,
    "subject": "算数",
    "cat": "比例",
    "type": "choice",
    "question": "yはxに比例し、xが5のときyは35です。xが8のときyは？",
    "choices": [
      "56",
      "43",
      "63",
      "49"
    ],
    "answer": "56",
    "explanation": "yはxの7倍だから、xが8のときyは8×7＝56だよ。"
  },
  {
    "id": "g6-round26-math-196",
    "grade": 6,
    "subject": "算数",
    "cat": "データ",
    "type": "choice",
    "question": "数5、7、9、11、13の中央値（真ん中の値）は？",
    "choices": [
      "5",
      "9",
      "13",
      "11"
    ],
    "answer": "9",
    "explanation": "小さい順に並べた真ん中は9だよ。"
  },
  {
    "id": "g6-round26-math-197",
    "grade": 6,
    "subject": "算数",
    "cat": "データ",
    "type": "choice",
    "question": "数12、15、18、21、24の中央値（真ん中の値）は？",
    "choices": [
      "12",
      "24",
      "18",
      "20"
    ],
    "answer": "18",
    "explanation": "小さい順に並べた真ん中は18だよ。"
  },
  {
    "id": "g6-round26-math-198",
    "grade": 6,
    "subject": "算数",
    "cat": "データ",
    "type": "choice",
    "question": "数4、6、6、8、9の最頻値（一番多く出る値）は？",
    "choices": [
      "4",
      "8",
      "9",
      "6"
    ],
    "answer": "6",
    "explanation": "6が2回出て一番多いので、最頻値は6だよ。"
  },
  {
    "id": "g6-round26-math-199",
    "grade": 6,
    "subject": "算数",
    "cat": "割合",
    "type": "choice",
    "question": "3000円の20％引きの値段は何円？",
    "choices": [
      "2400円",
      "600円",
      "2500円",
      "2300円"
    ],
    "answer": "2400円",
    "explanation": "20％引きは80％の値段で、3000×80/100＝2400円だよ。"
  },
  {
    "id": "g6-round26-math-200",
    "grade": 6,
    "subject": "算数",
    "cat": "割合",
    "type": "choice",
    "question": "5000円の30％引きの値段は何円？",
    "choices": [
      "1500円",
      "3500円",
      "3600円",
      "3400円"
    ],
    "answer": "3500円",
    "explanation": "30％引きは70％の値段で、5000×70/100＝3500円だよ。"
  }
];
const ROUND26_SUBJECT_KEYS = {"国語":"japanese","算数":"math","生活":"life","理科":"science","社会":"social","英語":"english","家庭":"home"};
ROUND26_QUESTIONS.forEach((q) => {
  const key = String(q.grade) + '-' + ROUND26_SUBJECT_KEYS[q.subject];
  if (!window.QUESTION_BANK_EXTRA[key]) window.QUESTION_BANK_EXTRA[key] = [];
  window.QUESTION_BANK_EXTRA[key].push(q);
});

// 選択肢を見て選ぶだけでなく、自分で数を入力して考える算数問題。
// choices を省略すると、バトル画面は入力式として表示する。
window.QUESTION_BANK_EXTRA = window.QUESTION_BANK_EXTRA || {};

window.QUESTION_BANK_EXTRA['1-math'] = [
  {
    "id": "g1-math-type-001",
    "grade": 1,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "8＋5は いくつ？",
    "choices": [
      "12",
      "11",
      "13",
      "14"
    ],
    "answer": "13",
    "explanation": "8に2をたすと10。のこりの3をたすと13だよ。",
    "hint": "8にいくつたすと10になるかな。"
  },
  {
    "id": "g1-math-type-002",
    "grade": 1,
    "subject": "算数",
    "cat": "ひきざん",
    "type": "choice",
    "question": "14－6は いくつ？",
    "choices": [
      "8",
      "10",
      "9",
      "7"
    ],
    "answer": "8",
    "explanation": "14から4をひくと10。さらに2をひくと8だよ。",
    "hint": "まず14から4をひいて10にしよう。"
  },
  {
    "id": "g1-math-type-003",
    "grade": 1,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "3＋4＋2は いくつ？",
    "choices": [
      "11",
      "9",
      "6",
      "7"
    ],
    "answer": "9",
    "explanation": "3と4で7。7に2をたすと9だよ。",
    "hint": "まえからじゅんにたそう。"
  },
  {
    "id": "g1-math-type-004",
    "grade": 1,
    "subject": "算数",
    "cat": "けいさん",
    "type": "choice",
    "question": "6＋□＝10。□にはいるかずは？",
    "choices": [
      "14",
      "2",
      "7",
      "4"
    ],
    "answer": "4",
    "explanation": "6に4をたすと10。□は4だよ。",
    "hint": "6から10までいくつかな。"
  },
  {
    "id": "g1-math-type-005",
    "grade": 1,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "おりがみあか5まい、あお3まい。あわせてなんまい？",
    "choices": [
      "5まい",
      "8まい",
      "11まい",
      "18まい"
    ],
    "answer": "8まい",
    "explanation": "5＋3＝8。あわせて8まいだよ。",
    "hint": "あかとあおをあわせよう。"
  },
  {
    "id": "g1-math-type-006",
    "grade": 1,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "15は10といくつをあわせたかず？",
    "choices": [
      "5",
      "2",
      "8",
      "25"
    ],
    "answer": "5",
    "explanation": "15から10をひくと5。15は10と5だよ。",
    "hint": "15を10とのこりにわけよう。"
  }
];

window.QUESTION_BANK_EXTRA['2-math'] = [
  {
    "id": "g2-math-type-001",
    "grade": 2,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "47 ＋ 28 は いくつ？",
    "choices": [
      "65",
      "85",
      "57",
      "75"
    ],
    "answer": "75",
    "explanation": "1の くらいは 7＋8＝15で、1 くりあがるよ。こたえは 75だよ。",
    "hint": "28を わけて、47に たしてみよう。"
  },
  {
    "id": "g2-math-type-002",
    "grade": 2,
    "subject": "算数",
    "cat": "ひきざん",
    "type": "choice",
    "question": "83 － 46 は いくつ？",
    "choices": [
      "47",
      "27",
      "37",
      "73"
    ],
    "answer": "37",
    "explanation": "1の くらいが ひけないので、10を かりて ひくよ。こたえは 37だよ。",
    "hint": "83から 46を ひくよ。くらいに きをつけよう。"
  },
  {
    "id": "g2-math-type-003",
    "grade": 2,
    "subject": "算数",
    "cat": "かけざん",
    "type": "choice",
    "question": "7 × 3 の こたえは？",
    "choices": [
      "14",
      "21",
      "28",
      "18"
    ],
    "answer": "21",
    "explanation": "7×3は、7が 3こで 21だよ。",
    "hint": "7が 3こ あると かんがえよう。"
  },
  {
    "id": "g2-math-type-004",
    "grade": 2,
    "subject": "算数",
    "cat": "かけざん",
    "type": "choice",
    "question": "5 × 6 の こたえは？",
    "choices": [
      "25",
      "30",
      "35",
      "24"
    ],
    "answer": "30",
    "explanation": "5×6は、5が 6こで 30だよ。",
    "hint": "5が 6こ あると かんがえよう。"
  },
  {
    "id": "g2-math-type-005",
    "grade": 2,
    "subject": "算数",
    "cat": "かさ",
    "type": "choice",
    "question": "3Lは なんdL？",
    "choices": [
      "30dL",
      "3dL",
      "13dL",
      "300dL"
    ],
    "answer": "30dL",
    "explanation": "1Lが 10dLだから、3Lは 30dLだよ。",
    "hint": "10dLが 3こ あるよ。"
  },
  {
    "id": "g2-math-type-006",
    "grade": 2,
    "subject": "算数",
    "cat": "ながさ",
    "type": "choice",
    "question": "2m35cmは なんcm？",
    "choices": [
      "325cm",
      "253cm",
      "205cm",
      "235cm"
    ],
    "answer": "235cm",
    "explanation": "2mは 200cmだから、35cmと あわせて 235cmだよ。",
    "hint": "2mを cmに なおそう。"
  }
];

window.QUESTION_BANK_EXTRA['3-math'] = [
  { id: 'g3-math-type-001', grade: 3, subject: '算数', cat: '計算', type: 'choice', question: '36 × 4 は いくつ？', answer: '144', choices: ['124', '134', '164', '144'], hint: '30 × 4 と 6 × 4 に 分けて考えよう。', explanation: '30 × 4 = 120、6 × 4 = 24。120 + 24 = 144だよ。' },
  { id: 'g3-math-type-002', grade: 3, subject: '算数', cat: '計算', type: 'choice', question: '72 ÷ 8 は いくつ？', answer: '9', choices: ['18', '9', '8', '12'], hint: '8のだんで、72に なる かけ算を さがそう。', explanation: '8 × 9 = 72だから、72 ÷ 8 = 9だよ。' },
  { id: 'g3-math-type-003', grade: 3, subject: '算数', cat: '計算', type: 'choice', question: '308 + 457 は いくつ？', answer: '765', choices: ['755', '765', '756', '675'], hint: '一のくらい、十のくらい、百のくらいの じゅんに たそう。', explanation: '300 + 400 = 700、8 + 7 = 15、十のくらいの50を合わせて765だよ。' },
  { id: 'g3-math-type-004', grade: 3, subject: '算数', cat: '計算', type: 'choice', question: '900 - 468 は いくつ？', answer: '432', choices: ['442', '342', '432', '423'], hint: '位を そろえて、くり下がりに 気をつけよう。', explanation: '900 - 400 = 500。500 - 68 = 432だから、答えは432だよ。' },
  { id: 'g3-math-type-005', grade: 3, subject: '算数', cat: '計算', type: 'choice', question: '6 × 7 + 8 は いくつ？', answer: '50', choices: ['50', '48', '90', '42'], hint: 'かけ算を 先に 計算しよう。', explanation: '先に 6 × 7 = 42。つぎに 42 + 8 = 50だよ。' },
  { id: 'g3-math-type-006', grade: 3, subject: '算数', cat: '計算', type: 'choice', question: '63 ÷ 7 は いくつ？', answer: '9', choices: ['9', '14', '7', '8'], hint: '7に 何を かけると 63に なるかな。', explanation: '7 × 9 = 63だから、63 ÷ 7 = 9だよ。' }
];

window.QUESTION_BANK_EXTRA['4-math'] = [
  { id: 'g4-math-type-001', grade: 4, subject: '算数', cat: '計算', type: 'choice', question: '936 ÷ 3 は いくつ？', answer: '312', choices: ['321', '302', '312', '213'], hint: '百のくらいから 順に わっていこう。', explanation: '900 ÷ 3 = 300、30 ÷ 3 = 10、6 ÷ 3 = 2。あわせて312だよ。' },
  { id: 'g4-math-type-002', grade: 4, subject: '算数', cat: '計算', type: 'choice', question: '3.6 + 1.8 は いくつ？', answer: '5.4', choices: ['5.5', '5.4', '4.5', '4.4'], hint: '小数点の 位置を そろえて たそう。', explanation: '3 + 1 = 4、0.6 + 0.8 = 1.4。4 + 1.4 = 5.4だよ。' },
  { id: 'g4-math-type-003', grade: 4, subject: '算数', cat: '計算', type: 'choice', question: '5.2 - 2.7 は いくつ？', answer: '2.5', choices: ['7.9', '5.2', '3.5', '2.5'], hint: '小数点の 位置を そろえて ひこう。', explanation: '52 - 27 = 25。もとの数は小数第一位までなので、答えは2.5だよ。' },
  { id: 'g4-math-type-004', grade: 4, subject: '算数', cat: '単位・量', type: 'choice', question: '1km250m は 何m？', answer: '1250', choices: ['1520', '2150', '350', '1250'], hint: '1kmは 1000m。1000mに 250mを たそう。', explanation: '1km = 1000m。1000m + 250m = 1250mだよ。' },
  { id: 'g4-math-type-005', grade: 4, subject: '算数', cat: '図形', type: 'choice', question: 'たて8cm、横5cmの 長方形の 面積は 何cm²？', answer: '40', choices: ['40', '35', '45', '26'], hint: '長方形の 面積は、たて × 横で 求められるよ。', explanation: '8 × 5 = 40。面積は 40cm²だよ。' },
  { id: 'g4-math-type-006', grade: 4, subject: '算数', cat: '図形', type: 'choice', question: '1辺が12cmの 正方形の まわりの長さは 何cm？', answer: '48', choices: ['36', '84', '144', '48'], hint: '正方形には 同じ長さの 辺が 4本あるよ。', explanation: '12 × 4 = 48。4本の辺を合わせると 48cmだよ。' }
];

window.QUESTION_BANK_EXTRA['5-math'] = [
  { id: 'g5-math-type-001', grade: 5, subject: '算数', cat: '計算', type: 'choice', question: '0.6 + 0.35 は いくつ？', answer: '0.95', choices: ['0.95', '0.25', '0.59', '0.41'], hint: '0.6を 0.60と考えて、小数点を そろえよう。', explanation: '0.60 + 0.35 = 0.95だよ。位をそろえることがポイント。' },
  { id: 'g5-math-type-002', grade: 5, subject: '算数', cat: '計算', type: 'choice', question: '2.4 × 0.3 は いくつ？', answer: '0.72', choices: ['7.2', '0.27', '2.7', '0.72'], hint: '24 × 3 を 計算してから、小数点の位置を 考えよう。', explanation: '24 × 3 = 72。小数点以下は合わせて2けたなので、答えは 0.72だよ。' },
  { id: 'g5-math-type-003', grade: 5, subject: '算数', cat: '計算', type: 'choice', question: '7.2 ÷ 0.8 は いくつ？', answer: '9', choices: ['6.4', '9', '0.9', '8'], hint: 'わる数と わられる数を それぞれ10倍して考えよう。', explanation: '7.2 ÷ 0.8 = 72 ÷ 8 = 9。わる数を整数にすると考えやすいよ。' },
  { id: 'g5-math-type-004', grade: 5, subject: '算数', cat: '計算', type: 'choice', question: '1200gの 0.25倍は 何g？', answer: '300', choices: ['300', '480', '900', '600'], hint: '0.25は 4分の1と 同じだよ。', explanation: '1200 × 0.25 = 1200 ÷ 4 = 300gだよ。' },
  { id: 'g5-math-type-005', grade: 5, subject: '算数', cat: '計算', type: 'choice', question: '800mの 1.2倍は 何m？', answer: '960', choices: ['160', '690', '960', '800'], hint: '1.2倍は、もとの数に 0.2倍分を たす考え方もできるよ。', explanation: '800 × 1.2 = 800 × 1 + 800 × 0.2 = 800 + 160 = 960mだよ。' },
  { id: 'g5-math-type-006', grade: 5, subject: '算数', cat: '計算', type: 'choice', question: '6000円の 15％は 何円？', answer: '900', choices: ['1500', '3000', '900', '600'], hint: '10％と 5％に 分けて考えてみよう。', explanation: '6000円の10％は600円、5％は300円。あわせて900円だよ。' }
];

window.QUESTION_BANK_EXTRA['6-math'] = [
  { id: 'g6-math-type-001', grade: 6, subject: '算数', cat: '計算', type: 'choice', question: '180の 30％は いくつ？', answer: '54', choices: ['54', '45', '126', '72'], hint: '30％は 0.3と 同じだよ。', explanation: '180 × 0.3 = 54。もとにする量に割合をかけるよ。' },
  { id: 'g6-math-type-002', grade: 6, subject: '算数', cat: '計算', type: 'choice', question: '2.5 × 1.2 は いくつ？', answer: '3', choices: ['0.3', '3', '3.7', '1.3'], hint: '25 × 12 を 計算して、小数点の位置を もどそう。', explanation: '25 × 12 = 300。小数点以下は合わせて2けたなので、答えは3.00、つまり3だよ。' },
  { id: 'g6-math-type-003', grade: 6, subject: '算数', cat: '計算', type: 'choice', question: '6 ÷ 0.4 は いくつ？', answer: '15', choices: ['1.5', '15', '2.4', '51'], hint: 'わる数を整数にするため、両方を10倍しよう。', explanation: '6 ÷ 0.4 = 60 ÷ 4 = 15だよ。' },
  { id: 'g6-math-type-004', grade: 6, subject: '算数', cat: '計算', type: 'choice', question: '4人分で小麦粉を300g使います。同じ割合で6人分にすると、何g必要？', answer: '450', choices: ['400', '540', '1800', '450'], hint: '1人分の量を求めてから、6人分にしよう。', explanation: '300 ÷ 4 = 75gが1人分。75 × 6 = 450gだよ。' },
  { id: 'g6-math-type-005', grade: 6, subject: '算数', cat: '図形', type: 'choice', question: '半径5cmの円の面積は何cm²？ 円周率は3.14とする。数だけ入力しよう。', answer: '78.5', choices: ['87.5', '78.5', '314', '31.4'], hint: '円の面積は、半径 × 半径 × 円周率で求めるよ。', explanation: '5 × 5 × 3.14 = 78.5。面積は78.5cm²だよ。' },
  { id: 'g6-math-type-006', grade: 6, subject: '算数', cat: '計算', type: 'choice', question: '1500円の 20％引きのねだんは 何円？', answer: '1200', choices: ['1200', '300', '1800', '2100'], hint: 'まず値引きされる金額を求めて、もとの値段からひこう。', explanation: '1500 × 0.2 = 300円引き。1500 - 300 = 1200円だよ。' }
];

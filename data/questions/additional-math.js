// 選択肢を見て選ぶだけでなく、自分で数を入力して考える算数問題。
// choices を省略すると、バトル画面は入力式として表示する。
window.QUESTION_BANK_EXTRA = window.QUESTION_BANK_EXTRA || {};

window.QUESTION_BANK_EXTRA['1-math'] = [
  { id: 'g1-math-type-001', grade: 1, subject: '算数', cat: '計算', type: 'numeric', question: '8 + 5 は いくつ？', answer: 13, hint: '8に 2を たして 10にしてから、のこりを たそう。', explanation: '8に 2を たすと 10。5のうち のこりの 3を たすと 13になるよ。' },
  { id: 'g1-math-type-002', grade: 1, subject: '算数', cat: '計算', type: 'numeric', question: '14 - 6 は いくつ？', answer: 8, hint: '14から 4を ひいて 10にしてみよう。', explanation: '14から 4を ひくと 10。さらに 2を ひくと 8になるよ。' },
  { id: 'g1-math-type-003', grade: 1, subject: '算数', cat: '計算', type: 'numeric', question: '3 + 4 + 2 は いくつ？', answer: 9, hint: 'たしやすい ところから じゅんに たそう。', explanation: '3と4で7。7に2を たすと 9だよ。' },
  { id: 'g1-math-type-004', grade: 1, subject: '算数', cat: '計算', type: 'numeric', question: '6 + □ = 10。□に 入る 数は？', answer: 4, hint: '6から 10まで、いくつ ふえるか かぞえよう。', explanation: '6に4を たすと 10になるので、□は4だよ。' },
  { id: 'g1-math-type-005', grade: 1, subject: '算数', cat: '計算', type: 'numeric', question: '赤い おりがみが 5まい、青い おりがみが 3まい。あわせて 何まい？', answer: 8, hint: '赤と青の まい数を あわせよう。', explanation: '5 + 3 = 8。おりがみは あわせて 8まいだよ。' },
  { id: 'g1-math-type-006', grade: 1, subject: '算数', cat: '計算', type: 'numeric', question: '15は、10と いくつを あわせた 数？', answer: 5, hint: '15を 10と いくつに 分けられるかな。', explanation: '15から10を ひくと5。だから 15は10と5を あわせた数だよ。' }
];

window.QUESTION_BANK_EXTRA['2-math'] = [
  { id: 'g2-math-type-001', grade: 2, subject: '算数', cat: '計算', type: 'numeric', question: '47 + 28 は いくつ？', answer: 75, hint: '一のくらいから たして、くり上がりに 気をつけよう。', explanation: '7 + 8 = 15。十のくらいに1を くり上げて、40 + 20 + 10 + 5 = 75だよ。' },
  { id: 'g2-math-type-002', grade: 2, subject: '算数', cat: '計算', type: 'numeric', question: '83 - 46 は いくつ？', answer: 37, hint: '一のくらいで ひけないときは、十のくらいから くり下げよう。', explanation: '83を 70と13に 分けると、13 - 6 = 7、70 - 40 = 30。あわせて37だよ。' },
  { id: 'g2-math-type-003', grade: 2, subject: '算数', cat: '計算', type: 'numeric', question: '7 × 3 は いくつ？', answer: 21, hint: '7を 3回 たすことと 同じだよ。', explanation: '7 + 7 + 7 = 21。だから 7 × 3 = 21だよ。' },
  { id: 'g2-math-type-004', grade: 2, subject: '算数', cat: '計算', type: 'numeric', question: '5 × 6 は いくつ？', answer: 30, hint: '5のだんを 思い出そう。', explanation: '5を 6回 たすと 30。5 × 6 = 30だよ。' },
  { id: 'g2-math-type-005', grade: 2, subject: '算数', cat: '単位・量', type: 'numeric', question: '1L は 何dL？', answer: 10, hint: '1Lは 10この 1dLに 分けられるよ。', explanation: '1L = 10dL。1dLが10こ あつまると 1Lだよ。' },
  { id: 'g2-math-type-006', grade: 2, subject: '算数', cat: '単位・量', type: 'numeric', question: '2m35cm は 何cm？', answer: 235, hint: '1mは 100cm。2mを cmに なおしてから たそう。', explanation: '2m = 200cm。200cm + 35cm = 235cmだよ。' }
];

window.QUESTION_BANK_EXTRA['3-math'] = [
  { id: 'g3-math-type-001', grade: 3, subject: '算数', cat: '計算', type: 'numeric', question: '36 × 4 は いくつ？', answer: 144, hint: '30 × 4 と 6 × 4 に 分けて考えよう。', explanation: '30 × 4 = 120、6 × 4 = 24。120 + 24 = 144だよ。' },
  { id: 'g3-math-type-002', grade: 3, subject: '算数', cat: '計算', type: 'numeric', question: '72 ÷ 8 は いくつ？', answer: 9, hint: '8のだんで、72に なる かけ算を さがそう。', explanation: '8 × 9 = 72だから、72 ÷ 8 = 9だよ。' },
  { id: 'g3-math-type-003', grade: 3, subject: '算数', cat: '計算', type: 'numeric', question: '308 + 457 は いくつ？', answer: 765, hint: '一のくらい、十のくらい、百のくらいの じゅんに たそう。', explanation: '300 + 400 = 700、8 + 7 = 15、十のくらいの50を合わせて765だよ。' },
  { id: 'g3-math-type-004', grade: 3, subject: '算数', cat: '計算', type: 'numeric', question: '900 - 468 は いくつ？', answer: 432, hint: '位を そろえて、くり下がりに 気をつけよう。', explanation: '900 - 400 = 500。500 - 68 = 432だから、答えは432だよ。' },
  { id: 'g3-math-type-005', grade: 3, subject: '算数', cat: '計算', type: 'numeric', question: '6 × 7 + 8 は いくつ？', answer: 50, hint: 'かけ算を 先に 計算しよう。', explanation: '先に 6 × 7 = 42。つぎに 42 + 8 = 50だよ。' },
  { id: 'g3-math-type-006', grade: 3, subject: '算数', cat: '計算', type: 'numeric', question: '63 ÷ 7 は いくつ？', answer: 9, hint: '7に 何を かけると 63に なるかな。', explanation: '7 × 9 = 63だから、63 ÷ 7 = 9だよ。' }
];

window.QUESTION_BANK_EXTRA['4-math'] = [
  { id: 'g4-math-type-001', grade: 4, subject: '算数', cat: '計算', type: 'numeric', question: '936 ÷ 3 は いくつ？', answer: 312, hint: '百のくらいから 順に わっていこう。', explanation: '900 ÷ 3 = 300、30 ÷ 3 = 10、6 ÷ 3 = 2。あわせて312だよ。' },
  { id: 'g4-math-type-002', grade: 4, subject: '算数', cat: '計算', type: 'numeric', question: '3.6 + 1.8 は いくつ？', answer: 5.4, hint: '小数点の 位置を そろえて たそう。', explanation: '3 + 1 = 4、0.6 + 0.8 = 1.4。4 + 1.4 = 5.4だよ。' },
  { id: 'g4-math-type-003', grade: 4, subject: '算数', cat: '計算', type: 'numeric', question: '5.2 - 2.7 は いくつ？', answer: 2.5, hint: '小数点の 位置を そろえて ひこう。', explanation: '52 - 27 = 25。もとの数は小数第一位までなので、答えは2.5だよ。' },
  { id: 'g4-math-type-004', grade: 4, subject: '算数', cat: '単位・量', type: 'numeric', question: '1km250m は 何m？', answer: 1250, hint: '1kmは 1000m。1000mに 250mを たそう。', explanation: '1km = 1000m。1000m + 250m = 1250mだよ。' },
  { id: 'g4-math-type-005', grade: 4, subject: '算数', cat: '図形', type: 'numeric', question: 'たて8cm、横5cmの 長方形の 面積は 何cm²？ 数だけ 入力しよう。', answer: 40, hint: '長方形の 面積は、たて × 横で 求められるよ。', explanation: '8 × 5 = 40。面積は 40cm²だよ。' },
  { id: 'g4-math-type-006', grade: 4, subject: '算数', cat: '図形', type: 'numeric', question: '1辺が12cmの 正方形の まわりの長さは 何cm？', answer: 48, hint: '正方形には 同じ長さの 辺が 4本あるよ。', explanation: '12 × 4 = 48。4本の辺を合わせると 48cmだよ。' }
];

window.QUESTION_BANK_EXTRA['5-math'] = [
  { id: 'g5-math-type-001', grade: 5, subject: '算数', cat: '計算', type: 'numeric', question: '0.6 + 0.35 は いくつ？', answer: 0.95, hint: '0.6を 0.60と考えて、小数点を そろえよう。', explanation: '0.60 + 0.35 = 0.95だよ。位をそろえることがポイント。' },
  { id: 'g5-math-type-002', grade: 5, subject: '算数', cat: '計算', type: 'numeric', question: '2.4 × 0.3 は いくつ？', answer: 0.72, hint: '24 × 3 を 計算してから、小数点の位置を 考えよう。', explanation: '24 × 3 = 72。小数点以下は合わせて2けたなので、答えは 0.72だよ。' },
  { id: 'g5-math-type-003', grade: 5, subject: '算数', cat: '計算', type: 'numeric', question: '7.2 ÷ 0.8 は いくつ？', answer: 9, hint: 'わる数と わられる数を それぞれ10倍して考えよう。', explanation: '7.2 ÷ 0.8 = 72 ÷ 8 = 9。わる数を整数にすると考えやすいよ。' },
  { id: 'g5-math-type-004', grade: 5, subject: '算数', cat: '計算', type: 'numeric', question: '1200gの 0.25倍は 何g？', answer: 300, hint: '0.25は 4分の1と 同じだよ。', explanation: '1200 × 0.25 = 1200 ÷ 4 = 300gだよ。' },
  { id: 'g5-math-type-005', grade: 5, subject: '算数', cat: '計算', type: 'numeric', question: '800mの 1.2倍は 何m？', answer: 960, hint: '1.2倍は、もとの数に 0.2倍分を たす考え方もできるよ。', explanation: '800 × 1.2 = 800 × 1 + 800 × 0.2 = 800 + 160 = 960mだよ。' },
  { id: 'g5-math-type-006', grade: 5, subject: '算数', cat: '計算', type: 'numeric', question: '6000円の 15％は 何円？', answer: 900, hint: '10％と 5％に 分けて考えてみよう。', explanation: '6000円の10％は600円、5％は300円。あわせて900円だよ。' }
];

window.QUESTION_BANK_EXTRA['6-math'] = [
  { id: 'g6-math-type-001', grade: 6, subject: '算数', cat: '計算', type: 'numeric', question: '180の 30％は いくつ？', answer: 54, hint: '30％は 0.3と 同じだよ。', explanation: '180 × 0.3 = 54。もとにする量に割合をかけるよ。' },
  { id: 'g6-math-type-002', grade: 6, subject: '算数', cat: '計算', type: 'numeric', question: '2.5 × 1.2 は いくつ？', answer: 3, hint: '25 × 12 を 計算して、小数点の位置を もどそう。', explanation: '25 × 12 = 300。小数点以下は合わせて2けたなので、答えは3.00、つまり3だよ。' },
  { id: 'g6-math-type-003', grade: 6, subject: '算数', cat: '計算', type: 'numeric', question: '6 ÷ 0.4 は いくつ？', answer: 15, hint: 'わる数を整数にするため、両方を10倍しよう。', explanation: '6 ÷ 0.4 = 60 ÷ 4 = 15だよ。' },
  { id: 'g6-math-type-004', grade: 6, subject: '算数', cat: '計算', type: 'numeric', question: '4人分で小麦粉を300g使います。同じ割合で6人分にすると、何g必要？', answer: 450, hint: '1人分の量を求めてから、6人分にしよう。', explanation: '300 ÷ 4 = 75gが1人分。75 × 6 = 450gだよ。' },
  { id: 'g6-math-type-005', grade: 6, subject: '算数', cat: '図形', type: 'numeric', question: '半径5cmの円の面積は何cm²？ 円周率は3.14とする。数だけ入力しよう。', answer: 78.5, hint: '円の面積は、半径 × 半径 × 円周率で求めるよ。', explanation: '5 × 5 × 3.14 = 78.5。面積は78.5cm²だよ。' },
  { id: 'g6-math-type-006', grade: 6, subject: '算数', cat: '計算', type: 'numeric', question: '1500円の 20％引きのねだんは 何円？', answer: 1200, hint: 'まず値引きされる金額を求めて、もとの値段からひこう。', explanation: '1500 × 0.2 = 300円引き。1500 - 300 = 1200円だよ。' }
];

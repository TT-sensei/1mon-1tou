// 第32弾・算数5・6年の基礎基本の抜けを補う追加問題（四択160問）
// 5年70問、6年90問。小学校の範囲で、薄い分野を優先した。
window.QUESTION_BANK_EXTRA = window.QUESTION_BANK_EXTRA || {};
const ROUND32_QUESTIONS = [
  {
    "id": "g5-round32-math-001",
    "grade": 5,
    "subject": "算数",
    "cat": "小数の計算",
    "type": "choice",
    "question": "3.7×4.6は いくつ？",
    "choices": [
      "17.02",
      "170.2",
      "1.702",
      "8.3"
    ],
    "answer": "17.02",
    "explanation": "小数点の位置に気をつけて計算すると、3.7×4.6＝17.02だよ。"
  },
  {
    "id": "g5-round32-math-002",
    "grade": 5,
    "subject": "算数",
    "cat": "小数の計算",
    "type": "choice",
    "question": "6.4×2.8は いくつ？",
    "choices": [
      "179.2",
      "17.92",
      "1.792",
      "9.2"
    ],
    "answer": "17.92",
    "explanation": "小数点の位置に気をつけて計算すると、6.4×2.8＝17.92だよ。"
  },
  {
    "id": "g5-round32-math-003",
    "grade": 5,
    "subject": "算数",
    "cat": "小数の計算",
    "type": "choice",
    "question": "0.85×3.6は いくつ？",
    "choices": [
      "30.6",
      "0.306",
      "3.06",
      "4.45"
    ],
    "answer": "3.06",
    "explanation": "小数点の位置に気をつけて計算すると、0.85×3.6＝3.06だよ。"
  },
  {
    "id": "g5-round32-math-004",
    "grade": 5,
    "subject": "算数",
    "cat": "小数の計算",
    "type": "choice",
    "question": "7.2×0.35は いくつ？",
    "choices": [
      "25.2",
      "0.252",
      "7.55",
      "2.52"
    ],
    "answer": "2.52",
    "explanation": "小数点の位置に気をつけて計算すると、7.2×0.35＝2.52だよ。"
  },
  {
    "id": "g5-round32-math-005",
    "grade": 5,
    "subject": "算数",
    "cat": "小数の計算",
    "type": "choice",
    "question": "9.45÷1.5は いくつ？",
    "choices": [
      "6.3",
      "63",
      "0.63",
      "7.95"
    ],
    "answer": "6.3",
    "explanation": "小数点の位置に気をつけて計算すると、9.45÷1.5＝6.3だよ。"
  },
  {
    "id": "g5-round32-math-006",
    "grade": 5,
    "subject": "算数",
    "cat": "小数の計算",
    "type": "choice",
    "question": "5.76÷0.8は いくつ？",
    "choices": [
      "72",
      "7.2",
      "0.72",
      "4.96"
    ],
    "answer": "7.2",
    "explanation": "小数点の位置に気をつけて計算すると、5.76÷0.8＝7.2だよ。"
  },
  {
    "id": "g5-round32-math-007",
    "grade": 5,
    "subject": "算数",
    "cat": "小数の計算",
    "type": "choice",
    "question": "12.6÷2.8は いくつ？",
    "choices": [
      "45",
      "0.45",
      "4.5",
      "9.8"
    ],
    "answer": "4.5",
    "explanation": "小数点の位置に気をつけて計算すると、12.6÷2.8＝4.5だよ。"
  },
  {
    "id": "g5-round32-math-008",
    "grade": 5,
    "subject": "算数",
    "cat": "小数の計算",
    "type": "choice",
    "question": "4.08÷1.2は いくつ？",
    "choices": [
      "34",
      "0.34",
      "2.88",
      "3.4"
    ],
    "answer": "3.4",
    "explanation": "小数点の位置に気をつけて計算すると、4.08÷1.2＝3.4だよ。"
  },
  {
    "id": "g5-round32-math-009",
    "grade": 5,
    "subject": "算数",
    "cat": "小数の計算",
    "type": "choice",
    "question": "2.85＋3.7は いくつ？",
    "choices": [
      "6.55",
      "65.5",
      "0.655",
      "10.545"
    ],
    "answer": "6.55",
    "explanation": "小数点の位置に気をつけて計算すると、2.85＋3.7＝6.55だよ。"
  },
  {
    "id": "g5-round32-math-010",
    "grade": 5,
    "subject": "算数",
    "cat": "小数の計算",
    "type": "choice",
    "question": "8.4－2.75は いくつ？",
    "choices": [
      "56.5",
      "5.65",
      "0.565",
      "23.1"
    ],
    "answer": "5.65",
    "explanation": "小数点の位置に気をつけて計算すると、8.4－2.75＝5.65だよ。"
  },
  {
    "id": "g5-round32-math-011",
    "grade": 5,
    "subject": "算数",
    "cat": "小数の計算",
    "type": "choice",
    "question": "0.45×18は いくつ？",
    "choices": [
      "81",
      "0.81",
      "8.1",
      "18.45"
    ],
    "answer": "8.1",
    "explanation": "小数点の位置に気をつけて計算すると、0.45×18＝8.1だよ。"
  },
  {
    "id": "g5-round32-math-012",
    "grade": 5,
    "subject": "算数",
    "cat": "小数の計算",
    "type": "choice",
    "question": "15÷0.6は いくつ？",
    "choices": [
      "250",
      "2.5",
      "14.4",
      "25"
    ],
    "answer": "25",
    "explanation": "小数点の位置に気をつけて計算すると、15÷0.6＝25だよ。"
  },
  {
    "id": "g5-round32-math-013",
    "grade": 5,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "4/9＋5/12は いくつ？",
    "choices": [
      "31/36",
      "3/7",
      "31/18",
      "31/72"
    ],
    "answer": "31/36",
    "explanation": "分母をそろえて通分すると、4/9＋5/12＝31/36だよ。"
  },
  {
    "id": "g5-round32-math-014",
    "grade": 5,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "7/10－2/15は いくつ？",
    "choices": [
      "1/5",
      "17/30",
      "17/15",
      "17/60"
    ],
    "answer": "17/30",
    "explanation": "分母をそろえて通分すると、7/10－2/15＝17/30だよ。"
  },
  {
    "id": "g5-round32-math-015",
    "grade": 5,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "5/8＋3/10は いくつ？",
    "choices": [
      "4/9",
      "37/20",
      "37/40",
      "37/80"
    ],
    "answer": "37/40",
    "explanation": "分母をそろえて通分すると、5/8＋3/10＝37/40だよ。"
  },
  {
    "id": "g5-round32-math-016",
    "grade": 5,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "11/12－5/18は いくつ？",
    "choices": [
      "1/5",
      "23/18",
      "23/72",
      "23/36"
    ],
    "answer": "23/36",
    "explanation": "分母をそろえて通分すると、11/12－5/18＝23/36だよ。"
  },
  {
    "id": "g5-round32-math-017",
    "grade": 5,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "3/7＋2/5は いくつ？",
    "choices": [
      "29/35",
      "5/12",
      "58/35",
      "29/70"
    ],
    "answer": "29/35",
    "explanation": "分母をそろえて通分すると、3/7＋2/5＝29/35だよ。"
  },
  {
    "id": "g5-round32-math-018",
    "grade": 5,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "9/10－4/15は いくつ？",
    "choices": [
      "1/5",
      "19/30",
      "19/15",
      "19/60"
    ],
    "answer": "19/30",
    "explanation": "分母をそろえて通分すると、9/10－4/15＝19/30だよ。"
  },
  {
    "id": "g5-round32-math-019",
    "grade": 5,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "13/20＋7/30は いくつ？",
    "choices": [
      "2/5",
      "53/30",
      "53/60",
      "53/120"
    ],
    "answer": "53/60",
    "explanation": "分母をそろえて通分すると、13/20＋7/30＝53/60だよ。"
  },
  {
    "id": "g5-round32-math-020",
    "grade": 5,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "17/24－5/18は いくつ？",
    "choices": [
      "2/7",
      "31/36",
      "31/144",
      "31/72"
    ],
    "answer": "31/72",
    "explanation": "分母をそろえて通分すると、17/24－5/18＝31/72だよ。"
  },
  {
    "id": "g5-round32-math-021",
    "grade": 5,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "1 3/8＋2 5/12は いくつ？",
    "choices": [
      "3 19/24",
      "3 8/20",
      "4 19/24",
      "3 1/24"
    ],
    "answer": "3 19/24",
    "explanation": "整数どうしと分数どうしを分けて、通分してたすと3 19/24だよ。"
  },
  {
    "id": "g5-round32-math-022",
    "grade": 5,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "3 1/6－1 3/4は いくつ？",
    "choices": [
      "2 5/12",
      "1 5/12",
      "1 7/12",
      "2 1/2"
    ],
    "answer": "1 5/12",
    "explanation": "通分して引くと、3 1/6－1 3/4＝1 5/12だよ。"
  },
  {
    "id": "g5-round32-math-023",
    "grade": 5,
    "subject": "算数",
    "cat": "割合",
    "type": "choice",
    "question": "240人の35％は 何人？",
    "choices": [
      "840人",
      "8.4人",
      "84人",
      "168人"
    ],
    "answer": "84人",
    "explanation": "240×0.35＝84で、84人だよ。"
  },
  {
    "id": "g5-round32-math-024",
    "grade": 5,
    "subject": "算数",
    "cat": "割合",
    "type": "choice",
    "question": "70人のうち35人は、全体の何％？",
    "choices": [
      "5％",
      "35％",
      "200％",
      "50％"
    ],
    "answer": "50％",
    "explanation": "35÷70＝0.5で、百分率では50％だよ。"
  },
  {
    "id": "g5-round32-math-025",
    "grade": 5,
    "subject": "算数",
    "cat": "割合",
    "type": "choice",
    "question": "45人のうち18人は、全体の何％？",
    "choices": [
      "40％",
      "4％",
      "18％",
      "250％"
    ],
    "answer": "40％",
    "explanation": "18÷45＝0.4で、百分率では40％だよ。"
  },
  {
    "id": "g5-round32-math-026",
    "grade": 5,
    "subject": "算数",
    "cat": "割合",
    "type": "choice",
    "question": "ある人数の60％が48人です。もとの人数は 何人？",
    "choices": [
      "28.8人",
      "80人",
      "288人",
      "40人"
    ],
    "answer": "80人",
    "explanation": "48÷0.6＝80で、もとは80人だよ。"
  },
  {
    "id": "g5-round32-math-027",
    "grade": 5,
    "subject": "算数",
    "cat": "割合",
    "type": "choice",
    "question": "ある数の25％が35です。もとの数は いくつ？",
    "choices": [
      "8.75",
      "60",
      "140",
      "105"
    ],
    "answer": "140",
    "explanation": "35÷0.25＝140だよ。"
  },
  {
    "id": "g5-round32-math-028",
    "grade": 5,
    "subject": "算数",
    "cat": "割合",
    "type": "choice",
    "question": "0.125を百分率で表すと 何％？",
    "choices": [
      "1.25％",
      "125％",
      "0.125％",
      "12.5％"
    ],
    "answer": "12.5％",
    "explanation": "0.125×100＝12.5で、12.5％だよ。"
  },
  {
    "id": "g5-round32-math-029",
    "grade": 5,
    "subject": "算数",
    "cat": "割合",
    "type": "choice",
    "question": "3.5％を小数で表すと いくつ？",
    "choices": [
      "0.035",
      "0.35",
      "3.5",
      "0.0035"
    ],
    "answer": "0.035",
    "explanation": "3.5÷100＝0.035だよ。"
  },
  {
    "id": "g5-round32-math-030",
    "grade": 5,
    "subject": "算数",
    "cat": "歩合",
    "type": "choice",
    "question": "8割5分は 何％？",
    "choices": [
      "8.5％",
      "85％",
      "58％",
      "850％"
    ],
    "answer": "85％",
    "explanation": "1割は10％、5分は5％なので、合わせて85％だよ。"
  },
  {
    "id": "g5-round32-math-031",
    "grade": 5,
    "subject": "算数",
    "cat": "歩合",
    "type": "choice",
    "question": "0.72を歩合で表すと どうなる？",
    "choices": [
      "7分2厘",
      "2割7分",
      "7割2分",
      "72割"
    ],
    "answer": "7割2分",
    "explanation": "0.72は、7割2分だよ。"
  },
  {
    "id": "g5-round32-math-032",
    "grade": 5,
    "subject": "算数",
    "cat": "歩合",
    "type": "choice",
    "question": "65％を歩合で表すと どうなる？",
    "choices": [
      "6分5厘",
      "5割6分",
      "65割",
      "6割5分"
    ],
    "answer": "6割5分",
    "explanation": "65％は0.65で、6割5分だよ。"
  },
  {
    "id": "g5-round32-math-033",
    "grade": 5,
    "subject": "算数",
    "cat": "歩合",
    "type": "choice",
    "question": "4000円の品物を2割5分引きで買うと、何円？",
    "choices": [
      "3000円",
      "1000円",
      "3500円",
      "2500円"
    ],
    "answer": "3000円",
    "explanation": "2割5分引きは75％の値段で、4000×0.75＝3000円だよ。"
  },
  {
    "id": "g5-round32-math-034",
    "grade": 5,
    "subject": "算数",
    "cat": "割合",
    "type": "choice",
    "question": "500gの18％は 何g？",
    "choices": [
      "900g",
      "90g",
      "9g",
      "180g"
    ],
    "answer": "90g",
    "explanation": "500×0.18＝90で、90gだよ。"
  },
  {
    "id": "g5-round32-math-035",
    "grade": 5,
    "subject": "算数",
    "cat": "平均",
    "type": "choice",
    "question": "点数が68点、74点、82点、76点の4人の平均は 何点？",
    "choices": [
      "300点",
      "70点",
      "75点",
      "80点"
    ],
    "answer": "75点",
    "explanation": "合計300点を4人でわると、300÷4＝75点だよ。"
  },
  {
    "id": "g5-round32-math-036",
    "grade": 5,
    "subject": "算数",
    "cat": "平均",
    "type": "choice",
    "question": "5人の身長の合計が720cmです。平均は 何cm？",
    "choices": [
      "720cm",
      "140cm",
      "150cm",
      "144cm"
    ],
    "answer": "144cm",
    "explanation": "720÷5＝144で、平均は144cmだよ。"
  },
  {
    "id": "g5-round32-math-037",
    "grade": 5,
    "subject": "算数",
    "cat": "平均",
    "type": "choice",
    "question": "平均が16で、数が6個あるとき、合計は いくつ？",
    "choices": [
      "96",
      "22",
      "10",
      "160"
    ],
    "answer": "96",
    "explanation": "合計は平均×個数で、16×6＝96だよ。"
  },
  {
    "id": "g5-round32-math-038",
    "grade": 5,
    "subject": "算数",
    "cat": "単位量あたり",
    "type": "choice",
    "question": "9mで1170円のリボンは、1m何円？",
    "choices": [
      "117円",
      "130円",
      "10530円",
      "113円"
    ],
    "answer": "130円",
    "explanation": "1170÷9＝130で、1m130円だよ。"
  },
  {
    "id": "g5-round32-math-039",
    "grade": 5,
    "subject": "算数",
    "cat": "単位量あたり",
    "type": "choice",
    "question": "面積6km²の町に4800人が住んでいます。1km²あたり何人？",
    "choices": [
      "480人",
      "28800人",
      "800人",
      "80人"
    ],
    "answer": "800人",
    "explanation": "4800÷6＝800で、1km²あたり800人だよ。"
  },
  {
    "id": "g5-round32-math-040",
    "grade": 5,
    "subject": "算数",
    "cat": "単位量あたり",
    "type": "choice",
    "question": "Aの部屋は20㎡に40人、Bの部屋は30㎡に75人います。すいているのは どちら？",
    "choices": [
      "B",
      "どちらも同じ",
      "人数だけでは比べられない",
      "A"
    ],
    "answer": "A",
    "explanation": "1㎡あたりはAが2人、Bが2.5人なので、Aの方がすいているよ。"
  },
  {
    "id": "g5-round32-math-041",
    "grade": 5,
    "subject": "算数",
    "cat": "単位量あたり",
    "type": "choice",
    "question": "9aの畑で315kgとれました。1aあたり何kg？",
    "choices": [
      "35kg",
      "2835kg",
      "30kg",
      "40kg"
    ],
    "answer": "35kg",
    "explanation": "315÷9＝35で、1aあたり35kgだよ。"
  },
  {
    "id": "g5-round32-math-042",
    "grade": 5,
    "subject": "算数",
    "cat": "単位量あたり",
    "type": "choice",
    "question": "1Lのガソリンで14km走る車は、6Lで何km走る？",
    "choices": [
      "20km",
      "84km",
      "70km",
      "8km"
    ],
    "answer": "84km",
    "explanation": "14×6＝84で、84km走るよ。"
  },
  {
    "id": "g5-round32-math-043",
    "grade": 5,
    "subject": "算数",
    "cat": "平均",
    "type": "choice",
    "question": "1週間の歩数の合計が56000歩です。1日平均は 何歩？",
    "choices": [
      "7000歩",
      "5600歩",
      "8000歩",
      "800歩"
    ],
    "answer": "8000歩",
    "explanation": "56000÷7＝8000で、1日平均8000歩だよ。"
  },
  {
    "id": "g5-round32-math-044",
    "grade": 5,
    "subject": "算数",
    "cat": "単位量あたり",
    "type": "choice",
    "question": "同じ重さの品物12個で3.6kgあります。1個は何g？",
    "choices": [
      "30g",
      "3g",
      "432g",
      "300g"
    ],
    "answer": "300g",
    "explanation": "3.6kgは3600gで、3600÷12＝300gだよ。"
  },
  {
    "id": "g5-round32-math-045",
    "grade": 5,
    "subject": "算数",
    "cat": "速さ",
    "type": "choice",
    "question": "時速48kmで2.5時間進むと、道のりは 何km？",
    "choices": [
      "120km",
      "96km",
      "19.2km",
      "50.5km"
    ],
    "answer": "120km",
    "explanation": "道のりは速さ×時間で、48×2.5＝120kmだよ。"
  },
  {
    "id": "g5-round32-math-046",
    "grade": 5,
    "subject": "算数",
    "cat": "速さ",
    "type": "choice",
    "question": "135kmを時速45kmで進むと、何時間かかる？",
    "choices": [
      "90時間",
      "3時間",
      "6075時間",
      "2時間"
    ],
    "answer": "3時間",
    "explanation": "時間は道のり÷速さで、135÷45＝3時間だよ。"
  },
  {
    "id": "g5-round32-math-047",
    "grade": 5,
    "subject": "算数",
    "cat": "速さ",
    "type": "choice",
    "question": "分速95mで12分歩くと、何m進む？",
    "choices": [
      "107m",
      "950m",
      "1140m",
      "83m"
    ],
    "answer": "1140m",
    "explanation": "95×12＝1140で、1140m進むよ。"
  },
  {
    "id": "g5-round32-math-048",
    "grade": 5,
    "subject": "算数",
    "cat": "速さ",
    "type": "choice",
    "question": "840mを7分で歩く速さは、分速何m？",
    "choices": [
      "5880m",
      "100m",
      "833m",
      "120m"
    ],
    "answer": "120m",
    "explanation": "840÷7＝120で、分速120mだよ。"
  },
  {
    "id": "g5-round32-math-049",
    "grade": 5,
    "subject": "算数",
    "cat": "速さ",
    "type": "choice",
    "question": "秒速8mで45秒進むと、何m進む？",
    "choices": [
      "360m",
      "53m",
      "320m",
      "37m"
    ],
    "answer": "360m",
    "explanation": "8×45＝360で、360m進むよ。"
  },
  {
    "id": "g5-round32-math-050",
    "grade": 5,
    "subject": "算数",
    "cat": "速さ",
    "type": "choice",
    "question": "時速42kmは、分速何m？",
    "choices": [
      "42m",
      "700m",
      "420m",
      "7000m"
    ],
    "answer": "700m",
    "explanation": "42kmは42000mで、42000÷60＝700mだよ。"
  },
  {
    "id": "g5-round32-math-051",
    "grade": 5,
    "subject": "算数",
    "cat": "速さ",
    "type": "choice",
    "question": "分速65mは、時速何km？",
    "choices": [
      "39km",
      "0.65km",
      "3.9km",
      "6.5km"
    ],
    "answer": "3.9km",
    "explanation": "65×60＝3900mで、kmに直すと3.9kmだよ。"
  },
  {
    "id": "g5-round32-math-052",
    "grade": 5,
    "subject": "算数",
    "cat": "速さ",
    "type": "choice",
    "question": "2.4kmを30分で歩く速さは、分速何m？",
    "choices": [
      "8m",
      "800m",
      "72m",
      "80m"
    ],
    "answer": "80m",
    "explanation": "2.4kmは2400mで、2400÷30＝80mだよ。"
  },
  {
    "id": "g5-round32-math-053",
    "grade": 5,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "底辺16cm、高さ7cmの三角形の面積は？",
    "choices": [
      "56c㎡",
      "112c㎡",
      "23c㎡",
      "28c㎡"
    ],
    "answer": "56c㎡",
    "explanation": "16×7÷2＝56で、56c㎡だよ。"
  },
  {
    "id": "g5-round32-math-054",
    "grade": 5,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "底辺13cm、高さ9cmの平行四辺形の面積は？",
    "choices": [
      "58.5c㎡",
      "117c㎡",
      "22c㎡",
      "104c㎡"
    ],
    "answer": "117c㎡",
    "explanation": "13×9＝117で、117c㎡だよ。"
  },
  {
    "id": "g5-round32-math-055",
    "grade": 5,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "上底6cm、下底10cm、高さ7cmの台形の面積は？",
    "choices": [
      "112c㎡",
      "42c㎡",
      "56c㎡",
      "70c㎡"
    ],
    "answer": "56c㎡",
    "explanation": "(6＋10)×7÷2＝56で、56c㎡だよ。"
  },
  {
    "id": "g5-round32-math-056",
    "grade": 5,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "対角線が10cmと14cmのひし形の面積は？",
    "choices": [
      "140c㎡",
      "24c㎡",
      "35c㎡",
      "70c㎡"
    ],
    "answer": "70c㎡",
    "explanation": "10×14÷2＝70で、70c㎡だよ。"
  },
  {
    "id": "g5-round32-math-057",
    "grade": 5,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "六角形の角の大きさの合計は 何度？",
    "choices": [
      "720度",
      "540度",
      "900度",
      "360度"
    ],
    "answer": "720度",
    "explanation": "三角形4つ分に分けられるので、180×4＝720度だよ。"
  },
  {
    "id": "g5-round32-math-058",
    "grade": 5,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "正五角形の1つの角は 何度？",
    "choices": [
      "90度",
      "108度",
      "120度",
      "72度"
    ],
    "answer": "108度",
    "explanation": "角の合計540度を5でわると、540÷5＝108度だよ。"
  },
  {
    "id": "g5-round32-math-059",
    "grade": 5,
    "subject": "算数",
    "cat": "体積",
    "type": "choice",
    "question": "たて7cm、よこ4cm、高さ6cmの直方体の体積は？",
    "choices": [
      "17c㎥",
      "84c㎥",
      "168c㎥",
      "336c㎥"
    ],
    "answer": "168c㎥",
    "explanation": "7×4×6＝168で、168c㎥だよ。"
  },
  {
    "id": "g5-round32-math-060",
    "grade": 5,
    "subject": "算数",
    "cat": "体積",
    "type": "choice",
    "question": "1辺が6cmの立方体の体積は？",
    "choices": [
      "36c㎥",
      "18c㎥",
      "108c㎥",
      "216c㎥"
    ],
    "answer": "216c㎥",
    "explanation": "6×6×6＝216で、216c㎥だよ。"
  },
  {
    "id": "g5-round32-math-061",
    "grade": 5,
    "subject": "算数",
    "cat": "体積",
    "type": "choice",
    "question": "たて6cm、よこ5cmの直方体の体積が180c㎥です。高さは 何cm？",
    "choices": [
      "6cm",
      "30cm",
      "11cm",
      "5400cm"
    ],
    "answer": "6cm",
    "explanation": "底の面積は30c㎡で、180÷30＝6cmだよ。"
  },
  {
    "id": "g5-round32-math-062",
    "grade": 5,
    "subject": "算数",
    "cat": "図形",
    "type": "choice",
    "question": "よこ10cm、たて8cmの長方形から、よこ4cm、たて3cmの長方形を切り取りました。残りの面積は？",
    "choices": [
      "80c㎡",
      "68c㎡",
      "12c㎡",
      "92c㎡"
    ],
    "answer": "68c㎡",
    "explanation": "80－12＝68で、残りは68c㎡だよ。"
  },
  {
    "id": "g5-round32-math-063",
    "grade": 5,
    "subject": "算数",
    "cat": "データ",
    "type": "choice",
    "question": "円グラフで全体が360人のとき、30％の部分は 何人を表す？",
    "choices": [
      "90人",
      "120人",
      "108人",
      "36人"
    ],
    "answer": "108人",
    "explanation": "360×0.3＝108で、108人だよ。"
  },
  {
    "id": "g5-round32-math-064",
    "grade": 5,
    "subject": "算数",
    "cat": "データ",
    "type": "choice",
    "question": "帯グラフで、算数が45％、国語が30％でした。残りは 何％？",
    "choices": [
      "75％",
      "15％",
      "35％",
      "25％"
    ],
    "answer": "25％",
    "explanation": "100－45－30＝25で、残りは25％だよ。"
  },
  {
    "id": "g5-round32-math-065",
    "grade": 5,
    "subject": "算数",
    "cat": "データ",
    "type": "choice",
    "question": "円グラフで20％の部分の角度は 何度？",
    "choices": [
      "72度",
      "20度",
      "90度",
      "36度"
    ],
    "answer": "72度",
    "explanation": "360×0.2＝72で、72度だよ。"
  },
  {
    "id": "g5-round32-math-066",
    "grade": 5,
    "subject": "算数",
    "cat": "データ",
    "type": "choice",
    "question": "帯グラフで全体が80人のとき、35％の部分は 何人を表す？",
    "choices": [
      "35人",
      "28人",
      "45人",
      "20人"
    ],
    "answer": "28人",
    "explanation": "80×0.35＝28で、28人だよ。"
  },
  {
    "id": "g5-round32-math-067",
    "grade": 5,
    "subject": "算数",
    "cat": "整数",
    "type": "choice",
    "question": "24と36の最大公約数は いくつ？",
    "choices": [
      "6",
      "72",
      "12",
      "18"
    ],
    "answer": "12",
    "explanation": "24と36を両方わり切れる一番大きい数は12だよ。"
  },
  {
    "id": "g5-round32-math-068",
    "grade": 5,
    "subject": "算数",
    "cat": "整数",
    "type": "choice",
    "question": "9と15の最小公倍数は いくつ？",
    "choices": [
      "135",
      "30",
      "60",
      "45"
    ],
    "answer": "45",
    "explanation": "9と15の公倍数の中で一番小さいのは45だよ。"
  },
  {
    "id": "g5-round32-math-069",
    "grade": 5,
    "subject": "算数",
    "cat": "整数",
    "type": "choice",
    "question": "30の約数を全部並べたものは どれ？",
    "choices": [
      "1、2、3、5、6、10、15、30",
      "1、2、3、5、6、10、15",
      "2、3、5、6、10、15、30",
      "1、2、3、5、6、15、30"
    ],
    "answer": "1、2、3、5、6、10、15、30",
    "explanation": "30をわり切れる数は1、2、3、5、6、10、15、30だよ。"
  },
  {
    "id": "g5-round32-math-070",
    "grade": 5,
    "subject": "算数",
    "cat": "整数",
    "type": "choice",
    "question": "7の倍数で、50以下で一番大きい数は いくつ？",
    "choices": [
      "56",
      "49",
      "42",
      "50"
    ],
    "answer": "49",
    "explanation": "7×7＝49で、次は56になるので49だよ。"
  },
  {
    "id": "g6-round32-math-071",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "5/9×3/10は いくつ？",
    "choices": [
      "8/19",
      "1/3",
      "1/6",
      "1/12"
    ],
    "answer": "1/6",
    "explanation": "分子どうし、分母どうしをかけて約分すると、5/9×3/10＝1/6だよ。"
  },
  {
    "id": "g6-round32-math-072",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "7/12×8/21は いくつ？",
    "choices": [
      "5/11",
      "4/9",
      "1/9",
      "2/9"
    ],
    "answer": "2/9",
    "explanation": "分子どうし、分母どうしをかけて約分すると、7/12×8/21＝2/9だよ。"
  },
  {
    "id": "g6-round32-math-073",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "9/14×7/15は いくつ？",
    "choices": [
      "3/10",
      "16/29",
      "3/5",
      "3/20"
    ],
    "answer": "3/10",
    "explanation": "分子どうし、分母どうしをかけて約分すると、9/14×7/15＝3/10だよ。"
  },
  {
    "id": "g6-round32-math-074",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "13/18×9/26は いくつ？",
    "choices": [
      "1/2",
      "1/4",
      "1/8",
      "5/4"
    ],
    "answer": "1/4",
    "explanation": "分子どうし、分母どうしをかけて約分すると、13/18×9/26＝1/4だよ。"
  },
  {
    "id": "g6-round32-math-075",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "5/8÷15/16は いくつ？",
    "choices": [
      "75/128",
      "4/3",
      "2/3",
      "1/3"
    ],
    "answer": "2/3",
    "explanation": "わる数を逆数にしてかけると、5/8÷15/16＝2/3だよ。"
  },
  {
    "id": "g6-round32-math-076",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "9/10÷3/5は いくつ？",
    "choices": [
      "27/50",
      "3",
      "3/4",
      "3/2"
    ],
    "answer": "3/2",
    "explanation": "わる数を逆数にしてかけると、9/10÷3/5＝3/2だよ。"
  },
  {
    "id": "g6-round32-math-077",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "7/9÷14/27は いくつ？",
    "choices": [
      "3/2",
      "98/243",
      "3",
      "3/4"
    ],
    "answer": "3/2",
    "explanation": "わる数を逆数にしてかけると、7/9÷14/27＝3/2だよ。"
  },
  {
    "id": "g6-round32-math-078",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "12/25÷8/15は いくつ？",
    "choices": [
      "32/125",
      "9/10",
      "9/5",
      "9/20"
    ],
    "answer": "9/10",
    "explanation": "わる数を逆数にしてかけると、12/25÷8/15＝9/10だよ。"
  },
  {
    "id": "g6-round32-math-079",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "9/20×15は いくつ？",
    "choices": [
      "135/20",
      "9/300",
      "27/4",
      "3/4"
    ],
    "answer": "27/4",
    "explanation": "9×15÷20を約分すると27/4だよ。"
  },
  {
    "id": "g6-round32-math-080",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "6÷3/4は いくつ？",
    "choices": [
      "4.5",
      "18",
      "2",
      "8"
    ],
    "answer": "8",
    "explanation": "3/4の逆数4/3をかけると、6×4/3＝8だよ。"
  },
  {
    "id": "g6-round32-math-081",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "10÷5/6は いくつ？",
    "choices": [
      "12",
      "8 1/3",
      "60",
      "5"
    ],
    "answer": "12",
    "explanation": "5/6の逆数6/5をかけると、10×6/5＝12だよ。"
  },
  {
    "id": "g6-round32-math-082",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "9/14÷3は いくつ？",
    "choices": [
      "27/14",
      "3/14",
      "9/42",
      "3/42"
    ],
    "answer": "3/14",
    "explanation": "分母に3をかけて約分すると、9/14÷3＝3/14だよ。"
  },
  {
    "id": "g6-round32-math-083",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "15/16÷5は いくつ？",
    "choices": [
      "75/16",
      "15/80",
      "3/16",
      "3/80"
    ],
    "answer": "3/16",
    "explanation": "15÷5＝3で、分母はそのままなので3/16だよ。"
  },
  {
    "id": "g6-round32-math-084",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "1 1/3×2 1/4は いくつ？",
    "choices": [
      "2 1/12",
      "3 1/12",
      "1 1/3",
      "3"
    ],
    "answer": "3",
    "explanation": "仮分数に直すと4/3×9/4＝3だよ。"
  },
  {
    "id": "g6-round32-math-085",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "2 2/5÷1 1/5は いくつ？",
    "choices": [
      "2",
      "2 2/25",
      "1 1/5",
      "3"
    ],
    "answer": "2",
    "explanation": "仮分数に直すと12/5÷6/5＝2だよ。"
  },
  {
    "id": "g6-round32-math-086",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "1 3/5の逆数は いくつ？",
    "choices": [
      "8/5",
      "5/8",
      "3/5",
      "5/3"
    ],
    "answer": "5/8",
    "explanation": "1 3/5は8/5で、逆数は5/8だよ。"
  },
  {
    "id": "g6-round32-math-087",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "0.75の逆数は いくつ？",
    "choices": [
      "3/4",
      "1.75",
      "4/3",
      "0.25"
    ],
    "answer": "4/3",
    "explanation": "0.75は3/4で、逆数は4/3だよ。"
  },
  {
    "id": "g6-round32-math-088",
    "grade": 6,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "2/5＋0.35を小数で表すと いくつ？",
    "choices": [
      "0.37",
      "2.75",
      "0.65",
      "0.75"
    ],
    "answer": "0.75",
    "explanation": "2/5は0.4で、0.4＋0.35＝0.75だよ。"
  },
  {
    "id": "g6-round32-math-089",
    "grade": 6,
    "subject": "算数",
    "cat": "比",
    "type": "choice",
    "question": "35:49を簡単な比にすると どうなる？",
    "choices": [
      "5:7",
      "7:5",
      "5:9",
      "35:7"
    ],
    "answer": "5:7",
    "explanation": "両方を7でわると5:7だよ。"
  },
  {
    "id": "g6-round32-math-090",
    "grade": 6,
    "subject": "算数",
    "cat": "比",
    "type": "choice",
    "question": "24:40を簡単な比にすると どうなる？",
    "choices": [
      "5:3",
      "3:5",
      "3:8",
      "12:20"
    ],
    "answer": "3:5",
    "explanation": "両方を8でわると3:5だよ。"
  },
  {
    "id": "g6-round32-math-091",
    "grade": 6,
    "subject": "算数",
    "cat": "比",
    "type": "choice",
    "question": "5:8＝20:□。□に入る数は いくつ？",
    "choices": [
      "23",
      "40",
      "32",
      "15"
    ],
    "answer": "32",
    "explanation": "5を4倍して20にしたので、8も4倍して32だよ。"
  },
  {
    "id": "g6-round32-math-092",
    "grade": 6,
    "subject": "算数",
    "cat": "比",
    "type": "choice",
    "question": "7:4＝□:28。□に入る数は いくつ？",
    "choices": [
      "31",
      "21",
      "16",
      "49"
    ],
    "answer": "49",
    "explanation": "4を7倍して28にしたので、7も7倍して49だよ。"
  },
  {
    "id": "g6-round32-math-093",
    "grade": 6,
    "subject": "算数",
    "cat": "比",
    "type": "choice",
    "question": "14:35の比の値は いくつ？",
    "choices": [
      "2/5",
      "5/2",
      "14/35",
      "7/5"
    ],
    "answer": "2/5",
    "explanation": "比の値は14÷35で、約分すると2/5だよ。"
  },
  {
    "id": "g6-round32-math-094",
    "grade": 6,
    "subject": "算数",
    "cat": "比",
    "type": "choice",
    "question": "90こを4:5に分けると、大きい方は 何こ？",
    "choices": [
      "40こ",
      "50こ",
      "45こ",
      "72こ"
    ],
    "answer": "50こ",
    "explanation": "全部で9つ分で1つ分は10こ。大きい方は5つ分で50こだよ。"
  },
  {
    "id": "g6-round32-math-095",
    "grade": 6,
    "subject": "算数",
    "cat": "比",
    "type": "choice",
    "question": "84こを5:7に分けると、小さい方は 何こ？",
    "choices": [
      "49こ",
      "42こ",
      "35こ",
      "30こ"
    ],
    "answer": "35こ",
    "explanation": "全部で12こ分で1つ分は7こ。小さい方は5つ分で35こだよ。"
  },
  {
    "id": "g6-round32-math-096",
    "grade": 6,
    "subject": "算数",
    "cat": "比",
    "type": "choice",
    "question": "120こを7:5に分けると、2つの差は 何こ？",
    "choices": [
      "70こ",
      "50こ",
      "12こ",
      "20こ"
    ],
    "answer": "20こ",
    "explanation": "70こと50こに分かれるので、差は20こだよ。"
  },
  {
    "id": "g6-round32-math-097",
    "grade": 6,
    "subject": "算数",
    "cat": "比",
    "type": "choice",
    "question": "小麦粉と砂糖を5:2の比で使います。小麦粉が250gのとき、砂糖は 何g？",
    "choices": [
      "100g",
      "125g",
      "500g",
      "50g"
    ],
    "answer": "100g",
    "explanation": "5つ分が250gなので1つ分は50g。砂糖は2つ分で100gだよ。"
  },
  {
    "id": "g6-round32-math-098",
    "grade": 6,
    "subject": "算数",
    "cat": "比例",
    "type": "choice",
    "question": "y＝2.5×xで、xが6のとき、yは いくつ？",
    "choices": [
      "8.5",
      "15",
      "3.5",
      "150"
    ],
    "answer": "15",
    "explanation": "2.5×6＝15で、yは15だよ。"
  },
  {
    "id": "g6-round32-math-099",
    "grade": 6,
    "subject": "算数",
    "cat": "比例",
    "type": "choice",
    "question": "y＝0.8×xで、xが15のとき、yは いくつ？",
    "choices": [
      "15.8",
      "120",
      "12",
      "1.2"
    ],
    "answer": "12",
    "explanation": "0.8×15＝12で、yは12だよ。"
  },
  {
    "id": "g6-round32-math-100",
    "grade": 6,
    "subject": "算数",
    "cat": "比例",
    "type": "choice",
    "question": "比例のグラフで、xが3のときyが18です。xが8のとき、yは いくつ？",
    "choices": [
      "23",
      "54",
      "36",
      "48"
    ],
    "answer": "48",
    "explanation": "xが1増えるとyは6増えるので、6×8＝48だよ。"
  },
  {
    "id": "g6-round32-math-101",
    "grade": 6,
    "subject": "算数",
    "cat": "比例",
    "type": "choice",
    "question": "4mで720円のリボンは、9mでは 何円？",
    "choices": [
      "1620円",
      "6480円",
      "900円",
      "1800円"
    ],
    "answer": "1620円",
    "explanation": "1mは180円で、180×9＝1620円だよ。"
  },
  {
    "id": "g6-round32-math-102",
    "grade": 6,
    "subject": "算数",
    "cat": "比例",
    "type": "choice",
    "question": "同じ速さで3時間に12km進みました。5時間では 何km進む？",
    "choices": [
      "15km",
      "20km",
      "60km",
      "17km"
    ],
    "answer": "20km",
    "explanation": "1時間に4km進むので、4×5＝20kmだよ。"
  },
  {
    "id": "g6-round32-math-103",
    "grade": 6,
    "subject": "算数",
    "cat": "比例",
    "type": "choice",
    "question": "比例のグラフは、どの点を通る？",
    "choices": [
      "xが1の点",
      "yが1の点",
      "原点",
      "一番上の点"
    ],
    "answer": "原点",
    "explanation": "比例のグラフは原点を通る直線だよ。"
  },
  {
    "id": "g6-round32-math-104",
    "grade": 6,
    "subject": "算数",
    "cat": "比例",
    "type": "choice",
    "question": "表でxが1、2、3のとき、yが7、14、21です。xが9のとき、yは いくつ？",
    "choices": [
      "30",
      "56",
      "70",
      "63"
    ],
    "answer": "63",
    "explanation": "yはxの7倍なので、7×9＝63だよ。"
  },
  {
    "id": "g6-round32-math-105",
    "grade": 6,
    "subject": "算数",
    "cat": "円",
    "type": "choice",
    "question": "半径7cmの円の面積は？（円周率は3.14）",
    "choices": [
      "153.86c㎡",
      "43.96c㎡",
      "21.98c㎡",
      "307.72c㎡"
    ],
    "answer": "153.86c㎡",
    "explanation": "7×7×3.14＝153.86で、153.86c㎡だよ。"
  },
  {
    "id": "g6-round32-math-106",
    "grade": 6,
    "subject": "算数",
    "cat": "円",
    "type": "choice",
    "question": "半径8cmの円の面積は？（円周率は3.14）",
    "choices": [
      "50.24c㎡",
      "200.96c㎡",
      "25.12c㎡",
      "401.92c㎡"
    ],
    "answer": "200.96c㎡",
    "explanation": "8×8×3.14＝200.96で、200.96c㎡だよ。"
  },
  {
    "id": "g6-round32-math-107",
    "grade": 6,
    "subject": "算数",
    "cat": "円",
    "type": "choice",
    "question": "直径16cmの円の円周は？（円周率は3.14）",
    "choices": [
      "25.12cm",
      "100.48cm",
      "50.24cm",
      "200.96cm"
    ],
    "answer": "50.24cm",
    "explanation": "16×3.14＝50.24で、50.24cmだよ。"
  },
  {
    "id": "g6-round32-math-108",
    "grade": 6,
    "subject": "算数",
    "cat": "円",
    "type": "choice",
    "question": "円周が31.4cmの円の直径は？（円周率は3.14）",
    "choices": [
      "5cm",
      "20cm",
      "15.7cm",
      "10cm"
    ],
    "answer": "10cm",
    "explanation": "31.4÷3.14＝10で、直径は10cmだよ。"
  },
  {
    "id": "g6-round32-math-109",
    "grade": 6,
    "subject": "算数",
    "cat": "円",
    "type": "choice",
    "question": "半径5cmの円の円周は？（円周率は3.14）",
    "choices": [
      "31.4cm",
      "15.7cm",
      "78.5cm",
      "62.8cm"
    ],
    "answer": "31.4cm",
    "explanation": "直径10cmに3.14をかけると31.4cmだよ。"
  },
  {
    "id": "g6-round32-math-110",
    "grade": 6,
    "subject": "算数",
    "cat": "円",
    "type": "choice",
    "question": "半径6cmの半円の面積は？（円周率は3.14）",
    "choices": [
      "113.04c㎡",
      "56.52c㎡",
      "18.84c㎡",
      "37.68c㎡"
    ],
    "answer": "56.52c㎡",
    "explanation": "円の面積113.04c㎡の半分で、56.52c㎡だよ。"
  },
  {
    "id": "g6-round32-math-111",
    "grade": 6,
    "subject": "算数",
    "cat": "立体",
    "type": "choice",
    "question": "底面積35c㎡、高さ8cmの角柱の体積は？",
    "choices": [
      "43c㎥",
      "140c㎥",
      "280c㎥",
      "560c㎥"
    ],
    "answer": "280c㎥",
    "explanation": "底面積×高さで、35×8＝280c㎥だよ。"
  },
  {
    "id": "g6-round32-math-112",
    "grade": 6,
    "subject": "算数",
    "cat": "立体",
    "type": "choice",
    "question": "底面が底辺6cm、高さ4cmの三角形で、長さ10cmの三角柱の体積は？",
    "choices": [
      "240c㎥",
      "60c㎥",
      "20c㎥",
      "120c㎥"
    ],
    "answer": "120c㎥",
    "explanation": "底面積は6×4÷2＝12c㎡で、12×10＝120c㎥だよ。"
  },
  {
    "id": "g6-round32-math-113",
    "grade": 6,
    "subject": "算数",
    "cat": "立体",
    "type": "choice",
    "question": "底面の半径5cm、高さ4cmの円柱の体積は？（円周率は3.14）",
    "choices": [
      "314c㎥",
      "62.8c㎥",
      "157c㎥",
      "628c㎥"
    ],
    "answer": "314c㎥",
    "explanation": "底面積78.5c㎡に高さ4cmをかけると314c㎥だよ。"
  },
  {
    "id": "g6-round32-math-114",
    "grade": 6,
    "subject": "算数",
    "cat": "立体",
    "type": "choice",
    "question": "底面積78.5c㎡、高さ6cmの円柱の体積は？",
    "choices": [
      "84.5c㎥",
      "471c㎥",
      "235.5c㎥",
      "942c㎥"
    ],
    "answer": "471c㎥",
    "explanation": "78.5×6＝471で、471c㎥だよ。"
  },
  {
    "id": "g6-round32-math-115",
    "grade": 6,
    "subject": "算数",
    "cat": "立体",
    "type": "choice",
    "question": "底面の半径3cmの円柱の展開図で、側面の横の長さは 何cm？（円周率は3.14）",
    "choices": [
      "9.42cm",
      "28.26cm",
      "18.84cm",
      "6cm"
    ],
    "answer": "18.84cm",
    "explanation": "側面の横は底面の円周と同じで、6×3.14＝18.84cmだよ。"
  },
  {
    "id": "g6-round32-math-116",
    "grade": 6,
    "subject": "算数",
    "cat": "立体",
    "type": "choice",
    "question": "五角柱の面は 全部でいくつ？",
    "choices": [
      "5つ",
      "10こ",
      "12こ",
      "7つ"
    ],
    "answer": "7つ",
    "explanation": "五角形の面2つと、側面5つで、合わせて7つだよ。"
  },
  {
    "id": "g6-round32-math-117",
    "grade": 6,
    "subject": "算数",
    "cat": "立体",
    "type": "choice",
    "question": "五角柱の辺は 全部でいくつ？",
    "choices": [
      "15本",
      "10本",
      "5本",
      "20本"
    ],
    "answer": "15本",
    "explanation": "上の五角形5本、下の五角形5本、たての辺5本で15本だよ。"
  },
  {
    "id": "g6-round32-math-118",
    "grade": 6,
    "subject": "算数",
    "cat": "立体",
    "type": "choice",
    "question": "円柱の面は 全部でいくつ？",
    "choices": [
      "2つ",
      "3つ",
      "5つ",
      "6つ"
    ],
    "answer": "3つ",
    "explanation": "円の面2つと、側面1つで、合わせて3つだよ。"
  },
  {
    "id": "g6-round32-math-119",
    "grade": 6,
    "subject": "算数",
    "cat": "対称",
    "type": "choice",
    "question": "正五角形の対称の軸は 何本？",
    "choices": [
      "10本",
      "1本",
      "5本",
      "4本"
    ],
    "answer": "5本",
    "explanation": "正五角形には対称の軸が5本あるよ。"
  },
  {
    "id": "g6-round32-math-120",
    "grade": 6,
    "subject": "算数",
    "cat": "対称",
    "type": "choice",
    "question": "正六角形の対称の軸は 何本？",
    "choices": [
      "3本",
      "12本",
      "1本",
      "6本"
    ],
    "answer": "6本",
    "explanation": "正六角形には対称の軸が6本あるよ。"
  },
  {
    "id": "g6-round32-math-121",
    "grade": 6,
    "subject": "算数",
    "cat": "対称",
    "type": "choice",
    "question": "長方形の対称の軸は 何本？",
    "choices": [
      "2本",
      "4本",
      "1本",
      "0本"
    ],
    "answer": "2本",
    "explanation": "長方形には対称の軸が2本あるよ。"
  },
  {
    "id": "g6-round32-math-122",
    "grade": 6,
    "subject": "算数",
    "cat": "対称",
    "type": "choice",
    "question": "線対称でも点対称でもある図形は どれ？",
    "choices": [
      "二等辺三角形",
      "正方形",
      "台形",
      "直角三角形"
    ],
    "answer": "正方形",
    "explanation": "正方形は、折っても重なり、180度回しても重なるよ。"
  },
  {
    "id": "g6-round32-math-123",
    "grade": 6,
    "subject": "算数",
    "cat": "対称",
    "type": "choice",
    "question": "線対称な図形で、ある点は対称の軸から3cm離れています。対応する点までの距離は 何cm？",
    "choices": [
      "3cm",
      "1.5cm",
      "6cm",
      "9cm"
    ],
    "answer": "6cm",
    "explanation": "対応する点は軸の反対側に3cm離れているので、合わせて6cmだよ。"
  },
  {
    "id": "g6-round32-math-124",
    "grade": 6,
    "subject": "算数",
    "cat": "拡大図と縮図",
    "type": "choice",
    "question": "長さ5cmの辺を3倍に拡大すると、何cmになる？",
    "choices": [
      "8cm",
      "10cm",
      "2cm",
      "15cm"
    ],
    "answer": "15cm",
    "explanation": "5×3＝15で、15cmになるよ。"
  },
  {
    "id": "g6-round32-math-125",
    "grade": 6,
    "subject": "算数",
    "cat": "拡大図と縮図",
    "type": "choice",
    "question": "縮尺1/200の図で、実際の12mは 図の上で何cm？",
    "choices": [
      "6cm",
      "60cm",
      "0.6cm",
      "24cm"
    ],
    "answer": "6cm",
    "explanation": "12mは1200cmで、1200÷200＝6cmだよ。"
  },
  {
    "id": "g6-round32-math-126",
    "grade": 6,
    "subject": "算数",
    "cat": "拡大図と縮図",
    "type": "choice",
    "question": "縮尺1/25000の地図で8cmの長さは、実際には何km？",
    "choices": [
      "20km",
      "2km",
      "0.2km",
      "200km"
    ],
    "answer": "2km",
    "explanation": "8×25000＝200000cmで、kmに直すと2kmだよ。"
  },
  {
    "id": "g6-round32-math-127",
    "grade": 6,
    "subject": "算数",
    "cat": "拡大図と縮図",
    "type": "choice",
    "question": "実際の900mを縮尺1/30000の地図に表すと何cm？",
    "choices": [
      "30cm",
      "0.3cm",
      "3cm",
      "9cm"
    ],
    "answer": "3cm",
    "explanation": "900mは90000cmで、90000÷30000＝3cmだよ。"
  },
  {
    "id": "g6-round32-math-128",
    "grade": 6,
    "subject": "算数",
    "cat": "拡大図と縮図",
    "type": "choice",
    "question": "もとの図の辺4cmが、拡大図では10cmになりました。何倍に拡大した？",
    "choices": [
      "6倍",
      "14倍",
      "0.4倍",
      "2.5倍"
    ],
    "answer": "2.5倍",
    "explanation": "10÷4＝2.5で、2.5倍だよ。"
  },
  {
    "id": "g6-round32-math-129",
    "grade": 6,
    "subject": "算数",
    "cat": "対称",
    "type": "choice",
    "question": "点対称な図形で、対称の中心からある点までが4cmです。対応する点までの距離は 何cm？",
    "choices": [
      "8cm",
      "4cm",
      "2cm",
      "12cm"
    ],
    "answer": "8cm",
    "explanation": "対応する点は中心の反対側に4cm離れているので、合わせて8cmだよ。"
  },
  {
    "id": "g6-round32-math-130",
    "grade": 6,
    "subject": "算数",
    "cat": "拡大図と縮図",
    "type": "choice",
    "question": "縮図で、もとの図と比べて変わらないものは どれ？",
    "choices": [
      "辺の長さ",
      "角の大きさ",
      "面積",
      "まわりの長さ"
    ],
    "answer": "角の大きさ",
    "explanation": "縮図では大きさは変わっても、角の大きさは変わらないよ。"
  },
  {
    "id": "g6-round32-math-131",
    "grade": 6,
    "subject": "算数",
    "cat": "データ",
    "type": "choice",
    "question": "数6、9、12、15、18の平均は いくつ？",
    "choices": [
      "60",
      "15",
      "12",
      "9"
    ],
    "answer": "12",
    "explanation": "合計60を5でわると、60÷5＝12だよ。"
  },
  {
    "id": "g6-round32-math-132",
    "grade": 6,
    "subject": "算数",
    "cat": "データ",
    "type": "choice",
    "question": "数8、10、12、16の中央値は いくつ？",
    "choices": [
      "10",
      "23",
      "46",
      "11"
    ],
    "answer": "11",
    "explanation": "真ん中の2つ10と12の平均で、(10＋12)÷2＝11だよ。"
  },
  {
    "id": "g6-round32-math-133",
    "grade": 6,
    "subject": "算数",
    "cat": "データ",
    "type": "choice",
    "question": "数14、9、20、11、17を小さい順に並べたとき、中央値は いくつ？",
    "choices": [
      "14",
      "11",
      "17",
      "20"
    ],
    "answer": "14",
    "explanation": "小さい順に並べると9、11、14、17、20で、真ん中は14だよ。"
  },
  {
    "id": "g6-round32-math-134",
    "grade": 6,
    "subject": "算数",
    "cat": "データ",
    "type": "choice",
    "question": "数3、7、7、9、10、7の最頻値は いくつ？",
    "choices": [
      "9",
      "7",
      "10",
      "43"
    ],
    "answer": "7",
    "explanation": "7が3回出て一番多いので、最頻値は7だよ。"
  },
  {
    "id": "g6-round32-math-135",
    "grade": 6,
    "subject": "算数",
    "cat": "データ",
    "type": "choice",
    "question": "数12、18、25、31の範囲（最大値と最小値の差）は いくつ？",
    "choices": [
      "43",
      "13",
      "19",
      "31"
    ],
    "answer": "19",
    "explanation": "31－12＝19で、範囲は19だよ。"
  },
  {
    "id": "g6-round32-math-136",
    "grade": 6,
    "subject": "算数",
    "cat": "データ",
    "type": "choice",
    "question": "度数分布表で、60点以上70点未満が8人、70点以上80点未満が11人、80点以上90点未満が5人です。70点以上90点未満は 何人？",
    "choices": [
      "24人",
      "13人",
      "19人",
      "16人"
    ],
    "answer": "16人",
    "explanation": "11＋5＝16で、16人だよ。"
  },
  {
    "id": "g6-round32-math-137",
    "grade": 6,
    "subject": "算数",
    "cat": "データ",
    "type": "choice",
    "question": "度数分布表で、50点以上60点未満が3人、60点以上70点未満が9人、70点以上80点未満が7人です。一番人数が多いのは どの区間？",
    "choices": [
      "60点以上70点未満",
      "50点以上60点未満",
      "70点以上80点未満",
      "全部同じ"
    ],
    "answer": "60点以上70点未満",
    "explanation": "9人いる60点以上70点未満が一番多いよ。"
  },
  {
    "id": "g6-round32-math-138",
    "grade": 6,
    "subject": "算数",
    "cat": "データ",
    "type": "choice",
    "question": "4人の平均が15点です。3人の合計が42点のとき、残りの1人は 何点？",
    "choices": [
      "60点",
      "18点",
      "14点",
      "27点"
    ],
    "answer": "18点",
    "explanation": "4人の合計は60点で、60－42＝18点だよ。"
  },
  {
    "id": "g6-round32-math-139",
    "grade": 6,
    "subject": "算数",
    "cat": "データ",
    "type": "choice",
    "question": "データに極端に大きい値があるとき、影響を受けにくい代表値は どれ？",
    "choices": [
      "平均値",
      "合計",
      "中央値",
      "最大値"
    ],
    "answer": "中央値",
    "explanation": "中央値は真ん中の値なので、極端な値の影響を受けにくいよ。"
  },
  {
    "id": "g6-round32-math-140",
    "grade": 6,
    "subject": "算数",
    "cat": "データ",
    "type": "choice",
    "question": "度数分布表の「50点以上60点未満」の区間の幅は 何点？",
    "choices": [
      "50点",
      "60点",
      "110点",
      "10点"
    ],
    "answer": "10点",
    "explanation": "60－50＝10で、区間の幅は10点だよ。"
  },
  {
    "id": "g6-round32-math-141",
    "grade": 6,
    "subject": "算数",
    "cat": "データ",
    "type": "choice",
    "question": "数5、5、6、8、16の中央値は いくつ？",
    "choices": [
      "6",
      "8",
      "5",
      "40"
    ],
    "answer": "6",
    "explanation": "小さい順に並べた真ん中は6だよ。"
  },
  {
    "id": "g6-round32-math-142",
    "grade": 6,
    "subject": "算数",
    "cat": "データ",
    "type": "choice",
    "question": "度数分布表で、40点以上50点未満が2人、50点以上60点未満が6人、60点以上70点未満が10人、70点以上80点未満が4人です。調べた人は全部で 何人？",
    "choices": [
      "20人",
      "22人",
      "16人",
      "32人"
    ],
    "answer": "22人",
    "explanation": "2＋6＋10＋4＝22で、22人だよ。"
  },
  {
    "id": "g6-round32-math-143",
    "grade": 6,
    "subject": "算数",
    "cat": "文字と式",
    "type": "choice",
    "question": "1冊a円のノートを7冊買い、200円の袋代を加えた合計を表す式は？",
    "choices": [
      "a＋7＋200円",
      "7a－200円",
      "7a＋200円",
      "200a＋7円"
    ],
    "answer": "7a＋200円",
    "explanation": "ノート代は7a円で、袋代200円をたすと7a＋200円だよ。"
  },
  {
    "id": "g6-round32-math-144",
    "grade": 6,
    "subject": "算数",
    "cat": "文字と式",
    "type": "choice",
    "question": "xこのあめを4人で同じ数ずつ分けると、1人分を表す式は？",
    "choices": [
      "4÷xこ",
      "x－4こ",
      "4xこ",
      "x÷4こ"
    ],
    "answer": "x÷4こ",
    "explanation": "全体xこを4人でわるので、x÷4こだよ。"
  },
  {
    "id": "g6-round32-math-145",
    "grade": 6,
    "subject": "算数",
    "cat": "文字と式",
    "type": "choice",
    "question": "たてa cm、よこb cmの長方形の面積を表す式は？",
    "choices": [
      "a×b c㎡",
      "a＋b c㎡",
      "(a＋b)×2 c㎡",
      "a÷b c㎡"
    ],
    "answer": "a×b c㎡",
    "explanation": "長方形の面積はたて×よこで、a×b c㎡だよ。"
  },
  {
    "id": "g6-round32-math-146",
    "grade": 6,
    "subject": "算数",
    "cat": "文字と式",
    "type": "choice",
    "question": "3x＋5で、xが4のときの値はいくつ？",
    "choices": [
      "12",
      "17",
      "32",
      "7"
    ],
    "answer": "17",
    "explanation": "3×4＋5＝17だよ。"
  },
  {
    "id": "g6-round32-math-147",
    "grade": 6,
    "subject": "算数",
    "cat": "文字と式",
    "type": "choice",
    "question": "x÷6で、xが42のときの値はいくつ？",
    "choices": [
      "252",
      "36",
      "7",
      "48"
    ],
    "answer": "7",
    "explanation": "42÷6＝7だよ。"
  },
  {
    "id": "g6-round32-math-148",
    "grade": 6,
    "subject": "算数",
    "cat": "文字と式",
    "type": "choice",
    "question": "1辺がx cmの正方形のまわりの長さを表す式は？",
    "choices": [
      "x＋4 cm",
      "x×x cm",
      "2x cm",
      "4x cm"
    ],
    "answer": "4x cm",
    "explanation": "辺が4つあるので、x×4で4x cmだよ。"
  },
  {
    "id": "g6-round32-math-149",
    "grade": 6,
    "subject": "算数",
    "cat": "文字と式",
    "type": "choice",
    "question": "500円でa円の品物を3個買ったときのおつりを表す式は？",
    "choices": [
      "500－3a円",
      "3a－500円",
      "500－a円",
      "500＋3a円"
    ],
    "answer": "500－3a円",
    "explanation": "代金は3a円で、おつりは500－3a円だよ。"
  },
  {
    "id": "g6-round32-math-150",
    "grade": 6,
    "subject": "算数",
    "cat": "文字と式",
    "type": "choice",
    "question": "x－8＝25のとき、xはいくつ？",
    "choices": [
      "17",
      "33",
      "200",
      "25"
    ],
    "answer": "33",
    "explanation": "25＋8＝33で、xは33だよ。"
  },
  {
    "id": "g6-round32-math-151",
    "grade": 6,
    "subject": "算数",
    "cat": "速さ",
    "type": "choice",
    "question": "時速90kmで40分進むと、道のりは 何km？",
    "choices": [
      "36km",
      "130km",
      "60km",
      "45km"
    ],
    "answer": "60km",
    "explanation": "40分は2/3時間で、90×2/3＝60kmだよ。"
  },
  {
    "id": "g6-round32-math-152",
    "grade": 6,
    "subject": "算数",
    "cat": "速さ",
    "type": "choice",
    "question": "2.4kmを分速150mで進むと、何分かかる？",
    "choices": [
      "360分",
      "1.6分",
      "24分",
      "16分"
    ],
    "answer": "16分",
    "explanation": "2.4kmは2400mで、2400÷150＝16分だよ。"
  },
  {
    "id": "g6-round32-math-153",
    "grade": 6,
    "subject": "算数",
    "cat": "速さ",
    "type": "choice",
    "question": "秒速20mは、時速何km？",
    "choices": [
      "72km",
      "7.2km",
      "120km",
      "20km"
    ],
    "answer": "72km",
    "explanation": "20×3600＝72000mで、kmに直すと72kmだよ。"
  },
  {
    "id": "g6-round32-math-154",
    "grade": 6,
    "subject": "算数",
    "cat": "速さ",
    "type": "choice",
    "question": "時速72kmは、秒速何m？",
    "choices": [
      "2m",
      "20m",
      "200m",
      "12m"
    ],
    "answer": "20m",
    "explanation": "72kmは72000mで、72000÷3600＝20mだよ。"
  },
  {
    "id": "g6-round32-math-155",
    "grade": 6,
    "subject": "算数",
    "cat": "速さ",
    "type": "choice",
    "question": "180kmを2時間30分で進んだ車の速さは、時速何km？",
    "choices": [
      "90km",
      "60km",
      "72km",
      "75km"
    ],
    "answer": "72km",
    "explanation": "2時間30分は2.5時間で、180÷2.5＝72kmだよ。"
  },
  {
    "id": "g6-round32-math-156",
    "grade": 6,
    "subject": "算数",
    "cat": "割合",
    "type": "choice",
    "question": "8000円の15％引きの値段は 何円？",
    "choices": [
      "1200円",
      "7850円",
      "9200円",
      "6800円"
    ],
    "answer": "6800円",
    "explanation": "15％引きは85％の値段で、8000×0.85＝6800円だよ。"
  },
  {
    "id": "g6-round32-math-157",
    "grade": 6,
    "subject": "算数",
    "cat": "割合",
    "type": "choice",
    "question": "240人の125％は 何人？",
    "choices": [
      "300人",
      "30人",
      "365人",
      "192人"
    ],
    "answer": "300人",
    "explanation": "240×1.25＝300で、300人だよ。"
  },
  {
    "id": "g6-round32-math-158",
    "grade": 6,
    "subject": "算数",
    "cat": "割合",
    "type": "choice",
    "question": "ある数の40％が72です。もとの数は いくつ？",
    "choices": [
      "28.8",
      "180",
      "112",
      "32"
    ],
    "answer": "180",
    "explanation": "72÷0.4＝180だよ。"
  },
  {
    "id": "g6-round32-math-159",
    "grade": 6,
    "subject": "算数",
    "cat": "割合",
    "type": "choice",
    "question": "去年120人だった参加者が、今年150人になりました。増えた割合は 何％？",
    "choices": [
      "30％",
      "20％",
      "25％",
      "125％"
    ],
    "answer": "25％",
    "explanation": "増えた30人を去年の120人でわると、30÷120＝0.25で25％だよ。"
  },
  {
    "id": "g6-round32-math-160",
    "grade": 6,
    "subject": "算数",
    "cat": "割合",
    "type": "choice",
    "question": "500gを20％増量すると、何gになる？",
    "choices": [
      "100g",
      "520g",
      "400g",
      "600g"
    ],
    "answer": "600g",
    "explanation": "20％増量は120％で、500×1.2＝600gだよ。"
  }
];
const ROUND32_SUBJECT_KEYS = {"国語":"japanese","算数":"math","生活":"life","理科":"science","社会":"social","英語":"english","家庭":"home"};
ROUND32_QUESTIONS.forEach((q) => {
  const key = String(q.grade) + '-' + ROUND32_SUBJECT_KEYS[q.subject];
  if (!window.QUESTION_BANK_EXTRA[key]) window.QUESTION_BANK_EXTRA[key] = [];
  window.QUESTION_BANK_EXTRA[key].push(q);
});

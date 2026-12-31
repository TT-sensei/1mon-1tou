// 小学生向け一問一答「ナビアン・クエスト」追加問題・第21弾（算数）
// 基礎・基本の四択問題のみ。数値入力の問題は入れない。
window.QUESTION_BANK_EXTRA = window.QUESTION_BANK_EXTRA || {};
const ROUND21_QUESTIONS = [
  {
    "id": "g4-round21-math-001",
    "grade": 4,
    "subject": "算数",
    "cat": "概数",
    "type": "choice",
    "question": "4783を、百の位までの概数に四捨五入すると？",
    "choices": [
      "4800",
      "4700",
      "4780",
      "4900"
    ],
    "answer": "4800",
    "explanation": "百の位の1つ下、十の位は8なので切り上げるよ。4783は約4800だね。"
  },
  {
    "id": "g4-round21-math-002",
    "grade": 4,
    "subject": "算数",
    "cat": "概数",
    "type": "choice",
    "question": "6254を、千の位までの概数に四捨五入すると？",
    "choices": [
      "6300",
      "6000",
      "7000",
      "6200"
    ],
    "answer": "6000",
    "explanation": "千の位の1つ下、百の位は2なので切り捨てるよ。6254は約6000だね。"
  },
  {
    "id": "g4-round21-math-003",
    "grade": 4,
    "subject": "算数",
    "cat": "概数",
    "type": "choice",
    "question": "3496を、十の位までの概数に四捨五入すると？",
    "choices": [
      "3490",
      "3400",
      "3500",
      "3600"
    ],
    "answer": "3500",
    "explanation": "十の位の1つ下、一の位は6なので切り上げるよ。3496は約3500だね。"
  },
  {
    "id": "g4-round21-math-004",
    "grade": 4,
    "subject": "算数",
    "cat": "概数",
    "type": "choice",
    "question": "8.47を、一の位までの概数に四捨五入すると？",
    "choices": [
      "9",
      "8.4",
      "8.5",
      "8"
    ],
    "answer": "8",
    "explanation": "一の位の1つ下、小数第一位は4なので切り捨てるよ。8.47は約8だね。"
  },
  {
    "id": "g4-round21-math-005",
    "grade": 4,
    "subject": "算数",
    "cat": "概数",
    "type": "choice",
    "question": "12.68を、小数第一位までの概数に四捨五入すると？",
    "choices": [
      "12.7",
      "12.5",
      "12.6",
      "12.8"
    ],
    "answer": "12.7",
    "explanation": "小数第一位の1つ下、小数第二位は8なので切り上げるよ。12.68は約12.7だね。"
  },
  {
    "id": "g4-round21-math-006",
    "grade": 4,
    "subject": "算数",
    "cat": "概数",
    "type": "choice",
    "question": "324人を、百の位までの概数に切り上げると？",
    "choices": [
      "300人",
      "400人",
      "320人",
      "330人"
    ],
    "answer": "400人",
    "explanation": "百の位より下に24人いるので、300人を切り上げて400人にするよ。"
  },
  {
    "id": "g4-round21-math-007",
    "grade": 4,
    "subject": "算数",
    "cat": "概数",
    "type": "choice",
    "question": "5870円を、千の位までの概数に切り捨てると？",
    "choices": [
      "5800円",
      "5900円",
      "5000円",
      "6000円"
    ],
    "answer": "5000円",
    "explanation": "千の位より下の870円を切り捨てると、5000円になるよ。"
  },
  {
    "id": "g4-round21-math-008",
    "grade": 4,
    "subject": "算数",
    "cat": "概数",
    "type": "choice",
    "question": "百の位まで四捨五入して4800になる整数の範囲は？",
    "choices": [
      "4700以上4800未満",
      "4800以上4900未満",
      "4750以上4850以下",
      "4750以上4850未満"
    ],
    "answer": "4750以上4850未満",
    "explanation": "4750は4800に切り上がり、4850は4900になるよ。だから4750以上4850未満だね。"
  },
  {
    "id": "g4-round21-math-009",
    "grade": 4,
    "subject": "算数",
    "cat": "概数",
    "type": "choice",
    "question": "298円と403円を、それぞれ百の位まで四捨五入して合計を見積もると、約何円？",
    "choices": [
      "約700円",
      "約600円",
      "約701円",
      "約800円"
    ],
    "answer": "約700円",
    "explanation": "298円は約300円、403円は約400円。300＋400＝700で、約700円だよ。"
  },
  {
    "id": "g4-round21-math-010",
    "grade": 4,
    "subject": "算数",
    "cat": "概数",
    "type": "choice",
    "question": "百の位までの概数に四捨五入するとき、見る位はどこ？",
    "choices": [
      "一の位",
      "十の位",
      "百の位",
      "千の位"
    ],
    "answer": "十の位",
    "explanation": "四捨五入では、残す位の1つ下を見るよ。百の位までなら十の位だね。"
  },
  {
    "id": "g5-round21-math-011",
    "grade": 5,
    "subject": "算数",
    "cat": "歩合",
    "type": "choice",
    "question": "2割5分は、何％？",
    "choices": [
      "2.5％",
      "52％",
      "25％",
      "250％"
    ],
    "answer": "25％",
    "explanation": "1割は10％、5分は5％だよ。10＋10＋5＝25で25％だね。"
  },
  {
    "id": "g5-round21-math-012",
    "grade": 5,
    "subject": "算数",
    "cat": "歩合",
    "type": "choice",
    "question": "7割を小数で表すと？",
    "choices": [
      "0.07",
      "7",
      "70",
      "0.7"
    ],
    "answer": "0.7",
    "explanation": "1割は0.1だよ。0.1が7こで0.7だね。"
  },
  {
    "id": "g5-round21-math-013",
    "grade": 5,
    "subject": "算数",
    "cat": "歩合",
    "type": "choice",
    "question": "0.35を歩合で表すと？",
    "choices": [
      "3割5分",
      "5割3分",
      "35割",
      "0割35分"
    ],
    "answer": "3割5分",
    "explanation": "0.3が3割、0.05が5分だよ。合わせて3割5分だね。"
  },
  {
    "id": "g5-round21-math-014",
    "grade": 5,
    "subject": "算数",
    "cat": "歩合",
    "type": "choice",
    "question": "45％を歩合で表すと？",
    "choices": [
      "5割4分",
      "4割5分",
      "45割",
      "0割45分"
    ],
    "answer": "4割5分",
    "explanation": "40％が4割、5％が5分だよ。合わせて4割5分だね。"
  },
  {
    "id": "g5-round21-math-015",
    "grade": 5,
    "subject": "算数",
    "cat": "歩合",
    "type": "choice",
    "question": "6割5分を小数で表すと？",
    "choices": [
      "0.065",
      "0.56",
      "0.65",
      "6.5"
    ],
    "answer": "0.65",
    "explanation": "6割は0.6、5分は0.05だよ。0.6＋0.05＝0.65だね。"
  },
  {
    "id": "g5-round21-math-016",
    "grade": 5,
    "subject": "算数",
    "cat": "歩合",
    "type": "choice",
    "question": "定価の3割引きで買うとき、払うお金は定価の何割？",
    "choices": [
      "3割",
      "13割",
      "0.7割",
      "7割"
    ],
    "answer": "7割",
    "explanation": "定価全体は10割だよ。10－3＝7で、払うのは7割だね。"
  },
  {
    "id": "g5-round21-math-017",
    "grade": 5,
    "subject": "算数",
    "cat": "割合",
    "type": "choice",
    "question": "定員40人のうち32人が参加した。参加した割合を求める式は？",
    "choices": [
      "32÷40",
      "40÷32",
      "32×40",
      "40－32"
    ],
    "answer": "32÷40",
    "explanation": "割合は、比べられる量÷もとにする量だよ。32÷40だね。"
  },
  {
    "id": "g5-round21-math-018",
    "grade": 5,
    "subject": "算数",
    "cat": "割合",
    "type": "choice",
    "question": "50人のうち20人が参加した。参加した割合は？",
    "choices": [
      "0.2",
      "0.4",
      "0.5",
      "2.5"
    ],
    "answer": "0.4",
    "explanation": "20÷50＝0.4だよ。参加した割合は0.4だね。"
  },
  {
    "id": "g5-round21-math-019",
    "grade": 5,
    "subject": "算数",
    "cat": "割合",
    "type": "choice",
    "question": "240円の25％を求める式は？",
    "choices": [
      "240÷0.25",
      "0.25÷240",
      "240×0.25",
      "240×25"
    ],
    "answer": "240×0.25",
    "explanation": "25％は小数で0.25だよ。比べられる量は、もとにする量×割合で求めるね。"
  },
  {
    "id": "g5-round21-math-020",
    "grade": 5,
    "subject": "算数",
    "cat": "割合",
    "type": "choice",
    "question": "360人の15％は何人？",
    "choices": [
      "45人",
      "60人",
      "36人",
      "54人"
    ],
    "answer": "54人",
    "explanation": "15％は0.15だよ。360×0.15＝54で、54人だね。"
  },
  {
    "id": "g5-round21-math-021",
    "grade": 5,
    "subject": "算数",
    "cat": "割合",
    "type": "choice",
    "question": "ある人数の0.6が90人だった。もとの人数を求める式は？",
    "choices": [
      "90÷0.6",
      "90×0.6",
      "0.6÷90",
      "90－0.6"
    ],
    "answer": "90÷0.6",
    "explanation": "もとにする量は、比べられる量÷割合だよ。90÷0.6だね。"
  },
  {
    "id": "g5-round21-math-022",
    "grade": 5,
    "subject": "算数",
    "cat": "割合",
    "type": "choice",
    "question": "ある人数の0.8が64人だった。もとの人数は何人？",
    "choices": [
      "64人",
      "80人",
      "72人",
      "96人"
    ],
    "answer": "80人",
    "explanation": "64÷0.8＝80だよ。もとの人数は80人だね。"
  },
  {
    "id": "g5-round21-math-023",
    "grade": 5,
    "subject": "算数",
    "cat": "割合",
    "type": "choice",
    "question": "80円だった品物が100円になった。値上がりした割合を求める式は？",
    "choices": [
      "(100－80)÷100",
      "100÷80",
      "(100－80)÷80",
      "80÷100"
    ],
    "answer": "(100－80)÷80",
    "explanation": "増えた20円を、もとの80円で割るよ。(100－80)÷80だね。"
  },
  {
    "id": "g5-round21-math-024",
    "grade": 5,
    "subject": "算数",
    "cat": "割合",
    "type": "choice",
    "question": "200gのうち50gは、全体の何％？",
    "choices": [
      "4％",
      "20％",
      "50％",
      "25％"
    ],
    "answer": "25％",
    "explanation": "50÷200＝0.25だよ。0.25は25％だね。"
  },
  {
    "id": "g5-round21-math-025",
    "grade": 5,
    "subject": "算数",
    "cat": "速さ",
    "type": "choice",
    "question": "240kmを3時間で進んだ。時速を求める式は？",
    "choices": [
      "240÷3",
      "3÷240",
      "240×3",
      "240－3"
    ],
    "answer": "240÷3",
    "explanation": "速さは、道のり÷時間だよ。240÷3で時速が求まるね。"
  },
  {
    "id": "g5-round21-math-026",
    "grade": 5,
    "subject": "算数",
    "cat": "速さ",
    "type": "choice",
    "question": "180mを3分で歩いた。分速は何m？",
    "choices": [
      "54m",
      "60m",
      "90m",
      "540m"
    ],
    "answer": "60m",
    "explanation": "180÷3＝60だよ。分速60mだね。"
  },
  {
    "id": "g5-round21-math-027",
    "grade": 5,
    "subject": "算数",
    "cat": "速さ",
    "type": "choice",
    "question": "分速70mで8分進んだ。道のりを求める式は？",
    "choices": [
      "70÷8",
      "8÷70",
      "70×8",
      "70＋8"
    ],
    "answer": "70×8",
    "explanation": "道のりは、速さ×時間だよ。70×8だね。"
  },
  {
    "id": "g5-round21-math-028",
    "grade": 5,
    "subject": "算数",
    "cat": "速さ",
    "type": "choice",
    "question": "時速45kmで2時間進むと、道のりは何km？",
    "choices": [
      "45km",
      "47km",
      "22.5km",
      "90km"
    ],
    "answer": "90km",
    "explanation": "45×2＝90だよ。道のりは90kmだね。"
  },
  {
    "id": "g5-round21-math-029",
    "grade": 5,
    "subject": "算数",
    "cat": "速さ",
    "type": "choice",
    "question": "420mを分速60mで進む。かかる時間を求める式は？",
    "choices": [
      "420÷60",
      "60÷420",
      "420×60",
      "420－60"
    ],
    "answer": "420÷60",
    "explanation": "時間は、道のり÷速さだよ。420÷60だね。"
  },
  {
    "id": "g5-round21-math-030",
    "grade": 5,
    "subject": "算数",
    "cat": "速さ",
    "type": "choice",
    "question": "96kmを時速32kmで進むと、何時間かかる？",
    "choices": [
      "2時間",
      "3時間",
      "4時間",
      "64時間"
    ],
    "answer": "3時間",
    "explanation": "96÷32＝3だよ。3時間かかるね。"
  },
  {
    "id": "g5-round21-math-031",
    "grade": 5,
    "subject": "算数",
    "cat": "単位量あたり",
    "type": "choice",
    "question": "6個で480円の品物がある。1個の値段を求める式は？",
    "choices": [
      "6÷480",
      "480×6",
      "480÷6",
      "480－6"
    ],
    "answer": "480÷6",
    "explanation": "1個あたりは、全体の値段÷個数だよ。480÷6だね。"
  },
  {
    "id": "g5-round21-math-032",
    "grade": 5,
    "subject": "算数",
    "cat": "単位量あたり",
    "type": "choice",
    "question": "8mで640円のリボンがある。1mの値段は何円？",
    "choices": [
      "70円",
      "88円",
      "632円",
      "80円"
    ],
    "answer": "80円",
    "explanation": "640÷8＝80だよ。1mの値段は80円だね。"
  },
  {
    "id": "g5-round21-math-033",
    "grade": 5,
    "subject": "算数",
    "cat": "単位量あたり",
    "type": "choice",
    "question": "面積4km²の町に1200人が住んでいる。1km²あたりの人数を求める式は？",
    "choices": [
      "1200÷4",
      "4÷1200",
      "1200×4",
      "1200－4"
    ],
    "answer": "1200÷4",
    "explanation": "1km²あたりは、人数÷面積だよ。1200÷4だね。"
  },
  {
    "id": "g5-round21-math-034",
    "grade": 5,
    "subject": "算数",
    "cat": "単位量あたり",
    "type": "choice",
    "question": "3時間で150km進んだ。1時間あたり何km進んだ？",
    "choices": [
      "45km",
      "50km",
      "53km",
      "450km"
    ],
    "answer": "50km",
    "explanation": "150÷3＝50だよ。1時間あたり50kmだね。"
  },
  {
    "id": "g5-round21-math-035",
    "grade": 5,
    "subject": "算数",
    "cat": "単位量あたり",
    "type": "choice",
    "question": "Aは4個で200円、Bは5個で200円。1個の値段が安いのはどちら？",
    "choices": [
      "A",
      "どちらも同じ",
      "B",
      "決められない"
    ],
    "answer": "B",
    "explanation": "Aは1個50円、Bは1個40円だよ。安いのはBだね。"
  },
  {
    "id": "g5-round21-math-036",
    "grade": 5,
    "subject": "算数",
    "cat": "単位量あたり",
    "type": "choice",
    "question": "7aの畑で210kgとれた。1aあたり何kgとれた？",
    "choices": [
      "20kg",
      "37kg",
      "203kg",
      "30kg"
    ],
    "answer": "30kg",
    "explanation": "210÷7＝30だよ。1aあたり30kgだね。"
  },
  {
    "id": "g1-round21-math-037",
    "grade": 1,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "9＋8は いくつ？",
    "choices": [
      "17",
      "7",
      "14",
      "1"
    ],
    "answer": "17",
    "explanation": "9に1をたすと10。のこりの7をたすと17だよ。",
    "hint": "9にいくつたすと10になるかな。"
  },
  {
    "id": "g1-round21-math-038",
    "grade": 1,
    "subject": "算数",
    "cat": "ひきざん",
    "type": "choice",
    "question": "17－9は いくつ？",
    "choices": [
      "9",
      "10",
      "8",
      "26"
    ],
    "answer": "8",
    "explanation": "17から7をひくと10。さらに2をひくと8だよ。",
    "hint": "まず17から7をひいて10にしよう。"
  },
  {
    "id": "g1-round21-math-039",
    "grade": 1,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "6＋7＋4は いくつ？",
    "choices": [
      "17",
      "20",
      "16",
      "18"
    ],
    "answer": "17",
    "explanation": "6と4で10。10に7をたすと17だよ。",
    "hint": "10になるくみあわせをさがそう。"
  },
  {
    "id": "g1-round21-math-040",
    "grade": 1,
    "subject": "算数",
    "cat": "ひきざん",
    "type": "choice",
    "question": "15－8は いくつ？",
    "choices": [
      "6",
      "7",
      "5",
      "8"
    ],
    "answer": "7",
    "explanation": "15から5をひくと10。さらに3をひくと7だよ。",
    "hint": "まず15から5をひいて10にしよう。"
  },
  {
    "id": "g1-round21-math-041",
    "grade": 1,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "7＋7は いくつ？",
    "choices": [
      "15",
      "16",
      "13",
      "14"
    ],
    "answer": "14",
    "explanation": "7に3をたすと10。のこりの4をたすと14だよ。",
    "hint": "7にいくつたすと10になるかな。"
  },
  {
    "id": "g2-round21-math-042",
    "grade": 2,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "64 ＋ 29 は いくつ？",
    "choices": [
      "83",
      "93",
      "103",
      "39"
    ],
    "answer": "93",
    "explanation": "1の くらいは 4＋9＝13で、1 くりあがるよ。こたえは 93だよ。",
    "hint": "29を わけて、64に たしてみよう。"
  },
  {
    "id": "g2-round21-math-043",
    "grade": 2,
    "subject": "算数",
    "cat": "ひきざん",
    "type": "choice",
    "question": "71 － 38 は いくつ？",
    "choices": [
      "33",
      "43",
      "23",
      "35"
    ],
    "answer": "33",
    "explanation": "1の くらいが ひけないので、10を かりて ひくよ。こたえは 33だよ。",
    "hint": "71から 38を ひくよ。くらいに きをつけよう。"
  },
  {
    "id": "g2-round21-math-044",
    "grade": 2,
    "subject": "算数",
    "cat": "かけざん",
    "type": "choice",
    "question": "8 × 6 の こたえは？",
    "choices": [
      "40",
      "56",
      "42",
      "48"
    ],
    "answer": "48",
    "explanation": "8×6は、8が 6こで 48だよ。",
    "hint": "8が 6こ あると かんがえよう。"
  },
  {
    "id": "g2-round21-math-045",
    "grade": 2,
    "subject": "算数",
    "cat": "ながさ",
    "type": "choice",
    "question": "3mは なんcm？",
    "choices": [
      "103cm",
      "300cm",
      "3000cm",
      "30cm"
    ],
    "answer": "300cm",
    "explanation": "1mが 100cmだから、3mは 300cmだよ。",
    "hint": "100cmが 3こ あると かんがえよう。"
  },
  {
    "id": "g2-round21-math-046",
    "grade": 2,
    "subject": "算数",
    "cat": "かさ",
    "type": "choice",
    "question": "6Lは なんdL？",
    "choices": [
      "6dL",
      "16dL",
      "60dL",
      "600dL"
    ],
    "answer": "60dL",
    "explanation": "1Lが 10dLだから、6Lは 60dLだよ。",
    "hint": "10dLが 6こ あるよ。"
  },
  {
    "id": "g3-round21-math-047",
    "grade": 3,
    "subject": "算数",
    "cat": "計算",
    "type": "choice",
    "question": "57×6は いくつ？",
    "choices": [
      "302",
      "362",
      "342",
      "63"
    ],
    "answer": "342",
    "explanation": "50×6＝300、7×6＝42。300＋42＝342だよ。"
  },
  {
    "id": "g3-round21-math-048",
    "grade": 3,
    "subject": "算数",
    "cat": "計算",
    "type": "choice",
    "question": "96÷4は いくつ？",
    "choices": [
      "22",
      "28",
      "384",
      "24"
    ],
    "answer": "24",
    "explanation": "4×24＝96だから、96÷4＝24だよ。"
  },
  {
    "id": "g3-round21-math-049",
    "grade": 3,
    "subject": "算数",
    "cat": "単位・量",
    "type": "choice",
    "question": "2kg350gは 何g？",
    "choices": [
      "2350g",
      "550g",
      "2050g",
      "23500g"
    ],
    "answer": "2350g",
    "explanation": "2kgは2000gだよ。2000＋350＝2350で、2350gだね。"
  },
  {
    "id": "g3-round21-math-050",
    "grade": 3,
    "subject": "算数",
    "cat": "単位・量",
    "type": "choice",
    "question": "1分20秒は 何秒？",
    "choices": [
      "60秒",
      "80秒",
      "100秒",
      "120秒"
    ],
    "answer": "80秒",
    "explanation": "1分は60秒だよ。60＋20＝80で、80秒だね。"
  },
  {
    "id": "g3-round21-math-051",
    "grade": 3,
    "subject": "算数",
    "cat": "計算",
    "type": "choice",
    "question": "405－178は いくつ？",
    "choices": [
      "237",
      "327",
      "227",
      "583"
    ],
    "answer": "227",
    "explanation": "405－100＝305、305－78＝227だよ。"
  },
  {
    "id": "g4-round21-math-052",
    "grade": 4,
    "subject": "算数",
    "cat": "計算",
    "type": "choice",
    "question": "36×24は いくつ？",
    "choices": [
      "624",
      "764",
      "60",
      "864"
    ],
    "answer": "864",
    "explanation": "36×20＝720、36×4＝144。720＋144＝864だよ。"
  },
  {
    "id": "g4-round21-math-053",
    "grade": 4,
    "subject": "算数",
    "cat": "計算",
    "type": "choice",
    "question": "864÷12は いくつ？",
    "choices": [
      "72",
      "62",
      "82",
      "10368"
    ],
    "answer": "72",
    "explanation": "12×72＝864だから、864÷12＝72だよ。"
  },
  {
    "id": "g4-round21-math-054",
    "grade": 4,
    "subject": "算数",
    "cat": "計算",
    "type": "choice",
    "question": "3.7＋2.85は いくつ？",
    "choices": [
      "5.55",
      "6.55",
      "6.65",
      "3.12"
    ],
    "answer": "6.55",
    "explanation": "3.70＋2.85と位をそろえてたすと6.55だよ。"
  },
  {
    "id": "g4-round21-math-055",
    "grade": 4,
    "subject": "算数",
    "cat": "単位・量",
    "type": "choice",
    "question": "2km40mは 何m？",
    "choices": [
      "240m",
      "2400m",
      "2040m",
      "20040m"
    ],
    "answer": "2040m",
    "explanation": "2kmは2000mだよ。2000＋40＝2040で、2040mだね。"
  },
  {
    "id": "g4-round21-math-056",
    "grade": 4,
    "subject": "算数",
    "cat": "単位・量",
    "type": "choice",
    "question": "3aは 何m²？",
    "choices": [
      "30m²",
      "3000m²",
      "103m²",
      "300m²"
    ],
    "answer": "300m²",
    "explanation": "1aは100m²だよ。100×3＝300で、300m²だね。"
  },
  {
    "id": "g5-round21-math-057",
    "grade": 5,
    "subject": "算数",
    "cat": "計算",
    "type": "choice",
    "question": "4.8×2.5は いくつ？",
    "choices": [
      "12",
      "1.2",
      "10.3",
      "120"
    ],
    "answer": "12",
    "explanation": "48×25＝1200だよ。小数点を2つ左へ動かして12だね。"
  },
  {
    "id": "g5-round21-math-058",
    "grade": 5,
    "subject": "算数",
    "cat": "計算",
    "type": "choice",
    "question": "9.6÷1.6は いくつ？",
    "choices": [
      "0.6",
      "6",
      "8",
      "15.36"
    ],
    "answer": "6",
    "explanation": "わる数とわられる数を10倍すると96÷16＝6だよ。"
  },
  {
    "id": "g5-round21-math-059",
    "grade": 5,
    "subject": "算数",
    "cat": "単位・量",
    "type": "choice",
    "question": "2.5Lは 何mL？",
    "choices": [
      "25mL",
      "250mL",
      "2500mL",
      "2050mL"
    ],
    "answer": "2500mL",
    "explanation": "1Lは1000mLだよ。1000×2.5＝2500で、2500mLだね。"
  },
  {
    "id": "g5-round21-math-060",
    "grade": 5,
    "subject": "算数",
    "cat": "単位・量",
    "type": "choice",
    "question": "0.35mは 何cm？",
    "choices": [
      "3.5cm",
      "350cm",
      "65cm",
      "35cm"
    ],
    "answer": "35cm",
    "explanation": "1mは100cmだよ。100×0.35＝35で、35cmだね。"
  },
  {
    "id": "g5-round21-math-061",
    "grade": 5,
    "subject": "算数",
    "cat": "計算",
    "type": "choice",
    "question": "3/4＋1/6は いくつ？",
    "choices": [
      "11/12",
      "4/10",
      "5/12",
      "2/3"
    ],
    "answer": "11/12",
    "explanation": "分母を12にそろえると9/12＋2/12＝11/12だよ。"
  },
  {
    "id": "g6-round21-math-062",
    "grade": 6,
    "subject": "算数",
    "cat": "計算",
    "type": "choice",
    "question": "5/6×3/10は いくつ？",
    "choices": [
      "8/16",
      "1/4",
      "15/16",
      "2/5"
    ],
    "answer": "1/4",
    "explanation": "5×3＝15、6×10＝60で15/60。約分すると1/4だよ。"
  },
  {
    "id": "g6-round21-math-063",
    "grade": 6,
    "subject": "算数",
    "cat": "計算",
    "type": "choice",
    "question": "4/5÷2/3は いくつ？",
    "choices": [
      "8/15",
      "5/6",
      "6/5",
      "2/5"
    ],
    "answer": "6/5",
    "explanation": "わる数を逆数にして4/5×3/2＝12/10＝6/5だよ。"
  },
  {
    "id": "g6-round21-math-064",
    "grade": 6,
    "subject": "算数",
    "cat": "計算",
    "type": "choice",
    "question": "8.4÷1.2は いくつ？",
    "choices": [
      "0.7",
      "9.6",
      "10.08",
      "7"
    ],
    "answer": "7",
    "explanation": "わる数とわられる数を10倍すると84÷12＝7だよ。"
  },
  {
    "id": "g6-round21-math-065",
    "grade": 6,
    "subject": "算数",
    "cat": "単位・量",
    "type": "choice",
    "question": "1.2時間は 何分？",
    "choices": [
      "72分",
      "12分",
      "62分",
      "120分"
    ],
    "answer": "72分",
    "explanation": "1時間は60分だよ。60×1.2＝72で、72分だね。"
  },
  {
    "id": "g6-round21-math-066",
    "grade": 6,
    "subject": "算数",
    "cat": "単位・量",
    "type": "choice",
    "question": "3500mは 何km？",
    "choices": [
      "0.35km",
      "3.5km",
      "35km",
      "350km"
    ],
    "answer": "3.5km",
    "explanation": "1000mが1kmだよ。3500÷1000＝3.5で、3.5kmだね。"
  },
  {
    "id": "g2-round21-math-067",
    "grade": 2,
    "subject": "算数",
    "cat": "けいさん",
    "type": "choice",
    "question": "ピザを おなじ おおきさに 2つに わけた。1つは もとの どれだけ？",
    "choices": [
      "ぜんぶ",
      "はんぶん",
      "ぜんぶより おおい",
      "2ばい"
    ],
    "answer": "はんぶん",
    "explanation": "2つに おなじに わけると、1つは はんぶんだよ。",
    "hint": "おなじ おおきさに わけるよ。"
  },
  {
    "id": "g2-round21-math-068",
    "grade": 2,
    "subject": "算数",
    "cat": "けいさん",
    "type": "choice",
    "question": "あめ 8こを 2にんで おなじ かずずつ わけると、1にんは なんこ？",
    "choices": [
      "4こ",
      "2こ",
      "6こ",
      "8こ"
    ],
    "answer": "4こ",
    "explanation": "8この はんぶんは 4こだよ。",
    "hint": "4＋4＝8に なるよ。"
  },
  {
    "id": "g2-round21-math-069",
    "grade": 2,
    "subject": "算数",
    "cat": "ながさ",
    "type": "choice",
    "question": "12cmの テープの はんぶんの ながさは？",
    "choices": [
      "3cm",
      "10cm",
      "24cm",
      "6cm"
    ],
    "answer": "6cm",
    "explanation": "6cmと 6cmで 12cmに なるよ。",
    "hint": "おなじ ながさを 2つ あわせよう。"
  },
  {
    "id": "g2-round21-math-070",
    "grade": 2,
    "subject": "算数",
    "cat": "かさ",
    "type": "choice",
    "question": "1Lの はんぶんは なんdL？",
    "choices": [
      "2dL",
      "10dL",
      "5dL",
      "50dL"
    ],
    "answer": "5dL",
    "explanation": "1Lは 10dLで、その はんぶんは 5dLだよ。",
    "hint": "10の はんぶんを かんがえよう。"
  },
  {
    "id": "g2-round21-math-071",
    "grade": 2,
    "subject": "算数",
    "cat": "けいさん",
    "type": "choice",
    "question": "10この あめの はんぶんは なんこ？",
    "choices": [
      "2こ",
      "5こ",
      "8こ",
      "10こ"
    ],
    "answer": "5こ",
    "explanation": "5こと 5こで 10こに なるよ。",
    "hint": "おなじ かずを 2つ あわせよう。"
  },
  {
    "id": "g2-round21-math-072",
    "grade": 2,
    "subject": "算数",
    "cat": "かさ",
    "type": "choice",
    "question": "ジュース 2Lを おなじ かさずつ 2つに わけると、1つは なんL？",
    "choices": [
      "1L",
      "2L",
      "4L",
      "5dL"
    ],
    "answer": "1L",
    "explanation": "2Lの はんぶんは 1Lだよ。",
    "hint": "1＋1＝2に なるよ。"
  },
  {
    "id": "g2-round21-math-073",
    "grade": 2,
    "subject": "算数",
    "cat": "ひょうとグラフ",
    "type": "choice",
    "question": "くだものの ひょうで、りんご12にん、みかん9にん、ぶどう15にん。いちばん おおいのは？",
    "choices": [
      "りんご",
      "みかん",
      "みんな おなじ",
      "ぶどう"
    ],
    "answer": "ぶどう",
    "explanation": "15にんの ぶどうが いちばん おおいよ。",
    "hint": "かずを くらべよう。"
  },
  {
    "id": "g2-round21-math-074",
    "grade": 2,
    "subject": "算数",
    "cat": "ひょうとグラフ",
    "type": "choice",
    "question": "りんご12にん、みかん9にん。りんごは みかんより なんにん おおい？",
    "choices": [
      "9にん",
      "12にん",
      "3にん",
      "21にん"
    ],
    "answer": "3にん",
    "explanation": "12－9＝3で、3にん おおいよ。",
    "hint": "12から 9を ひこう。"
  },
  {
    "id": "g2-round21-math-075",
    "grade": 2,
    "subject": "算数",
    "cat": "ひょうとグラフ",
    "type": "choice",
    "question": "りんご12にん、みかん9にん、ぶどう15にん。ぜんぶで なんにん？",
    "choices": [
      "33にん",
      "36にん",
      "39にん",
      "27にん"
    ],
    "answer": "36にん",
    "explanation": "12＋9＋15＝36で、36にんだよ。",
    "hint": "3つを たそう。"
  },
  {
    "id": "g2-round21-math-076",
    "grade": 2,
    "subject": "算数",
    "cat": "ひょうとグラフ",
    "type": "choice",
    "question": "ほんの ひょうで、かようび8さつ、すいようび6さつ。かようびは なんさつ おおい？",
    "choices": [
      "2さつ",
      "3さつ",
      "6さつ",
      "14さつ"
    ],
    "answer": "2さつ",
    "explanation": "8－6＝2で、2さつ おおいよ。",
    "hint": "8から 6を ひこう。"
  },
  {
    "id": "g2-round21-math-077",
    "grade": 2,
    "subject": "算数",
    "cat": "ひょうとグラフ",
    "type": "choice",
    "question": "よんだ ほんは、げつようび5さつ、かようび8さつ、すいようび6さつ。3にちで なんさつ？",
    "choices": [
      "17さつ",
      "21さつ",
      "13さつ",
      "19さつ"
    ],
    "answer": "19さつ",
    "explanation": "5＋8＋6＝19で、19さつだよ。",
    "hint": "3つを たそう。"
  },
  {
    "id": "g2-round21-math-078",
    "grade": 2,
    "subject": "算数",
    "cat": "ひょうとグラフ",
    "type": "choice",
    "question": "1くみ28にん、2くみ31にん、3くみ29にん。ぜんぶで なんにん？",
    "choices": [
      "86にん",
      "90にん",
      "88にん",
      "59にん"
    ],
    "answer": "88にん",
    "explanation": "28＋31＋29＝88で、88にんだよ。",
    "hint": "2つずつ たしてみよう。"
  },
  {
    "id": "g3-round21-math-079",
    "grade": 3,
    "subject": "算数",
    "cat": "表とグラフ",
    "type": "choice",
    "question": "気温の表に、9時は18度、12時は24度、15時は22度と書いてあります。12時は9時より何度高い？",
    "choices": [
      "4度",
      "8度",
      "6度",
      "42度"
    ],
    "answer": "6度",
    "explanation": "24－18＝6だよ。12時は9時より6度高いね。"
  },
  {
    "id": "g3-round21-math-080",
    "grade": 3,
    "subject": "算数",
    "cat": "表とグラフ",
    "type": "choice",
    "question": "気温の表に、9時は18度、12時は24度、15時は22度と書いてあります。いちばん気温が高いのは何時？",
    "choices": [
      "9時",
      "15時",
      "みんな同じ",
      "12時"
    ],
    "answer": "12時",
    "explanation": "24度がいちばん高いよ。12時だね。"
  },
  {
    "id": "g3-round21-math-081",
    "grade": 3,
    "subject": "算数",
    "cat": "表とグラフ",
    "type": "choice",
    "question": "売れたパンの数の棒グラフで、あんパンは12こ、クリームパンは18こ、メロンパンは9こを表しています。クリームパンはメロンパンの何倍売れた？",
    "choices": [
      "2倍",
      "3倍",
      "9倍",
      "27倍"
    ],
    "answer": "2倍",
    "explanation": "18÷9＝2だよ。クリームパンはメロンパンの2倍だね。"
  },
  {
    "id": "g3-round21-math-082",
    "grade": 3,
    "subject": "算数",
    "cat": "表とグラフ",
    "type": "choice",
    "question": "売れたパンの数の棒グラフで、あんパンは12こ、クリームパンは18こ、メロンパンは9こを表しています。全部で何こ売れた？",
    "choices": [
      "37こ",
      "39こ",
      "41こ",
      "30こ"
    ],
    "answer": "39こ",
    "explanation": "12＋18＋9＝39だよ。全部で39こだね。"
  },
  {
    "id": "g3-round21-math-083",
    "grade": 3,
    "subject": "算数",
    "cat": "表とグラフ",
    "type": "choice",
    "question": "すきなスポーツの表に、サッカー16人、野球11人、バスケットボール13人と書いてあります。サッカーはバスケットボールより何人多い？",
    "choices": [
      "5人",
      "13人",
      "3人",
      "29人"
    ],
    "answer": "3人",
    "explanation": "16－13＝3だよ。サッカーは3人多いね。"
  },
  {
    "id": "g3-round21-math-084",
    "grade": 3,
    "subject": "算数",
    "cat": "表とグラフ",
    "type": "choice",
    "question": "すきなスポーツの表に、サッカー16人、野球11人、バスケットボール13人と書いてあります。調べた人は全部で何人？",
    "choices": [
      "38人",
      "42人",
      "27人",
      "40人"
    ],
    "answer": "40人",
    "explanation": "16＋11＋13＝40だよ。全部で40人だね。"
  },
  {
    "id": "g3-round21-math-085",
    "grade": 3,
    "subject": "算数",
    "cat": "わり算",
    "type": "choice",
    "question": "35人が4人乗りの車に乗ります。全員乗るには、車は何台必要？",
    "choices": [
      "9台",
      "8台",
      "10台",
      "7台"
    ],
    "answer": "9台",
    "explanation": "35÷4＝8あまり3だよ。あまりの3人も乗るので、9台必要だね。"
  },
  {
    "id": "g3-round21-math-086",
    "grade": 3,
    "subject": "算数",
    "cat": "わり算",
    "type": "choice",
    "question": "50円で、1こ8円のあめを買います。何こ買える？",
    "choices": [
      "5こ",
      "6こ",
      "7こ",
      "8こ"
    ],
    "answer": "6こ",
    "explanation": "50÷8＝6あまり2だよ。あめは6こ買えるね。"
  },
  {
    "id": "g3-round21-math-087",
    "grade": 3,
    "subject": "算数",
    "cat": "わり算",
    "type": "choice",
    "question": "色紙47枚を6人で同じ数ずつ分けます。1人は何枚もらえる？",
    "choices": [
      "6枚",
      "8枚",
      "7枚",
      "9枚"
    ],
    "answer": "7枚",
    "explanation": "47÷6＝7あまり5だよ。1人は7枚もらえるね。"
  },
  {
    "id": "g3-round21-math-088",
    "grade": 3,
    "subject": "算数",
    "cat": "わり算",
    "type": "choice",
    "question": "ケーキ29こを、6こ入る箱に入れます。全部入れるには、箱は何箱必要？",
    "choices": [
      "4箱",
      "6箱",
      "7箱",
      "5箱"
    ],
    "answer": "5箱",
    "explanation": "29÷6＝4あまり5だよ。あまりの5こも入れるので、5箱必要だね。"
  },
  {
    "id": "g3-round21-math-089",
    "grade": 3,
    "subject": "算数",
    "cat": "わり算",
    "type": "choice",
    "question": "100cmのリボンから、30cmのリボンを切ります。何本切れる？",
    "choices": [
      "3本",
      "2本",
      "4本",
      "10本"
    ],
    "answer": "3本",
    "explanation": "100÷30＝3あまり10だよ。30cmのリボンは3本切れるね。"
  },
  {
    "id": "g3-round21-math-090",
    "grade": 3,
    "subject": "算数",
    "cat": "わり算",
    "type": "choice",
    "question": "53人が、7人すわれる長いすにすわります。全員すわるには、長いすは何脚必要？",
    "choices": [
      "7脚",
      "8脚",
      "9脚",
      "6脚"
    ],
    "answer": "8脚",
    "explanation": "53÷7＝7あまり4だよ。あまりの4人もすわるので、8脚必要だね。"
  },
  {
    "id": "g3-round21-math-091",
    "grade": 3,
    "subject": "算数",
    "cat": "□を使った式",
    "type": "choice",
    "question": "□＋18＝45。□に入る数は？",
    "choices": [
      "17",
      "37",
      "27",
      "63"
    ],
    "answer": "27",
    "explanation": "45－18＝27だよ。□は27だね。"
  },
  {
    "id": "g3-round21-math-092",
    "grade": 3,
    "subject": "算数",
    "cat": "□を使った式",
    "type": "choice",
    "question": "63－□＝28。□に入る数は？",
    "choices": [
      "25",
      "45",
      "91",
      "35"
    ],
    "answer": "35",
    "explanation": "63－28＝35だよ。□は35だね。"
  },
  {
    "id": "g3-round21-math-093",
    "grade": 3,
    "subject": "算数",
    "cat": "□を使った式",
    "type": "choice",
    "question": "□×6＝54。□に入る数は？",
    "choices": [
      "9",
      "8",
      "10",
      "48"
    ],
    "answer": "9",
    "explanation": "54÷6＝9だよ。□は9だね。"
  },
  {
    "id": "g3-round21-math-094",
    "grade": 3,
    "subject": "算数",
    "cat": "□を使った式",
    "type": "choice",
    "question": "72÷□＝8。□に入る数は？",
    "choices": [
      "8",
      "9",
      "10",
      "64"
    ],
    "answer": "9",
    "explanation": "72÷8＝9だよ。□は9だね。"
  },
  {
    "id": "g3-round21-math-095",
    "grade": 3,
    "subject": "算数",
    "cat": "倍の計算",
    "type": "choice",
    "question": "6の4倍はいくつ？",
    "choices": [
      "10",
      "18",
      "24",
      "2"
    ],
    "answer": "24",
    "explanation": "6×4＝24だよ。6の4倍は24だね。"
  },
  {
    "id": "g3-round21-math-096",
    "grade": 3,
    "subject": "算数",
    "cat": "倍の計算",
    "type": "choice",
    "question": "48は8の何倍？",
    "choices": [
      "5倍",
      "7倍",
      "40倍",
      "6倍"
    ],
    "answer": "6倍",
    "explanation": "48÷8＝6だよ。48は8の6倍だね。"
  },
  {
    "id": "g3-round21-math-097",
    "grade": 3,
    "subject": "算数",
    "cat": "倍の計算",
    "type": "choice",
    "question": "9cmの3倍の長さは何cm？",
    "choices": [
      "27cm",
      "12cm",
      "18cm",
      "3cm"
    ],
    "answer": "27cm",
    "explanation": "9×3＝27だよ。27cmだね。"
  },
  {
    "id": "g3-round21-math-098",
    "grade": 3,
    "subject": "算数",
    "cat": "倍の計算",
    "type": "choice",
    "question": "35人は7人の何倍？",
    "choices": [
      "4倍",
      "5倍",
      "6倍",
      "28倍"
    ],
    "answer": "5倍",
    "explanation": "35÷7＝5だよ。35人は7人の5倍だね。"
  },
  {
    "id": "g4-round21-math-099",
    "grade": 4,
    "subject": "算数",
    "cat": "変わり方",
    "type": "choice",
    "question": "表で、□が1、2、3のとき、○は4、8、12です。□と○の関係を表す式は？",
    "choices": [
      "○＝□＋3",
      "○＝□×3",
      "○＝□×4",
      "○＝4÷□"
    ],
    "answer": "○＝□×4",
    "explanation": "○は□の4倍になっているよ。○＝□×4だね。"
  },
  {
    "id": "g4-round21-math-100",
    "grade": 4,
    "subject": "算数",
    "cat": "変わり方",
    "type": "choice",
    "question": "□が1、2、3のとき、○が4、8、12と変わります。□が5のとき、○はいくつ？",
    "choices": [
      "16",
      "24",
      "9",
      "20"
    ],
    "answer": "20",
    "explanation": "○は□の4倍だよ。5×4＝20だね。"
  },
  {
    "id": "g4-round21-math-101",
    "grade": 4,
    "subject": "算数",
    "cat": "変わり方",
    "type": "choice",
    "question": "正方形の1辺の長さを□cm、まわりの長さを○cmとします。□と○の関係を表す式は？",
    "choices": [
      "○＝□×4",
      "○＝□＋4",
      "○＝□×2",
      "○＝4÷□"
    ],
    "answer": "○＝□×4",
    "explanation": "まわりは1辺の4倍だよ。○＝□×4だね。"
  },
  {
    "id": "g4-round21-math-102",
    "grade": 4,
    "subject": "算数",
    "cat": "変わり方",
    "type": "choice",
    "question": "1個120円の品物を□個買ったときの代金を○円とします。□と○の関係を表す式は？",
    "choices": [
      "○＝120＋□",
      "○＝120×□",
      "○＝120÷□",
      "○＝□÷120"
    ],
    "answer": "○＝120×□",
    "explanation": "代金は120円の□倍だよ。○＝120×□だね。"
  },
  {
    "id": "g4-round21-math-103",
    "grade": 4,
    "subject": "算数",
    "cat": "変わり方",
    "type": "choice",
    "question": "□が1、2、3のとき、○が7、9、11と変わります。□が4のとき、○はいくつ？",
    "choices": [
      "12",
      "14",
      "13",
      "15"
    ],
    "answer": "13",
    "explanation": "□が1増えると○は2増えるよ。11＋2＝13だね。"
  },
  {
    "id": "g4-round21-math-104",
    "grade": 4,
    "subject": "算数",
    "cat": "変わり方",
    "type": "choice",
    "question": "毎分3Lずつ水を入れます。□分後の水の量を○Lとすると、□と○の関係を表す式は？",
    "choices": [
      "○＝3＋□",
      "○＝3÷□",
      "○＝□÷3",
      "○＝3×□"
    ],
    "answer": "○＝3×□",
    "explanation": "水の量は3Lの□倍だよ。○＝3×□だね。"
  },
  {
    "id": "g4-round21-math-105",
    "grade": 4,
    "subject": "算数",
    "cat": "計算のきまり",
    "type": "choice",
    "question": "25×13×4を工夫して計算するとき、最初に計算するとよいのはどれ？",
    "choices": [
      "25×4",
      "25×13",
      "13×4",
      "25＋4"
    ],
    "answer": "25×4",
    "explanation": "25×4＝100になるよ。先に計算すると100×13で簡単だね。"
  },
  {
    "id": "g4-round21-math-106",
    "grade": 4,
    "subject": "算数",
    "cat": "計算のきまり",
    "type": "choice",
    "question": "99×7を工夫して計算する式はどれ？",
    "choices": [
      "(100＋1)×7",
      "(100－1)×7",
      "(90＋9)×7",
      "100×7＋7"
    ],
    "answer": "(100－1)×7",
    "explanation": "99は100－1だよ。(100－1)×7とすると工夫して計算できるね。"
  },
  {
    "id": "g4-round21-math-107",
    "grade": 4,
    "subject": "算数",
    "cat": "計算のきまり",
    "type": "choice",
    "question": "36×102を工夫して計算する式はどれ？",
    "choices": [
      "36×(100－2)",
      "36×100＋2",
      "36×(100＋2)",
      "36×100×2"
    ],
    "answer": "36×(100＋2)",
    "explanation": "102は100＋2だよ。36×(100＋2)とすると工夫して計算できるね。"
  },
  {
    "id": "g4-round21-math-108",
    "grade": 4,
    "subject": "算数",
    "cat": "計算のきまり",
    "type": "choice",
    "question": "(40＋6)×5と同じ計算はどれ？",
    "choices": [
      "40＋6×5",
      "40×5＋6",
      "40×6×5",
      "40×5＋6×5"
    ],
    "answer": "40×5＋6×5",
    "explanation": "40と6の両方に5をかけるよ。40×5＋6×5だね。"
  },
  {
    "id": "g4-round21-math-109",
    "grade": 4,
    "subject": "算数",
    "cat": "計算のきまり",
    "type": "choice",
    "question": "125×8はいくつ？",
    "choices": [
      "1000",
      "800",
      "1258",
      "10000"
    ],
    "answer": "1000",
    "explanation": "125×4＝500、その2倍で1000だよ。125×8＝1000だね。"
  },
  {
    "id": "g4-round21-math-110",
    "grade": 4,
    "subject": "算数",
    "cat": "計算のきまり",
    "type": "choice",
    "question": "17×6＋13×6を工夫して計算する式はどれ？",
    "choices": [
      "17＋13×6",
      "(17＋13)×6",
      "(17×13)×6",
      "17×6＋13"
    ],
    "answer": "(17＋13)×6",
    "explanation": "どちらにも6をかけているよ。(17＋13)×6とまとめられるね。"
  },
  {
    "id": "g4-round21-math-111",
    "grade": 4,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "2/3と同じ大きさの分数はどれ？",
    "choices": [
      "3/4",
      "2/6",
      "4/6",
      "6/3"
    ],
    "answer": "4/6",
    "explanation": "分子と分母を2倍すると4/6だよ。大きさは同じだね。"
  },
  {
    "id": "g4-round21-math-112",
    "grade": 4,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "5/4を帯分数で表すと？",
    "choices": [
      "1 4/5",
      "2 1/4",
      "4 1/5",
      "1 1/4"
    ],
    "answer": "1 1/4",
    "explanation": "5/4は4/4と1/4だよ。4/4が1だから、1 1/4だね。"
  },
  {
    "id": "g4-round21-math-113",
    "grade": 4,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "2 3/5を仮分数で表すと？",
    "choices": [
      "13/5",
      "5/5",
      "10/5",
      "23/5"
    ],
    "answer": "13/5",
    "explanation": "2は10/5だよ。10/5＋3/5＝13/5だね。"
  },
  {
    "id": "g4-round21-math-114",
    "grade": 4,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "6/8と同じ大きさの分数はどれ？",
    "choices": [
      "6/4",
      "3/4",
      "8/6",
      "1/2"
    ],
    "answer": "3/4",
    "explanation": "分子と分母を2で割ると3/4だよ。大きさは同じだね。"
  },
  {
    "id": "g4-round21-math-115",
    "grade": 4,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "7/3を帯分数で表すと？",
    "choices": [
      "1 2/3",
      "2 2/3",
      "2 1/3",
      "3 1/3"
    ],
    "answer": "2 1/3",
    "explanation": "7/3は6/3と1/3だよ。6/3が2だから、2 1/3だね。"
  },
  {
    "id": "g4-round21-math-116",
    "grade": 4,
    "subject": "算数",
    "cat": "分数",
    "type": "choice",
    "question": "1 2/7を仮分数で表すと？",
    "choices": [
      "3/7",
      "7/7",
      "12/7",
      "9/7"
    ],
    "answer": "9/7",
    "explanation": "1は7/7だよ。7/7＋2/7＝9/7だね。"
  },
  {
    "id": "g1-round21-math-117",
    "grade": 1,
    "subject": "算数",
    "cat": "おかね",
    "type": "choice",
    "question": "50えんだま1まい、10えんだま3まい。ぜんぶでなんえん？",
    "choices": [
      "70えん",
      "80えん",
      "90えん",
      "60えん"
    ],
    "answer": "80えん",
    "explanation": "10えんだま3まいで30えん。50＋30＝80で80えんだよ。",
    "hint": "10えんだまからかぞえよう。"
  },
  {
    "id": "g1-round21-math-118",
    "grade": 1,
    "subject": "算数",
    "cat": "おかね",
    "type": "choice",
    "question": "100えんで70えんのものをかうと、おつりは？",
    "choices": [
      "10えん",
      "40えん",
      "20えん",
      "30えん"
    ],
    "answer": "30えん",
    "explanation": "100－70＝30。おつりは30えんだよ。",
    "hint": "70から100までいくつかな。"
  },
  {
    "id": "g1-round21-math-119",
    "grade": 1,
    "subject": "算数",
    "cat": "おかね",
    "type": "choice",
    "question": "10えんだま6まいでは、ぜんぶでなんえん？",
    "choices": [
      "50えん",
      "16えん",
      "70えん",
      "60えん"
    ],
    "answer": "60えん",
    "explanation": "10えんが6こで60えんだよ。",
    "hint": "10、20、30とかぞえよう。"
  },
  {
    "id": "g1-round21-math-120",
    "grade": 1,
    "subject": "算数",
    "cat": "おかね",
    "type": "choice",
    "question": "85えんになるのはどれ？",
    "choices": [
      "50えんと10えん2まいと5えん",
      "10えん8まい",
      "50えんと10えん3まいと5えん",
      "50えんと10えん4まい"
    ],
    "answer": "50えんと10えん3まいと5えん",
    "explanation": "50＋10＋10＋10＋5＝85。85えんになるよ。",
    "hint": "50えんからのこりをかんがえよう。"
  },
  {
    "id": "g1-round21-math-121",
    "grade": 1,
    "subject": "算数",
    "cat": "おかね",
    "type": "choice",
    "question": "60えんのあめ、30えんのがむ。ぜんぶでなんえん？",
    "choices": [
      "90えん",
      "100えん",
      "30えん",
      "80えん"
    ],
    "answer": "90えん",
    "explanation": "60＋30＝90。ぜんぶで90えんだよ。",
    "hint": "じゅうのかたまりでかんがえよう。"
  },
  {
    "id": "g1-round21-math-122",
    "grade": 1,
    "subject": "算数",
    "cat": "おかね",
    "type": "choice",
    "question": "50えんで30えんのものをかうと、おつりは？",
    "choices": [
      "30えん",
      "20えん",
      "10えん",
      "80えん"
    ],
    "answer": "20えん",
    "explanation": "50－30＝20。おつりは20えんだよ。",
    "hint": "30から50までいくつかな。"
  },
  {
    "id": "g1-round21-math-123",
    "grade": 1,
    "subject": "算数",
    "cat": "なんばんめ",
    "type": "choice",
    "question": "まえから5ばんめのうしろに3にん。ぜんぶでなんにん？",
    "choices": [
      "8にん",
      "7にん",
      "5にん",
      "10にん"
    ],
    "answer": "8にん",
    "explanation": "5ばんめまでで5にん。5＋3＝8で8にんだよ。",
    "hint": "5ばんめまでをかぞえよう。"
  },
  {
    "id": "g1-round21-math-124",
    "grade": 1,
    "subject": "算数",
    "cat": "なんばんめ",
    "type": "choice",
    "question": "10にんのうち、まえから4ばんめのうしろはなんにん？",
    "choices": [
      "7にん",
      "4にん",
      "5にん",
      "6にん"
    ],
    "answer": "6にん",
    "explanation": "10－4＝6。うしろには6にんいるよ。",
    "hint": "ぜんぶから4にんをひこう。"
  },
  {
    "id": "g1-round21-math-125",
    "grade": 1,
    "subject": "算数",
    "cat": "なんばんめ",
    "type": "choice",
    "question": "ひだりから3ばんめと7ばんめのあいだはなんにん？",
    "choices": [
      "10にん",
      "2にん",
      "3にん",
      "4にん"
    ],
    "answer": "3にん",
    "explanation": "あいだは4ばんめ、5ばんめ、6ばんめの3にんだよ。",
    "hint": "あいだのばんごうをいってみよう。"
  },
  {
    "id": "g1-round21-math-126",
    "grade": 1,
    "subject": "算数",
    "cat": "なんばんめ",
    "type": "choice",
    "question": "まえから6ばんめのまえには、なんにんいる？",
    "choices": [
      "4にん",
      "5にん",
      "7にん",
      "6にん"
    ],
    "answer": "5にん",
    "explanation": "まえは1ばんめから5ばんめまでの5にんだよ。",
    "hint": "6ばんめのまえをかぞえよう。"
  },
  {
    "id": "g6-round21-math-127",
    "grade": 6,
    "subject": "算数",
    "cat": "文字と式",
    "type": "choice",
    "question": "x＋9で、xが7のときの値はいくつ？",
    "choices": [
      "2",
      "63",
      "16",
      "79"
    ],
    "answer": "16",
    "explanation": "xに7を入れると7＋9＝16だよ。"
  },
  {
    "id": "g6-round21-math-128",
    "grade": 6,
    "subject": "算数",
    "cat": "文字と式",
    "type": "choice",
    "question": "縦x cm、横8cmの長方形の面積を表す式は？",
    "choices": [
      "x＋8",
      "x÷8",
      "8÷x",
      "8x"
    ],
    "answer": "8x",
    "explanation": "面積はx×8だよ。文字と数の積は、数を先に書いて8xと表すね。"
  },
  {
    "id": "g6-round21-math-129",
    "grade": 6,
    "subject": "算数",
    "cat": "文字と式",
    "type": "choice",
    "question": "x÷4で、xが20のときの値はいくつ？",
    "choices": [
      "5",
      "16",
      "24",
      "80"
    ],
    "answer": "5",
    "explanation": "xに20を入れると20÷4＝5だよ。"
  },
  {
    "id": "g6-round21-math-130",
    "grade": 6,
    "subject": "算数",
    "cat": "文字と式",
    "type": "choice",
    "question": "100円でx円のものを買ったときのおつりを表す式は？",
    "choices": [
      "100＋x",
      "100－x",
      "x－100",
      "100×x"
    ],
    "answer": "100－x",
    "explanation": "おつりは、100円から品物の値段を引いたものだよ。100－xだね。"
  },
  {
    "id": "g6-round21-math-131",
    "grade": 6,
    "subject": "算数",
    "cat": "対称",
    "type": "choice",
    "question": "正三角形の対称の軸は何本ある？",
    "choices": [
      "1本",
      "2本",
      "3本",
      "6本"
    ],
    "answer": "3本",
    "explanation": "正三角形は、3つの頂点から向かい合う辺へ折ることができるよ。対称の軸は3本だね。"
  },
  {
    "id": "g6-round21-math-132",
    "grade": 6,
    "subject": "算数",
    "cat": "対称",
    "type": "choice",
    "question": "正方形の対称の軸は何本ある？",
    "choices": [
      "2本",
      "3本",
      "8本",
      "4本"
    ],
    "answer": "4本",
    "explanation": "正方形は、向かい合う辺の真ん中どうしと、対角線で折ることができるよ。対称の軸は4本だね。"
  },
  {
    "id": "g6-round21-math-133",
    "grade": 6,
    "subject": "算数",
    "cat": "対称",
    "type": "choice",
    "question": "円の対称の軸は何本ある？",
    "choices": [
      "限りなくたくさん",
      "1本",
      "2本",
      "4本"
    ],
    "answer": "限りなくたくさん",
    "explanation": "円は中心を通る直線なら、どこで折っても重なるよ。対称の軸は限りなくたくさんあるね。"
  },
  {
    "id": "g6-round21-math-134",
    "grade": 6,
    "subject": "算数",
    "cat": "対称",
    "type": "choice",
    "question": "点対称な図形はどれ？",
    "choices": [
      "正三角形",
      "平行四辺形",
      "等脚台形",
      "正五角形"
    ],
    "answer": "平行四辺形",
    "explanation": "平行四辺形は、中心のまわりに180度回すと、もとの形に重なるよ。"
  },
  {
    "id": "g6-round21-math-135",
    "grade": 6,
    "subject": "算数",
    "cat": "拡大図と縮図",
    "type": "choice",
    "question": "長さ6cmの辺を2倍に拡大すると、何cmになる？",
    "choices": [
      "3cm",
      "8cm",
      "12cm",
      "36cm"
    ],
    "answer": "12cm",
    "explanation": "6×2＝12だよ。12cmになるね。"
  },
  {
    "id": "g6-round21-math-136",
    "grade": 6,
    "subject": "算数",
    "cat": "拡大図と縮図",
    "type": "choice",
    "question": "縮尺1/1000の地図で、実際の200mは地図の上で何cm？",
    "choices": [
      "2cm",
      "200cm",
      "2000cm",
      "20cm"
    ],
    "answer": "20cm",
    "explanation": "200mは20000cmだよ。20000÷1000＝20で、20cmだね。"
  },
  {
    "id": "g6-round21-math-137",
    "grade": 6,
    "subject": "算数",
    "cat": "拡大図と縮図",
    "type": "choice",
    "question": "図形を拡大したとき、対応する角の大きさはどうなる？",
    "choices": [
      "変わらない",
      "大きくなる",
      "小さくなる",
      "2倍になる"
    ],
    "answer": "変わらない",
    "explanation": "拡大図は形が同じで、辺の長さだけが変わるよ。角の大きさは変わらないね。"
  },
  {
    "id": "g6-round21-math-138",
    "grade": 6,
    "subject": "算数",
    "cat": "拡大図と縮図",
    "type": "choice",
    "question": "縮尺1/50の縮図で10cmの長さは、実際には何m？",
    "choices": [
      "0.5m",
      "5m",
      "50m",
      "500m"
    ],
    "answer": "5m",
    "explanation": "10×50＝500で、実際は500cmだよ。500cmは5mだね。"
  }
];
const ROUND21_SUBJECT_KEYS = {"国語":"japanese","算数":"math","生活":"life","理科":"science","社会":"social","英語":"english","家庭":"home"};
ROUND21_QUESTIONS.forEach((q) => {
  const key = String(q.grade) + '-' + ROUND21_SUBJECT_KEYS[q.subject];
  if (!window.QUESTION_BANK_EXTRA[key]) window.QUESTION_BANK_EXTRA[key] = [];
  window.QUESTION_BANK_EXTRA[key].push(q);
});

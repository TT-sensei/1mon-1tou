// 小学5・6年生の算数の基礎基本を補う追加問題・第10弾
// 応用・発展は行わず、学年で学ぶ基本事項の確認に限定する。
window.QUESTION_BANK_EXTRA = window.QUESTION_BANK_EXTRA || {};
const ROUND10_QUESTIONS = [
{
"id": "g5-round10-math-001",
"grade": 5,
"subject": "算数",
"cat": "分数",
"type": "text",
"question": "分母がちがう分数の、分母をそろえることを何という？",
"answer": "通分",
"explanation": "分母がちがう分数は、分母をそろえる通分をしてから比べたり計算したりするよ。"
},
{
"id": "g5-round10-math-002",
"grade": 5,
"subject": "算数",
"cat": "分数",
"type": "text",
"question": "通分をするとき、そろえるのは分子と分母のどちら？",
"answer": "分母",
"explanation": "通分では、分母を同じ数にそろえるよ。"
},
{
"id": "g6-round10-math-003",
"grade": 6,
"subject": "算数",
"cat": "分数",
"type": "text",
"question": "通分をしたあと、分数の大きさは変わる？",
"answer": "変わらない",
"explanation": "通分をしても、分数の大きさは変わらないよ。"
},
{
"id": "g6-round10-math-004",
"grade": 6,
"subject": "算数",
"cat": "分数",
"type": "text",
"question": "1/3と1/6を通分するとき、分母をそろえる数はいくつ？",
"answer": "6",
"explanation": "1/3と1/6は、分母を6にそろえて通分できるよ。"
},
{
"id": "g5-round10-math-005",
"grade": 5,
"subject": "算数",
"cat": "分数",
"type": "text",
"question": "整数と分数を合わせた分数を何という？",
"answer": "帯分数",
"explanation": "1と2/3のように、整数と分数を合わせた分数を帯分数というよ。"
},
{
"id": "g5-round10-math-006",
"grade": 5,
"subject": "算数",
"cat": "分数",
"type": "text",
"question": "2 1/4は、整数と分数を合わせた分数で、何という分数？",
"answer": "帯分数",
"explanation": "2 1/4は、整数2と分数1/4を合わせた帯分数だよ。"
},
{
"id": "g6-round10-math-007",
"grade": 6,
"subject": "算数",
"cat": "分数",
"type": "text",
"question": "帯分数は、1より大きいか小さいか？",
"answer": "大きい",
"explanation": "帯分数は整数の部分があるので、1より大きいよ。"
},
{
"id": "g5-round10-math-008",
"grade": 5,
"subject": "算数",
"cat": "分数",
"type": "text",
"question": "分子が分母より大きい分数を何という？",
"answer": "仮分数",
"explanation": "分子が分母より大きい分数や、分子と分母が同じ分数を仮分数というよ。"
},
{
"id": "g5-round10-math-009",
"grade": 5,
"subject": "算数",
"cat": "分数",
"type": "text",
"question": "5/4のように、分子が分母より大きい分数は？",
"answer": "仮分数",
"explanation": "5/4は、分子が分母より大きい仮分数だよ。"
},
{
"id": "g6-round10-math-010",
"grade": 6,
"subject": "算数",
"cat": "分数",
"type": "text",
"question": "3/3は、仮分数か真分数か？",
"answer": "仮分数",
"explanation": "分子と分母が同じ分数も、仮分数の仲間だよ。"
},
{
"id": "g5-round10-math-011",
"grade": 5,
"subject": "算数",
"cat": "分数",
"type": "text",
"question": "分子が分母より小さい分数を何という？",
"answer": "真分数",
"explanation": "分子が分母より小さい分数を真分数というよ。"
},
{
"id": "g5-round10-math-012",
"grade": 5,
"subject": "算数",
"cat": "分数",
"type": "text",
"question": "真分数は、1より大きいか小さいか？",
"answer": "小さい",
"explanation": "真分数は、分子が分母より小さいので、1より小さいよ。"
},
{
"id": "g6-round10-math-013",
"grade": 6,
"subject": "算数",
"cat": "分数",
"type": "text",
"question": "7/7は、真分数といえる？",
"answer": "いえない",
"explanation": "7/7は分子と分母が同じなので、仮分数の仲間だよ。"
},
{
"id": "g5-round10-math-014",
"grade": 5,
"subject": "算数",
"cat": "分数",
"type": "text",
"question": "分数の分子と分母を同じ数で割って、小さくすることを何という？",
"answer": "約分",
"explanation": "分子と分母を同じ数で割って、分数を小さくすることを約分というよ。"
},
{
"id": "g5-round10-math-015",
"grade": 5,
"subject": "算数",
"cat": "分数",
"type": "text",
"question": "約分をしたあと、分数の大きさは変わる？",
"answer": "変わらない",
"explanation": "約分をしても、分数の大きさは変わらないよ。"
},
{
"id": "g6-round10-math-016",
"grade": 6,
"subject": "算数",
"cat": "分数",
"type": "text",
"question": "6/8を約分するとき、分子と分母を割る数はいくつ？",
"answer": "2",
"explanation": "6/8は、分子と分母を2で割って、3/4に約分できるよ。"
},
{
"id": "g5-round10-math-017",
"grade": 5,
"subject": "算数",
"cat": "割合",
"type": "text",
"question": "1あたりの量で大きさを比べる考え方を何という？",
"answer": "単位量当たりの大きさ",
"explanation": "1あたりの量で比べると、全体の数がちがうものでも大きさを比べられるよ。"
},
{
"id": "g5-round10-math-018",
"grade": 5,
"subject": "算数",
"cat": "割合",
"type": "text",
"question": "人口を面積でわって求める、1km²あたりの人口を何という？",
"answer": "人口密度",
"explanation": "人口密度は、1km²あたりの人口で、人口のこみぐあいを表すよ。"
},
{
"id": "g5-round10-math-019",
"grade": 5,
"subject": "算数",
"cat": "割合",
"type": "text",
"question": "人口密度を求める式は、人口÷何？",
"answer": "面積",
"explanation": "人口密度は、人口を面積でわって求めるよ。"
},
{
"id": "g5-round10-math-020",
"grade": 5,
"subject": "算数",
"cat": "割合",
"type": "text",
"question": "単位量当たりの大きさを求めるときに使う計算は？",
"answer": "わり算",
"explanation": "1あたりの量は、2つの量をわり算して求めるよ。"
},
{
"id": "g5-round10-math-021",
"grade": 5,
"subject": "算数",
"cat": "割合",
"type": "text",
"question": "部屋のこみぐあいを比べるとき、1㎡あたりの人数が少ないほど、こんでいるかすいているか？",
"answer": "すいている",
"explanation": "1㎡あたりの人数が少ないほど、ゆったりしていてすいているよ。"
},
{
"id": "g5-round10-math-022",
"grade": 5,
"subject": "算数",
"cat": "割合",
"type": "text",
"question": "単位量当たりの大きさで比べると、全体の数がちがうものでも比べることができる？",
"answer": "できる",
"explanation": "1あたりの量で比べると、全体の数がちがうものでも比べることができるよ。"
},
{
"id": "g5-round10-math-023",
"grade": 5,
"subject": "算数",
"cat": "割合",
"type": "text",
"question": "1割は、何％？",
"answer": "10％",
"explanation": "1割は、10％のことだよ。"
},
{
"id": "g5-round10-math-024",
"grade": 5,
"subject": "算数",
"cat": "割合",
"type": "text",
"question": "3割は、何％？",
"answer": "30％",
"explanation": "3割は、30％のことだよ。"
},
{
"id": "g5-round10-math-025",
"grade": 5,
"subject": "算数",
"cat": "割合",
"type": "text",
"question": "5分は、何％？",
"answer": "5％",
"explanation": "5分は、5％のことだよ。"
},
{
"id": "g5-round10-math-026",
"grade": 5,
"subject": "算数",
"cat": "割合",
"type": "text",
"question": "1割は、もとになる量の何分の1？",
"answer": "10分の1",
"explanation": "1割は、もとになる量を10等分した1つ分の大きさだよ。"
},
{
"id": "g5-round10-math-027",
"grade": 5,
"subject": "算数",
"cat": "割合",
"type": "text",
"question": "割合を、もとになる量を100として表したものを何という？",
"answer": "百分率",
"explanation": "百分率は、もとになる量を100として割合を表したものだよ。"
},
{
"id": "g5-round10-math-028",
"grade": 5,
"subject": "算数",
"cat": "割合",
"type": "text",
"question": "百分率で表すとき、割合の単位に使う記号は？",
"answer": "％",
"explanation": "百分率では、割合を％の記号で表すよ。"
},
{
"id": "g5-round10-math-029",
"grade": 5,
"subject": "算数",
"cat": "割合",
"type": "text",
"question": "もとになる量の半分は、何％？",
"answer": "50％",
"explanation": "もとになる量の半分は、50％だよ。"
},
{
"id": "g5-round10-math-030",
"grade": 5,
"subject": "算数",
"cat": "割合",
"type": "text",
"question": "100％は、もとになる量と同じ大きさか？",
"answer": "同じ",
"explanation": "100％は、もとになる量と同じ大きさのことだよ。"
},
{
"id": "g6-round10-math-031",
"grade": 6,
"subject": "算数",
"cat": "図形",
"type": "text",
"question": "円の面積を求める式は、半径×半径×何？",
"answer": "円周率",
"explanation": "円の面積は、半径×半径×円周率で求めるよ。"
},
{
"id": "g6-round10-math-032",
"grade": 6,
"subject": "算数",
"cat": "図形",
"type": "text",
"question": "円の面積を求めるとき、円周率はふつういくつとして計算する？",
"answer": "3.14",
"explanation": "円の面積を求めるとき、円周率はふつう3.14として計算するよ。"
},
{
"id": "g6-round10-math-033",
"grade": 6,
"subject": "算数",
"cat": "図形",
"type": "text",
"question": "円の面積の公式は、半径×何×円周率？",
"answer": "半径",
"explanation": "円の面積は、半径×半径×円周率で求めるよ。"
},
{
"id": "g5-round10-math-034",
"grade": 5,
"subject": "算数",
"cat": "図形",
"type": "text",
"question": "直方体の体積は、たて×横×何で求める？",
"answer": "高さ",
"explanation": "直方体の体積は、たて×横×高さで求めるよ。"
},
{
"id": "g6-round10-math-035",
"grade": 6,
"subject": "算数",
"cat": "図形",
"type": "text",
"question": "角柱や円柱の体積は、底面積×何で求める？",
"answer": "高さ",
"explanation": "角柱や円柱の体積は、底面積×高さで求めるよ。"
},
{
"id": "g6-round10-math-036",
"grade": 6,
"subject": "算数",
"cat": "図形",
"type": "text",
"question": "直方体の体積の式たて×横×高さで、たて×横の部分は何の面積？",
"answer": "底面積",
"explanation": "たて×横は、直方体の底面の面積だよ。"
},
{
"id": "g5-round10-math-037",
"grade": 5,
"subject": "算数",
"cat": "速さ",
"type": "text",
"question": "速さは、道のり÷何で求める？",
"answer": "時間",
"explanation": "速さは、道のり÷時間で求めるよ。"
},
{
"id": "g5-round10-math-038",
"grade": 5,
"subject": "算数",
"cat": "速さ",
"type": "text",
"question": "道のりは、速さ×何で求める？",
"answer": "時間",
"explanation": "道のりは、速さ×時間で求めるよ。"
},
{
"id": "g5-round10-math-039",
"grade": 5,
"subject": "算数",
"cat": "速さ",
"type": "text",
"question": "時間は、道のり÷何で求める？",
"answer": "速さ",
"explanation": "時間は、道のり÷速さで求めるよ。"
},
{
"id": "g5-round10-math-040",
"grade": 5,
"subject": "算数",
"cat": "図形",
"type": "text",
"question": "三角形の面積は、底辺×高さ÷何で求める？",
"answer": "2",
"explanation": "三角形の面積は、底辺×高さ÷2で求めるよ。"
},
{
"id": "g5-round10-math-042",
"grade": 5,
"subject": "算数",
"cat": "図形",
"type": "text",
"question": "平行四辺形の面積は、底辺×何で求める？",
"answer": "高さ",
"explanation": "平行四辺形の面積は、底辺×高さで求めるよ。"
},
{
"id": "g6-round10-math-045",
"grade": 6,
"subject": "算数",
"cat": "データ",
"type": "text",
"question": "5個のデータを小さい順に並べたとき、中央値は前から何番目？",
"answer": "3番目",
"explanation": "5個のデータの中央値は、小さい順に並べたときの3番目だよ。"
},
{
"id": "g6-round10-math-046",
"grade": 6,
"subject": "算数",
"cat": "データ",
"type": "text",
"question": "データが6個のとき、中央値は真ん中の2つの数の何？",
"answer": "平均",
"explanation": "データが偶数個のとき、中央値は真ん中の2つの数の平均だよ。"
},
{
"id": "g6-round10-math-047",
"grade": 6,
"subject": "算数",
"cat": "データ",
"type": "text",
"question": "データの中で、最も多く現れる値を何という？",
"answer": "最頻値",
"explanation": "データの中で、最も多く現れる値を最頻値というよ。"
},
{
"id": "g6-round10-math-048",
"grade": 6,
"subject": "算数",
"cat": "データ",
"type": "text",
"question": "7、8、8、9、8のうち、最頻値はいくつ？",
"answer": "8",
"explanation": "7、8、8、9、8の中で、最も多く現れる8が最頻値だよ。"
},
{
"id": "g6-round10-math-049",
"grade": 6,
"subject": "算数",
"cat": "データ",
"type": "text",
"question": "3、5、5、6、5のうち、最頻値はいくつ？",
"answer": "5",
"explanation": "3、5、5、6、5の中で、最も多く現れる5が最頻値だよ。"
},
{
"id": "g6-round10-math-050",
"grade": 6,
"subject": "算数",
"cat": "データ",
"type": "text",
"question": "データを区間に分けて、区間ごとの個数をまとめた表を何という？",
"answer": "度数分布表",
"explanation": "度数分布表は、データを区間に分けて、その個数をまとめた表だよ。"
},
{
"id": "g6-round10-math-051",
"grade": 6,
"subject": "算数",
"cat": "データ",
"type": "text",
"question": "度数分布表で、区間に入っているデータの個数を何という？",
"answer": "度数",
"explanation": "度数分布表では、区間に入っているデータの個数を度数というよ。"
},
{
"id": "g6-round10-math-052",
"grade": 6,
"subject": "算数",
"cat": "データ",
"type": "text",
"question": "データの特徴を1つの値で表したものを何という？",
"answer": "代表値",
"explanation": "平均値や中央値、最頻値のように、データの特徴を1つの値で表したものを代表値というよ。"
},
{
"id": "g6-round10-math-053",
"grade": 6,
"subject": "算数",
"cat": "データ",
"type": "text",
"question": "データに極端に大きい値があるとき、平均値はどうなりやすい？",
"answer": "大きくなる",
"explanation": "極端に大きい値があると、平均値は大きく引っ張られてしまうよ。"
},
{
"id": "g5-round10-math-054",
"grade": 5,
"subject": "算数",
"cat": "単位",
"type": "text",
"question": "1mLは、何cm³？",
"answer": "1cm³",
"explanation": "1mLは、1cm³と同じ大きさだよ。"
},
{
"id": "g5-round10-math-055",
"grade": 5,
"subject": "算数",
"cat": "単位",
"type": "text",
"question": "1cm³は、何mL？",
"answer": "1mL",
"explanation": "1cm³は、1mLと同じ大きさだよ。"
},
{
"id": "g5-round10-math-057",
"grade": 5,
"subject": "算数",
"cat": "単位",
"type": "text",
"question": "1Lは、何cm³？",
"answer": "1000cm³",
"explanation": "1Lは1000mLで、1mLは1cm³だから、1Lは1000cm³だよ。"
},

];
const ROUND10_SUBJECT_KEYS = {"国語":"japanese","算数":"math","生活":"life","理科":"science","社会":"social","英語":"english","家庭":"home"};
ROUND10_QUESTIONS.forEach((q) => {
const key = String(q.grade) + '-' + ROUND10_SUBJECT_KEYS[q.subject];
if (!window.QUESTION_BANK_EXTRA[key]) window.QUESTION_BANK_EXTRA[key] = [];
window.QUESTION_BANK_EXTRA[key].push(q);
});

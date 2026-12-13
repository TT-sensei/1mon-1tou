// 小学4〜6年生の理科の基礎基本を補う追加問題・第11弾
// 発展・先取りは行わず、学年で学ぶ基本事項の確認に限定する。
window.QUESTION_BANK_EXTRA = window.QUESTION_BANK_EXTRA || {};
const ROUND11_QUESTIONS = [
  {
    "id": "g4-round11-science-001",
    "grade": 4,
    "subject": "理科",
    "cat": "実験器具",
    "type": "text",
    "question": "温度計の目盛りを読むとき、液面のどこを読む？",
    "answer": "一番高いところ",
    "explanation": "温度計の目盛りは、液面の一番高いところで読むよ。"
  },
  {
    "id": "g4-round11-science-002",
    "grade": 4,
    "subject": "理科",
    "cat": "実験器具",
    "type": "text",
    "question": "水の温度を量るとき、温度計の先は容器の底につける？",
    "answer": "つけない",
    "explanation": "温度計の先が容器の底につくと、正しい温度が量れないよ。"
  },
  {
    "id": "g4-round11-science-003",
    "grade": 4,
    "subject": "理科",
    "cat": "実験器具",
    "type": "text",
    "question": "温度計の目盛りの単位は？",
    "answer": "℃",
    "explanation": "温度計の目盛りの単位は、℃（度）だよ。"
  },
  {
    "id": "g4-round11-science-004",
    "grade": 4,
    "subject": "理科",
    "cat": "水の変化",
    "type": "text",
    "question": "水が沸騰しているときの水の温度は、およそ何℃？",
    "answer": "100℃",
    "explanation": "水は、およそ100℃になると沸騰するよ。"
  },
  {
    "id": "g4-round11-science-005",
    "grade": 4,
    "subject": "理科",
    "cat": "水の変化",
    "type": "text",
    "question": "水が沸騰しているあいだ、水の温度は上がり続ける？",
    "answer": "上がらない",
    "explanation": "水が沸騰しているあいだ、温度は100℃くらいのままで、上がらないよ。"
  },
  {
    "id": "g4-round11-science-006",
    "grade": 4,
    "subject": "理科",
    "cat": "水の変化",
    "type": "text",
    "question": "やかんの口から出る白い湯気は、水蒸気が冷えてできた小さな何？",
    "answer": "水のつぶ",
    "explanation": "白い湯気は、水蒸気そのものではなく、冷えてできた小さな水のつぶだよ。"
  },
  {
    "id": "g4-round11-science-007",
    "grade": 4,
    "subject": "理科",
    "cat": "水の変化",
    "type": "text",
    "question": "水たまりの水は、熱しなくても少しずつ何に変わる？",
    "answer": "水蒸気",
    "explanation": "水は熱しなくても、水面から少しずつ蒸発して、水蒸気になるよ。"
  },
  {
    "id": "g4-round11-science-008",
    "grade": 4,
    "subject": "理科",
    "cat": "水の変化",
    "type": "text",
    "question": "水が沸騰しているときに出てくる泡の中身は？",
    "answer": "水蒸気",
    "explanation": "沸騰のときに水全体から出てくる泡は、水蒸気だよ。"
  },
  {
    "id": "g4-round11-science-009",
    "grade": 4,
    "subject": "理科",
    "cat": "電気",
    "type": "text",
    "question": "電気の通り道が一周つながっていないと、豆電球はどうなる？",
    "answer": "つかない",
    "explanation": "電気の通り道が一周つながっていないと、電気が流れず、豆電球はつかないよ。"
  },
  {
    "id": "g4-round11-science-010",
    "grade": 4,
    "subject": "理科",
    "cat": "電気",
    "type": "text",
    "question": "回路の途中のスイッチを切ると、電気はどうなる？",
    "answer": "流れない",
    "explanation": "スイッチを切ると、電気の通り道が切れて、電気が流れなくなるよ。"
  },
  {
    "id": "g4-round11-science-011",
    "grade": 4,
    "subject": "理科",
    "cat": "電気",
    "type": "text",
    "question": "かわいた木は、電気を通す？",
    "answer": "通さない",
    "explanation": "かわいた木は、電気を通さないよ。"
  },
  {
    "id": "g4-round11-science-012",
    "grade": 4,
    "subject": "理科",
    "cat": "月と星",
    "type": "text",
    "question": "太陽が沈む方角は？",
    "answer": "西",
    "explanation": "太陽は東からのぼり、西へ沈むよ。"
  },
  {
    "id": "g4-round11-science-013",
    "grade": 4,
    "subject": "理科",
    "cat": "月と星",
    "type": "text",
    "question": "月が見える位置が毎日少しずつずれるのは、月が何のまわりを回っているから？",
    "answer": "地球",
    "explanation": "月は地球のまわりを回っているので、見える位置が毎日少しずつずれるよ。"
  },
  {
    "id": "g4-round11-science-014",
    "grade": 4,
    "subject": "理科",
    "cat": "月と星",
    "type": "text",
    "question": "北極星は、夜空のどの方角に見える？",
    "answer": "北",
    "explanation": "北極星は、北の空に見える星だよ。"
  },
  {
    "id": "g4-round11-science-015",
    "grade": 4,
    "subject": "理科",
    "cat": "月と星",
    "type": "text",
    "question": "北極星は、一晩のあいだに大きく動く？",
    "answer": "動かない",
    "explanation": "北極星は、北の空でほとんど動かずに見えるよ。"
  },
  {
    "id": "g4-round11-science-016",
    "grade": 4,
    "subject": "理科",
    "cat": "月と星",
    "type": "text",
    "question": "月が満ち欠けをくり返すのは、およそどれくらいの期間ごと？",
    "answer": "約1か月",
    "explanation": "月の満ち欠けは、およそ1か月でくり返すよ。"
  },
  {
    "id": "g5-round11-science-017",
    "grade": 5,
    "subject": "理科",
    "cat": "実験器具",
    "type": "text",
    "question": "液体の体積を正確に量るのに使う器具は？",
    "answer": "メスシリンダー",
    "explanation": "液体の体積を正確に量るときは、メスシリンダーを使うよ。"
  },
  {
    "id": "g5-round11-science-018",
    "grade": 5,
    "subject": "理科",
    "cat": "実験器具",
    "type": "text",
    "question": "メスシリンダーの目盛りを読むとき、目の位置はどこにする？",
    "answer": "液面と同じ高さ",
    "explanation": "目盛りを読むときは、目を液面と同じ高さにして、正面から見るよ。"
  },
  {
    "id": "g5-round11-science-019",
    "grade": 5,
    "subject": "理科",
    "cat": "実験器具",
    "type": "text",
    "question": "メスシリンダーで液体の体積を量るとき、メスシリンダーを置く場所は？",
    "answer": "水平な台の上",
    "explanation": "メスシリンダーは、水平な台の上に置いて使うよ。"
  },
  {
    "id": "g5-round11-science-020",
    "grade": 5,
    "subject": "理科",
    "cat": "実験器具",
    "type": "text",
    "question": "メスシリンダーの目盛りの単位は？",
    "answer": "mL",
    "explanation": "メスシリンダーの目盛りの単位は、mLだよ。"
  },
  {
    "id": "g5-round11-science-021",
    "grade": 5,
    "subject": "理科",
    "cat": "実験器具",
    "type": "text",
    "question": "液体を入れたり、温めたりするのに使う器具は？",
    "answer": "ビーカー",
    "explanation": "液体を入れたり温めたりするときは、ビーカーを使うよ。"
  },
  {
    "id": "g5-round11-science-022",
    "grade": 5,
    "subject": "理科",
    "cat": "実験器具",
    "type": "text",
    "question": "ビーカーの目盛りで量った体積は、メスシリンダーで量った体積より正確？",
    "answer": "正確ではない",
    "explanation": "ビーカーの目盛りはおよその体積を量るためのもので、メスシリンダーほど正確ではないよ。"
  },
  {
    "id": "g5-round11-science-023",
    "grade": 5,
    "subject": "理科",
    "cat": "実験器具",
    "type": "text",
    "question": "ビーカーに入れた水を温めるとき、ビーカーの下にしくものは？",
    "answer": "金網",
    "explanation": "ビーカーを温めるときは、金網の上に置いて温めるよ。"
  },
  {
    "id": "g5-round11-science-024",
    "grade": 5,
    "subject": "理科",
    "cat": "実験器具",
    "type": "text",
    "question": "ビーカーの中の液体をかき混ぜるときに使う、細長いガラスの棒は？",
    "answer": "ガラス棒",
    "explanation": "ビーカーの中の液体をかき混ぜるときは、ガラス棒を使うよ。"
  },
  {
    "id": "g5-round11-science-025",
    "grade": 5,
    "subject": "理科",
    "cat": "もののとけ方",
    "type": "text",
    "question": "水にとける量の限度は、水の温度が変わるとどうなることがある？",
    "answer": "変わる",
    "explanation": "とける量の限度は、温度が変わると変わることがあるよ。物質によって変わり方はちがうよ。"
  },
  {
    "id": "g5-round11-science-026",
    "grade": 5,
    "subject": "理科",
    "cat": "もののとけ方",
    "type": "text",
    "question": "ミョウバンは、水の温度を上げると、とける量はどうなる？",
    "answer": "大きく増える",
    "explanation": "ミョウバンは、水の温度を上げると、とける量が大きく増えるよ。"
  },
  {
    "id": "g5-round11-science-027",
    "grade": 5,
    "subject": "理科",
    "cat": "もののとけ方",
    "type": "text",
    "question": "同じ量の水に、食塩とミョウバンをとかすとき、とける量は同じ？",
    "answer": "ちがう",
    "explanation": "とける量は、物質によってちがうよ。"
  },
  {
    "id": "g5-round11-science-028",
    "grade": 5,
    "subject": "理科",
    "cat": "もののとけ方",
    "type": "text",
    "question": "とけ残った食塩がある水に、さらに水を加えると、とけ残った食塩はどうなる？",
    "answer": "とける",
    "explanation": "水を増やすと、とける量も増えるので、とけ残った食塩がとけるよ。"
  },
  {
    "id": "g5-round11-science-029",
    "grade": 5,
    "subject": "理科",
    "cat": "もののとけ方",
    "type": "text",
    "question": "食塩を水にたくさん入れると、とけ残ることがあるのはなぜ？",
    "answer": "とける量に限度があるから",
    "explanation": "食塩が水にとける量には限度があるので、入れすぎるととけ残るよ。"
  },
  {
    "id": "g5-round11-science-030",
    "grade": 5,
    "subject": "理科",
    "cat": "もののとけ方",
    "type": "text",
    "question": "食塩のとける量を比べるとき、水の量をそろえるのはなぜ？",
    "answer": "条件をそろえて正しく比べるため",
    "explanation": "水の量がちがうと正しく比べられないので、条件をそろえるよ。"
  },
  {
    "id": "g5-round11-science-031",
    "grade": 5,
    "subject": "理科",
    "cat": "もののとけ方",
    "type": "text",
    "question": "食塩をとかした水をなめると、どんな味がする？",
    "answer": "しょっぱい",
    "explanation": "食塩は見えなくなっても水の中に残っているので、しょっぱい味がするよ。"
  },
  {
    "id": "g5-round11-science-032",
    "grade": 5,
    "subject": "理科",
    "cat": "もののとけ方",
    "type": "text",
    "question": "食塩水をろ紙でろ過すると、食塩はどうなる？",
    "answer": "取り出せない",
    "explanation": "水にとけた食塩はろ紙を通りぬけるので、ろ過では取り出せないよ。"
  },
  {
    "id": "g5-round11-science-033",
    "grade": 5,
    "subject": "理科",
    "cat": "植物の成長",
    "type": "text",
    "question": "花が受粉しないと、種子はできる？",
    "answer": "できない",
    "explanation": "種子ができるためには、受粉が必要だよ。"
  },
  {
    "id": "g5-round11-science-034",
    "grade": 5,
    "subject": "理科",
    "cat": "植物の成長",
    "type": "text",
    "question": "花粉がつく、めしべの先の部分を何という？",
    "answer": "柱頭",
    "explanation": "めしべの先は柱頭といい、花粉はここにつくよ。"
  },
  {
    "id": "g5-round11-science-035",
    "grade": 5,
    "subject": "理科",
    "cat": "植物の成長",
    "type": "text",
    "question": "花粉がつくられる、おしべの先のふくらんだ部分を何という？",
    "answer": "やく",
    "explanation": "おしべの先のふくらんだ部分はやくといい、ここで花粉がつくられるよ。"
  },
  {
    "id": "g5-round11-science-036",
    "grade": 5,
    "subject": "理科",
    "cat": "植物の成長",
    "type": "text",
    "question": "花がさくのは、何のため？",
    "answer": "種子をつくるため",
    "explanation": "花は、受粉して種子をつくるためにさくよ。"
  },
  {
    "id": "g5-round11-science-037",
    "grade": 5,
    "subject": "理科",
    "cat": "植物の成長",
    "type": "text",
    "question": "受粉のあと、花粉からのびてめしべの中に入っていくものを何という？",
    "answer": "花粉管",
    "explanation": "受粉のあと、花粉から花粉管がのびて、めしべの中に入っていくよ。"
  },
  {
    "id": "g6-round11-science-038",
    "grade": 6,
    "subject": "理科",
    "cat": "実験器具",
    "type": "text",
    "question": "少量の液体を入れて、温めたり反応を調べたりする細長い器具は？",
    "answer": "試験管",
    "explanation": "少量の液体を入れて温めたり反応を調べたりするときは、試験管を使うよ。"
  },
  {
    "id": "g6-round11-science-039",
    "grade": 6,
    "subject": "理科",
    "cat": "実験器具",
    "type": "choice",
    "question": "試験管を温めるとき、試験管の口をどちらに向ける？",
    "choices": [
      "人のいない方",
      "人のいる方",
      "自分の方",
      "下の方"
    ],
    "answer": "人のいない方",
    "explanation": "液体がとび出すことがあるので、口は人のいない方に向けるよ。"
  },
  {
    "id": "g6-round11-science-040",
    "grade": 6,
    "subject": "理科",
    "cat": "実験器具",
    "type": "text",
    "question": "試験管を温めるとき、試験管を持つものは？",
    "answer": "試験管ばさみ",
    "explanation": "熱い試験管は、試験管ばさみではさんで持つよ。"
  },
  {
    "id": "g6-round11-science-041",
    "grade": 6,
    "subject": "理科",
    "cat": "実験器具",
    "type": "text",
    "question": "試験管を立てておくときに使うものは？",
    "answer": "試験管立て",
    "explanation": "試験管は、試験管立てに立てておくよ。"
  },
  {
    "id": "g6-round11-science-042",
    "grade": 6,
    "subject": "理科",
    "cat": "実験器具",
    "type": "text",
    "question": "とても小さいものを大きくして見る器具は？",
    "answer": "顕微鏡",
    "explanation": "目に見えないほど小さいものも、顕微鏡で大きくして見ることができるよ。"
  },
  {
    "id": "g6-round11-science-043",
    "grade": 6,
    "subject": "理科",
    "cat": "実験器具",
    "type": "text",
    "question": "水の中の小さな生き物を観察するときに使う器具は？",
    "answer": "顕微鏡",
    "explanation": "水の中の小さな生き物を観察するときは、顕微鏡を使うよ。"
  },
  {
    "id": "g6-round11-science-044",
    "grade": 6,
    "subject": "理科",
    "cat": "実験器具",
    "type": "text",
    "question": "植物の葉の表面にある小さな穴（気孔）を観察するときに使う器具は？",
    "answer": "顕微鏡",
    "explanation": "葉の表面の気孔のような小さなつくりは、顕微鏡で観察するよ。"
  },
  {
    "id": "g6-round11-science-045",
    "grade": 6,
    "subject": "理科",
    "cat": "大地のつくり",
    "type": "text",
    "question": "昔の生き物の体や足あとなどが、石のようになったものを何という？",
    "answer": "化石",
    "explanation": "昔の生き物の体や足あとなどが石のようになったものを、化石というよ。"
  },
  {
    "id": "g6-round11-science-046",
    "grade": 6,
    "subject": "理科",
    "cat": "大地のつくり",
    "type": "text",
    "question": "地層は、どんなところで見られることが多い？",
    "answer": "がけ",
    "explanation": "地層は、がけや川の岸などで見られることが多いよ。"
  },
  {
    "id": "g6-round11-science-047",
    "grade": 6,
    "subject": "理科",
    "cat": "大地のつくり",
    "type": "text",
    "question": "地層が曲がったり、ずれたりしていることがあるのはなぜ？",
    "answer": "大地に大きな力が加わったから",
    "explanation": "地層ができたあと、大地に大きな力が加わると、地層が曲がったりずれたりするよ。"
  },
  {
    "id": "g6-round11-science-048",
    "grade": 6,
    "subject": "理科",
    "cat": "大地のつくり",
    "type": "text",
    "question": "地層ができるまでには、どれくらいの時間がかかる？",
    "answer": "とても長い時間",
    "explanation": "地層ができるまでには、とても長い時間がかかるよ。"
  },
  {
    "id": "g6-round11-science-049",
    "grade": 6,
    "subject": "理科",
    "cat": "大地のつくり",
    "type": "text",
    "question": "地層の中の大きなれきは、川の流れでどこから運ばれてきたもの？",
    "answer": "上流",
    "explanation": "地層の中のれきは、川の流れで上流から運ばれてきたものだよ。"
  },
  {
    "id": "g6-round11-science-050",
    "grade": 6,
    "subject": "理科",
    "cat": "実験器具",
    "type": "text",
    "question": "顕微鏡で観察するとき、はじめに使うのは倍率の低い方と高い方のどちら？",
    "answer": "低い方",
    "explanation": "顕微鏡は、はじめに倍率の低い方で全体を見てから、倍率を上げていくよ。"
  }
];
const ROUND11_SUBJECT_KEYS = {"国語":"japanese","算数":"math","生活":"life","理科":"science","社会":"social","英語":"english","家庭":"home"};
ROUND11_QUESTIONS.forEach((q) => {
  const key = String(q.grade) + '-' + ROUND11_SUBJECT_KEYS[q.subject];
  if (!window.QUESTION_BANK_EXTRA[key]) window.QUESTION_BANK_EXTRA[key] = [];
  window.QUESTION_BANK_EXTRA[key].push(q);
});

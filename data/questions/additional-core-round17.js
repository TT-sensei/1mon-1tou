// 小学3〜6年生の理科の基礎基本を補う追加問題・第17弾
// 応用・発展は行わず、学年で学ぶ基本事項の確認に限定する。
window.QUESTION_BANK_EXTRA = window.QUESTION_BANK_EXTRA || {};
const ROUND17_QUESTIONS = [
  {
    "id": "g5-round17-science-001",
    "grade": 5,
    "subject": "理科",
    "cat": "もののとけ方",
    "type": "text",
    "question": "水を冷やすと、とかした物が結晶になって出てくることを何という？",
    "answer": "再結晶",
    "explanation": "水を冷やすと、とけていた物が結晶になって出てくることを、再結晶というよ。"
  },
  {
    "id": "g5-round17-science-002",
    "grade": 5,
    "subject": "理科",
    "cat": "もののとけ方",
    "type": "text",
    "question": "とかした水を冷やすと、食塩より結晶になりやすいのは？",
    "answer": "ミョウバン",
    "explanation": "ミョウバンは、水を冷やすと結晶になって出てきやすいよ。"
  },
  {
    "id": "g5-round17-science-003",
    "grade": 5,
    "subject": "理科",
    "cat": "もののとけ方",
    "type": "text",
    "question": "水にとけない物を、水から取り出す方法は？",
    "answer": "ろ過",
    "explanation": "水にとけない物を取り出す方法を、ろ過というよ。"
  },
  {
    "id": "g5-round17-science-004",
    "grade": 5,
    "subject": "理科",
    "cat": "もののとけ方",
    "type": "text",
    "question": "ろ過をするとき、ろ紙に残るのはどんな物？",
    "answer": "水にとけない物",
    "explanation": "ろ過をすると、ろ紙には水にとけない物が残るよ。"
  },
  {
    "id": "g6-round17-science-006",
    "grade": 6,
    "subject": "理科",
    "cat": "大地のつくり",
    "type": "text",
    "question": "火山の噴火でふき出して、遠くまでとんで積もる細かい灰は？",
    "answer": "火山灰",
    "explanation": "火山の噴火で出る細かい灰を、火山灰というよ。風で遠くまでとんで積もるよ。"
  },
  {
    "id": "g6-round17-science-007",
    "grade": 6,
    "subject": "理科",
    "cat": "大地のつくり",
    "type": "text",
    "question": "大きな地震のあと、土地の高さが変わることがある？",
    "answer": "ある",
    "explanation": "大きな地震のあと、土地がもり上がったり沈んだりして、高さが変わることがあるよ。"
  },
  {
    "id": "g4-round17-science-008",
    "grade": 4,
    "subject": "理科",
    "cat": "電気",
    "type": "text",
    "question": "豆電球2つを並列につなぐと、1つのときと比べて明るさはどうなる？",
    "answer": "変わらない",
    "explanation": "豆電球を並列につなぐと、1つのときと同じ明るさになるよ。"
  },
  {
    "id": "g4-round17-science-009",
    "grade": 4,
    "subject": "理科",
    "cat": "電気",
    "type": "text",
    "question": "モーター2つを並列につなぐと、1つのときと比べて速さはどうなる？",
    "answer": "変わらない",
    "explanation": "モーターを並列につなぐと、1つのときと同じ速さで回るよ。"
  },
  {
    "id": "g4-round17-science-010",
    "grade": 4,
    "subject": "理科",
    "cat": "電気",
    "type": "text",
    "question": "豆電球2つを並列につないだ回路で、1つの豆電球をはずしても、もう1つの豆電球はどうなる？",
    "answer": "ついたまま",
    "explanation": "並列つなぎでは、1つの豆電球をはずしても、もう1つはついたままになるよ。"
  },
  {
    "id": "g6-round17-science-011",
    "grade": 6,
    "subject": "理科",
    "cat": "月と星",
    "type": "text",
    "question": "三日月は、夕方ごろにどの方角の空に見えやすい？",
    "answer": "西",
    "explanation": "三日月は、夕方ごろに西の空に見えやすいよ。"
  },
  {
    "id": "g6-round17-science-012",
    "grade": 6,
    "subject": "理科",
    "cat": "月と星",
    "type": "text",
    "question": "新月のとき、月は空にどう見える？",
    "answer": "見えない",
    "explanation": "新月のとき、月はほとんど見えないよ。"
  },
  {
    "id": "g4-round17-science-013",
    "grade": 4,
    "subject": "理科",
    "cat": "月と星",
    "type": "text",
    "question": "北の空の星は、一晩のあいだにどのように動いて見える？",
    "answer": "北極星を中心に回るように動く",
    "explanation": "北の空の星は、北極星を中心に回るように動いて見えるよ。"
  },
  {
    "id": "g4-round17-science-014",
    "grade": 4,
    "subject": "理科",
    "cat": "月と星",
    "type": "text",
    "question": "星のならび方（星座の形）は、星が動いても変わる？",
    "answer": "変わらない",
    "explanation": "星が動いても、星のならび方は変わらないよ。"
  },
  {
    "id": "g6-round17-science-015",
    "grade": 6,
    "subject": "理科",
    "cat": "植物の成長",
    "type": "text",
    "question": "花のめしべのもとにある、種子になる部分は？",
    "answer": "胚珠",
    "explanation": "めしべのもとにある胚珠が、種子になるよ。"
  },
  {
    "id": "g5-round17-science-016",
    "grade": 5,
    "subject": "理科",
    "cat": "植物の成長",
    "type": "text",
    "question": "根の先の細かい毛で、水を吸う部分は？",
    "answer": "根毛",
    "explanation": "根の先にある細かい毛を、根毛というよ。根毛から水を吸うよ。"
  },
  {
    "id": "g6-round17-science-017",
    "grade": 6,
    "subject": "理科",
    "cat": "植物の成長",
    "type": "text",
    "question": "植物が根から吸った水は、茎の中を通ってどこへ運ばれる？",
    "answer": "葉",
    "explanation": "根から吸った水は、茎の中を通って葉まで運ばれるよ。"
  },
  {
    "id": "g6-round17-science-018",
    "grade": 6,
    "subject": "理科",
    "cat": "植物の成長",
    "type": "text",
    "question": "インゲンマメの種子をおおっている、かたい皮を何という？",
    "answer": "種皮",
    "explanation": "種子をおおっているかたい皮を、種皮というよ。"
  },
  {
    "id": "g6-round17-science-019",
    "grade": 6,
    "subject": "理科",
    "cat": "人の体",
    "type": "text",
    "question": "人の背骨は、どんなふうにできている？",
    "answer": "小さな骨がたくさんつながっている",
    "explanation": "人の背骨は、小さな骨がたくさんつながってできているよ。"
  },
  {
    "id": "g6-round17-science-020",
    "grade": 6,
    "subject": "理科",
    "cat": "人の体",
    "type": "text",
    "question": "筋肉がちぢむと、つながっている骨はどうなる？",
    "answer": "引っぱられて動く",
    "explanation": "筋肉がちぢむと、つながっている骨が引っぱられて動くよ。"
  },
  {
    "id": "g4-round17-science-021",
    "grade": 4,
    "subject": "理科",
    "cat": "水の変化",
    "type": "text",
    "question": "水蒸気が冷えて水のつぶになるとき、物の表面につく場合を何という？",
    "answer": "結露",
    "explanation": "水蒸気が冷えて、物の表面に水のつぶがつくことを、結露というよ。"
  },
  {
    "id": "g4-round17-science-022",
    "grade": 4,
    "subject": "理科",
    "cat": "水の変化",
    "type": "text",
    "question": "氷・水・水蒸気のすがたを、それぞれ何という？",
    "answer": "固体・液体・気体",
    "explanation": "氷は固体、水は液体、水蒸気は気体というすがただよ。"
  },
  {
    "id": "g3-round17-science-023",
    "grade": 3,
    "subject": "理科",
    "cat": "重さ",
    "type": "text",
    "question": "同じ体積の鉄と木では、どちらが重い？",
    "answer": "鉄",
    "explanation": "同じ体積の鉄と木では、鉄のほうが重いよ。"
  },
  {
    "id": "g3-round17-science-024",
    "grade": 3,
    "subject": "理科",
    "cat": "重さ",
    "type": "text",
    "question": "同じ体積でも、物の種類によって重さはちがう？",
    "answer": "ちがう",
    "explanation": "同じ体積でも、物の種類によって重さはちがうよ。"
  },
  {
    "id": "g3-round17-science-025",
    "grade": 3,
    "subject": "理科",
    "cat": "重さ",
    "type": "text",
    "question": "同じ物で、体積が大きいものほど重さはどうなる？",
    "answer": "重くなる",
    "explanation": "同じ物では、体積が大きいものほど重くなるよ。"
  },
  {
    "id": "g3-round17-science-026",
    "grade": 3,
    "subject": "理科",
    "cat": "重さ",
    "type": "text",
    "question": "同じ鉄のかたまりで、体積が2倍になると重さはどうなる？",
    "answer": "2倍になる",
    "explanation": "同じ物では、体積が2倍になると重さも2倍になるよ。"
  }
];
const ROUND17_SUBJECT_KEYS = {"国語":"japanese","算数":"math","生活":"life","理科":"science","社会":"social","英語":"english","家庭":"home"};
ROUND17_QUESTIONS.forEach((q) => {
  const key = String(q.grade) + '-' + ROUND17_SUBJECT_KEYS[q.subject];
  if (!window.QUESTION_BANK_EXTRA[key]) window.QUESTION_BANK_EXTRA[key] = [];
  window.QUESTION_BANK_EXTRA[key].push(q);
});

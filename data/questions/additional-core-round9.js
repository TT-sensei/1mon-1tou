// 1年生の漢字の不足分と、国語の基礎基本を補う追加問題・第9弾
// 重複チェックで除外した15問（1年漢字の読み14問＋一石二鳥1問）は含まない。idの連番は振り直していない。
// 応用・発展は行わず、学年で学ぶ基本事項の確認に限定する。
window.QUESTION_BANK_EXTRA = window.QUESTION_BANK_EXTRA || {};
const ROUND9_QUESTIONS = [
  {
    "id": "g1-round9-japanese-002",
    "grade": 1,
    "subject": "国語",
    "cat": "漢字",
    "type": "text",
    "question": "『あめ』の漢字は？",
    "answer": "雨",
    "explanation": "『あめ』は『雨』と書くよ。空からふってくる水の漢字だよ。"
  },
  {
    "id": "g1-round9-japanese-004",
    "grade": 1,
    "subject": "国語",
    "cat": "漢字",
    "type": "text",
    "question": "『ひがもえる』の『ひ』の漢字は？",
    "answer": "火",
    "explanation": "もえる『ひ』は『火』と書くよ。熱くて明るいものだよ。"
  },
  {
    "id": "g1-round9-japanese-006",
    "grade": 1,
    "subject": "国語",
    "cat": "漢字",
    "type": "text",
    "question": "『つき』の漢字は？",
    "answer": "月",
    "explanation": "『つき』は『月』と書くよ。夜空に光るものの漢字だよ。"
  },
  {
    "id": "g1-round9-japanese-008",
    "grade": 1,
    "subject": "国語",
    "cat": "漢字",
    "type": "text",
    "question": "『くち』の漢字は？",
    "answer": "口",
    "explanation": "『くち』は『口』と書くよ。ものを食べたり話したりするところの漢字だよ。"
  },
  {
    "id": "g1-round9-japanese-010",
    "grade": 1,
    "subject": "国語",
    "cat": "漢字",
    "type": "text",
    "question": "『やま』の漢字は？",
    "answer": "山",
    "explanation": "『やま』は『山』と書くよ。高くもり上がった土地の漢字だよ。"
  },
  {
    "id": "g1-round9-japanese-012",
    "grade": 1,
    "subject": "国語",
    "cat": "漢字",
    "type": "text",
    "question": "『みみ』の漢字は？",
    "answer": "耳",
    "explanation": "『みみ』は『耳』と書くよ。音を聞くところの漢字だよ。"
  },
  {
    "id": "g1-round9-japanese-014",
    "grade": 1,
    "subject": "国語",
    "cat": "漢字",
    "type": "text",
    "question": "『て』の漢字は？",
    "answer": "手",
    "explanation": "『て』は『手』と書くよ。ものをつかんだり持ったりするところの漢字だよ。"
  },
  {
    "id": "g1-round9-japanese-016",
    "grade": 1,
    "subject": "国語",
    "cat": "漢字",
    "type": "text",
    "question": "『ひと』の漢字は？",
    "answer": "人",
    "explanation": "『ひと』は『人』と書くよ。にんげんの漢字だよ。"
  },
  {
    "id": "g1-round9-japanese-018",
    "grade": 1,
    "subject": "国語",
    "cat": "漢字",
    "type": "text",
    "question": "『みず』の漢字は？",
    "answer": "水",
    "explanation": "『みず』は『水』と書くよ。飲んだり洗ったりするものの漢字だよ。"
  },
  {
    "id": "g1-round9-japanese-020",
    "grade": 1,
    "subject": "国語",
    "cat": "漢字",
    "type": "text",
    "question": "『かわ』の漢字は？",
    "answer": "川",
    "explanation": "『かわ』は『川』と書くよ。水が流れている場所の漢字だよ。"
  },
  {
    "id": "g1-round9-japanese-022",
    "grade": 1,
    "subject": "国語",
    "cat": "漢字",
    "type": "text",
    "question": "『ひがのぼる』の『ひ』の漢字は？",
    "answer": "日",
    "explanation": "のぼる『ひ』は『日』と書くよ。太陽や昼の時間の漢字だよ。"
  },
  {
    "id": "g1-round9-japanese-024",
    "grade": 1,
    "subject": "国語",
    "cat": "漢字",
    "type": "text",
    "question": "『とし』の漢字は？",
    "answer": "年",
    "explanation": "『とし』は『年』と書くよ。一年の長さを表す漢字だよ。"
  },
  {
    "id": "g1-round9-japanese-026",
    "grade": 1,
    "subject": "国語",
    "cat": "漢字",
    "type": "text",
    "question": "『き』の漢字は？",
    "answer": "木",
    "explanation": "『き』は『木』と書くよ。枝や葉のある植物の漢字だよ。"
  },
  {
    "id": "g1-round9-japanese-028",
    "grade": 1,
    "subject": "国語",
    "cat": "漢字",
    "type": "text",
    "question": "『め』の漢字は？",
    "answer": "目",
    "explanation": "『め』は『目』と書くよ。ものを見るところの漢字だよ。"
  },
  {
    "id": "g6-round9-japanese-030",
    "grade": 6,
    "subject": "国語",
    "cat": "四字熟語",
    "type": "text",
    "question": "『一期一会』は、どんな意味？",
    "answer": "一生に一度の出会いを大切にすること",
    "explanation": "『一期一会』は、一生に一度の出会いを大切にすることだよ。"
  },
  {
    "id": "g5-round9-japanese-031",
    "grade": 5,
    "subject": "国語",
    "cat": "四字熟語",
    "type": "text",
    "question": "『十人十色』は、どんな意味？",
    "answer": "人によって、考えや好みがちがうこと",
    "explanation": "『十人十色』は、十人いれば十通りの考えや好みがあるということだよ。"
  },
  {
    "id": "g6-round9-japanese-032",
    "grade": 6,
    "subject": "国語",
    "cat": "四字熟語",
    "type": "text",
    "question": "『四面楚歌』は、どんな意味？",
    "answer": "まわりがみんな敵で、助けがないこと",
    "explanation": "『四面楚歌』は、四方を敵に囲まれて、助けてくれる人がいないことだよ。"
  },
  {
    "id": "g5-round9-japanese-033",
    "grade": 5,
    "subject": "国語",
    "cat": "四字熟語",
    "type": "text",
    "question": "『百発百中』は、どんな意味？",
    "answer": "うつたびに、必ず当たること",
    "explanation": "『百発百中』は、百回うてば百回当たるほど、必ず当たることだよ。"
  },
  {
    "id": "g6-round9-japanese-034",
    "grade": 6,
    "subject": "国語",
    "cat": "四字熟語",
    "type": "text",
    "question": "『温故知新』は、どんな意味？",
    "answer": "昔のことを学んで、新しいことを知ること",
    "explanation": "『温故知新』は、昔のことをよく学ぶと、新しいことが分かるようになることだよ。"
  },
  {
    "id": "g5-round9-japanese-035",
    "grade": 5,
    "subject": "国語",
    "cat": "四字熟語",
    "type": "text",
    "question": "『自業自得』は、どんな意味？",
    "answer": "自分のしたことの結果を、自分で受けること",
    "explanation": "『自業自得』は、自分の行いの結果は、自分ではね返ってくるということだよ。"
  },
  {
    "id": "g6-round9-japanese-036",
    "grade": 6,
    "subject": "国語",
    "cat": "四字熟語",
    "type": "text",
    "question": "『七転八起』は、どんな意味？",
    "answer": "何度失敗しても、また立ち上がること",
    "explanation": "『七転八起』は、七回転んでも八回起き上がるように、何度失敗してもあきらめないことだよ。"
  },
  {
    "id": "g5-round9-japanese-037",
    "grade": 5,
    "subject": "国語",
    "cat": "修飾語",
    "type": "text",
    "question": "『赤い花』の『赤い』は、どんな言葉？",
    "answer": "修飾語",
    "explanation": "『赤い』は『花』をくわしくしているので、修飾語だよ。"
  },
  {
    "id": "g5-round9-japanese-038",
    "grade": 5,
    "subject": "国語",
    "cat": "修飾語",
    "type": "text",
    "question": "『大きな木』の『大きな』は、どんな言葉？",
    "answer": "修飾語",
    "explanation": "『大きな』は『木』の大きさをくわしくしているので、修飾語だよ。"
  },
  {
    "id": "g5-round9-japanese-039",
    "grade": 5,
    "subject": "国語",
    "cat": "修飾語",
    "type": "text",
    "question": "『青い空』の『青い』は、どんな言葉？",
    "answer": "修飾語",
    "explanation": "『青い』は『空』の色をくわしくしているので、修飾語だよ。"
  },
  {
    "id": "g5-round9-japanese-040",
    "grade": 5,
    "subject": "国語",
    "cat": "修飾語",
    "type": "text",
    "question": "『静かな部屋』の『静かな』は、どんな言葉？",
    "answer": "修飾語",
    "explanation": "『静かな』は『部屋』の様子をくわしくしているので、修飾語だよ。"
  },
  {
    "id": "g5-round9-japanese-041",
    "grade": 5,
    "subject": "国語",
    "cat": "修飾語",
    "type": "text",
    "question": "『おいしいごはん』の『おいしい』は、どんな言葉？",
    "answer": "修飾語",
    "explanation": "『おいしい』は『ごはん』の味をくわしくしているので、修飾語だよ。"
  },
  {
    "id": "g5-round9-japanese-042",
    "grade": 5,
    "subject": "国語",
    "cat": "修飾語",
    "type": "text",
    "question": "『明るい朝』の『明るい』は、どんな言葉？",
    "answer": "修飾語",
    "explanation": "『明るい』は『朝』の様子をくわしくしているので、修飾語だよ。"
  },
  {
    "id": "g5-round9-japanese-043",
    "grade": 5,
    "subject": "国語",
    "cat": "指示語",
    "type": "text",
    "question": "『これはわたしのノートです』の『これ』は、どんな言葉？",
    "answer": "指示語",
    "explanation": "『これ』は、近いものをさし示す言葉なので、指示語だよ。"
  },
  {
    "id": "g5-round9-japanese-044",
    "grade": 5,
    "subject": "国語",
    "cat": "指示語",
    "type": "text",
    "question": "『その本をとってください』の『その』は、どんな言葉？",
    "answer": "指示語",
    "explanation": "『その』は、聞いている人に近いものをさし示す言葉なので、指示語だよ。"
  },
  {
    "id": "g5-round9-japanese-045",
    "grade": 5,
    "subject": "国語",
    "cat": "指示語",
    "type": "text",
    "question": "話している人から遠いものをさす言葉は？",
    "answer": "あれ",
    "explanation": "話している人から遠いものをさす言葉は『あれ』だよ。"
  },
  {
    "id": "g5-round9-japanese-046",
    "grade": 5,
    "subject": "国語",
    "cat": "指示語",
    "type": "text",
    "question": "聞いている人に近いものをさす言葉は？",
    "answer": "それ",
    "explanation": "聞いている人に近いものをさす言葉は『それ』だよ。"
  },
  {
    "id": "g5-round9-japanese-047",
    "grade": 5,
    "subject": "国語",
    "cat": "指示語",
    "type": "text",
    "question": "『あの山は高い』の『あの』は、どんな言葉？",
    "answer": "指示語",
    "explanation": "『あの』は、遠いものをさし示す言葉なので、指示語だよ。"
  },
  {
    "id": "g5-round9-japanese-048",
    "grade": 5,
    "subject": "国語",
    "cat": "指示語",
    "type": "text",
    "question": "『この本はおもしろい』の『この』は、どんな言葉？",
    "answer": "指示語",
    "explanation": "『この』は、近いものをさし示す言葉なので、指示語だよ。"
  },
  {
    "id": "g3-round9-japanese-049",
    "grade": 3,
    "subject": "国語",
    "cat": "ローマ字",
    "type": "text",
    "question": "『あ』をローマ字で書くと？",
    "answer": "a",
    "explanation": "『あ』はローマ字で『a』と書くよ。"
  },
  {
    "id": "g3-round9-japanese-050",
    "grade": 3,
    "subject": "国語",
    "cat": "ローマ字",
    "type": "text",
    "question": "『い』をローマ字で書くと？",
    "answer": "i",
    "explanation": "『い』はローマ字で『i』と書くよ。"
  },
  {
    "id": "g3-round9-japanese-051",
    "grade": 3,
    "subject": "国語",
    "cat": "ローマ字",
    "type": "text",
    "question": "『う』をローマ字で書くと？",
    "answer": "u",
    "explanation": "『う』はローマ字で『u』と書くよ。"
  },
  {
    "id": "g3-round9-japanese-052",
    "grade": 3,
    "subject": "国語",
    "cat": "ローマ字",
    "type": "text",
    "question": "『え』をローマ字で書くと？",
    "answer": "e",
    "explanation": "『え』はローマ字で『e』と書くよ。"
  },
  {
    "id": "g3-round9-japanese-053",
    "grade": 3,
    "subject": "国語",
    "cat": "ローマ字",
    "type": "text",
    "question": "『お』をローマ字で書くと？",
    "answer": "o",
    "explanation": "『お』はローマ字で『o』と書くよ。"
  },
  {
    "id": "g3-round9-japanese-054",
    "grade": 3,
    "subject": "国語",
    "cat": "ローマ字",
    "type": "text",
    "question": "『し』をローマ字で書くと？",
    "answer": "shi",
    "explanation": "『し』はローマ字で『shi』と書くよ。"
  },
  {
    "id": "g4-round9-japanese-055",
    "grade": 4,
    "subject": "国語",
    "cat": "ローマ字",
    "type": "text",
    "question": "『つ』をローマ字で書くと？",
    "answer": "tsu",
    "explanation": "『つ』はローマ字で『tsu』と書くよ。"
  },
  {
    "id": "g4-round9-japanese-056",
    "grade": 4,
    "subject": "国語",
    "cat": "ローマ字",
    "type": "text",
    "question": "『ふ』をローマ字で書くと？",
    "answer": "fu",
    "explanation": "『ふ』はローマ字で『fu』と書くよ。"
  },
  {
    "id": "g4-round9-japanese-057",
    "grade": 4,
    "subject": "国語",
    "cat": "ローマ字",
    "type": "text",
    "question": "『を』をローマ字で書くと？",
    "answer": "wo",
    "explanation": "『を』はローマ字で『wo』と書くよ。"
  },
  {
    "id": "g4-round9-japanese-058",
    "grade": 4,
    "subject": "国語",
    "cat": "ローマ字",
    "type": "text",
    "question": "『か』をローマ字で書くと？",
    "answer": "ka",
    "explanation": "『か』はローマ字で『ka』と書くよ。"
  },
  {
    "id": "g4-round9-japanese-059",
    "grade": 4,
    "subject": "国語",
    "cat": "ローマ字",
    "type": "text",
    "question": "『き』をローマ字で書くと？",
    "answer": "ki",
    "explanation": "『き』はローマ字で『ki』と書くよ。"
  },
  {
    "id": "g4-round9-japanese-060",
    "grade": 4,
    "subject": "国語",
    "cat": "ローマ字",
    "type": "text",
    "question": "『く』をローマ字で書くと？",
    "answer": "ku",
    "explanation": "『く』はローマ字で『ku』と書くよ。"
  },
  {
    "id": "g4-round9-japanese-061",
    "grade": 4,
    "subject": "国語",
    "cat": "ことわざ",
    "type": "text",
    "question": "『猿も木から落ちる』は、どんな意味？",
    "answer": "どんな名人でも、ときには失敗すること",
    "explanation": "『猿も木から落ちる』は、木登りの名人でもある猿でも、ときには木から落ちるように、どんな名人でも失敗することがあるということだよ。"
  },
  {
    "id": "g5-round9-japanese-062",
    "grade": 5,
    "subject": "国語",
    "cat": "ことわざ",
    "type": "text",
    "question": "『急がば回れ』は、どんな意味？",
    "answer": "急ぐときこそ、確実な道を行くこと",
    "explanation": "『急がば回れ』は、急いでいるときこそ、遠回りに見えても確実な道を行く方がよいということだよ。"
  },
  {
    "id": "g4-round9-japanese-063",
    "grade": 4,
    "subject": "国語",
    "cat": "ことわざ",
    "type": "text",
    "question": "『塵も積もれば山となる』は、どんな意味？",
    "answer": "小さなことも、積み重なれば大きくなること",
    "explanation": "『塵も積もれば山となる』は、小さなちりでも積み重なれば山のように大きくなるということだよ。"
  },
  {
    "id": "g5-round9-japanese-064",
    "grade": 5,
    "subject": "国語",
    "cat": "ことわざ",
    "type": "text",
    "question": "『転ばぬ先の杖』は、どんな意味？",
    "answer": "失敗する前に、準備をしておくこと",
    "explanation": "『転ばぬ先の杖』は、転ぶ前に杖を用意するように、失敗する前に準備をしておくことだよ。"
  },
  {
    "id": "g4-round9-japanese-065",
    "grade": 4,
    "subject": "国語",
    "cat": "ことわざ",
    "type": "text",
    "question": "『笑う門には福来る』は、どんな意味？",
    "answer": "笑いのある家には、幸せが来ること",
    "explanation": "『笑う門には福来る』は、いつも笑いのある家には、幸せがやって来るということだよ。"
  },
  {
    "id": "g5-round9-japanese-066",
    "grade": 5,
    "subject": "国語",
    "cat": "ことわざ",
    "type": "text",
    "question": "『時は金なり』は、どんな意味？",
    "answer": "時間は大切にすること",
    "explanation": "『時は金なり』は、時間はお金のように大切なものだから、むだにしないことだよ。"
  },
  {
    "id": "g4-round9-japanese-067",
    "grade": 4,
    "subject": "国語",
    "cat": "ことわざ",
    "type": "text",
    "question": "『千里の道も一歩から』は、どんな意味？",
    "answer": "大きなことも、まず一歩から始めること",
    "explanation": "『千里の道も一歩から』は、遠い道のりもまず一歩をふみ出すことから始まるということだよ。"
  },
  {
    "id": "g5-round9-japanese-068",
    "grade": 5,
    "subject": "国語",
    "cat": "ことわざ",
    "type": "text",
    "question": "『継続は力なり』は、どんな意味？",
    "answer": "続けることが、力になること",
    "explanation": "『継続は力なり』は、続けて取り組むことが、やがて力になるということだよ。"
  }
];
const ROUND9_SUBJECT_KEYS = {"国語":"japanese","算数":"math","生活":"life","理科":"science","社会":"social","英語":"english","家庭":"home"};
ROUND9_QUESTIONS.forEach((q) => {
  const key = String(q.grade) + '-' + ROUND9_SUBJECT_KEYS[q.subject];
  if (!window.QUESTION_BANK_EXTRA[key]) window.QUESTION_BANK_EXTRA[key] = [];
  window.QUESTION_BANK_EXTRA[key].push(q);
});

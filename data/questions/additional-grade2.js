// 小学2年生の基礎・基本を補う追加問題（2026-12-31 ひらがな中心に作り直し）。
// 全問四択。漢字の読みの問題だけ、対象の漢字を見せる。
window.QUESTION_BANK_EXTRA = window.QUESTION_BANK_EXTRA || {};
const GRADE2_REWRITTEN = [
  {
    "id": "g2-core-kanji-001",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「引く」の よみかたは どれ？",
    "choices": [
      "いく",
      "びく",
      "あるく",
      "ひく"
    ],
    "answer": "ひく",
    "explanation": "「ひく」と よむよ。ドアを てまえに うごかす ことを いうよ。",
    "hint": "ドアを てまえに うごかす ことだよ。"
  },
  {
    "id": "g2-core-kanji-002",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「二羽」の よみかたは どれ？",
    "choices": [
      "みわ",
      "にわ",
      "にし",
      "いわ"
    ],
    "answer": "にわ",
    "explanation": "とりが 2わ いることを いうよ。「にわ」と よむよ。",
    "hint": "とりを かぞえるときの ことばだよ。"
  },
  {
    "id": "g2-core-kanji-003",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「雲」の よみかたは どれ？",
    "choices": [
      "くも",
      "くみ",
      "ぐも",
      "くび"
    ],
    "answer": "くも",
    "explanation": "「くも」は、そらに うかぶ ものを いうよ。",
    "hint": "そらに うかぶ しろい ものだよ。"
  },
  {
    "id": "g2-core-kanji-004",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「花園」の よみかたは どれ？",
    "choices": [
      "かえん",
      "はなぞの",
      "はなその",
      "はなえん"
    ],
    "answer": "はなぞの",
    "explanation": "「はなぞの」と よむよ。はなが たくさん さく ところを いうよ。",
    "hint": "はなが たくさん さく ところだよ。"
  },
  {
    "id": "g2-core-kanji-005",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「遠足」の よみかたは どれ？",
    "choices": [
      "えんそく",
      "えんっそく",
      "えんそぐ",
      "えそく"
    ],
    "answer": "えんそく",
    "explanation": "みんなで でかける ことを いうよ。「えんそく」と よむよ。",
    "hint": "みんなで でかける たのしい ひだよ。"
  },
  {
    "id": "g2-core-kanji-006",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「何人」の よみかたは どれ？",
    "choices": [
      "なんみん",
      "なんに",
      "なんにん",
      "らんにん"
    ],
    "answer": "なんにん",
    "explanation": "「なんにん」は、ひとの かずを たずねる ことばだよ。",
    "hint": "ひとの かずを たずねる ことばだよ。"
  },
  {
    "id": "g2-core-kanji-007",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「科学」の よみかたは どれ？",
    "choices": [
      "かかく",
      "かがぐ",
      "ががく",
      "かがく"
    ],
    "answer": "かがく",
    "explanation": "「かがく」と よむよ。しぜんの ことを しらべる べんきょうを いうよ。",
    "hint": "しぜんの ことを しらべる べんきょうだよ。"
  },
  {
    "id": "g2-core-kanji-008",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「夏休み」の よみかたは どれ？",
    "choices": [
      "なつやつみ",
      "なすやすみ",
      "なつやすみ",
      "なつやすに"
    ],
    "answer": "なつやすみ",
    "explanation": "なつの ながい やすみを いうよ。「なつやすみ」と よむよ。",
    "hint": "なつの ながい やすみだよ。"
  },
  {
    "id": "g2-core-kanji-009",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「家」の よみかたは どれ？",
    "choices": [
      "いえ",
      "いろ",
      "いえい",
      "いわ"
    ],
    "answer": "いえ",
    "explanation": "「いえ」は、かぞくが すむ ところを いうよ。",
    "hint": "かぞくが すむ ところだよ。"
  },
  {
    "id": "g2-core-kanji-010",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「歌う」の よみかたは どれ？",
    "choices": [
      "うったう",
      "うたう",
      "うた",
      "うだう"
    ],
    "answer": "うたう",
    "explanation": "「うたう」と よむよ。きょくに あわせて こえを だす ことを いうよ。",
    "hint": "おんがくに あわせて こえを だすよ。"
  },
  {
    "id": "g2-core-kanji-011",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「画用紙」の よみかたは どれ？",
    "choices": [
      "がよし",
      "がようし",
      "がようち",
      "かようし"
    ],
    "answer": "がようし",
    "explanation": "えを かく おおきな かみを いうよ。「がようし」と よむよ。",
    "hint": "えを かく おおきな かみだよ。"
  },
  {
    "id": "g2-core-kanji-012",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「三回」の よみかたは どれ？",
    "choices": [
      "さんかい",
      "さんがい",
      "ざんかい",
      "さんか"
    ],
    "answer": "さんかい",
    "explanation": "「さんかい」は、3かい くりかえす ことを いうよ。",
    "hint": "3かい くりかえす ことだよ。"
  },
  {
    "id": "g2-core-kanji-013",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「会う」の よみかたは どれ？",
    "choices": [
      "あ",
      "あね",
      "あう",
      "あに"
    ],
    "answer": "あう",
    "explanation": "「あう」と よむよ。ひとと あって はなす ことを いうよ。",
    "hint": "ともだちと あって はなすよ。"
  },
  {
    "id": "g2-core-kanji-014",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「海」の よみかたは どれ？",
    "choices": [
      "うに",
      "いく",
      "うる",
      "うみ"
    ],
    "answer": "うみ",
    "explanation": "さかなが たくさん いる ところを いうよ。「うみ」と よむよ。",
    "hint": "さかなが たくさん いる ところだよ。"
  },
  {
    "id": "g2-core-kanji-015",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「絵」の よみかたは どれ？",
    "choices": [
      "え",
      "えい",
      "て",
      "け"
    ],
    "answer": "え",
    "explanation": "「え」は、いろを つけて かいた ものを いうよ。",
    "hint": "いろを つけて かいた ものだよ。"
  },
  {
    "id": "g2-core-kanji-016",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「外」の よみかたは どれ？",
    "choices": [
      "そど",
      "そと",
      "とり",
      "てん"
    ],
    "answer": "そと",
    "explanation": "「そと」と よむよ。へやの なかでは ない ところを いうよ。",
    "hint": "へやの なかでは ない ところだよ。"
  },
  {
    "id": "g2-core-kanji-017",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「三角」の よみかたは どれ？",
    "choices": [
      "さんかく",
      "ざんかく",
      "さんがく",
      "さんかぐ"
    ],
    "answer": "さんかく",
    "explanation": "かどが 3つ ある かたちを いうよ。「さんかく」と よむよ。",
    "hint": "かどが 3つ ある かたちだよ。"
  },
  {
    "id": "g2-core-kanji-018",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「音楽」の よみかたは どれ？",
    "choices": [
      "おんかく",
      "おんがっく",
      "おんがく",
      "おんがぐ"
    ],
    "answer": "おんがく",
    "explanation": "「おんがく」は、うたや きょくを たのしむ ことを いうよ。",
    "hint": "うたや きょくを たのしむ じかんだよ。"
  },
  {
    "id": "g2-core-kanji-019",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「生活」の よみかたは どれ？",
    "choices": [
      "せいかつ",
      "せいがつ",
      "せいかす",
      "せかつ"
    ],
    "answer": "せいかつ",
    "explanation": "「せいかつ」と よむよ。まいにちの くらしの ことを いうよ。",
    "hint": "まいにちの くらしの ことだよ。"
  },
  {
    "id": "g2-core-kanji-020",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「時間」の よみかたは どれ？",
    "choices": [
      "ぢかん",
      "じがん",
      "じっかん",
      "じかん"
    ],
    "answer": "じかん",
    "explanation": "とけいで わかる ながさを いうよ。「じかん」と よむよ。",
    "hint": "とけいで わかる ながさだよ。"
  },
  {
    "id": "g2-core-kanji-021",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「丸い」の よみかたは どれ？",
    "choices": [
      "まるい",
      "るまい",
      "まぬい",
      "まる"
    ],
    "answer": "まるい",
    "explanation": "「まるい」は、ボールのような かたちを いうよ。",
    "hint": "ボールのような かたちだよ。"
  },
  {
    "id": "g2-core-kanji-022",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「岩」の よみかたは どれ？",
    "choices": [
      "いわ",
      "にわ",
      "いは",
      "いろ"
    ],
    "answer": "いわ",
    "explanation": "「いわ」と よむよ。おおきな いしを いうよ。",
    "hint": "やまや かわに ある おおきな いしだよ。"
  },
  {
    "id": "g2-core-kanji-023",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「顔」の よみかたは どれ？",
    "choices": [
      "がお",
      "かぜ",
      "かお",
      "かず"
    ],
    "answer": "かお",
    "explanation": "めや はなが ある ところを いうよ。「かお」と よむよ。",
    "hint": "めや はなが ある ところだよ。"
  },
  {
    "id": "g2-core-kanji-024",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「汽車」の よみかたは どれ？",
    "choices": [
      "きちゃ",
      "ぎしゃ",
      "きしゃ",
      "きし"
    ],
    "answer": "きしゃ",
    "explanation": "「きしゃ」は、せんろを はしる のりものを いうよ。",
    "hint": "せんろを はしる のりものだよ。"
  },
  {
    "id": "g2-core-kanji-025",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「日記」の よみかたは どれ？",
    "choices": [
      "にっき",
      "みっき",
      "にき",
      "にっぎ"
    ],
    "answer": "にっき",
    "explanation": "「にっき」と よむよ。まいにちの ことを かく ものを いうよ。",
    "hint": "まいにちの ことを かく ノートだよ。"
  },
  {
    "id": "g2-core-kanji-026",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「帰る」の よみかたは どれ？",
    "choices": [
      "えかる",
      "かえぬ",
      "かえる",
      "がえる"
    ],
    "answer": "かえる",
    "explanation": "いえに もどる ことを いうよ。「かえる」と よむよ。",
    "hint": "いえに もどる ことだよ。"
  },
  {
    "id": "g2-core-kanji-027",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「弓」の よみかたは どれ？",
    "choices": [
      "かみ",
      "ゆき",
      "ゆみ",
      "ゆに"
    ],
    "answer": "ゆみ",
    "explanation": "「ゆみ」は、やを とばす どうぐを いうよ。",
    "hint": "やを とばす どうぐだよ。"
  },
  {
    "id": "g2-core-kanji-028",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「牛」の よみかたは どれ？",
    "choices": [
      "にし",
      "うち",
      "うま",
      "うし"
    ],
    "answer": "うし",
    "explanation": "「うし」と よむよ。もーもーと なく どうぶつを いうよ。",
    "hint": "もーもーと なく どうぶつだよ。"
  },
  {
    "id": "g2-core-kanji-029",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「魚」の よみかたは どれ？",
    "choices": [
      "さがな",
      "ざかな",
      "さから",
      "さかな"
    ],
    "answer": "さかな",
    "explanation": "うみや かわで およぐ いきものを いうよ。「さかな」と よむよ。",
    "hint": "うみや かわで およぐ いきものだよ。"
  },
  {
    "id": "g2-core-kanji-030",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「東京」の よみかたは どれ？",
    "choices": [
      "どうきょう",
      "とうきょう",
      "とうきう",
      "とうぎょう"
    ],
    "answer": "とうきょう",
    "explanation": "「とうきょう」は、にほんの おおきな まちの なまえだよ。",
    "hint": "にほんの おおきな まちの なまえだよ。"
  },
  {
    "id": "g2-core-kanji-031",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「強い」の よみかたは どれ？",
    "choices": [
      "つよい",
      "すよい",
      "つょい",
      "つよ"
    ],
    "answer": "つよい",
    "explanation": "「つよい」と よむよ。ちからが ある ようすを いうよ。",
    "hint": "ちからが ある ようすだよ。"
  },
  {
    "id": "g2-core-kanji-032",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「教室」の よみかたは どれ？",
    "choices": [
      "ぎょうしつ",
      "きょうしす",
      "きょうしつ",
      "きょうちつ"
    ],
    "answer": "きょうしつ",
    "explanation": "がっこうで べんきょうする へやを いうよ。「きょうしつ」と よむよ。",
    "hint": "がっこうで べんきょうする へやだよ。"
  },
  {
    "id": "g2-core-kanji-033",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「近い」の よみかたは どれ？",
    "choices": [
      "ちかい",
      "しかい",
      "ちがい",
      "ちか"
    ],
    "answer": "ちかい",
    "explanation": "「ちかい」は、すぐ そばに ある ようすを いうよ。",
    "hint": "すぐ そばに ある ようすだよ。"
  },
  {
    "id": "g2-core-kanji-034",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「兄」の よみかたは どれ？",
    "choices": [
      "あみ",
      "あう",
      "あさ",
      "あに"
    ],
    "answer": "あに",
    "explanation": "「あに」と よむよ。おにいさんの ことを いうよ。",
    "hint": "おにいさんの ことだよ。"
  },
  {
    "id": "g2-core-kanji-035",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「形」の よみかたは どれ？",
    "choices": [
      "かだち",
      "かたし",
      "がたち",
      "かたち"
    ],
    "answer": "かたち",
    "explanation": "まるや しかくの すがたを いうよ。「かたち」と よむよ。",
    "hint": "まるや しかくの すがただよ。"
  },
  {
    "id": "g2-core-kanji-036",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「時計」の よみかたは どれ？",
    "choices": [
      "とげい",
      "とけ",
      "とけい",
      "どけい"
    ],
    "answer": "とけい",
    "explanation": "「とけい」は、じかんが わかる どうぐを いうよ。",
    "hint": "じかんが わかる どうぐだよ。"
  },
  {
    "id": "g2-core-kanji-038",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「言う」の よみかたは どれ？",
    "choices": [
      "いう",
      "い",
      "かう",
      "いけ"
    ],
    "answer": "いう",
    "explanation": "「いう」と よむよ。こえに だして はなす ことを いうよ。",
    "hint": "こえに だして はなす ことだよ。"
  },
  {
    "id": "g2-core-kanji-039",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「原っぱ」の よみかたは どれ？",
    "choices": [
      "はなっぱ",
      "はらぱ",
      "わらっぱ",
      "はらっぱ"
    ],
    "answer": "はらっぱ",
    "explanation": "くさが たくさん はえる ところを いうよ。「はらっぱ」と よむよ。",
    "hint": "くさが たくさん はえる ところだよ。"
  },
  {
    "id": "g2-core-kanji-040",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「戸」の よみかたは どれ？",
    "choices": [
      "へ",
      "ど",
      "と",
      "こ"
    ],
    "answer": "と",
    "explanation": "「と」は、へやの でいりぐちの ドアを いうよ。",
    "hint": "へやの でいりぐちの ドアだよ。"
  },
  {
    "id": "g2-core-kanji-041",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「古い」の よみかたは どれ？",
    "choices": [
      "ふぬい",
      "ふる",
      "ふるい",
      "ふいる"
    ],
    "answer": "ふるい",
    "explanation": "「ふるい」と よむよ。ながい あいだ つかった ようすを いうよ。",
    "hint": "ながい あいだ つかった ようすだよ。"
  },
  {
    "id": "g2-core-kanji-042",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「午後」の よみかたは どれ？",
    "choices": [
      "こえ",
      "ごぜん",
      "ごこ",
      "ごご"
    ],
    "answer": "ごご",
    "explanation": "ひるの あとの じかんを いうよ。「ごご」と よむよ。",
    "hint": "ひるの あとの じかんだよ。"
  },
  {
    "id": "g2-core-kanji-043",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「後ろ」の よみかたは どれ？",
    "choices": [
      "うしの",
      "うしろ",
      "うちろ",
      "うしろう"
    ],
    "answer": "うしろ",
    "explanation": "「うしろ」は、まえでは ない ほうを いうよ。",
    "hint": "まえでは ない ほうだよ。"
  },
  {
    "id": "g2-core-kanji-044",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「国語」の よみかたは どれ？",
    "choices": [
      "こくご",
      "こくこ",
      "ごくご",
      "こぐご"
    ],
    "answer": "こくご",
    "explanation": "「こくご」と よむよ。ことばを べんきょうする じかんを いうよ。",
    "hint": "ことばを べんきょうする じかんだよ。"
  },
  {
    "id": "g2-core-kanji-045",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「工場」の よみかたは どれ？",
    "choices": [
      "こうぢょう",
      "こうじょう",
      "こうじう",
      "ごうじょう"
    ],
    "answer": "こうじょう",
    "explanation": "ものを つくる おおきな たてものを いうよ。「こうじょう」と よむよ。",
    "hint": "ものを つくる おおきな たてものだよ。"
  },
  {
    "id": "g2-core-kanji-046",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「公園」の よみかたは どれ？",
    "choices": [
      "こうえ",
      "こえん",
      "ごうえん",
      "こうえん"
    ],
    "answer": "こうえん",
    "explanation": "「こうえん」は、あそびどうぐが ある ところを いうよ。",
    "hint": "すべりだいや ブランコが ある ところだよ。"
  },
  {
    "id": "g2-core-kanji-047",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「広い」の よみかたは どれ？",
    "choices": [
      "びろい",
      "ひろい",
      "ひのい",
      "ひろ"
    ],
    "answer": "ひろい",
    "explanation": "「ひろい」と よむよ。おおきく ひろがっている ようすを いうよ。",
    "hint": "おおきく ひろがっている ようすだよ。"
  },
  {
    "id": "g2-core-kanji-048",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「交通」の よみかたは どれ？",
    "choices": [
      "こうすう",
      "こうつう",
      "こつう",
      "ごうつう"
    ],
    "answer": "こうつう",
    "explanation": "くるまや ひとが いきかう ことを いうよ。「こうつう」と よむよ。",
    "hint": "くるまや ひとが いきかう ことだよ。"
  },
  {
    "id": "g2-core-kanji-049",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「光」の よみかたは どれ？",
    "choices": [
      "ひかり",
      "ひっかり",
      "ひがり",
      "びかり"
    ],
    "answer": "ひかり",
    "explanation": "「ひかり」は、たいようや でんきの あかりを いうよ。",
    "hint": "たいようや でんきの あかりだよ。"
  },
  {
    "id": "g2-core-kanji-050",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「考える」の よみかたは どれ？",
    "choices": [
      "かんがえる",
      "がんがえる",
      "かんかえる",
      "かんがえぬ"
    ],
    "answer": "かんがえる",
    "explanation": "「かんがえる」と よむよ。あたまの なかで かんがえを めぐらす ことを いうよ。",
    "hint": "あたまの なかで かんがえを めぐらすよ。"
  },
  {
    "id": "g2-core-kanji-051",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「行く」の よみかたは どれ？",
    "choices": [
      "いく",
      "いぐ",
      "かく",
      "なく"
    ],
    "answer": "いく",
    "explanation": "むこうへ すすんでいく ことを いうよ。「いく」と よむよ。",
    "hint": "むこうへ すすむ ことだよ。"
  },
  {
    "id": "g2-core-kanji-052",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「高い」の よみかたは どれ？",
    "choices": [
      "だかい",
      "たかい",
      "たがい",
      "たか"
    ],
    "answer": "たかい",
    "explanation": "「たかい」は、たかく ある ようすを いうよ。",
    "hint": "やまや たてものが たかく ある ようすだよ。"
  },
  {
    "id": "g2-core-kanji-053",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「黄色」の よみかたは どれ？",
    "choices": [
      "きいの",
      "きいろう",
      "ぎいろ",
      "きいろ"
    ],
    "answer": "きいろ",
    "explanation": "「きいろ」と よむよ。バナナや レモンの いろを いうよ。",
    "hint": "バナナや レモンの いろだよ。"
  },
  {
    "id": "g2-core-kanji-054",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「合う」の よみかたは どれ？",
    "choices": [
      "いう",
      "かう",
      "あう",
      "あ"
    ],
    "answer": "あう",
    "explanation": "ぴったり あわせる ことを いうよ。「あう」と よむよ。",
    "hint": "ぴったり あわせる ことだよ。"
  },
  {
    "id": "g2-core-kanji-055",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「谷」の よみかたは どれ？",
    "choices": [
      "くに",
      "たかい",
      "たに",
      "たみ"
    ],
    "answer": "たに",
    "explanation": "「たに」は、やまと やまの あいだの ひくい ところを いうよ。",
    "hint": "やまと やまの あいだの ひくい ところだよ。"
  },
  {
    "id": "g2-core-kanji-056",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「国」の よみかたは どれ？",
    "choices": [
      "ぐに",
      "たに",
      "あに",
      "くに"
    ],
    "answer": "くに",
    "explanation": "「くに」と よむよ。にほんのような おおきな くくりを いうよ。",
    "hint": "にほんのような おおきな くくりだよ。"
  },
  {
    "id": "g2-core-kanji-057",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「黒い」の よみかたは どれ？",
    "choices": [
      "くのい",
      "くろい",
      "ぐろい",
      "くろ"
    ],
    "answer": "くろい",
    "explanation": "よるの そらのような いろを いうよ。「くろい」と よむよ。",
    "hint": "よるの そらのような いろだよ。"
  },
  {
    "id": "g2-core-kanji-058",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「今日」の よみかたは どれ？",
    "choices": [
      "きょ",
      "きう",
      "きょう",
      "ぎょう"
    ],
    "answer": "きょう",
    "explanation": "「きょう」は、きのうの つぎの ひを いうよ。",
    "hint": "きのうの つぎの ひだよ。"
  },
  {
    "id": "g2-core-kanji-059",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「五才」の よみかたは どれ？",
    "choices": [
      "ごさ",
      "こさい",
      "ごさい",
      "ござい"
    ],
    "answer": "ごさい",
    "explanation": "「ごさい」と よむよ。うまれたときから 5ねん たった ことを いうよ。",
    "hint": "うまれたときから 5ねん たった ことだよ。"
  },
  {
    "id": "g2-core-kanji-060",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「細い」の よみかたは どれ？",
    "choices": [
      "ほそ",
      "ほそい",
      "ほっそい",
      "そほい"
    ],
    "answer": "ほそい",
    "explanation": "ほそい ようすを いうよ。「ほそい」と よむよ。",
    "hint": "えんぴつのような すがたの ようすだよ。"
  },
  {
    "id": "g2-core-kanji-061",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「作る」の よみかたは どれ？",
    "choices": [
      "つくる",
      "つくぬ",
      "つぐる",
      "すくる"
    ],
    "answer": "つくる",
    "explanation": "「つくる」は、てで ものを つくりあげる ことを いうよ。",
    "hint": "てで ものを つくりあげる ことだよ。"
  },
  {
    "id": "g2-core-kanji-062",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「算数」の よみかたは どれ？",
    "choices": [
      "さんす",
      "さんつう",
      "さんすう",
      "ざんすう"
    ],
    "answer": "さんすう",
    "explanation": "「さんすう」と よむよ。かずを べんきょうする じかんを いうよ。",
    "hint": "かずを べんきょうする じかんだよ。"
  },
  {
    "id": "g2-core-kanji-063",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「止まる」の よみかたは どれ？",
    "choices": [
      "とるま",
      "とまる",
      "とまぬ",
      "どまる"
    ],
    "answer": "とまる",
    "explanation": "うごいていたものが とどまる ことを いうよ。「とまる」と よむよ。",
    "hint": "うごいていたものが とどまる ことだよ。"
  },
  {
    "id": "g2-core-kanji-064",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「市」の よみかたは どれ？",
    "choices": [
      "ち",
      "いち",
      "し",
      "じ"
    ],
    "answer": "し",
    "explanation": "「し」は、まちより おおきな くくりを いうよ。",
    "hint": "まちより おおきな くくりの なまえだよ。"
  },
  {
    "id": "g2-core-kanji-065",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「矢」の よみかたは どれ？",
    "choices": [
      "あ",
      "た",
      "か",
      "や"
    ],
    "answer": "や",
    "explanation": "「や」と よむよ。ゆみで とばす ほそい どうぐを いうよ。",
    "hint": "ゆみで とばす ほそい どうぐだよ。"
  },
  {
    "id": "g2-core-kanji-066",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「姉」の よみかたは どれ？",
    "choices": [
      "ふね",
      "あれ",
      "あね",
      "あるく"
    ],
    "answer": "あね",
    "explanation": "おねえさんの ことを いうよ。「あね」と よむよ。",
    "hint": "おねえさんの ことだよ。"
  },
  {
    "id": "g2-core-kanji-067",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「思う」の よみかたは どれ？",
    "choices": [
      "もおう",
      "おうも",
      "おもう",
      "おも"
    ],
    "answer": "おもう",
    "explanation": "「おもう」は、こころの なかで かんがえる ことを いうよ。",
    "hint": "こころの なかで かんがえる ことだよ。"
  },
  {
    "id": "g2-core-kanji-068",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「紙」の よみかたは どれ？",
    "choices": [
      "かみ",
      "かう",
      "かく",
      "がみ"
    ],
    "answer": "かみ",
    "explanation": "「かみ」と よむよ。じや えを かく ものを いうよ。",
    "hint": "じを かいたり えを かいたりする ものだよ。"
  },
  {
    "id": "g2-core-kanji-069",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「お寺」の よみかたは どれ？",
    "choices": [
      "おてら",
      "おでら",
      "おってら",
      "おてな"
    ],
    "answer": "おてら",
    "explanation": "おぼうさんが いる たてものを いうよ。「おてら」と よむよ。",
    "hint": "おぼうさんが いる たてものだよ。"
  },
  {
    "id": "g2-core-kanji-070",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「自分」の よみかたは どれ？",
    "choices": [
      "じぶん",
      "じぶ",
      "じんぶ",
      "ぢぶん"
    ],
    "answer": "じぶん",
    "explanation": "「じぶん」は、ほかの ひとでは ない じぶんのことを いうよ。",
    "hint": "ほかの ひとでは ない、わたしの ことだよ。"
  },
  {
    "id": "g2-core-kanji-071",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「時」の よみかたは どれ？",
    "choices": [
      "とけ",
      "どき",
      "じ",
      "とき"
    ],
    "answer": "とき",
    "explanation": "「とき」と よむよ。じかんの ながれを いうよ。",
    "hint": "あさや よるなど じかんの ながれだよ。"
  },
  {
    "id": "g2-core-kanji-072",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「室内」の よみかたは どれ？",
    "choices": [
      "しつない",
      "しつだい",
      "しつうち",
      "むろない"
    ],
    "answer": "しつない",
    "explanation": "へやの なかの ことを いうよ。「しつない」と よむよ。",
    "hint": "へやの なかの ことだよ。"
  },
  {
    "id": "g2-core-kanji-073",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「会社」の よみかたは どれ？",
    "choices": [
      "かいし",
      "かいしゃ",
      "かいちゃ",
      "がいしゃ"
    ],
    "answer": "かいしゃ",
    "explanation": "「かいしゃ」は、おとなが はたらく ところを いうよ。",
    "hint": "おとなが はたらく ところだよ。"
  },
  {
    "id": "g2-core-kanji-074",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「弱い」の よみかたは どれ？",
    "choices": [
      "よわ",
      "よはい",
      "よわい",
      "よいわ"
    ],
    "answer": "よわい",
    "explanation": "「よわい」と よむよ。ちからが すくない ようすを いうよ。",
    "hint": "ちからが すくない ようすだよ。"
  },
  {
    "id": "g2-core-kanji-075",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「首」の よみかたは どれ？",
    "choices": [
      "くみ",
      "くひ",
      "くび",
      "くに"
    ],
    "answer": "くび",
    "explanation": "あたまと からだを つなぐ ところを いうよ。「くび」と よむよ。",
    "hint": "あたまと からだを つなぐ ところだよ。"
  },
  {
    "id": "g2-core-kanji-076",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「秋」の よみかたは どれ？",
    "choices": [
      "あたる",
      "あぎ",
      "あき",
      "あさ"
    ],
    "answer": "あき",
    "explanation": "「あき」は、もみじが あかく なる きせつを いうよ。",
    "hint": "もみじが あかく なる きせつだよ。"
  },
  {
    "id": "g2-core-kanji-077",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「一週間」の よみかたは どれ？",
    "choices": [
      "いっしゅうかん",
      "いっしうかん",
      "いっしゅかうん",
      "いっちゅうかん"
    ],
    "answer": "いっしゅうかん",
    "explanation": "「いっしゅうかん」と よむよ。7にちの ながさを いうよ。",
    "hint": "げつようびから にちようびまでの ながさだよ。"
  },
  {
    "id": "g2-core-kanji-078",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「春」の よみかたは どれ？",
    "choices": [
      "はれる",
      "はは",
      "はぬ",
      "はる"
    ],
    "answer": "はる",
    "explanation": "さくらが さく きせつを いうよ。「はる」と よむよ。",
    "hint": "さくらが さく きせつだよ。"
  },
  {
    "id": "g2-core-kanji-079",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「書く」の よみかたは どれ？",
    "choices": [
      "かぐ",
      "かみ",
      "さんかく",
      "かく"
    ],
    "answer": "かく",
    "explanation": "「かく」は、えんぴつで じを かく ことを いうよ。",
    "hint": "えんぴつで じを のこす ことだよ。"
  },
  {
    "id": "g2-core-kanji-080",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「少し」の よみかたは どれ？",
    "choices": [
      "つこし",
      "すごし",
      "すこし",
      "すこち"
    ],
    "answer": "すこし",
    "explanation": "「すこし」と よむよ。ほんの ちょっとだけの ことを いうよ。",
    "hint": "ほんの ちょっとだけの ことだよ。"
  },
  {
    "id": "g2-core-kanji-081",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「会場」の よみかたは どれ？",
    "choices": [
      "かいば",
      "かいじょ",
      "えじょう",
      "かいじょう"
    ],
    "answer": "かいじょう",
    "explanation": "みんなが あつまる ところを いうよ。「かいじょう」と よむよ。",
    "hint": "みんなが あつまる ところだよ。"
  },
  {
    "id": "g2-core-kanji-082",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「色」の よみかたは どれ？",
    "choices": [
      "ちゃいろ",
      "いの",
      "きいろ",
      "いろ"
    ],
    "answer": "いろ",
    "explanation": "「いろ」は、あかや あおなどを いうよ。",
    "hint": "あかや あおなど めに みえる ものだよ。"
  },
  {
    "id": "g2-core-kanji-083",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「食べる」の よみかたは どれ？",
    "choices": [
      "たべる",
      "だべる",
      "たべぬ",
      "べたる"
    ],
    "answer": "たべる",
    "explanation": "「たべる」と よむよ。ごはんを たべる ことを いうよ。",
    "hint": "ごはんを くちに いれる ことだよ。"
  },
  {
    "id": "g2-core-kanji-084",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「心」の よみかたは どれ？",
    "choices": [
      "ここの",
      "こごろ",
      "こころ",
      "ごころ"
    ],
    "answer": "こころ",
    "explanation": "きもちを かんじる ところを いうよ。「こころ」と よむよ。",
    "hint": "うれしいや かなしいを かんじる ところだよ。"
  },
  {
    "id": "g2-core-kanji-085",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「新しい」の よみかたは どれ？",
    "choices": [
      "あだらしい",
      "あたらちい",
      "あたらしい",
      "あたなしい"
    ],
    "answer": "あたらしい",
    "explanation": "「あたらしい」は、つかったことが ない ようすを いうよ。",
    "hint": "つかったことが ない ようすだよ。"
  },
  {
    "id": "g2-core-kanji-086",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「親」の よみかたは どれ？",
    "choices": [
      "おや",
      "しん",
      "おやこ",
      "ちち"
    ],
    "answer": "おや",
    "explanation": "「おや」と よむよ。おとうさんや おかあさんの ことを いうよ。",
    "hint": "おとうさんや おかあさんの ことだよ。"
  },
  {
    "id": "g2-core-kanji-087",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「図」の よみかたは どれ？",
    "choices": [
      "づ",
      "つ",
      "ず",
      "す"
    ],
    "answer": "ず",
    "explanation": "かたちや ばしょを かいた ものを いうよ。「ず」と よむよ。",
    "hint": "かたちや ばしょを かいた ものだよ。"
  },
  {
    "id": "g2-core-kanji-088",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「数」の よみかたは どれ？",
    "choices": [
      "がず",
      "かず",
      "ちず",
      "かみ"
    ],
    "answer": "かず",
    "explanation": "「かず」は、かぞえる ものの ことを いうよ。",
    "hint": "1、2、3と かぞえる ものだよ。"
  },
  {
    "id": "g2-core-kanji-089",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「西」の よみかたは どれ？",
    "choices": [
      "にく",
      "みし",
      "ほし",
      "にし"
    ],
    "answer": "にし",
    "explanation": "「にし」と よむよ。たいようが しずむ ほうを いうよ。",
    "hint": "たいようが しずむ ほうだよ。"
  },
  {
    "id": "g2-core-kanji-090",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「声」の よみかたは どれ？",
    "choices": [
      "ごえ",
      "いえ",
      "こめ",
      "こえ"
    ],
    "answer": "こえ",
    "explanation": "くちから でる おとを いうよ。「こえ」と よむよ。",
    "hint": "くちから でる おとだよ。"
  },
  {
    "id": "g2-core-kanji-091",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「星」の よみかたは どれ？",
    "choices": [
      "ほそい",
      "ほし",
      "にし",
      "ほち"
    ],
    "answer": "ほし",
    "explanation": "「ほし」は、よるの そらで ひかる ものを いうよ。",
    "hint": "よるの そらで ひかる ものだよ。"
  },
  {
    "id": "g2-core-kanji-092",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「晴れる」の よみかたは どれ？",
    "choices": [
      "われる",
      "はねる",
      "はれる",
      "はれぬ"
    ],
    "answer": "はれる",
    "explanation": "「はれる」と よむよ。そらが あかるく なる ことを いうよ。",
    "hint": "あめが やんで そらが あかるく なるよ。"
  },
  {
    "id": "g2-core-kanji-093",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「切る」の よみかたは どれ？",
    "choices": [
      "きる",
      "きぬ",
      "ひる",
      "とまる"
    ],
    "answer": "きる",
    "explanation": "はさみで ちょきんと する ことを いうよ。「きる」と よむよ。",
    "hint": "はさみで ちょきんと する ことだよ。"
  },
  {
    "id": "g2-core-kanji-094",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「雪」の よみかたは どれ？",
    "choices": [
      "あき",
      "ゆみ",
      "ゆき",
      "ゆぎ"
    ],
    "answer": "ゆき",
    "explanation": "「ゆき」は、ふゆに ふる しろい ものを いうよ。",
    "hint": "ふゆに そらから ふる しろい ものだよ。"
  },
  {
    "id": "g2-core-kanji-095",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「船」の よみかたは どれ？",
    "choices": [
      "ふるい",
      "ふれ",
      "ふゆ",
      "ふね"
    ],
    "answer": "ふね",
    "explanation": "「ふね」と よむよ。うみや かわを すすむ のりものを いうよ。",
    "hint": "うみや かわを すすむ のりものだよ。"
  },
  {
    "id": "g2-core-kanji-096",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「線」の よみかたは どれ？",
    "choices": [
      "ぜん",
      "せい",
      "せん",
      "れん"
    ],
    "answer": "せん",
    "explanation": "えんぴつで ひく ほそい すじを いうよ。「せん」と よむよ。",
    "hint": "えんぴつで ひく ほそい すじだよ。"
  },
  {
    "id": "g2-core-kanji-097",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「前」の よみかたは どれ？",
    "choices": [
      "まえい",
      "こめ",
      "まえ",
      "まるい"
    ],
    "answer": "まえ",
    "explanation": "「まえ」は、うしろでは ない ほうを いうよ。",
    "hint": "うしろでは ない ほうだよ。"
  },
  {
    "id": "g2-core-kanji-098",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「組」の よみかたは どれ？",
    "choices": [
      "くる",
      "くも",
      "くみ",
      "くに"
    ],
    "answer": "くみ",
    "explanation": "「くみ」と よむよ。クラスや グループの なかまを いうよ。",
    "hint": "クラスや グループの なかまだよ。"
  },
  {
    "id": "g2-core-kanji-099",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「走る」の よみかたは どれ？",
    "choices": [
      "はしぬ",
      "はちる",
      "はしる",
      "わしる"
    ],
    "answer": "はしる",
    "explanation": "あしを はやく うごかす ことを いうよ。「はしる」と よむよ。",
    "hint": "あしを はやく うごかす ことだよ。"
  },
  {
    "id": "g2-core-kanji-100",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「多い」の よみかたは どれ？",
    "choices": [
      "おいお",
      "おおい",
      "おなじ",
      "おお"
    ],
    "answer": "おおい",
    "explanation": "「おおい」は、かずが たくさん ある ようすを いうよ。",
    "hint": "かずが たくさん ある ようすだよ。"
  },
  {
    "id": "g2-core-kanji-101",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「太い」の よみかたは どれ？",
    "choices": [
      "ふどい",
      "ふと",
      "ふとい",
      "ふっとい"
    ],
    "answer": "ふとい",
    "explanation": "「ふとい」と よむよ。ふとい ようすを いうよ。",
    "hint": "きの みきのような すがたの ようすだよ。"
  },
  {
    "id": "g2-core-kanji-102",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「体」の よみかたは どれ？",
    "choices": [
      "からだ",
      "からた",
      "がらだ",
      "かなだ"
    ],
    "answer": "からだ",
    "explanation": "あたまや てや あしの ぜんぶを いうよ。「からだ」と よむよ。",
    "hint": "あたまや てや あしの ぜんぶだよ。"
  },
  {
    "id": "g2-core-kanji-103",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「台」の よみかたは どれ？",
    "choices": [
      "で",
      "たい",
      "だい",
      "だん"
    ],
    "answer": "だい",
    "explanation": "「だい」は、ものを のせる たかい ところを いうよ。",
    "hint": "ものを のせる たかい ところだよ。"
  },
  {
    "id": "g2-core-kanji-104",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「地図」の よみかたは どれ？",
    "choices": [
      "しず",
      "ちず",
      "かず",
      "ちち"
    ],
    "answer": "ちず",
    "explanation": "「ちず」と よむよ。まちや みちが かかれた ものを いうよ。",
    "hint": "まちや みちが かかれた ものだよ。"
  },
  {
    "id": "g2-core-kanji-105",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「池」の よみかたは どれ？",
    "choices": [
      "いわ",
      "いげ",
      "いけ",
      "いろ"
    ],
    "answer": "いけ",
    "explanation": "みずが たまった ところを いうよ。「いけ」と よむよ。",
    "hint": "みずが たまって さかなが いる ところだよ。"
  },
  {
    "id": "g2-core-kanji-106",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「知る」の よみかたは どれ？",
    "choices": [
      "しる",
      "ひる",
      "きる",
      "しぬ"
    ],
    "answer": "しる",
    "explanation": "「しる」は、あたらしい ことを わかる ことを いうよ。",
    "hint": "あたらしい ことを わかる ことだよ。"
  },
  {
    "id": "g2-core-kanji-107",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「茶色」の よみかたは どれ？",
    "choices": [
      "ちゃいの",
      "ちいろ",
      "しゃいろ",
      "ちゃいろ"
    ],
    "answer": "ちゃいろ",
    "explanation": "「ちゃいろ」と よむよ。おちゃのような いろを いうよ。",
    "hint": "おちゃのような いろだよ。"
  },
  {
    "id": "g2-core-kanji-108",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「昼」の よみかたは どれ？",
    "choices": [
      "ひる",
      "うる",
      "ひぬ",
      "よる"
    ],
    "answer": "ひる",
    "explanation": "あさと よるの あいだの じかんを いうよ。「ひる」と よむよ。",
    "hint": "あさと よるの あいだの じかんだよ。"
  },
  {
    "id": "g2-core-kanji-109",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「長い」の よみかたは どれ？",
    "choices": [
      "ながい",
      "なが",
      "らがい",
      "なかい"
    ],
    "answer": "ながい",
    "explanation": "「ながい」は、ながく のびる ようすを いうよ。",
    "hint": "ひもや みちが ながく のびる ようすだよ。"
  },
  {
    "id": "g2-core-kanji-110",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「鳥」の よみかたは どれ？",
    "choices": [
      "どり",
      "とり",
      "とけい",
      "こめ"
    ],
    "answer": "とり",
    "explanation": "「とり」と よむよ。はねが あって そらを とぶ いきものを いうよ。",
    "hint": "はねが あって そらを とぶ いきものだよ。"
  },
  {
    "id": "g2-core-kanji-111",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「朝」の よみかたは どれ？",
    "choices": [
      "あざ",
      "あに",
      "あね",
      "あさ"
    ],
    "answer": "あさ",
    "explanation": "たいようが のぼる じかんを いうよ。「あさ」と よむよ。",
    "hint": "たいようが のぼる じかんだよ。"
  },
  {
    "id": "g2-core-kanji-112",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「直す」の よみかたは どれ？",
    "choices": [
      "らおす",
      "なおす",
      "なおつ",
      "なおっす"
    ],
    "answer": "なおす",
    "explanation": "「なおす」は、こわれた ものを もとに もどす ことを いうよ。",
    "hint": "こわれた ものを もとに もどす ことだよ。"
  },
  {
    "id": "g2-core-kanji-113",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「通る」の よみかたは どれ？",
    "choices": [
      "おとる",
      "どおる",
      "とおる",
      "とおぬ"
    ],
    "answer": "とおる",
    "explanation": "「とおる」と よむよ。みちを すすんで いく ことを いうよ。",
    "hint": "みちを すすんで いく ことだよ。"
  },
  {
    "id": "g2-core-kanji-114",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「弟」の よみかたは どれ？",
    "choices": [
      "おとうと",
      "おどうと",
      "おとと",
      "おとうど"
    ],
    "answer": "おとうと",
    "explanation": "じぶんより あとに うまれた おとこのこの ことを いうよ。「おとうと」と よむよ。",
    "hint": "じぶんより あとに うまれた おとこのこだよ。"
  },
  {
    "id": "g2-core-kanji-115",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「店」の よみかたは どれ？",
    "choices": [
      "みせ",
      "にく",
      "にせ",
      "みち"
    ],
    "answer": "みせ",
    "explanation": "「みせ」は、ものを うっている ところを いうよ。",
    "hint": "ものを うっている ところだよ。"
  },
  {
    "id": "g2-core-kanji-116",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「点」の よみかたは どれ？",
    "choices": [
      "でん",
      "てん",
      "せん",
      "もん"
    ],
    "answer": "てん",
    "explanation": "「てん」と よむよ。まるい しるしを いうよ。",
    "hint": "まるい しるしの ことだよ。"
  },
  {
    "id": "g2-core-kanji-117",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「電車」の よみかたは どれ？",
    "choices": [
      "でんちゃ",
      "てんしゃ",
      "でんしゃ",
      "でんし"
    ],
    "answer": "でんしゃ",
    "explanation": "せんろを はしる でんきの のりものを いうよ。「でんしゃ」と よむよ。",
    "hint": "せんろを はしる でんきの のりものだよ。"
  },
  {
    "id": "g2-core-kanji-118",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「刀」の よみかたは どれ？",
    "choices": [
      "かたな",
      "がたな",
      "かだな",
      "かたら"
    ],
    "answer": "かたな",
    "explanation": "「かたな」は、むかしの ひとが つかった ほそい どうぐを いうよ。",
    "hint": "むかしの ひとが つかった ほそい どうぐだよ。"
  },
  {
    "id": "g2-core-kanji-119",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「冬」の よみかたは どれ？",
    "choices": [
      "かう",
      "ふね",
      "ふゅ",
      "ふゆ"
    ],
    "answer": "ふゆ",
    "explanation": "「ふゆ」と よむよ。ゆきが ふる さむい きせつを いうよ。",
    "hint": "ゆきが ふる さむい きせつだよ。"
  },
  {
    "id": "g2-core-kanji-120",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「当たる」の よみかたは どれ？",
    "choices": [
      "あだる",
      "あたぬ",
      "あたる",
      "あったる"
    ],
    "answer": "あたる",
    "explanation": "ボールが まとに あたる ことを いうよ。「あたる」と よむよ。",
    "hint": "ボールが まとに ぶつかる ことだよ。"
  },
  {
    "id": "g2-core-kanji-121",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「東」の よみかたは どれ？",
    "choices": [
      "ひがし",
      "びがし",
      "ひがち",
      "ひかし"
    ],
    "answer": "ひがし",
    "explanation": "「ひがし」は、たいようが のぼる ほうを いうよ。",
    "hint": "たいようが のぼる ほうだよ。"
  },
  {
    "id": "g2-core-kanji-122",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「答える」の よみかたは どれ？",
    "choices": [
      "こだえる",
      "ごたえる",
      "こたえぬ",
      "こたえる"
    ],
    "answer": "こたえる",
    "explanation": "「こたえる」と よむよ。しつもんに こたえを いう ことを いうよ。",
    "hint": "しつもんに こたえを いう ことだよ。"
  },
  {
    "id": "g2-core-kanji-123",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「頭」の よみかたは どれ？",
    "choices": [
      "あだま",
      "あたま",
      "あったま",
      "たあま"
    ],
    "answer": "あたま",
    "explanation": "かみの けが ある ところを いうよ。「あたま」と よむよ。",
    "hint": "かみの けが ある ところだよ。"
  },
  {
    "id": "g2-core-kanji-124",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「同じ」の よみかたは どれ？",
    "choices": [
      "おらじ",
      "おじな",
      "おなじ",
      "おなぢ"
    ],
    "answer": "おなじ",
    "explanation": "「おなじ」は、そっくりで かわらない ことを いうよ。",
    "hint": "ふたつが そっくりで かわらない ことだよ。"
  },
  {
    "id": "g2-core-kanji-125",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「道」の よみかたは どれ？",
    "choices": [
      "いえ",
      "みち",
      "みなみ",
      "にち"
    ],
    "answer": "みち",
    "explanation": "「みち」と よむよ。ひとや くるまが とおる ところを いうよ。",
    "hint": "ひとや くるまが とおる ところだよ。"
  },
  {
    "id": "g2-core-kanji-126",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「読む」の よみかたは どれ？",
    "choices": [
      "むよ",
      "にわ",
      "まえ",
      "よむ"
    ],
    "answer": "よむ",
    "explanation": "ほんの じを めで おって わかる ことを いうよ。「よむ」と よむよ。",
    "hint": "ほんの じを めで おって わかる ことだよ。"
  },
  {
    "id": "g2-core-kanji-127",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「内」の よみかたは どれ？",
    "choices": [
      "みち",
      "うし",
      "うる",
      "うち"
    ],
    "answer": "うち",
    "explanation": "「うち」は、へやや はこの なかの ことを いうよ。",
    "hint": "へやや はこの なかの ことだよ。"
  },
  {
    "id": "g2-core-kanji-128",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「南」の よみかたは どれ？",
    "choices": [
      "みなみ",
      "になみ",
      "みらみ",
      "みなに"
    ],
    "answer": "みなみ",
    "explanation": "「みなみ」と よむよ。あたたかい ほうの むきを いうよ。",
    "hint": "あたたかい ほうの むきだよ。"
  },
  {
    "id": "g2-core-kanji-129",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「肉」の よみかたは どれ？",
    "choices": [
      "きく",
      "みく",
      "かく",
      "にく"
    ],
    "answer": "にく",
    "explanation": "ぎゅうにくや とりにくの ことを いうよ。「にく」と よむよ。",
    "hint": "ぎゅうや とりの たべものの ことだよ。"
  },
  {
    "id": "g2-core-kanji-130",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「馬」の よみかたは どれ？",
    "choices": [
      "うし",
      "まう",
      "うま",
      "うみ"
    ],
    "answer": "うま",
    "explanation": "「うま」は、ひひーんと なく どうぶつを いうよ。",
    "hint": "ひひーんと なく どうぶつだよ。"
  },
  {
    "id": "g2-core-kanji-131",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「売る」の よみかたは どれ？",
    "choices": [
      "きる",
      "よる",
      "うぬ",
      "うる"
    ],
    "answer": "うる",
    "explanation": "「うる」と よむよ。ものを わたして おかねを もらう ことを いうよ。",
    "hint": "おみせで ものを わたして おかねを もらうよ。"
  },
  {
    "id": "g2-core-kanji-132",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「買う」の よみかたは どれ？",
    "choices": [
      "かみ",
      "がう",
      "かう",
      "あう"
    ],
    "answer": "かう",
    "explanation": "おかねを はらって ものを てに いれる ことを いうよ。「かう」と よむよ。",
    "hint": "おかねを はらって ものを てに いれるよ。"
  },
  {
    "id": "g2-core-kanji-133",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「麦」の よみかたは どれ？",
    "choices": [
      "むぎ",
      "むぎちゃ",
      "にわ",
      "むき"
    ],
    "answer": "むぎ",
    "explanation": "「むぎ」は、おちゃや パンの もとに なる ものを いうよ。",
    "hint": "おちゃや パンの もとに なる ものだよ。"
  },
  {
    "id": "g2-core-kanji-134",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「半分」の よみかたは どれ？",
    "choices": [
      "わんぶん",
      "はんぶん",
      "はんぶ",
      "はぶん"
    ],
    "answer": "はんぶん",
    "explanation": "「はんぶん」と よむよ。ふたつに わけた ひとつを いうよ。",
    "hint": "ひとつの ものを ふたつに わけた ひとつだよ。"
  },
  {
    "id": "g2-core-kanji-135",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「一番」の よみかたは どれ？",
    "choices": [
      "いちば",
      "いしばん",
      "いっちばん",
      "いちばん"
    ],
    "answer": "いちばん",
    "explanation": "いちばん はじめの ことを いうよ。「いちばん」と よむよ。",
    "hint": "みんなの なかで さいしょの ことだよ。"
  },
  {
    "id": "g2-core-kanji-136",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「父」の よみかたは どれ？",
    "choices": [
      "ちかい",
      "しち",
      "ちち",
      "みせ"
    ],
    "answer": "ちち",
    "explanation": "「ちち」は、おとうさんの ことを いうよ。",
    "hint": "おとうさんの ことだよ。"
  },
  {
    "id": "g2-core-kanji-137",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「風」の よみかたは どれ？",
    "choices": [
      "かう",
      "かぜ",
      "はるかぜ",
      "がぜ"
    ],
    "answer": "かぜ",
    "explanation": "「かぜ」と よむよ。くうきの うごきを いうよ。",
    "hint": "そらを ふきぬける くうきの うごきだよ。"
  },
  {
    "id": "g2-core-kanji-138",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「分ける」の よみかたは どれ？",
    "choices": [
      "はける",
      "わげる",
      "わけぬ",
      "わける"
    ],
    "answer": "わける",
    "explanation": "ものを いくつかに わける ことを いうよ。「わける」と よむよ。",
    "hint": "ものを いくつかに する ことだよ。"
  },
  {
    "id": "g2-core-kanji-139",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「聞く」の よみかたは どれ？",
    "choices": [
      "ぎく",
      "なく",
      "きく",
      "ひく"
    ],
    "answer": "きく",
    "explanation": "「きく」は、みみで おとを ききとる ことを いうよ。",
    "hint": "みみで おとを ききとる ことだよ。"
  },
  {
    "id": "g2-core-kanji-140",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「米」の よみかたは どれ？",
    "choices": [
      "こめ",
      "ひる",
      "ごめ",
      "きる"
    ],
    "answer": "こめ",
    "explanation": "「こめ」と よむよ。ごはんに なる しろい つぶを いうよ。",
    "hint": "ごはんに なる しろい つぶだよ。"
  },
  {
    "id": "g2-core-kanji-141",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「歩く」の よみかたは どれ？",
    "choices": [
      "あるぐ",
      "あるっく",
      "あぬく",
      "あるく"
    ],
    "answer": "あるく",
    "explanation": "あしを つかって ゆっくり すすむ ことを いうよ。「あるく」と よむよ。",
    "hint": "あしを つかって ゆっくり すすむ ことだよ。"
  },
  {
    "id": "g2-core-kanji-142",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「母」の よみかたは どれ？",
    "choices": [
      "ははおや",
      "はは",
      "はわ",
      "はなす"
    ],
    "answer": "はは",
    "explanation": "「はは」は、おかあさんの ことを いうよ。",
    "hint": "おかあさんの ことだよ。"
  },
  {
    "id": "g2-core-kanji-143",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「夕方」の よみかたは どれ？",
    "choices": [
      "ゆうがた",
      "ゆうかた",
      "ゆうがだ",
      "ゆうがった"
    ],
    "answer": "ゆうがた",
    "explanation": "「ゆうがた」と よむよ。たいようが しずむころの じかんを いうよ。",
    "hint": "たいようが しずむころの じかんだよ。"
  },
  {
    "id": "g2-core-kanji-144",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「北」の よみかたは どれ？",
    "choices": [
      "きた",
      "きだ",
      "きる",
      "かう"
    ],
    "answer": "きた",
    "explanation": "さむい ほうの むきを いうよ。「きた」と よむよ。",
    "hint": "さむい ほうの むきだよ。"
  },
  {
    "id": "g2-core-kanji-146",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「妹」の よみかたは どれ？",
    "choices": [
      "いもうと",
      "いもと",
      "いもうとう",
      "いもうど"
    ],
    "answer": "いもうと",
    "explanation": "「いもうと」は、じぶんより あとに うまれた おんなのこの ことを いうよ。",
    "hint": "じぶんより あとに うまれた おんなのこだよ。"
  },
  {
    "id": "g2-core-kanji-147",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「一万」の よみかたは どれ？",
    "choices": [
      "いちま",
      "いっちまん",
      "いちまん",
      "いしまん"
    ],
    "answer": "いちまん",
    "explanation": "「いちまん」と よむよ。10000の かずの ことを いうよ。",
    "hint": "10000の かずの ことだよ。"
  },
  {
    "id": "g2-core-kanji-148",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「明るい」の よみかたは どれ？",
    "choices": [
      "あかぬい",
      "あがるい",
      "あかるい",
      "あかる"
    ],
    "answer": "あかるい",
    "explanation": "ひかりが あって よく みえる ようすを いうよ。「あかるい」と よむよ。",
    "hint": "ひかりが あって よく みえる ようすだよ。"
  },
  {
    "id": "g2-core-kanji-149",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「鳴く」の よみかたは どれ？",
    "choices": [
      "くに",
      "なぐ",
      "きく",
      "なく"
    ],
    "answer": "なく",
    "explanation": "「なく」は、とりや いぬが こえを だす ことを いうよ。",
    "hint": "とりや いぬが こえを だす ことだよ。"
  },
  {
    "id": "g2-core-kanji-150",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「毛」の よみかたは どれ？",
    "choices": [
      "へ",
      "け",
      "げ",
      "て"
    ],
    "answer": "け",
    "explanation": "「け」と よむよ。からだに はえる ほそい ものを いうよ。",
    "hint": "からだに はえる ほそい ものだよ。"
  },
  {
    "id": "g2-core-kanji-151",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「門」の よみかたは どれ？",
    "choices": [
      "ぼん",
      "もん",
      "めん",
      "もい"
    ],
    "answer": "もん",
    "explanation": "でいりぐちを いうよ。「もん」と よむよ。",
    "hint": "いえや がっこうの でいりぐちだよ。"
  },
  {
    "id": "g2-core-kanji-152",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「夜」の よみかたは どれ？",
    "choices": [
      "よぬ",
      "よる",
      "くる",
      "うる"
    ],
    "answer": "よる",
    "explanation": "「よる」は、ほしが みえる くらい じかんを いうよ。",
    "hint": "ほしが みえる くらい じかんだよ。"
  },
  {
    "id": "g2-core-kanji-153",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「野原」の よみかたは どれ？",
    "choices": [
      "のはら",
      "のわら",
      "ろはら",
      "のはな"
    ],
    "answer": "のはら",
    "explanation": "「のはら」と よむよ。くさが たくさん はえる ひろい ところを いうよ。",
    "hint": "くさが たくさん はえる ひろい ところだよ。"
  },
  {
    "id": "g2-core-kanji-154",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「友だち」の よみかたは どれ？",
    "choices": [
      "どもだち",
      "ともだし",
      "ともだち",
      "ともたち"
    ],
    "answer": "ともだち",
    "explanation": "いっしょに あそぶ なかよしの ひとを いうよ。「ともだち」と よむよ。",
    "hint": "いっしょに あそぶ なかよしの ひとだよ。"
  },
  {
    "id": "g2-core-kanji-155",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「用紙」の よみかたは どれ？",
    "choices": [
      "ようがみ",
      "ようじ",
      "もちし",
      "ようし"
    ],
    "answer": "ようし",
    "explanation": "「ようし」は、かくために つかう かみを いうよ。",
    "hint": "かくために つかう かみだよ。"
  },
  {
    "id": "g2-core-kanji-156",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「曜日」の よみかたは どれ？",
    "choices": [
      "よび",
      "ようひ",
      "ようび",
      "よびう"
    ],
    "answer": "ようび",
    "explanation": "「ようび」と よむよ。げつようびや かようびの ことを いうよ。",
    "hint": "げつや かなど、ひの なまえの まとまりだよ。"
  },
  {
    "id": "g2-core-kanji-157",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「来る」の よみかたは どれ？",
    "choices": [
      "よる",
      "ぐる",
      "つくる",
      "くる"
    ],
    "answer": "くる",
    "explanation": "むこうから こちらへ すすむ ことを いうよ。「くる」と よむよ。",
    "hint": "むこうから こちらへ すすむ ことだよ。"
  },
  {
    "id": "g2-core-kanji-158",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「里」の よみかたは どれ？",
    "choices": [
      "ざと",
      "さかな",
      "さと",
      "そと"
    ],
    "answer": "さと",
    "explanation": "「さと」は、むかし ひとが すんでいた ところを いうよ。",
    "hint": "むかし ひとが すんでいた ところだよ。"
  },
  {
    "id": "g2-core-kanji-159",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「理科」の よみかたは どれ？",
    "choices": [
      "よむ",
      "りが",
      "りか",
      "くる"
    ],
    "answer": "りか",
    "explanation": "「りか」と よむよ。しょくぶつや いきものを しらべる じかんを いうよ。",
    "hint": "しょくぶつや いきものを しらべる じかんだよ。"
  },
  {
    "id": "g2-core-kanji-160",
    "grade": 2,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "「話す」の よみかたは どれ？",
    "choices": [
      "はなつ",
      "はなす",
      "はらす",
      "わなす"
    ],
    "answer": "はなす",
    "explanation": "こえに だして あいてに つたえる ことを いうよ。「はなす」と よむよ。",
    "hint": "こえに だして あいてに つたえる ことだよ。"
  },
  {
    "id": "g2-core-math-001",
    "grade": 2,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "200は、10が なんこ あつまった かず？",
    "choices": [
      "2こ",
      "12こ",
      "20こ",
      "200こ"
    ],
    "answer": "20こ",
    "explanation": "10が 20こ あつまると 200に なるよ。",
    "hint": "10が 10こで 100だよ。"
  },
  {
    "id": "g2-core-math-002",
    "grade": 2,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "1000は、100が なんこ あつまった かず？",
    "choices": [
      "20こ",
      "10こ",
      "5こ",
      "100こ"
    ],
    "answer": "10こ",
    "explanation": "100が 10こ あつまると 1000に なるよ。",
    "hint": "100、200、300と かぞえよう。"
  },
  {
    "id": "g2-core-math-003",
    "grade": 2,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "100が 3こ あつまると いくつ？",
    "choices": [
      "300",
      "30",
      "130",
      "103"
    ],
    "answer": "300",
    "explanation": "100が 3こで 300に なるよ。",
    "hint": "100を 3かい たそう。"
  },
  {
    "id": "g2-core-math-004",
    "grade": 2,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "352の 100の くらいは なん？",
    "choices": [
      "5",
      "2",
      "7",
      "3"
    ],
    "answer": "3",
    "explanation": "352は 100が 3こ、10が 5こ、1が 2こだよ。",
    "hint": "いちばん ひだりの すうじを みよう。"
  },
  {
    "id": "g2-core-math-005",
    "grade": 2,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "352の 10の くらいは なん？",
    "choices": [
      "3",
      "2",
      "5",
      "7"
    ],
    "answer": "5",
    "explanation": "352の まんなかの すうじが 10の くらいだよ。",
    "hint": "まんなかの すうじを みよう。"
  },
  {
    "id": "g2-core-math-006",
    "grade": 2,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "352の 1の くらいは なん？",
    "choices": [
      "3",
      "2",
      "5",
      "4"
    ],
    "answer": "2",
    "explanation": "352の いちばん みぎの すうじが 1の くらいだよ。",
    "hint": "いちばん みぎの すうじを みよう。"
  },
  {
    "id": "g2-core-math-007",
    "grade": 2,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "999より 1 おおきい かずは？",
    "choices": [
      "1000",
      "990",
      "1099",
      "900"
    ],
    "answer": "1000",
    "explanation": "999の つぎは 1000だよ。",
    "hint": "999に 1を たそう。"
  },
  {
    "id": "g2-core-math-008",
    "grade": 2,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "1000より 1 ちいさい かずは？",
    "choices": [
      "899",
      "1099",
      "949",
      "999"
    ],
    "answer": "999",
    "explanation": "1000から 1を ひくと 999だよ。",
    "hint": "1000の すぐ まえの かずだよ。"
  },
  {
    "id": "g2-core-math-009",
    "grade": 2,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "10の くらいが 4、1の くらいが 8の かずは？",
    "choices": [
      "84",
      "58",
      "48",
      "38"
    ],
    "answer": "48",
    "explanation": "10が 4こと 1が 8こで 48だよ。",
    "hint": "10の くらいを ひだりに かこう。"
  },
  {
    "id": "g2-core-math-010",
    "grade": 2,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "36 ＋ 27 は いくつ？",
    "choices": [
      "53",
      "63",
      "73",
      "36"
    ],
    "answer": "63",
    "explanation": "1の くらいは 6＋7＝13で、1 くりあがるよ。こたえは 63だよ。",
    "hint": "27を わけて、36に たしてみよう。"
  },
  {
    "id": "g2-core-math-011",
    "grade": 2,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "58 ＋ 35 は いくつ？",
    "choices": [
      "93",
      "83",
      "103",
      "39"
    ],
    "answer": "93",
    "explanation": "1の くらいは 8＋5＝13で、1 くりあがるよ。こたえは 93だよ。",
    "hint": "35を わけて、58に たしてみよう。"
  },
  {
    "id": "g2-core-math-012",
    "grade": 2,
    "subject": "算数",
    "cat": "ひきざん",
    "type": "choice",
    "question": "74 － 28 は いくつ？",
    "choices": [
      "56",
      "36",
      "64",
      "46"
    ],
    "answer": "46",
    "explanation": "1の くらいが ひけないので、10を かりて ひくよ。こたえは 46だよ。",
    "hint": "74から 28を ひくよ。くらいに きをつけよう。"
  },
  {
    "id": "g2-core-math-013",
    "grade": 2,
    "subject": "算数",
    "cat": "ひきざん",
    "type": "choice",
    "question": "92 － 47 は いくつ？",
    "choices": [
      "55",
      "35",
      "45",
      "54"
    ],
    "answer": "45",
    "explanation": "1の くらいが ひけないので、10を かりて ひくよ。こたえは 45だよ。",
    "hint": "92から 47を ひくよ。くらいに きをつけよう。"
  },
  {
    "id": "g2-core-math-014",
    "grade": 2,
    "subject": "算数",
    "cat": "けいさん",
    "type": "choice",
    "question": "□ ＋ 26 ＝ 60。□に はいる かずは？",
    "choices": [
      "24",
      "34",
      "44",
      "86"
    ],
    "answer": "34",
    "explanation": "60から 26を ひくと 34だよ。",
    "hint": "60－26を かんがえよう。"
  },
  {
    "id": "g2-core-math-015",
    "grade": 2,
    "subject": "算数",
    "cat": "けいさん",
    "type": "choice",
    "question": "81 － □ ＝ 35。□に はいる かずは？",
    "choices": [
      "46",
      "36",
      "56",
      "116"
    ],
    "answer": "46",
    "explanation": "81から 35を ひくと 46だよ。",
    "hint": "81－35を かんがえよう。"
  },
  {
    "id": "g2-core-math-016",
    "grade": 2,
    "subject": "算数",
    "cat": "ひきざん",
    "type": "choice",
    "question": "100 － 38 は いくつ？",
    "choices": [
      "162",
      "92",
      "32",
      "62"
    ],
    "answer": "62",
    "explanation": "1の くらいが ひけないので、10を かりて ひくよ。こたえは 62だよ。",
    "hint": "100から 38を ひくよ。くらいに きをつけよう。"
  },
  {
    "id": "g2-core-math-017",
    "grade": 2,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "200 ＋ 300 は いくつ？",
    "choices": [
      "400",
      "600",
      "500",
      "470"
    ],
    "answer": "500",
    "explanation": "100の まとまりで かんがえると、200＋300＝500だよ。",
    "hint": "300を わけて、200に たしてみよう。"
  },
  {
    "id": "g2-core-math-018",
    "grade": 2,
    "subject": "算数",
    "cat": "ひきざん",
    "type": "choice",
    "question": "600 － 200 は いくつ？",
    "choices": [
      "500",
      "400",
      "300",
      "430"
    ],
    "answer": "400",
    "explanation": "100の まとまりで かんがえると、600－200＝400だよ。",
    "hint": "600から 200を ひくよ。くらいに きをつけよう。"
  },
  {
    "id": "g2-core-math-019",
    "grade": 2,
    "subject": "算数",
    "cat": "かけざん",
    "type": "choice",
    "question": "8 × 7 の こたえは？",
    "choices": [
      "56",
      "48",
      "64",
      "49"
    ],
    "answer": "56",
    "explanation": "8を 7かい たすと 56に なるよ。",
    "hint": "くくの ひょうを おもいだそう。"
  },
  {
    "id": "g2-core-math-020",
    "grade": 2,
    "subject": "算数",
    "cat": "かけざん",
    "type": "choice",
    "question": "かける かずが 1の とき、こたえは どうなる？",
    "choices": [
      "0に なる",
      "1に なる",
      "2ばいに なる",
      "かけられる かずと おなじ"
    ],
    "answer": "かけられる かずと おなじ",
    "explanation": "たとえば 5×1は、5が 1こで 5だよ。",
    "hint": "5×1で かんがえてみよう。"
  },
  {
    "id": "g2-core-math-021",
    "grade": 2,
    "subject": "算数",
    "cat": "かけざん",
    "type": "choice",
    "question": "かける かずが 0の とき、こたえは いくつ？",
    "choices": [
      "1",
      "10",
      "0",
      "かけられる かずと おなじ"
    ],
    "answer": "0",
    "explanation": "たとえば 5×0は、5が 0こだから 0だよ。",
    "hint": "5×0で かんがえてみよう。"
  },
  {
    "id": "g2-core-math-022",
    "grade": 2,
    "subject": "算数",
    "cat": "かけざん",
    "type": "choice",
    "question": "3 × 4と 4 × 3の こたえは おなじ？",
    "choices": [
      "ちがう",
      "おなじ",
      "3×4の ほうが おおきい",
      "4×3の ほうが おおきい"
    ],
    "answer": "おなじ",
    "explanation": "どちらも 12に なるよ。",
    "hint": "りょうほう けいさんしてみよう。"
  },
  {
    "id": "g2-core-math-025",
    "grade": 2,
    "subject": "算数",
    "cat": "ながさ",
    "type": "choice",
    "question": "1mは なんmm？",
    "choices": [
      "1000mm",
      "100mm",
      "500mm",
      "2000mm"
    ],
    "answer": "1000mm",
    "explanation": "1mは 100cmで、1cmは 10mmだから 1000mmだよ。",
    "hint": "まず cmに なおそう。"
  },
  {
    "id": "g2-core-math-027",
    "grade": 2,
    "subject": "算数",
    "cat": "かさ",
    "type": "choice",
    "question": "4Lは なんdL？",
    "choices": [
      "4dL",
      "14dL",
      "400dL",
      "40dL"
    ],
    "answer": "40dL",
    "explanation": "1Lが 10dLだから、4Lは 40dLだよ。",
    "hint": "10dLが 4こ あるよ。"
  },
  {
    "id": "g2-core-math-028",
    "grade": 2,
    "subject": "算数",
    "cat": "かさ",
    "type": "choice",
    "question": "10dLは なんL？",
    "choices": [
      "10L",
      "100L",
      "1L",
      "5L"
    ],
    "answer": "1L",
    "explanation": "10dL あつまると 1Lに なるよ。",
    "hint": "1Lが なんdLか おもいだそう。"
  },
  {
    "id": "g2-core-math-029",
    "grade": 2,
    "subject": "算数",
    "cat": "とけい",
    "type": "choice",
    "question": "3じかんは、なんぷん？",
    "choices": [
      "60ぷん",
      "180ぷん",
      "120ぷん",
      "100ぷん"
    ],
    "answer": "180ぷん",
    "explanation": "1じかんが 60ぷんだから、3じかんは 180ぷんだよ。",
    "hint": "60ぷんが 3こ あるよ。"
  },
  {
    "id": "g2-core-math-030",
    "grade": 2,
    "subject": "算数",
    "cat": "とけい",
    "type": "choice",
    "question": "2にちは、なんじかん？",
    "choices": [
      "48じかん",
      "24じかん",
      "12じかん",
      "60じかん"
    ],
    "answer": "48じかん",
    "explanation": "1にちが 24じかんだから、2にちは 48じかんだよ。",
    "hint": "24＋24を かんがえよう。"
  },
  {
    "id": "g2-core-math-031",
    "grade": 2,
    "subject": "算数",
    "cat": "とけい",
    "type": "choice",
    "question": "30ぷんは、1じかんの どれだけ？",
    "choices": [
      "ぜんぶ",
      "ぜんぶより おおい",
      "2ばい",
      "はんぶん"
    ],
    "answer": "はんぶん",
    "explanation": "60ぷんの はんぶんが 30ぷんだよ。",
    "hint": "60を はんぶんに してみよう。"
  },
  {
    "id": "g2-core-math-032",
    "grade": 2,
    "subject": "算数",
    "cat": "とけい",
    "type": "choice",
    "question": "ごぜん10じの 3じかん あとは、なんじ？",
    "choices": [
      "ごご2じ",
      "ごぜん1じ",
      "ごご1じ",
      "ごご10じ"
    ],
    "answer": "ごご1じ",
    "explanation": "10じから 3じかん たつと、12じを こえて ごご1じだよ。",
    "hint": "1じかんずつ すすめてみよう。"
  },
  {
    "id": "g2-core-math-033",
    "grade": 2,
    "subject": "算数",
    "cat": "とけい",
    "type": "choice",
    "question": "ごご3じの 1じかん まえは、なんじ？",
    "choices": [
      "ごご4じ",
      "ごご2じ",
      "ごぜん2じ",
      "ごご1じ"
    ],
    "answer": "ごご2じ",
    "explanation": "3じから 1じかん もどると 2じだよ。",
    "hint": "みじかい はりを 1つ もどそう。"
  },
  {
    "id": "g2-core-math-036",
    "grade": 2,
    "subject": "算数",
    "cat": "かたち",
    "type": "choice",
    "question": "おりがみを はんぶんに おると、どんな かたちに なる？",
    "choices": [
      "ちょうほうけい",
      "さんかくけい",
      "まる",
      "せいほうけい"
    ],
    "answer": "ちょうほうけい",
    "explanation": "おりがみを まっすぐ はんぶんに おると、ちょうほうけいに なるよ。",
    "hint": "おりがみで ためしてみよう。"
  },
  {
    "id": "g2-core-math-037",
    "grade": 2,
    "subject": "算数",
    "cat": "かたち",
    "type": "choice",
    "question": "ノートの かどは、どんな かど？",
    "choices": [
      "とがった かど",
      "まるい かど",
      "ばらばらの かど",
      "ちょっかく"
    ],
    "answer": "ちょっかく",
    "explanation": "ノートの かどは ちょっかくだよ。",
    "hint": "ノートの かどを みよう。"
  },
  {
    "id": "g2-core-math-038",
    "grade": 2,
    "subject": "算数",
    "cat": "かたち",
    "type": "choice",
    "question": "さんかくけいと しかくけい、へんが おおいのは どちら？",
    "choices": [
      "さんかくけい",
      "おなじ",
      "しかくけい",
      "わからない"
    ],
    "answer": "しかくけい",
    "explanation": "さんかくけいは 3ほん、しかくけいは 4ほんだよ。",
    "hint": "へんの かずを かぞえよう。"
  },
  {
    "id": "g2-core-math-039",
    "grade": 2,
    "subject": "算数",
    "cat": "かたち",
    "type": "choice",
    "question": "はこの たいらな ところを なんと いう？",
    "choices": [
      "へん",
      "めん",
      "てん",
      "まる"
    ],
    "answer": "めん",
    "explanation": "はこの たいらな ところを めんと いうよ。",
    "hint": "はこを さわって たしかめよう。"
  },
  {
    "id": "g2-core-math-040",
    "grade": 2,
    "subject": "算数",
    "cat": "ひょうとグラフ",
    "type": "choice",
    "question": "ひょうに かく まえに、まず なにを する？",
    "choices": [
      "かずを かぞえる",
      "いろを ぬる",
      "うたを うたう",
      "ねむる"
    ],
    "answer": "かずを かぞえる",
    "explanation": "まず かぞえてから、ひょうに かくよ。",
    "hint": "かぞえる ことが はじめだよ。"
  },
  {
    "id": "g2-core-math-041",
    "grade": 2,
    "subject": "算数",
    "cat": "ひょうとグラフ",
    "type": "choice",
    "question": "えを つかって かずを あらわす グラフは？",
    "choices": [
      "まるグラフ",
      "うたグラフ",
      "いろグラフ",
      "えグラフ"
    ],
    "answer": "えグラフ",
    "explanation": "えの かずで おおきさを あらわすのが えグラフだよ。",
    "hint": "えが ならんだ グラフを おもいだそう。"
  },
  {
    "id": "g2-core-math-042",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "1 × 1 は いくつ？",
    "choices": [
      "2",
      "11",
      "1",
      "3"
    ],
    "answer": "1",
    "explanation": "1を 1かい たすと 1に なるよ。",
    "hint": "くくの ひょうを おもいだそう。"
  },
  {
    "id": "g2-core-math-043",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "1 × 2 は いくつ？",
    "choices": [
      "1",
      "2",
      "4",
      "12"
    ],
    "answer": "2",
    "explanation": "1の だんの 2ばんめは 2だよ。",
    "hint": "1の だんで かんがえよう。"
  },
  {
    "id": "g2-core-math-044",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "1 × 3 は いくつ？",
    "choices": [
      "3",
      "2",
      "6",
      "13"
    ],
    "answer": "3",
    "explanation": "1×3は、1が 3こで 3だよ。",
    "hint": "1が 3こ あると かんがえよう。"
  },
  {
    "id": "g2-core-math-045",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "1 × 4 は いくつ？",
    "choices": [
      "3",
      "8",
      "14",
      "4"
    ],
    "answer": "4",
    "explanation": "1を 4かい たすと 4に なるよ。",
    "hint": "くくの ひょうを おもいだそう。"
  },
  {
    "id": "g2-core-math-046",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "1 × 5 は いくつ？",
    "choices": [
      "4",
      "10",
      "5",
      "15"
    ],
    "answer": "5",
    "explanation": "1の だんの 5ばんめは 5だよ。",
    "hint": "1の だんで かんがえよう。"
  },
  {
    "id": "g2-core-math-047",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "1 × 6 は いくつ？",
    "choices": [
      "5",
      "6",
      "12",
      "16"
    ],
    "answer": "6",
    "explanation": "1×6は、1が 6こで 6だよ。",
    "hint": "1が 6こ あると かんがえよう。"
  },
  {
    "id": "g2-core-math-048",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "1 × 7 は いくつ？",
    "choices": [
      "7",
      "6",
      "14",
      "17"
    ],
    "answer": "7",
    "explanation": "1を 7かい たすと 7に なるよ。",
    "hint": "くくの ひょうを おもいだそう。"
  },
  {
    "id": "g2-core-math-049",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "1 × 8 は いくつ？",
    "choices": [
      "7",
      "16",
      "18",
      "8"
    ],
    "answer": "8",
    "explanation": "1の だんの 8ばんめは 8だよ。",
    "hint": "1の だんで かんがえよう。"
  },
  {
    "id": "g2-core-math-050",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "1 × 9 は いくつ？",
    "choices": [
      "8",
      "18",
      "9",
      "19"
    ],
    "answer": "9",
    "explanation": "1×9は、1が 9こで 9だよ。",
    "hint": "1が 9こ あると かんがえよう。"
  },
  {
    "id": "g2-core-math-051",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "2 × 1 は いくつ？",
    "choices": [
      "4",
      "2",
      "1",
      "12"
    ],
    "answer": "2",
    "explanation": "2を 1かい たすと 2に なるよ。",
    "hint": "くくの ひょうを おもいだそう。"
  },
  {
    "id": "g2-core-math-052",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "2 × 2 は いくつ？",
    "choices": [
      "4",
      "2",
      "6",
      "14"
    ],
    "answer": "4",
    "explanation": "2の だんの 2ばんめは 4だよ。",
    "hint": "2の だんで かんがえよう。"
  },
  {
    "id": "g2-core-math-053",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "2 × 3 は いくつ？",
    "choices": [
      "4",
      "8",
      "3",
      "6"
    ],
    "answer": "6",
    "explanation": "2×3は、2が 3こで 6だよ。",
    "hint": "2が 3こ あると かんがえよう。"
  },
  {
    "id": "g2-core-math-054",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "2 × 4 は いくつ？",
    "choices": [
      "6",
      "10",
      "8",
      "4"
    ],
    "answer": "8",
    "explanation": "2を 4かい たすと 8に なるよ。",
    "hint": "くくの ひょうを おもいだそう。"
  },
  {
    "id": "g2-core-math-055",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "2 × 5 は いくつ？",
    "choices": [
      "8",
      "10",
      "12",
      "5"
    ],
    "answer": "10",
    "explanation": "2の だんの 5ばんめは 10だよ。",
    "hint": "2の だんで かんがえよう。"
  },
  {
    "id": "g2-core-math-056",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "2 × 6 は いくつ？",
    "choices": [
      "12",
      "10",
      "14",
      "6"
    ],
    "answer": "12",
    "explanation": "2×6は、2が 6こで 12だよ。",
    "hint": "2が 6こ あると かんがえよう。"
  },
  {
    "id": "g2-core-math-057",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "2 × 7 は いくつ？",
    "choices": [
      "12",
      "16",
      "7",
      "14"
    ],
    "answer": "14",
    "explanation": "2を 7かい たすと 14に なるよ。",
    "hint": "くくの ひょうを おもいだそう。"
  },
  {
    "id": "g2-core-math-058",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "2 × 8 は いくつ？",
    "choices": [
      "14",
      "18",
      "16",
      "8"
    ],
    "answer": "16",
    "explanation": "2の だんの 8ばんめは 16だよ。",
    "hint": "2の だんで かんがえよう。"
  },
  {
    "id": "g2-core-math-059",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "2 × 9 は いくつ？",
    "choices": [
      "16",
      "18",
      "20",
      "9"
    ],
    "answer": "18",
    "explanation": "2×9は、2が 9こで 18だよ。",
    "hint": "2が 9こ あると かんがえよう。"
  },
  {
    "id": "g2-core-math-060",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "3 × 1 は いくつ？",
    "choices": [
      "3",
      "6",
      "2",
      "13"
    ],
    "answer": "3",
    "explanation": "3を 1かい たすと 3に なるよ。",
    "hint": "くくの ひょうを おもいだそう。"
  },
  {
    "id": "g2-core-math-061",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "3 × 2 は いくつ？",
    "choices": [
      "3",
      "9",
      "4",
      "6"
    ],
    "answer": "6",
    "explanation": "3の だんの 2ばんめは 6だよ。",
    "hint": "3の だんで かんがえよう。"
  },
  {
    "id": "g2-core-math-062",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "3 × 3 は いくつ？",
    "choices": [
      "6",
      "12",
      "9",
      "19"
    ],
    "answer": "9",
    "explanation": "3×3は、3が 3こで 9だよ。",
    "hint": "3が 3こ あると かんがえよう。"
  },
  {
    "id": "g2-core-math-063",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "3 × 4 は いくつ？",
    "choices": [
      "9",
      "12",
      "15",
      "8"
    ],
    "answer": "12",
    "explanation": "3を 4かい たすと 12に なるよ。",
    "hint": "くくの ひょうを おもいだそう。"
  },
  {
    "id": "g2-core-math-064",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "3 × 5 は いくつ？",
    "choices": [
      "15",
      "12",
      "18",
      "10"
    ],
    "answer": "15",
    "explanation": "3の だんの 5ばんめは 15だよ。",
    "hint": "3の だんで かんがえよう。"
  },
  {
    "id": "g2-core-math-065",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "3 × 6 は いくつ？",
    "choices": [
      "15",
      "21",
      "12",
      "18"
    ],
    "answer": "18",
    "explanation": "3×6は、3が 6こで 18だよ。",
    "hint": "3が 6こ あると かんがえよう。"
  },
  {
    "id": "g2-core-math-066",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "3 × 7 は いくつ？",
    "choices": [
      "18",
      "24",
      "21",
      "14"
    ],
    "answer": "21",
    "explanation": "3を 7かい たすと 21に なるよ。",
    "hint": "くくの ひょうを おもいだそう。"
  },
  {
    "id": "g2-core-math-067",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "3 × 8 は いくつ？",
    "choices": [
      "21",
      "24",
      "27",
      "16"
    ],
    "answer": "24",
    "explanation": "3の だんの 8ばんめは 24だよ。",
    "hint": "3の だんで かんがえよう。"
  },
  {
    "id": "g2-core-math-068",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "3 × 9 は いくつ？",
    "choices": [
      "27",
      "24",
      "30",
      "18"
    ],
    "answer": "27",
    "explanation": "3×9は、3が 9こで 27だよ。",
    "hint": "3が 9こ あると かんがえよう。"
  },
  {
    "id": "g2-core-math-069",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "4 × 1 は いくつ？",
    "choices": [
      "8",
      "3",
      "14",
      "4"
    ],
    "answer": "4",
    "explanation": "4を 1かい たすと 4に なるよ。",
    "hint": "くくの ひょうを おもいだそう。"
  },
  {
    "id": "g2-core-math-070",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "4 × 2 は いくつ？",
    "choices": [
      "4",
      "12",
      "8",
      "6"
    ],
    "answer": "8",
    "explanation": "4の だんの 2ばんめは 8だよ。",
    "hint": "4の だんで かんがえよう。"
  },
  {
    "id": "g2-core-math-071",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "4 × 3 は いくつ？",
    "choices": [
      "8",
      "12",
      "16",
      "9"
    ],
    "answer": "12",
    "explanation": "4×3は、4が 3こで 12だよ。",
    "hint": "4が 3こ あると かんがえよう。"
  },
  {
    "id": "g2-core-math-072",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "4 × 4 は いくつ？",
    "choices": [
      "16",
      "12",
      "20",
      "8"
    ],
    "answer": "16",
    "explanation": "4を 4かい たすと 16に なるよ。",
    "hint": "くくの ひょうを おもいだそう。"
  },
  {
    "id": "g2-core-math-073",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "4 × 5 は いくつ？",
    "choices": [
      "16",
      "24",
      "15",
      "20"
    ],
    "answer": "20",
    "explanation": "4の だんの 5ばんめは 20だよ。",
    "hint": "4の だんで かんがえよう。"
  },
  {
    "id": "g2-core-math-074",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "4 × 6 は いくつ？",
    "choices": [
      "20",
      "28",
      "24",
      "18"
    ],
    "answer": "24",
    "explanation": "4×6は、4が 6こで 24だよ。",
    "hint": "4が 6こ あると かんがえよう。"
  },
  {
    "id": "g2-core-math-075",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "4 × 7 は いくつ？",
    "choices": [
      "24",
      "28",
      "32",
      "21"
    ],
    "answer": "28",
    "explanation": "4を 7かい たすと 28に なるよ。",
    "hint": "くくの ひょうを おもいだそう。"
  },
  {
    "id": "g2-core-math-076",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "4 × 8 は いくつ？",
    "choices": [
      "32",
      "28",
      "36",
      "24"
    ],
    "answer": "32",
    "explanation": "4の だんの 8ばんめは 32だよ。",
    "hint": "4の だんで かんがえよう。"
  },
  {
    "id": "g2-core-math-077",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "4 × 9 は いくつ？",
    "choices": [
      "32",
      "40",
      "27",
      "36"
    ],
    "answer": "36",
    "explanation": "4×9は、4が 9こで 36だよ。",
    "hint": "4が 9こ あると かんがえよう。"
  },
  {
    "id": "g2-core-math-078",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "5 × 1 は いくつ？",
    "choices": [
      "10",
      "4",
      "5",
      "15"
    ],
    "answer": "5",
    "explanation": "5を 1かい たすと 5に なるよ。",
    "hint": "くくの ひょうを おもいだそう。"
  },
  {
    "id": "g2-core-math-079",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "5 × 2 は いくつ？",
    "choices": [
      "5",
      "10",
      "15",
      "8"
    ],
    "answer": "10",
    "explanation": "5の だんの 2ばんめは 10だよ。",
    "hint": "5の だんで かんがえよう。"
  },
  {
    "id": "g2-core-math-080",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "5 × 3 は いくつ？",
    "choices": [
      "15",
      "10",
      "20",
      "12"
    ],
    "answer": "15",
    "explanation": "5×3は、5が 3こで 15だよ。",
    "hint": "5が 3こ あると かんがえよう。"
  },
  {
    "id": "g2-core-math-081",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "5 × 4 は いくつ？",
    "choices": [
      "15",
      "25",
      "16",
      "20"
    ],
    "answer": "20",
    "explanation": "5を 4かい たすと 20に なるよ。",
    "hint": "くくの ひょうを おもいだそう。"
  },
  {
    "id": "g2-core-math-082",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "5 × 5 は いくつ？",
    "choices": [
      "20",
      "30",
      "25",
      "10"
    ],
    "answer": "25",
    "explanation": "5の だんの 5ばんめは 25だよ。",
    "hint": "5の だんで かんがえよう。"
  },
  {
    "id": "g2-core-math-083",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "5 × 6 は いくつ？",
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
    "id": "g2-core-math-084",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "5 × 7 は いくつ？",
    "choices": [
      "35",
      "30",
      "40",
      "28"
    ],
    "answer": "35",
    "explanation": "5を 7かい たすと 35に なるよ。",
    "hint": "くくの ひょうを おもいだそう。"
  },
  {
    "id": "g2-core-math-085",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "5 × 8 は いくつ？",
    "choices": [
      "35",
      "45",
      "32",
      "40"
    ],
    "answer": "40",
    "explanation": "5の だんの 8ばんめは 40だよ。",
    "hint": "5の だんで かんがえよう。"
  },
  {
    "id": "g2-core-math-086",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "5 × 9 は いくつ？",
    "choices": [
      "40",
      "50",
      "45",
      "36"
    ],
    "answer": "45",
    "explanation": "5×9は、5が 9こで 45だよ。",
    "hint": "5が 9こ あると かんがえよう。"
  },
  {
    "id": "g2-core-math-087",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "6 × 1 は いくつ？",
    "choices": [
      "12",
      "6",
      "5",
      "16"
    ],
    "answer": "6",
    "explanation": "6を 1かい たすと 6に なるよ。",
    "hint": "くくの ひょうを おもいだそう。"
  },
  {
    "id": "g2-core-math-088",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "6 × 2 は いくつ？",
    "choices": [
      "12",
      "6",
      "18",
      "10"
    ],
    "answer": "12",
    "explanation": "6の だんの 2ばんめは 12だよ。",
    "hint": "6の だんで かんがえよう。"
  },
  {
    "id": "g2-core-math-089",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "6 × 3 は いくつ？",
    "choices": [
      "12",
      "24",
      "15",
      "18"
    ],
    "answer": "18",
    "explanation": "6×3は、6が 3こで 18だよ。",
    "hint": "6が 3こ あると かんがえよう。"
  },
  {
    "id": "g2-core-math-090",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "6 × 4 は いくつ？",
    "choices": [
      "18",
      "30",
      "24",
      "20"
    ],
    "answer": "24",
    "explanation": "6を 4かい たすと 24に なるよ。",
    "hint": "くくの ひょうを おもいだそう。"
  },
  {
    "id": "g2-core-math-091",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "6 × 5 は いくつ？",
    "choices": [
      "24",
      "30",
      "36",
      "25"
    ],
    "answer": "30",
    "explanation": "6の だんの 5ばんめは 30だよ。",
    "hint": "6の だんで かんがえよう。"
  },
  {
    "id": "g2-core-math-092",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "6 × 6 は いくつ？",
    "choices": [
      "36",
      "30",
      "42",
      "12"
    ],
    "answer": "36",
    "explanation": "6×6は、6が 6こで 36だよ。",
    "hint": "6が 6こ あると かんがえよう。"
  },
  {
    "id": "g2-core-math-093",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "6 × 7 は いくつ？",
    "choices": [
      "36",
      "48",
      "35",
      "42"
    ],
    "answer": "42",
    "explanation": "6を 7かい たすと 42に なるよ。",
    "hint": "くくの ひょうを おもいだそう。"
  },
  {
    "id": "g2-core-math-094",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "6 × 8 は いくつ？",
    "choices": [
      "42",
      "54",
      "48",
      "40"
    ],
    "answer": "48",
    "explanation": "6の だんの 8ばんめは 48だよ。",
    "hint": "6の だんで かんがえよう。"
  },
  {
    "id": "g2-core-math-095",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "6 × 9 は いくつ？",
    "choices": [
      "48",
      "54",
      "60",
      "45"
    ],
    "answer": "54",
    "explanation": "6×9は、6が 9こで 54だよ。",
    "hint": "6が 9こ あると かんがえよう。"
  },
  {
    "id": "g2-core-math-096",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "7 × 1 は いくつ？",
    "choices": [
      "7",
      "14",
      "6",
      "17"
    ],
    "answer": "7",
    "explanation": "7を 1かい たすと 7に なるよ。",
    "hint": "くくの ひょうを おもいだそう。"
  },
  {
    "id": "g2-core-math-097",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "7 × 2 は いくつ？",
    "choices": [
      "7",
      "21",
      "12",
      "14"
    ],
    "answer": "14",
    "explanation": "7の だんの 2ばんめは 14だよ。",
    "hint": "7の だんで かんがえよう。"
  },
  {
    "id": "g2-core-math-098",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "7 × 3 は いくつ？",
    "choices": [
      "14",
      "28",
      "21",
      "18"
    ],
    "answer": "21",
    "explanation": "7×3は、7が 3こで 21だよ。",
    "hint": "7が 3こ あると かんがえよう。"
  },
  {
    "id": "g2-core-math-099",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "7 × 4 は いくつ？",
    "choices": [
      "21",
      "28",
      "35",
      "24"
    ],
    "answer": "28",
    "explanation": "7を 4かい たすと 28に なるよ。",
    "hint": "くくの ひょうを おもいだそう。"
  },
  {
    "id": "g2-core-math-100",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "7 × 5 は いくつ？",
    "choices": [
      "35",
      "28",
      "42",
      "30"
    ],
    "answer": "35",
    "explanation": "7の だんの 5ばんめは 35だよ。",
    "hint": "7の だんで かんがえよう。"
  },
  {
    "id": "g2-core-math-101",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "7 × 6 は いくつ？",
    "choices": [
      "35",
      "49",
      "36",
      "42"
    ],
    "answer": "42",
    "explanation": "7×6は、7が 6こで 42だよ。",
    "hint": "7が 6こ あると かんがえよう。"
  },
  {
    "id": "g2-core-math-102",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "7 × 7 は いくつ？",
    "choices": [
      "42",
      "56",
      "49",
      "14"
    ],
    "answer": "49",
    "explanation": "7を 7かい たすと 49に なるよ。",
    "hint": "くくの ひょうを おもいだそう。"
  },
  {
    "id": "g2-core-math-103",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "7 × 8 は いくつ？",
    "choices": [
      "49",
      "56",
      "63",
      "48"
    ],
    "answer": "56",
    "explanation": "7の だんの 8ばんめは 56だよ。",
    "hint": "7の だんで かんがえよう。"
  },
  {
    "id": "g2-core-math-104",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "7 × 9 は いくつ？",
    "choices": [
      "63",
      "56",
      "70",
      "54"
    ],
    "answer": "63",
    "explanation": "7×9は、7が 9こで 63だよ。",
    "hint": "7が 9こ あると かんがえよう。"
  },
  {
    "id": "g2-core-math-105",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "8 × 1 は いくつ？",
    "choices": [
      "16",
      "7",
      "18",
      "8"
    ],
    "answer": "8",
    "explanation": "8を 1かい たすと 8に なるよ。",
    "hint": "くくの ひょうを おもいだそう。"
  },
  {
    "id": "g2-core-math-106",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "8 × 2 は いくつ？",
    "choices": [
      "8",
      "24",
      "16",
      "14"
    ],
    "answer": "16",
    "explanation": "8の だんの 2ばんめは 16だよ。",
    "hint": "8の だんで かんがえよう。"
  },
  {
    "id": "g2-core-math-107",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "8 × 3 は いくつ？",
    "choices": [
      "16",
      "24",
      "32",
      "21"
    ],
    "answer": "24",
    "explanation": "8×3は、8が 3こで 24だよ。",
    "hint": "8が 3こ あると かんがえよう。"
  },
  {
    "id": "g2-core-math-108",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "8 × 4 は いくつ？",
    "choices": [
      "32",
      "24",
      "40",
      "28"
    ],
    "answer": "32",
    "explanation": "8を 4かい たすと 32に なるよ。",
    "hint": "くくの ひょうを おもいだそう。"
  },
  {
    "id": "g2-core-math-109",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "8 × 5 は いくつ？",
    "choices": [
      "32",
      "48",
      "35",
      "40"
    ],
    "answer": "40",
    "explanation": "8の だんの 5ばんめは 40だよ。",
    "hint": "8の だんで かんがえよう。"
  },
  {
    "id": "g2-core-math-110",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "8 × 6 は いくつ？",
    "choices": [
      "40",
      "56",
      "48",
      "42"
    ],
    "answer": "48",
    "explanation": "8×6は、8が 6こで 48だよ。",
    "hint": "8が 6こ あると かんがえよう。"
  },
  {
    "id": "g2-core-math-112",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "8 × 8 は いくつ？",
    "choices": [
      "56",
      "64",
      "72",
      "16"
    ],
    "answer": "64",
    "explanation": "8の だんの 8ばんめは 64だよ。",
    "hint": "8の だんで かんがえよう。"
  },
  {
    "id": "g2-core-math-113",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "8 × 9 は いくつ？",
    "choices": [
      "72",
      "64",
      "80",
      "63"
    ],
    "answer": "72",
    "explanation": "8×9は、8が 9こで 72だよ。",
    "hint": "8が 9こ あると かんがえよう。"
  },
  {
    "id": "g2-core-math-114",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "9 × 1 は いくつ？",
    "choices": [
      "18",
      "8",
      "19",
      "9"
    ],
    "answer": "9",
    "explanation": "9を 1かい たすと 9に なるよ。",
    "hint": "くくの ひょうを おもいだそう。"
  },
  {
    "id": "g2-core-math-115",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "9 × 2 は いくつ？",
    "choices": [
      "9",
      "27",
      "18",
      "16"
    ],
    "answer": "18",
    "explanation": "9の だんの 2ばんめは 18だよ。",
    "hint": "9の だんで かんがえよう。"
  },
  {
    "id": "g2-core-math-116",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "9 × 3 は いくつ？",
    "choices": [
      "18",
      "27",
      "36",
      "24"
    ],
    "answer": "27",
    "explanation": "9×3は、9が 3こで 27だよ。",
    "hint": "9が 3こ あると かんがえよう。"
  },
  {
    "id": "g2-core-math-117",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "9 × 4 は いくつ？",
    "choices": [
      "36",
      "27",
      "45",
      "32"
    ],
    "answer": "36",
    "explanation": "9を 4かい たすと 36に なるよ。",
    "hint": "くくの ひょうを おもいだそう。"
  },
  {
    "id": "g2-core-math-118",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "9 × 5 は いくつ？",
    "choices": [
      "36",
      "54",
      "40",
      "45"
    ],
    "answer": "45",
    "explanation": "9の だんの 5ばんめは 45だよ。",
    "hint": "9の だんで かんがえよう。"
  },
  {
    "id": "g2-core-math-119",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "9 × 6 は いくつ？",
    "choices": [
      "45",
      "63",
      "54",
      "48"
    ],
    "answer": "54",
    "explanation": "9×6は、9が 6こで 54だよ。",
    "hint": "9が 6こ あると かんがえよう。"
  },
  {
    "id": "g2-core-math-120",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "9 × 7 は いくつ？",
    "choices": [
      "54",
      "63",
      "72",
      "56"
    ],
    "answer": "63",
    "explanation": "9を 7かい たすと 63に なるよ。",
    "hint": "くくの ひょうを おもいだそう。"
  },
  {
    "id": "g2-core-math-121",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "9 × 8 は いくつ？",
    "choices": [
      "72",
      "63",
      "81",
      "64"
    ],
    "answer": "72",
    "explanation": "9の だんの 8ばんめは 72だよ。",
    "hint": "9の だんで かんがえよう。"
  },
  {
    "id": "g2-core-math-122",
    "grade": 2,
    "subject": "算数",
    "cat": "くく",
    "type": "choice",
    "question": "9 × 9 は いくつ？",
    "choices": [
      "72",
      "90",
      "18",
      "81"
    ],
    "answer": "81",
    "explanation": "9×9は、9が 9こで 81だよ。",
    "hint": "9が 9こ あると かんがえよう。"
  },
  {
    "id": "g2-core-life-001",
    "grade": 2,
    "subject": "生活",
    "cat": "まちたんけん",
    "type": "choice",
    "question": "まちたんけんで みつけた ばしょを かきこむ ものは？",
    "choices": [
      "メモちょう",
      "しゃしん",
      "てがみ",
      "ちず"
    ],
    "answer": "ちず",
    "explanation": "ちずに かくと ばしょが わかりやすく なるよ。",
    "hint": "みちや たてものを かく ものだよ。"
  },
  {
    "id": "g2-core-life-002",
    "grade": 2,
    "subject": "生活",
    "cat": "まちたんけん",
    "type": "choice",
    "question": "みつけた ことを わすれないように かく ものは？",
    "choices": [
      "メモ",
      "ちず",
      "てがみ",
      "しゃしんだけ"
    ],
    "answer": "メモ",
    "explanation": "メモに かくと わすれずに のこせるよ。",
    "hint": "そのばで かく ものだよ。"
  },
  {
    "id": "g2-core-life-003",
    "grade": 2,
    "subject": "生活",
    "cat": "まちたんけん",
    "type": "choice",
    "question": "おみせの ひとに はなすときの ことばは？",
    "choices": [
      "おおきな こえ",
      "ていねいな ことば",
      "ともだちことばだけ",
      "だまったまま"
    ],
    "answer": "ていねいな ことば",
    "explanation": "ていねいな ことばで はなすと きもちが つたわるよ。",
    "hint": "すみませんと いって はなそう。"
  },
  {
    "id": "g2-core-life-004",
    "grade": 2,
    "subject": "生活",
    "cat": "まちたんけん",
    "type": "choice",
    "question": "まちの ひとに しつもんする まえに する ことは？",
    "choices": [
      "はしる",
      "かくれる",
      "あいさつ",
      "ものを とる"
    ],
    "answer": "あいさつ",
    "explanation": "あいさつを してから きくと よいよ。",
    "hint": "こんにちはと いおう。"
  },
  {
    "id": "g2-core-life-005",
    "grade": 2,
    "subject": "生活",
    "cat": "まちたんけん",
    "type": "choice",
    "question": "ほんを かりたり よんだり できる ばしょは？",
    "choices": [
      "びょういん",
      "ゆうびんきょく",
      "こうばん",
      "としょかん"
    ],
    "answer": "としょかん",
    "explanation": "としょかんでは ほんを かりたり よんだり できるよ。",
    "hint": "ほんが たくさん ある ばしょだよ。"
  },
  {
    "id": "g2-core-life-006",
    "grade": 2,
    "subject": "生活",
    "cat": "まちたんけん",
    "type": "choice",
    "question": "まちの ひとが あつまって あつまりを する ばしょは？",
    "choices": [
      "こうみんかん",
      "としょかん",
      "びょういん",
      "ゆうびんきょく"
    ],
    "answer": "こうみんかん",
    "explanation": "こうみんかんでは まちの ひとが あつまるよ。",
    "hint": "おまつりの そうだんも する ばしょだよ。"
  },
  {
    "id": "g2-core-life-007",
    "grade": 2,
    "subject": "生活",
    "cat": "まちたんけん",
    "type": "choice",
    "question": "てがみを だしたり うけとったり する ばしょは？",
    "choices": [
      "としょかん",
      "ゆうびんきょく",
      "びょういん",
      "こうみんかん"
    ],
    "answer": "ゆうびんきょく",
    "explanation": "ゆうびんきょくで てがみを だせるよ。",
    "hint": "きってを うる ばしょでも あるよ。"
  },
  {
    "id": "g2-core-life-008",
    "grade": 2,
    "subject": "生活",
    "cat": "まちたんけん",
    "type": "choice",
    "question": "びょうきや けがを みて もらう ばしょは？",
    "choices": [
      "としょかん",
      "ゆうびんきょく",
      "びょういん",
      "こうみんかん"
    ],
    "answer": "びょういん",
    "explanation": "びょういんで おいしゃさんに みて もらえるよ。",
    "hint": "けがを したときに いく ばしょだよ。"
  },
  {
    "id": "g2-core-life-009",
    "grade": 2,
    "subject": "生活",
    "cat": "まちたんけん",
    "type": "choice",
    "question": "まちたんけんで みちを あるくとき きをつける ものは？",
    "choices": [
      "そらの くも",
      "きの は",
      "ともだちの くつ",
      "くるまや じてんしゃ"
    ],
    "answer": "くるまや じてんしゃ",
    "explanation": "くるまや じてんしゃに きをつけて あるこう。",
    "hint": "みちを とおる ものだよ。"
  },
  {
    "id": "g2-core-life-010",
    "grade": 2,
    "subject": "生活",
    "cat": "まちたんけん",
    "type": "choice",
    "question": "おみせの ひとの はなしは どう きく？",
    "choices": [
      "さいごまで きく",
      "とちゅうで はなす",
      "よそを みる",
      "ともだちと しゃべる"
    ],
    "answer": "さいごまで きく",
    "explanation": "さいごまで きくと よく わかるよ。",
    "hint": "はなしが おわるまで まとう。"
  },
  {
    "id": "g2-core-life-011",
    "grade": 2,
    "subject": "生活",
    "cat": "しょくぶつ",
    "type": "choice",
    "question": "あさがおの ようすを まいにち みる カードは どれ？",
    "choices": [
      "きゅうしょくの カード",
      "かんさつカード",
      "としょカード",
      "でんしゃの きっぷ"
    ],
    "answer": "かんさつカード",
    "explanation": "かんさつカードに ようすを かくよ。",
    "hint": "えや ことばで かく カードだよ。"
  },
  {
    "id": "g2-core-life-012",
    "grade": 2,
    "subject": "生活",
    "cat": "しょくぶつ",
    "type": "choice",
    "question": "やさいの そだちを えや ことばで かく ものは？",
    "choices": [
      "てがみ",
      "ちず",
      "かんさつカード",
      "しんぶん"
    ],
    "answer": "かんさつカード",
    "explanation": "かんさつカードに そだちを かけるよ。",
    "hint": "おおきく なった ようすを かこう。"
  },
  {
    "id": "g2-core-life-013",
    "grade": 2,
    "subject": "生活",
    "cat": "しょくぶつ",
    "type": "choice",
    "question": "しょくぶつが そだつのに つちの ほかに いる ものは？",
    "choices": [
      "いし",
      "すなだけ",
      "かみ",
      "みず"
    ],
    "answer": "みず",
    "explanation": "みずが ないと しょくぶつは かれて しまうよ。",
    "hint": "ジョウロで やる ものだよ。"
  },
  {
    "id": "g2-core-life-014",
    "grade": 2,
    "subject": "生活",
    "cat": "しょくぶつ",
    "type": "choice",
    "question": "しょくぶつに たいようから とどく ものは？",
    "choices": [
      "ひかり",
      "あめ",
      "かぜだけ",
      "おと"
    ],
    "answer": "ひかり",
    "explanation": "ひかりを うけて しょくぶつは そだつよ。",
    "hint": "あかるく あたたかい ものだよ。"
  },
  {
    "id": "g2-core-life-015",
    "grade": 2,
    "subject": "生活",
    "cat": "いきもの",
    "type": "choice",
    "question": "うさぎに えさを あげたり そうじしたり する ことは？",
    "choices": [
      "あそびだけ",
      "せわ",
      "さんぽだけ",
      "ねる こと"
    ],
    "answer": "せわ",
    "explanation": "えさや そうじを するのが せわだよ。",
    "hint": "まいにち する ことだよ。"
  },
  {
    "id": "g2-core-life-016",
    "grade": 2,
    "subject": "生活",
    "cat": "きせつ",
    "type": "choice",
    "question": "はるに きの えだに でる ちいさな ふくらみは？",
    "choices": [
      "たね",
      "はなびらだけ",
      "め",
      "おちば"
    ],
    "answer": "め",
    "explanation": "めは はっぱに なる まえの ふくらみだよ。",
    "hint": "えだの さきを みてみよう。"
  },
  {
    "id": "g2-core-life-017",
    "grade": 2,
    "subject": "生活",
    "cat": "きせつ",
    "type": "choice",
    "question": "あきに きから おちる はっぱは？",
    "choices": [
      "きかげ",
      "つゆ",
      "ゆき",
      "おちば"
    ],
    "answer": "おちば",
    "explanation": "あきに おちた はっぱが おちばだよ。",
    "hint": "じめんに たまる はっぱだよ。"
  },
  {
    "id": "g2-core-life-018",
    "grade": 2,
    "subject": "生活",
    "cat": "きせつ",
    "type": "choice",
    "question": "なつに きの したに できる すずしい ばしょは？",
    "choices": [
      "きかげ",
      "おちば",
      "つゆ",
      "しも"
    ],
    "answer": "きかげ",
    "explanation": "きかげは ひざしが さえぎられて すずしいよ。",
    "hint": "きの したの かげだよ。"
  },
  {
    "id": "g2-core-life-019",
    "grade": 2,
    "subject": "生活",
    "cat": "じぶんのせいちょう",
    "type": "choice",
    "question": "1ねんせいの ときと いまを くらべて みつける ことは？",
    "choices": [
      "すきな いろだけ",
      "できるように なった こと",
      "ともだちの なまえ",
      "きょうの てんき"
    ],
    "answer": "できるように なった こと",
    "explanation": "できるように なった ことが ふえているよ。",
    "hint": "むかし できなかった ことを おもいだそう。"
  },
  {
    "id": "g2-core-life-020",
    "grade": 2,
    "subject": "生活",
    "cat": "じぶんのせいちょう",
    "type": "choice",
    "question": "ちいさい ときの しゃしんを みると わかる ことは？",
    "choices": [
      "あしたの てんき",
      "まちの みち",
      "おおきく なった ようす",
      "やさいの そだち"
    ],
    "answer": "おおきく なった ようす",
    "explanation": "しゃしんを みると おおきく なった ことが わかるよ。",
    "hint": "むかしの すがたと くらべよう。"
  }
];
const GRADE2_KEYS = { '国語': '2-japanese', '算数': '2-math', '生活': '2-life' };
GRADE2_REWRITTEN.forEach((q) => {
  const key = GRADE2_KEYS[q.subject];
  window.QUESTION_BANK_EXTRA[key] = (window.QUESTION_BANK_EXTRA[key] || []).concat([q]);
});

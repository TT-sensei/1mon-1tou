// 小学1年生の基礎・基本を補う追加問題（2026-12-31 ひらがな中心に作り直し）。
// 全問四択。漢字の読みの問題だけ、対象の漢字を見せる。
window.QUESTION_BANK_EXTRA = window.QUESTION_BANK_EXTRA || {};
const GRADE1_REWRITTEN = [
  {
    "id": "g1-core-japanese-001",
    "grade": 1,
    "subject": "国語",
    "cat": "ひらがな",
    "type": "choice",
    "question": "「あ・い・う・え・お」の さいしょは？",
    "choices": [
      "お",
      "あ",
      "い",
      "う"
    ],
    "answer": "あ",
    "explanation": "「あ・い・う・え・お」は「あ」から はじまるよ。",
    "hint": "じゅんばんに よんでみよう。"
  },
  {
    "id": "g1-core-japanese-002",
    "grade": 1,
    "subject": "国語",
    "cat": "ひらがな",
    "type": "choice",
    "question": "「か・き・く・け」の つぎは？",
    "choices": [
      "き",
      "く",
      "こ",
      "か"
    ],
    "answer": "こ",
    "explanation": "「か・き・く・け・こ」の じゅんばんだよ。",
    "hint": "こえに だして よんでみよう。"
  },
  {
    "id": "g1-core-japanese-003",
    "grade": 1,
    "subject": "国語",
    "cat": "ひらがな",
    "type": "choice",
    "question": "「さ・し・す・せ」の つぎは？",
    "choices": [
      "さ",
      "し",
      "す",
      "そ"
    ],
    "answer": "そ",
    "explanation": "「さ・し・す・せ・そ」の じゅんばんだよ。",
    "hint": "さいごに くる おとを かんがえよう。"
  },
  {
    "id": "g1-core-japanese-004",
    "grade": 1,
    "subject": "国語",
    "cat": "ひらがな",
    "type": "choice",
    "question": "「た・ち・つ・て」の つぎは？",
    "choices": [
      "と",
      "た",
      "ち",
      "つ"
    ],
    "answer": "と",
    "explanation": "「た・ち・つ・て・と」の じゅんばんだよ。",
    "hint": "ゆっくり よんでみよう。"
  },
  {
    "id": "g1-core-japanese-005",
    "grade": 1,
    "subject": "国語",
    "cat": "ひらがな",
    "type": "choice",
    "question": "「な・に・ぬ・ね」の つぎは？",
    "choices": [
      "ぬ",
      "の",
      "な",
      "に"
    ],
    "answer": "の",
    "explanation": "「な・に・ぬ・ね・の」の じゅんばんだよ。",
    "hint": "こえに だすと わかりやすいよ。"
  },
  {
    "id": "g1-core-japanese-006",
    "grade": 1,
    "subject": "国語",
    "cat": "ひらがな",
    "type": "choice",
    "question": "「は・ひ・ふ・へ」の つぎは？",
    "choices": [
      "ひ",
      "ふ",
      "ほ",
      "は"
    ],
    "answer": "ほ",
    "explanation": "「は・ひ・ふ・へ・ほ」の じゅんばんだよ。",
    "hint": "さいごの おとを さがそう。"
  },
  {
    "id": "g1-core-japanese-007",
    "grade": 1,
    "subject": "国語",
    "cat": "ひらがな",
    "type": "choice",
    "question": "「ま・み・む・め」の つぎは？",
    "choices": [
      "ま",
      "み",
      "む",
      "も"
    ],
    "answer": "も",
    "explanation": "「ま・み・む・め・も」の じゅんばんだよ。",
    "hint": "じゅんばんに いってみよう。"
  },
  {
    "id": "g1-core-japanese-008",
    "grade": 1,
    "subject": "国語",
    "cat": "ひらがな",
    "type": "choice",
    "question": "「や・ゆ・よ」の まんなかは？",
    "choices": [
      "ゆ",
      "よ",
      "わ",
      "や"
    ],
    "answer": "ゆ",
    "explanation": "「や・ゆ・よ」の まんなかは「ゆ」だよ。",
    "hint": "3つの まんなかを みよう。"
  },
  {
    "id": "g1-core-japanese-009",
    "grade": 1,
    "subject": "国語",
    "cat": "ひらがな",
    "type": "choice",
    "question": "「ら・り・る・れ」の つぎは？",
    "choices": [
      "る",
      "ろ",
      "ら",
      "り"
    ],
    "answer": "ろ",
    "explanation": "「ら・り・る・れ・ろ」の じゅんばんだよ。",
    "hint": "ら・り・る・れの つぎだよ。"
  },
  {
    "id": "g1-core-japanese-010",
    "grade": 1,
    "subject": "国語",
    "cat": "ひらがな",
    "type": "choice",
    "question": "「わ・を・ん」の さいごは？",
    "choices": [
      "わ",
      "を",
      "ん",
      "ら"
    ],
    "answer": "ん",
    "explanation": "「わ・を・ん」の さいごは「ん」だよ。",
    "hint": "3つの さいごを みよう。"
  },
  {
    "id": "g1-core-japanese-011",
    "grade": 1,
    "subject": "国語",
    "cat": "ひらがな",
    "type": "choice",
    "question": "「が」は「か」に なにを つけた もじ？",
    "choices": [
      "まる",
      "ちいさい「つ」",
      "ちいさい「や」",
      "てんてん"
    ],
    "answer": "てんてん",
    "explanation": "「か」に てんてんを つけると「が」に なるよ。",
    "hint": "「か」と「が」の ちがいを みよう。"
  },
  {
    "id": "g1-core-japanese-012",
    "grade": 1,
    "subject": "国語",
    "cat": "ひらがな",
    "type": "choice",
    "question": "「ぱ」は「は」に なにを つけた もじ？",
    "choices": [
      "まる",
      "てんてん",
      "ちいさい「つ」",
      "ちいさい「や」"
    ],
    "answer": "まる",
    "explanation": "「は」に まるを つけると「ぱ」に なるよ。",
    "hint": "「は」と「ぱ」の ちがいを みよう。"
  },
  {
    "id": "g1-core-japanese-013",
    "grade": 1,
    "subject": "国語",
    "cat": "ひらがな",
    "type": "choice",
    "question": "「きって」の「っ」は どう かく？",
    "choices": [
      "どちらでも よい",
      "ちいさく かく",
      "おおきく かく",
      "かかない"
    ],
    "answer": "ちいさく かく",
    "explanation": "「きって」の「っ」は ちいさく かくよ。",
    "hint": "「きて」と くらべて みよう。"
  },
  {
    "id": "g1-core-japanese-014",
    "grade": 1,
    "subject": "国語",
    "cat": "ひらがな",
    "type": "choice",
    "question": "「きゃ」の「ゃ」は どう かく？",
    "choices": [
      "かかない",
      "てんてんを つける",
      "ちいさく かく",
      "おおきく かく"
    ],
    "answer": "ちいさく かく",
    "explanation": "「きゃ」の「ゃ」は ちいさく かくよ。",
    "hint": "「きや」と くらべて みよう。"
  },
  {
    "id": "g1-core-japanese-015",
    "grade": 1,
    "subject": "国語",
    "cat": "かたかな",
    "type": "choice",
    "question": "「ア」は ひらがなで なに？",
    "choices": [
      "お",
      "め",
      "す",
      "あ"
    ],
    "answer": "あ",
    "explanation": "かたかなの「ア」は ひらがなの「あ」だよ。",
    "hint": "かたちを よく みよう。"
  },
  {
    "id": "g1-core-japanese-016",
    "grade": 1,
    "subject": "国語",
    "cat": "かたかな",
    "type": "choice",
    "question": "「カ」は ひらがなで なに？",
    "choices": [
      "か",
      "き",
      "ち",
      "り"
    ],
    "answer": "か",
    "explanation": "かたかなの「カ」は ひらがなの「か」だよ。",
    "hint": "おとを かんがえよう。"
  },
  {
    "id": "g1-core-japanese-017",
    "grade": 1,
    "subject": "国語",
    "cat": "かたかな",
    "type": "choice",
    "question": "「ネ」は ひらがなで なに？",
    "choices": [
      "ぬ",
      "ね",
      "れ",
      "わ"
    ],
    "answer": "ね",
    "explanation": "かたかなの「ネ」は ひらがなの「ね」だよ。",
    "hint": "にた かたちの もじと くらべよう。"
  },
  {
    "id": "g1-core-japanese-018",
    "grade": 1,
    "subject": "国語",
    "cat": "かたかな",
    "type": "choice",
    "question": "「ヌ」は ひらがなで なに？",
    "choices": [
      "ね",
      "あ",
      "ぬ",
      "め"
    ],
    "answer": "ぬ",
    "explanation": "かたかなの「ヌ」は ひらがなの「ぬ」だよ。",
    "hint": "「ぬ」と おなじ おとだよ。"
  },
  {
    "id": "g1-core-japanese-019",
    "grade": 1,
    "subject": "国語",
    "cat": "ぶん",
    "type": "choice",
    "question": "ぶんの おわりの「。」は なんという？",
    "choices": [
      "てん",
      "かぎ",
      "せん",
      "まる"
    ],
    "answer": "まる",
    "explanation": "ぶんの おわりに つける「。」は まるだよ。",
    "hint": "ぶんの いちばん さいごを みよう。"
  },
  {
    "id": "g1-core-japanese-020",
    "grade": 1,
    "subject": "国語",
    "cat": "ぶん",
    "type": "choice",
    "question": "ぶんの とちゅうの「、」は なんという？",
    "choices": [
      "てん",
      "まる",
      "かぎ",
      "せん"
    ],
    "answer": "てん",
    "explanation": "「、」は てんだよ。ぶんを すこし くぎるよ。",
    "hint": "「。」と くらべて みよう。"
  },
  {
    "id": "g1-core-japanese-021",
    "grade": 1,
    "subject": "国語",
    "cat": "ぶん",
    "type": "choice",
    "question": "「ぼく（　）がっこうへ いく。」はいるのは？",
    "choices": [
      "に",
      "は",
      "を",
      "へ"
    ],
    "answer": "は",
    "explanation": "「ぼくは がっこうへ いく」と いうよ。",
    "hint": "「ぼく」の あとに つくよ。"
  },
  {
    "id": "g1-core-japanese-022",
    "grade": 1,
    "subject": "国語",
    "cat": "ぶん",
    "type": "choice",
    "question": "「りんご（　）たべる。」はいるのは？",
    "choices": [
      "へ",
      "に",
      "を",
      "は"
    ],
    "answer": "を",
    "explanation": "「りんごを たべる」と いうよ。",
    "hint": "たべるものの あとに つくよ。"
  },
  {
    "id": "g1-core-japanese-023",
    "grade": 1,
    "subject": "国語",
    "cat": "よみとり",
    "type": "choice",
    "question": "「かばんに ほんを いれる。」いれるものは？",
    "choices": [
      "かばん",
      "くつ",
      "ぼうし",
      "ほん"
    ],
    "answer": "ほん",
    "explanation": "「ほんを いれる」と あるよ。いれるものは ほんだよ。",
    "hint": "いれるものの なまえを さがそう。"
  },
  {
    "id": "g1-core-japanese-024",
    "grade": 1,
    "subject": "国語",
    "cat": "はんたいのことば",
    "type": "choice",
    "question": "「した」の はんたいは？",
    "choices": [
      "うえ",
      "ひだり",
      "みぎ",
      "まえ"
    ],
    "answer": "うえ",
    "explanation": "したの はんたいは うえだよ。",
    "hint": "たかい ほうと ひくい ほうだよ。"
  },
  {
    "id": "g1-core-japanese-025",
    "grade": 1,
    "subject": "国語",
    "cat": "はんたいのことば",
    "type": "choice",
    "question": "「ひだり」の はんたいは？",
    "choices": [
      "まえ",
      "みぎ",
      "した",
      "うえ"
    ],
    "answer": "みぎ",
    "explanation": "ひだりの はんたいは みぎだよ。",
    "hint": "みぎと ひだりを くらべよう。"
  },
  {
    "id": "g1-core-japanese-026",
    "grade": 1,
    "subject": "国語",
    "cat": "はんたいのことば",
    "type": "choice",
    "question": "「おおい」の はんたいは？",
    "choices": [
      "ながい",
      "たかい",
      "すくない",
      "おおきい"
    ],
    "answer": "すくない",
    "explanation": "おおいの はんたいは すくないだよ。",
    "hint": "かずの おおさだよ。"
  },
  {
    "id": "g1-core-japanese-027",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『日』の よみかたは？",
    "choices": [
      "つき",
      "やま",
      "かわ",
      "ひ"
    ],
    "answer": "ひ",
    "explanation": "「ひ」と よむよ。あかるい たいようの ことだよ。",
    "hint": "そらで あかるく ひかるものだよ。"
  },
  {
    "id": "g1-core-japanese-028",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『月』の よみかたは？",
    "choices": [
      "つき",
      "ひ",
      "やま",
      "かわ"
    ],
    "answer": "つき",
    "explanation": "「つき」と よむよ。よるの そらに みえるものだよ。",
    "hint": "よるに まるく みえることが あるよ。"
  },
  {
    "id": "g1-core-japanese-029",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『人』の よみかたは？",
    "choices": [
      "かわ",
      "ひと",
      "つき",
      "やま"
    ],
    "answer": "ひと",
    "explanation": "「ひと」と よむよ。わたしたちの ことだよ。",
    "hint": "こどもも おとなも これだよ。"
  },
  {
    "id": "g1-core-japanese-030",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『年』の よみかたは？",
    "choices": [
      "やま",
      "かわ",
      "とし",
      "つき"
    ],
    "answer": "とし",
    "explanation": "「とし」と よむよ。1ねんの ことだよ。",
    "hint": "はるから つぎの はるまでだよ。"
  },
  {
    "id": "g1-core-japanese-031",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『木』の よみかたは？",
    "choices": [
      "ひ",
      "め",
      "て",
      "き"
    ],
    "answer": "き",
    "explanation": "「き」と よむよ。みきと はっぱが あるものだよ。",
    "hint": "こうえんに はえているよ。"
  },
  {
    "id": "g1-core-japanese-032",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『水』の よみかたは？",
    "choices": [
      "みず",
      "ひ",
      "き",
      "め"
    ],
    "answer": "みず",
    "explanation": "「みず」と よむよ。のんだり あらったりするものだよ。",
    "hint": "のどが かわいたら のむよ。"
  },
  {
    "id": "g1-core-japanese-033",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『火』の よみかたは？",
    "choices": [
      "め",
      "ひ",
      "みず",
      "き"
    ],
    "answer": "ひ",
    "explanation": "「ひ」と よむよ。あつく もえるものだよ。",
    "hint": "ろうそくの さきで ゆれるよ。"
  },
  {
    "id": "g1-core-japanese-034",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『山』の よみかたは？",
    "choices": [
      "つき",
      "あめ",
      "やま",
      "かわ"
    ],
    "answer": "やま",
    "explanation": "「やま」と よむよ。たかく もりあがった ところだよ。",
    "hint": "のぼると けしきが みえるよ。"
  },
  {
    "id": "g1-core-japanese-035",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『川』の よみかたは？",
    "choices": [
      "やま",
      "つき",
      "あめ",
      "かわ"
    ],
    "answer": "かわ",
    "explanation": "「かわ」と よむよ。みずが ながれるところだよ。",
    "hint": "さかなが およぐことが あるよ。"
  },
  {
    "id": "g1-core-japanese-036",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『口』の よみかたは？",
    "choices": [
      "くち",
      "め",
      "みみ",
      "て"
    ],
    "answer": "くち",
    "explanation": "「くち」と よむよ。たべたり はなしたりするところだよ。",
    "hint": "ごはんを たべるときに つかうよ。"
  },
  {
    "id": "g1-core-japanese-037",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『目』の よみかたは？",
    "choices": [
      "て",
      "め",
      "くち",
      "みみ"
    ],
    "answer": "め",
    "explanation": "「め」と よむよ。ものを みるところだよ。",
    "hint": "まばたきを するところだよ。"
  },
  {
    "id": "g1-core-japanese-038",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『耳』の よみかたは？",
    "choices": [
      "め",
      "て",
      "みみ",
      "くち"
    ],
    "answer": "みみ",
    "explanation": "「みみ」と よむよ。おとを きくところだよ。",
    "hint": "おんがくを きくときに つかうよ。"
  },
  {
    "id": "g1-core-japanese-039",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『手』の よみかたは？",
    "choices": [
      "くち",
      "め",
      "みみ",
      "て"
    ],
    "answer": "て",
    "explanation": "「て」と よむよ。ものを もつところだよ。",
    "hint": "えんぴつを もつところだよ。"
  },
  {
    "id": "g1-core-japanese-040",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『雨』の よみかたは？",
    "choices": [
      "あめ",
      "くち",
      "め",
      "みみ"
    ],
    "answer": "あめ",
    "explanation": "「あめ」と よむよ。そらから おちてくる みずだよ。",
    "hint": "かさを さす ひに ふるよ。"
  },
  {
    "id": "g1-core-kanji-001",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『一つ』の よみかたは？",
    "choices": [
      "ひどつ",
      "ひとつ",
      "ひとす",
      "びとつ"
    ],
    "answer": "ひとつ",
    "explanation": "「ひとつ」と よむよ。かずが 1つのことだよ。",
    "hint": "りんごが 1こ あるときだよ。"
  },
  {
    "id": "g1-core-kanji-002",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『右手』の『右』の よみかたは？",
    "choices": [
      "ひだり",
      "うえ",
      "みぎ",
      "みき"
    ],
    "answer": "みぎ",
    "explanation": "「みぎ」と よむよ。ひだりの はんたいの ほうだよ。",
    "hint": "ひだりと はんたいだよ。"
  },
  {
    "id": "g1-core-kanji-003",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『100円』の『円』の よみかたは？",
    "choices": [
      "え",
      "せん",
      "かん",
      "えん"
    ],
    "answer": "えん",
    "explanation": "「えん」と よむよ。おかねを かぞえるときに つかうよ。",
    "hint": "おかねの あとに つくことばだよ。"
  },
  {
    "id": "g1-core-kanji-004",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『王さま』の『王』の よみかたは？",
    "choices": [
      "おう",
      "お",
      "おと",
      "こう"
    ],
    "answer": "おう",
    "explanation": "「おう」と よむよ。むかしの くにの いちばん えらい ひとだよ。",
    "hint": "かんむりを かぶった ひとを おもいうかべよう。"
  },
  {
    "id": "g1-core-kanji-005",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『音』の よみかたは？",
    "choices": [
      "いと",
      "おと",
      "おど",
      "あしおと"
    ],
    "answer": "おと",
    "explanation": "「おと」と よむよ。みみで きくものだよ。",
    "hint": "たいこの こえのようなものだよ。"
  },
  {
    "id": "g1-core-kanji-006",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『下に』の『下』の よみかたは？",
    "choices": [
      "ちた",
      "しだ",
      "した",
      "うえ"
    ],
    "answer": "した",
    "explanation": "「した」と よむよ。うえの はんたいだよ。",
    "hint": "ゆかに ちかい ほうだよ。"
  },
  {
    "id": "g1-core-kanji-007",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『花』の よみかたは？",
    "choices": [
      "はら",
      "はなび",
      "でる",
      "はな"
    ],
    "answer": "はな",
    "explanation": "「はな」と よむよ。さくらのような きれいなものだよ。",
    "hint": "はるに さくことが おおいよ。"
  },
  {
    "id": "g1-core-kanji-008",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『貝』の よみかたは？",
    "choices": [
      "かい",
      "がい",
      "あかい",
      "はやい"
    ],
    "answer": "かい",
    "explanation": "「かい」と よむよ。うみで ひろうことが あるものだよ。",
    "hint": "すなはまで みつけることが あるよ。"
  },
  {
    "id": "g1-core-kanji-009",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『学ぶ』の よみかたは？",
    "choices": [
      "なまぶ",
      "まなぶ",
      "まらぶ",
      "まぶな"
    ],
    "answer": "まなぶ",
    "explanation": "「まなぶ」と よむよ。べんきょうすることだよ。",
    "hint": "がっこうで することが おおいよ。"
  },
  {
    "id": "g1-core-kanji-010",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『気もち』の『気』の よみかたは？",
    "choices": [
      "ぎ",
      "ち",
      "き",
      "け"
    ],
    "answer": "き",
    "explanation": "「き」と よむよ。こころの ようすに つかうことばだよ。",
    "hint": "「きもち」の さいしょの おとだよ。"
  },
  {
    "id": "g1-core-kanji-011",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『九つ』の よみかたは？",
    "choices": [
      "こごのつ",
      "ごこのつ",
      "ここのす",
      "ここのつ"
    ],
    "answer": "ここのつ",
    "explanation": "「ここのつ」と よむよ。かずが 9つのことだよ。",
    "hint": "8つの つぎの かずだよ。"
  },
  {
    "id": "g1-core-kanji-012",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『休む』の よみかたは？",
    "choices": [
      "やすむ",
      "やつむ",
      "やっすむ",
      "やむす"
    ],
    "answer": "やすむ",
    "explanation": "「やすむ」と よむよ。からだを ゆっくりさせることだよ。",
    "hint": "つかれたときに することだよ。"
  },
  {
    "id": "g1-core-kanji-013",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『玉』の よみかたは？",
    "choices": [
      "たけ",
      "たま",
      "だま",
      "たつ"
    ],
    "answer": "たま",
    "explanation": "「たま」と よむよ。まるい ものの ことだよ。",
    "hint": "ビーだまのような まるいものだよ。"
  },
  {
    "id": "g1-core-kanji-014",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『お金』の『金』の よみかたは？",
    "choices": [
      "がん",
      "かめ",
      "かね",
      "かれ"
    ],
    "answer": "かね",
    "explanation": "「かね」と よむよ。ものを かうときに つかうものだよ。",
    "hint": "おさいふに いれるものだよ。"
  },
  {
    "id": "g1-core-kanji-015",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『青い空』の『空』の よみかたは？",
    "choices": [
      "そな",
      "から",
      "ぞら",
      "そら"
    ],
    "answer": "そら",
    "explanation": "「そら」と よむよ。くもが うかぶ ところだよ。",
    "hint": "みあげると みえるよ。"
  },
  {
    "id": "g1-core-kanji-016",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『犬』の よみかたは？",
    "choices": [
      "いぬ",
      "いる",
      "いし",
      "いきる"
    ],
    "answer": "いぬ",
    "explanation": "「いぬ」と よむよ。ワンワンと なく どうぶつだよ。",
    "hint": "さんぽに つれていくことが あるよ。"
  },
  {
    "id": "g1-core-kanji-017",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『見る』の よみかたは？",
    "choices": [
      "みぎ",
      "みる",
      "にる",
      "でる"
    ],
    "answer": "みる",
    "explanation": "「みる」と よむよ。めで たしかめることだよ。",
    "hint": "えほんを ひらいて することだよ。"
  },
  {
    "id": "g1-core-kanji-018",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『五円』の『五』の よみかたは？",
    "choices": [
      "ろく",
      "よん",
      "ご",
      "こ"
    ],
    "answer": "ご",
    "explanation": "「ご」と よむよ。かずの 5のことだよ。",
    "hint": "4の つぎの かずだよ。"
  },
  {
    "id": "g1-core-kanji-019",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『学校』の『校』の よみかたは？",
    "choices": [
      "ごう",
      "おう",
      "がく",
      "こう"
    ],
    "answer": "こう",
    "explanation": "「こう」と よむよ。「がっこう」の「こう」の おとだよ。",
    "hint": "べんきょうする ところの なまえに つかうよ。"
  },
  {
    "id": "g1-core-kanji-020",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『左』の よみかたは？",
    "choices": [
      "ひだり",
      "びだり",
      "ひたり",
      "だひり"
    ],
    "answer": "ひだり",
    "explanation": "「ひだり」と よむよ。みぎの はんたいだよ。",
    "hint": "みぎと はんたいの ほうだよ。"
  },
  {
    "id": "g1-core-kanji-021",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『三人』の『三』の よみかたは？",
    "choices": [
      "に",
      "さん",
      "ざん",
      "よん"
    ],
    "answer": "さん",
    "explanation": "「さん」と よむよ。かずの 3のことだよ。",
    "hint": "2の つぎの かずだよ。"
  },
  {
    "id": "g1-core-kanji-022",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『子ども』の『子』の よみかたは？",
    "choices": [
      "おとこ",
      "おんな",
      "こ",
      "ご"
    ],
    "answer": "こ",
    "explanation": "「こ」と よむよ。こどもの「こ」の おとだよ。",
    "hint": "おとなでは ない ひとの ことだよ。"
  },
  {
    "id": "g1-core-kanji-023",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『四つ』の よみかたは？",
    "choices": [
      "よっす",
      "よつ",
      "やっつ",
      "よっつ"
    ],
    "answer": "よっつ",
    "explanation": "「よっつ」と よむよ。かずが 4つのことだよ。",
    "hint": "3つの つぎの かずだよ。"
  },
  {
    "id": "g1-core-kanji-024",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『糸』の よみかたは？",
    "choices": [
      "いと",
      "いど",
      "いし",
      "みる"
    ],
    "answer": "いと",
    "explanation": "「いと」と よむよ。ぬいものに つかう ほそいものだよ。",
    "hint": "はりに とおして つかうよ。"
  },
  {
    "id": "g1-core-kanji-025",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『文字』の『字』の よみかたは？",
    "choices": [
      "もじ",
      "じ",
      "し",
      "ち"
    ],
    "answer": "じ",
    "explanation": "「じ」と よむよ。「もじ」の「じ」の おとだよ。",
    "hint": "かいた もじの ことだよ。"
  },
  {
    "id": "g1-core-kanji-026",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『七つ』の よみかたは？",
    "choices": [
      "ななす",
      "ならつ",
      "ななつ",
      "らなつ"
    ],
    "answer": "ななつ",
    "explanation": "「ななつ」と よむよ。かずが 7つのことだよ。",
    "hint": "6つの つぎの かずだよ。"
  },
  {
    "id": "g1-core-kanji-027",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『車』の よみかたは？",
    "choices": [
      "くぬま",
      "ぐるま",
      "るくま",
      "くるま"
    ],
    "answer": "くるま",
    "explanation": "「くるま」と よむよ。みちを はしる のりものだよ。",
    "hint": "タイヤが ついているよ。"
  },
  {
    "id": "g1-core-kanji-028",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『十円』の『十』の よみかたは？",
    "choices": [
      "じゅう",
      "ぢゅう",
      "じう",
      "じゅ"
    ],
    "answer": "じゅう",
    "explanation": "「じゅう」と よむよ。かずの 10のことだよ。",
    "hint": "9の つぎの かずだよ。"
  },
  {
    "id": "g1-core-kanji-029",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『出る』の よみかたは？",
    "choices": [
      "もり",
      "でる",
      "でぬ",
      "でぐち"
    ],
    "answer": "でる",
    "explanation": "「でる」と よむよ。そとへ いくことだよ。",
    "hint": "いえから そとへ いくときだよ。"
  },
  {
    "id": "g1-core-kanji-030",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『女の子』の『女』の よみかたは？",
    "choices": [
      "おな",
      "おとこ",
      "おんな",
      "おんら"
    ],
    "answer": "おんな",
    "explanation": "「おんな」と よむよ。おんなのこの「おんな」だよ。",
    "hint": "「おんなのこ」の はじめだよ。"
  },
  {
    "id": "g1-core-kanji-031",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『小さい』の よみかたは？",
    "choices": [
      "しいさい",
      "ちいざい",
      "ちいさ",
      "ちいさい"
    ],
    "answer": "ちいさい",
    "explanation": "「ちいさい」と よむよ。おおきいの はんたいだよ。",
    "hint": "おおきいと はんたいだよ。"
  },
  {
    "id": "g1-core-kanji-032",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『上に』の『上』の よみかたは？",
    "choices": [
      "うえ",
      "した",
      "うえい",
      "うへ"
    ],
    "answer": "うえ",
    "explanation": "「うえ」と よむよ。したの はんたいだよ。",
    "hint": "したと はんたいだよ。"
  },
  {
    "id": "g1-core-kanji-033",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『森』の よみかたは？",
    "choices": [
      "みる",
      "もり",
      "りも",
      "ひとり"
    ],
    "answer": "もり",
    "explanation": "「もり」と よむよ。きが たくさん あるところだよ。",
    "hint": "きが いっぱい はえているよ。"
  },
  {
    "id": "g1-core-kanji-034",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『正しい』の よみかたは？",
    "choices": [
      "ただちい",
      "たたしい",
      "ただしい",
      "だだしい"
    ],
    "answer": "ただしい",
    "explanation": "「ただしい」と よむよ。まちがって いないことだよ。",
    "hint": "まるが つく こたえのようなことだよ。"
  },
  {
    "id": "g1-core-kanji-035",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『生きる』の よみかたは？",
    "choices": [
      "いきぬ",
      "いぎる",
      "いっきる",
      "いきる"
    ],
    "answer": "いきる",
    "explanation": "「いきる」と よむよ。いのちが あることだよ。",
    "hint": "いぬも ひとも していることだよ。"
  },
  {
    "id": "g1-core-kanji-036",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『青い』の よみかたは？",
    "choices": [
      "あおい",
      "あお",
      "おあい",
      "あいお"
    ],
    "answer": "あおい",
    "explanation": "「あおい」と よむよ。そらのような いろだよ。",
    "hint": "うみの いろに にているよ。"
  },
  {
    "id": "g1-core-kanji-037",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『夕方』の『夕』の よみかたは？",
    "choices": [
      "あさ",
      "ゆう",
      "ゆ",
      "よる"
    ],
    "answer": "ゆう",
    "explanation": "「ゆう」と よむよ。「ゆうがた」の「ゆう」だよ。",
    "hint": "ひが しずむ ころだよ。"
  },
  {
    "id": "g1-core-kanji-038",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『石』の よみかたは？",
    "choices": [
      "いと",
      "とし",
      "いし",
      "いち"
    ],
    "answer": "いし",
    "explanation": "「いし」と よむよ。かたい ものの ことだよ。",
    "hint": "みちに おちていることが あるよ。"
  },
  {
    "id": "g1-core-kanji-039",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『赤い』の よみかたは？",
    "choices": [
      "あがい",
      "あか",
      "あっかい",
      "あかい"
    ],
    "answer": "あかい",
    "explanation": "「あかい」と よむよ。りんごのような いろだよ。",
    "hint": "トマトの いろだよ。"
  },
  {
    "id": "g1-core-kanji-040",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『千円』の『千』の よみかたは？",
    "choices": [
      "せん",
      "せ",
      "ぜん",
      "ひゃく"
    ],
    "answer": "せん",
    "explanation": "「せん」と よむよ。かずの 1000のことだよ。",
    "hint": "100が 10こ あつまった かずだよ。"
  },
  {
    "id": "g1-core-kanji-041",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『先』の よみかたは？",
    "choices": [
      "あと",
      "さき",
      "さぎ",
      "まえ"
    ],
    "answer": "さき",
    "explanation": "「さき」と よむよ。まえの ほうのことだよ。",
    "hint": "ならんだときの まえだよ。"
  },
  {
    "id": "g1-core-kanji-042",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『早い』の よみかたは？",
    "choices": [
      "はゃい",
      "はや",
      "はやい",
      "わやい"
    ],
    "answer": "はやい",
    "explanation": "「はやい」と よむよ。おそいの はんたいだよ。",
    "hint": "おそいと はんたいだよ。"
  },
  {
    "id": "g1-core-kanji-043",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『草』の よみかたは？",
    "choices": [
      "くざ",
      "くち",
      "はな",
      "くさ"
    ],
    "answer": "くさ",
    "explanation": "「くさ」と よむよ。みどりの はっぱの ものだよ。",
    "hint": "こうえんの じめんに はえているよ。"
  },
  {
    "id": "g1-core-kanji-044",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『足』の よみかたは？",
    "choices": [
      "あし",
      "あち",
      "て",
      "あじ"
    ],
    "answer": "あし",
    "explanation": "「あし」と よむよ。あるくときに つかうところだよ。",
    "hint": "くつを はくところだよ。"
  },
  {
    "id": "g1-core-kanji-045",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『村』の よみかたは？",
    "choices": [
      "まち",
      "むら",
      "むな",
      "むし"
    ],
    "answer": "むら",
    "explanation": "「むら」と よむよ。ひとが すむ ちいさな まちのようなところだよ。",
    "hint": "いえが あつまって すむところだよ。"
  },
  {
    "id": "g1-core-kanji-046",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『大きい』の よみかたは？",
    "choices": [
      "おおき",
      "おおっきい",
      "おおきい",
      "おおぎい"
    ],
    "answer": "おおきい",
    "explanation": "「おおきい」と よむよ。ちいさいの はんたいだよ。",
    "hint": "ぞうのような おおきさだよ。"
  },
  {
    "id": "g1-core-kanji-047",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『男の子』の『男』の よみかたは？",
    "choices": [
      "おどこ",
      "おとご",
      "おんな",
      "おとこ"
    ],
    "answer": "おとこ",
    "explanation": "「おとこ」と よむよ。おとこのこの「おとこ」だよ。",
    "hint": "「おとこのこ」の はじめだよ。"
  },
  {
    "id": "g1-core-kanji-048",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『竹』の よみかたは？",
    "choices": [
      "たけ",
      "だけ",
      "た",
      "たつ"
    ],
    "answer": "たけ",
    "explanation": "「たけ」と よむよ。まっすぐ のびる みどりの ものだよ。",
    "hint": "パンダが たべることが あるよ。"
  },
  {
    "id": "g1-core-kanji-049",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『中』の よみかたは？",
    "choices": [
      "こう",
      "なか",
      "らか",
      "くさ"
    ],
    "answer": "なか",
    "explanation": "「なか」と よむよ。そとの はんたいだよ。",
    "hint": "そとと はんたいだよ。"
  },
  {
    "id": "g1-core-kanji-050",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『虫』の よみかたは？",
    "choices": [
      "いし",
      "むら",
      "むし",
      "むち"
    ],
    "answer": "むし",
    "explanation": "「むし」と よむよ。ありや ちょうのような いきものだよ。",
    "hint": "はっぱの うえに いることが あるよ。"
  },
  {
    "id": "g1-core-kanji-051",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『町』の よみかたは？",
    "choices": [
      "まし",
      "つち",
      "くち",
      "まち"
    ],
    "answer": "まち",
    "explanation": "「まち」と よむよ。いえや みせが あるところだよ。",
    "hint": "ひとが たくさん すむところだよ。"
  },
  {
    "id": "g1-core-kanji-052",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『天気』の『天』の よみかたは？",
    "choices": [
      "てん",
      "でん",
      "せん",
      "さん"
    ],
    "answer": "てん",
    "explanation": "「てん」と よむよ。「てんき」の「てん」だよ。",
    "hint": "そらの ようすを いうことばに つかうよ。"
  },
  {
    "id": "g1-core-kanji-053",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『田んぼ』の『田』の よみかたは？",
    "choices": [
      "はた",
      "た",
      "だ",
      "たま"
    ],
    "answer": "た",
    "explanation": "「た」と よむよ。「たんぼ」の「た」だよ。",
    "hint": "おこめを つくるところだよ。"
  },
  {
    "id": "g1-core-kanji-054",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『土』の よみかたは？",
    "choices": [
      "まち",
      "もり",
      "つち",
      "すち"
    ],
    "answer": "つち",
    "explanation": "「つち」と よむよ。じめんの やわらかい ものだよ。",
    "hint": "はなを うえるときに つかうよ。"
  },
  {
    "id": "g1-core-kanji-055",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『二つ』の よみかたは？",
    "choices": [
      "ふだつ",
      "ふたす",
      "ふったつ",
      "ふたつ"
    ],
    "answer": "ふたつ",
    "explanation": "「ふたつ」と よむよ。かずが 2つのことだよ。",
    "hint": "1つの つぎの かずだよ。"
  },
  {
    "id": "g1-core-kanji-056",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『白い』の よみかたは？",
    "choices": [
      "しろい",
      "ちろい",
      "しのい",
      "しろ"
    ],
    "answer": "しろい",
    "explanation": "「しろい」と よむよ。ゆきのような いろだよ。",
    "hint": "くもの いろに にているよ。"
  },
  {
    "id": "g1-core-kanji-057",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『八つ』の よみかたは？",
    "choices": [
      "むっつ",
      "やっつ",
      "やっす",
      "やつ"
    ],
    "answer": "やっつ",
    "explanation": "「やっつ」と よむよ。かずが 8つのことだよ。",
    "hint": "7つの つぎの かずだよ。"
  },
  {
    "id": "g1-core-kanji-058",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『百』の よみかたは？",
    "choices": [
      "びゃく",
      "ひく",
      "ひゃく",
      "ひゃぐ"
    ],
    "answer": "ひゃく",
    "explanation": "「ひゃく」と よむよ。かずの 100のことだよ。",
    "hint": "10が 10こ あつまった かずだよ。"
  },
  {
    "id": "g1-core-kanji-059",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『文章』の『文』の よみかたは？",
    "choices": [
      "ぶ",
      "ふん",
      "もん",
      "ぶん"
    ],
    "answer": "ぶん",
    "explanation": "「ぶん」と よむよ。「ぶんしょう」の「ぶん」だよ。",
    "hint": "ほんに かいてある ことばの まとまりだよ。"
  },
  {
    "id": "g1-core-kanji-060",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『本』の よみかたは？",
    "choices": [
      "ほん",
      "ほ",
      "ぼん",
      "ぽん"
    ],
    "answer": "ほん",
    "explanation": "「ほん」と よむよ。よむものの ことだよ。",
    "hint": "えほんのようなものだよ。"
  },
  {
    "id": "g1-core-kanji-061",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『名前』の『名』の よみかたは？",
    "choices": [
      "なえ",
      "な",
      "めい",
      "ご"
    ],
    "answer": "な",
    "explanation": "「な」と よむよ。「なまえ」の「な」だよ。",
    "hint": "ひとを よぶときに つかうよ。"
  },
  {
    "id": "g1-core-kanji-062",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『立つ』の よみかたは？",
    "choices": [
      "ふたつ",
      "たけ",
      "たつ",
      "たす"
    ],
    "answer": "たつ",
    "explanation": "「たつ」と よむよ。あしで まっすぐ いることだよ。",
    "hint": "すわった あとに することだよ。"
  },
  {
    "id": "g1-core-kanji-063",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『力』の よみかたは？",
    "choices": [
      "しから",
      "ちかな",
      "ちがら",
      "ちから"
    ],
    "answer": "ちから",
    "explanation": "「ちから」と よむよ。おもいものを もつときに いるものだよ。",
    "hint": "つよい ひとは これが おおきいよ。"
  },
  {
    "id": "g1-core-kanji-064",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『林』の よみかたは？",
    "choices": [
      "はやし",
      "わやし",
      "はやち",
      "はゃし"
    ],
    "answer": "はやし",
    "explanation": "「はやし」と よむよ。きが ならんだところだよ。",
    "hint": "きが あつまって はえているよ。"
  },
  {
    "id": "g1-core-kanji-065",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『六つ』の よみかたは？",
    "choices": [
      "よっつ",
      "むっつ",
      "むっす",
      "むつ"
    ],
    "answer": "むっつ",
    "explanation": "「むっつ」と よむよ。かずが 6つのことだよ。",
    "hint": "5つの つぎの かずだよ。"
  },
  {
    "id": "g1-core-kanji-066",
    "grade": 1,
    "subject": "国語",
    "cat": "かんじ",
    "type": "choice",
    "question": "『中に入る』の『入る』の よみかたは？",
    "choices": [
      "わいる",
      "いはる",
      "はいる",
      "はいぬ"
    ],
    "answer": "はいる",
    "explanation": "「はいる」と よむよ。なかへ いくことだよ。",
    "hint": "いえの なかへ いくときだよ。"
  },
  {
    "id": "g1-core-math-001",
    "grade": 1,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "「12」のよみかたはどれ？",
    "choices": [
      "じゅうみ",
      "じゅうに",
      "じうに",
      "ぢゅうに"
    ],
    "answer": "じゅうに",
    "explanation": "12は「じゅうに」とよむよ。",
    "hint": "じゅうのかたまりからよもう。"
  },
  {
    "id": "g1-core-math-002",
    "grade": 1,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "「20」のよみかたはどれ？",
    "choices": [
      "にぢゅう",
      "にじう",
      "にじゅう",
      "みじゅう"
    ],
    "answer": "にじゅう",
    "explanation": "20は「にじゅう」とよむよ。",
    "hint": "じゅうのかたまりからよもう。"
  },
  {
    "id": "g1-core-math-003",
    "grade": 1,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "「35」のよみかたはどれ？",
    "choices": [
      "さんじうご",
      "さじゅうご",
      "さんぢゅうご",
      "さんじゅうご"
    ],
    "answer": "さんじゅうご",
    "explanation": "35は「さんじゅうご」とよむよ。",
    "hint": "じゅうのかたまりからよもう。"
  },
  {
    "id": "g1-core-math-004",
    "grade": 1,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "「48」のよみかたはどれ？",
    "choices": [
      "よんじうはち",
      "よんぢゅうはち",
      "よんじゅうはち",
      "よんじゅうなな"
    ],
    "answer": "よんじゅうはち",
    "explanation": "48は「よんじゅうはち」とよむよ。",
    "hint": "じゅうのかたまりからよもう。"
  },
  {
    "id": "g1-core-math-005",
    "grade": 1,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "70は10がいくつあつまったかず？",
    "choices": [
      "7",
      "6",
      "17",
      "8"
    ],
    "answer": "7",
    "explanation": "10が7つで70になるよ。",
    "hint": "10、20、30とかぞえよう。"
  },
  {
    "id": "g1-core-math-006",
    "grade": 1,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "「100」のよみかたはどれ？",
    "choices": [
      "ひく",
      "ひゃく",
      "びゃく",
      "ひゃぐ"
    ],
    "answer": "ひゃく",
    "explanation": "100は「ひゃく」とよむよ。",
    "hint": "じゅうのかたまりからよもう。"
  },
  {
    "id": "g1-core-math-007",
    "grade": 1,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "10は1がいくつあつまったかず？",
    "choices": [
      "12",
      "20",
      "8",
      "10"
    ],
    "answer": "10",
    "explanation": "1が10こで10になるよ。",
    "hint": "1こずつかぞえてみよう。"
  },
  {
    "id": "g1-core-math-008",
    "grade": 1,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "14は10といくつをあわせたかず？",
    "choices": [
      "24",
      "1",
      "7",
      "4"
    ],
    "answer": "4",
    "explanation": "14から10をひくと4。14は10と4だよ。",
    "hint": "14を10とのこりにわけよう。"
  },
  {
    "id": "g1-core-math-009",
    "grade": 1,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "17は10といくつをあわせたかず？",
    "choices": [
      "6",
      "4",
      "7",
      "27"
    ],
    "answer": "7",
    "explanation": "17から10をひくと7。17は10と7だよ。",
    "hint": "17を10とのこりにわけよう。"
  },
  {
    "id": "g1-core-math-010",
    "grade": 1,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "20は10がいくつあつまったかず？",
    "choices": [
      "3",
      "12",
      "1",
      "2"
    ],
    "answer": "2",
    "explanation": "10が2つで20になるよ。",
    "hint": "10、20とかぞえよう。"
  },
  {
    "id": "g1-core-math-011",
    "grade": 1,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "36のじゅうのくらいのかずは？",
    "choices": [
      "3",
      "2",
      "4",
      "36"
    ],
    "answer": "3",
    "explanation": "36は10が3つと1が6つ。じゅうのくらいは3だよ。",
    "hint": "ひだりのかずをみよう。"
  },
  {
    "id": "g1-core-math-012",
    "grade": 1,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "36のいちのくらいのかずは？",
    "choices": [
      "7",
      "5",
      "8",
      "6"
    ],
    "answer": "6",
    "explanation": "36は10が3つと1が6つ。いちのくらいは6だよ。",
    "hint": "みぎのかずをみよう。"
  },
  {
    "id": "g1-core-math-013",
    "grade": 1,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "29のつぎのかずは？",
    "choices": [
      "30",
      "20",
      "39",
      "31"
    ],
    "answer": "30",
    "explanation": "29のつぎは30だよ。",
    "hint": "29から1つすすもう。"
  },
  {
    "id": "g1-core-math-014",
    "grade": 1,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "50より1ちいさいかずは？",
    "choices": [
      "49",
      "40",
      "48",
      "50"
    ],
    "answer": "49",
    "explanation": "50のまえのかずは49だよ。",
    "hint": "50から1つもどろう。"
  },
  {
    "id": "g1-core-math-015",
    "grade": 1,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "79より1おおきいかずは？",
    "choices": [
      "81",
      "80",
      "79",
      "82"
    ],
    "answer": "80",
    "explanation": "79のつぎのかずは80だよ。",
    "hint": "79から1つすすもう。"
  },
  {
    "id": "g1-core-math-016",
    "grade": 1,
    "subject": "算数",
    "cat": "かず",
    "type": "choice",
    "question": "100より1ちいさいかずは？",
    "choices": [
      "99",
      "101",
      "97",
      "98"
    ],
    "answer": "99",
    "explanation": "100のまえのかずは99だよ。",
    "hint": "100から1つもどろう。"
  },
  {
    "id": "g1-core-math-017",
    "grade": 1,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "7＋9は いくつ？",
    "choices": [
      "15",
      "16",
      "26",
      "18"
    ],
    "answer": "16",
    "explanation": "7に3をたすと10。のこりの6をたすと16だよ。",
    "hint": "7にいくつたすと10になるかな。"
  },
  {
    "id": "g1-core-math-018",
    "grade": 1,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "9＋6は いくつ？",
    "choices": [
      "17",
      "18",
      "15",
      "25"
    ],
    "answer": "15",
    "explanation": "9に1をたすと10。のこりの5をたすと15だよ。",
    "hint": "9にいくつたすと10になるかな。"
  },
  {
    "id": "g1-core-math-019",
    "grade": 1,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "7＋8は いくつ？",
    "choices": [
      "12",
      "15",
      "25",
      "18"
    ],
    "answer": "15",
    "explanation": "7に3をたすと10。のこりの5をたすと15だよ。",
    "hint": "7にいくつたすと10になるかな。"
  },
  {
    "id": "g1-core-math-020",
    "grade": 1,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "6＋9は いくつ？",
    "choices": [
      "15",
      "5",
      "18",
      "12"
    ],
    "answer": "15",
    "explanation": "6に4をたすと10。のこりの5をたすと15だよ。",
    "hint": "6にいくつたすと10になるかな。"
  },
  {
    "id": "g1-core-math-021",
    "grade": 1,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "9＋9は いくつ？",
    "choices": [
      "18",
      "15",
      "8",
      "0"
    ],
    "answer": "18",
    "explanation": "9に1をたすと10。のこりの8をたすと18だよ。",
    "hint": "9にいくつたすと10になるかな。"
  },
  {
    "id": "g1-core-math-022",
    "grade": 1,
    "subject": "算数",
    "cat": "たしざん",
    "type": "choice",
    "question": "10＋7は いくつ？",
    "choices": [
      "18",
      "17",
      "7",
      "3"
    ],
    "answer": "17",
    "explanation": "10に7をたすと17だよ。",
    "hint": "10から7つすすもう。"
  },
  {
    "id": "g1-core-math-023",
    "grade": 1,
    "subject": "算数",
    "cat": "ひきざん",
    "type": "choice",
    "question": "13－5は いくつ？",
    "choices": [
      "8",
      "6",
      "11",
      "5"
    ],
    "answer": "8",
    "explanation": "13から3をひくと10。さらに2をひくと8だよ。",
    "hint": "まず13から3をひいて10にしよう。"
  },
  {
    "id": "g1-core-math-024",
    "grade": 1,
    "subject": "算数",
    "cat": "ひきざん",
    "type": "choice",
    "question": "17－8は いくつ？",
    "choices": [
      "9",
      "19",
      "12",
      "6"
    ],
    "answer": "9",
    "explanation": "17から7をひくと10。さらに1をひくと9だよ。",
    "hint": "まず17から7をひいて10にしよう。"
  },
  {
    "id": "g1-core-math-025",
    "grade": 1,
    "subject": "算数",
    "cat": "ひきざん",
    "type": "choice",
    "question": "15－7は いくつ？",
    "choices": [
      "22",
      "5",
      "18",
      "8"
    ],
    "answer": "8",
    "explanation": "15から5をひくと10。さらに2をひくと8だよ。",
    "hint": "まず15から5をひいて10にしよう。"
  },
  {
    "id": "g1-core-math-026",
    "grade": 1,
    "subject": "算数",
    "cat": "ひきざん",
    "type": "choice",
    "question": "16－9は いくつ？",
    "choices": [
      "7",
      "25",
      "17",
      "9"
    ],
    "answer": "7",
    "explanation": "16から6をひくと10。さらに3をひくと7だよ。",
    "hint": "まず16から6をひいて10にしよう。"
  },
  {
    "id": "g1-core-math-027",
    "grade": 1,
    "subject": "算数",
    "cat": "ひきざん",
    "type": "choice",
    "question": "18－9は いくつ？",
    "choices": [
      "9",
      "10",
      "27",
      "11"
    ],
    "answer": "9",
    "explanation": "18から8をひくと10。さらに1をひくと9だよ。",
    "hint": "まず18から8をひいて10にしよう。"
  },
  {
    "id": "g1-core-math-028",
    "grade": 1,
    "subject": "算数",
    "cat": "ひきざん",
    "type": "choice",
    "question": "20－8は いくつ？",
    "choices": [
      "2",
      "9",
      "12",
      "15"
    ],
    "answer": "12",
    "explanation": "20は10と10。10から8をひくと2。10と2で12だよ。",
    "hint": "20を10と10にわけよう。"
  },
  {
    "id": "g1-core-math-029",
    "grade": 1,
    "subject": "算数",
    "cat": "けいさん",
    "type": "choice",
    "question": "□＋7＝10。□にはいるかずは？",
    "choices": [
      "3",
      "1",
      "13",
      "5"
    ],
    "answer": "3",
    "explanation": "3に7をたすと10になるよ。",
    "hint": "7から10までいくつかな。"
  },
  {
    "id": "g1-core-math-030",
    "grade": 1,
    "subject": "算数",
    "cat": "けいさん",
    "type": "choice",
    "question": "15－□＝9。□にはいるかずは？",
    "choices": [
      "4",
      "9",
      "16",
      "6"
    ],
    "answer": "6",
    "explanation": "15から6をひくと9になるよ。",
    "hint": "15から9までいくつへるかな。"
  },
  {
    "id": "g1-core-math-031",
    "grade": 1,
    "subject": "算数",
    "cat": "けいさん",
    "type": "choice",
    "question": "8＋□＝13。□にはいるかずは？",
    "choices": [
      "2",
      "8",
      "15",
      "5"
    ],
    "answer": "5",
    "explanation": "8に5をたすと13になるよ。",
    "hint": "8から13までいくつかな。"
  },
  {
    "id": "g1-core-math-032",
    "grade": 1,
    "subject": "算数",
    "cat": "けいさん",
    "type": "choice",
    "question": "□－4＝7。□にはいるかずは？",
    "choices": [
      "13",
      "12",
      "10",
      "11"
    ],
    "answer": "11",
    "explanation": "11から4をひくと7になるよ。",
    "hint": "7に4をたしてみよう。"
  },
  {
    "id": "g1-core-math-033",
    "grade": 1,
    "subject": "算数",
    "cat": "とけい",
    "type": "choice",
    "question": "みじかいはりが5をすぎ、ながいはりが6。なんじ？",
    "choices": [
      "5じ",
      "5じはん",
      "6じ",
      "6じはん"
    ],
    "answer": "5じはん",
    "explanation": "ながいはりが6のときは「はん」。5じはんだよ。",
    "hint": "みじかいはりは5をすぎたよ。"
  },
  {
    "id": "g1-core-math-034",
    "grade": 1,
    "subject": "算数",
    "cat": "とけい",
    "type": "choice",
    "question": "みじかいはりが11をすぎ、ながいはりが6。なんじ？",
    "choices": [
      "11じ",
      "11じはん",
      "6じ",
      "6じはん"
    ],
    "answer": "11じはん",
    "explanation": "ながいはりが6のときは「はん」。11じはんだよ。",
    "hint": "みじかいはりは11をすぎたよ。"
  },
  {
    "id": "g1-core-math-035",
    "grade": 1,
    "subject": "算数",
    "cat": "とけい",
    "type": "choice",
    "question": "みじかいはりが8、ながいはりが12。なんじ？",
    "choices": [
      "8じ",
      "8じはん",
      "12じ",
      "6じ"
    ],
    "answer": "8じ",
    "explanation": "ながいはりが12で、みじかいはりが8。8じだよ。",
    "hint": "みじかいはりをみよう。"
  },
  {
    "id": "g1-core-math-036",
    "grade": 1,
    "subject": "算数",
    "cat": "とけい",
    "type": "choice",
    "question": "みじかいはりが2をすぎ、ながいはりが6。なんじ？",
    "choices": [
      "6じはん",
      "6じ",
      "2じはん",
      "2じ"
    ],
    "answer": "2じはん",
    "explanation": "ながいはりが6のときは「はん」。2じはんだよ。",
    "hint": "ながいはりが6だよ。"
  },
  {
    "id": "g1-core-math-037",
    "grade": 1,
    "subject": "算数",
    "cat": "ながさ",
    "type": "choice",
    "question": "ながさをくらべるとき、そろえるのはどこ？",
    "choices": [
      "まんなか",
      "うえ",
      "した",
      "はし"
    ],
    "answer": "はし",
    "explanation": "はしをそろえると、ながさをくらべやすいよ。",
    "hint": "はじめのところをそろえよう。"
  },
  {
    "id": "g1-core-math-038",
    "grade": 1,
    "subject": "算数",
    "cat": "かさ",
    "type": "choice",
    "question": "おなじこっぷにみずをうつすと、かさはどうなる？",
    "choices": [
      "ふえる",
      "へる",
      "かわらない",
      "なくなる"
    ],
    "answer": "かわらない",
    "explanation": "うつしてもみずのかさはかわらないよ。",
    "hint": "みずはふえたりへったりするかな。"
  },
  {
    "id": "g1-core-math-039",
    "grade": 1,
    "subject": "算数",
    "cat": "かたち",
    "type": "choice",
    "question": "たまのかたちににているのはどれ？",
    "choices": [
      "はこ",
      "ぼーる",
      "さんかく",
      "ほん"
    ],
    "answer": "ぼーる",
    "explanation": "ぼーるはころがるたまのかたちだよ。",
    "hint": "ころがるものをさがそう。"
  },
  {
    "id": "g1-core-math-040",
    "grade": 1,
    "subject": "算数",
    "cat": "かたち",
    "type": "choice",
    "question": "じゅーすのかんは、どんなかたちのなかま？",
    "choices": [
      "つつ",
      "たま",
      "まる",
      "はこ"
    ],
    "answer": "つつ",
    "explanation": "じゅーすのかんはつつのかたちだよ。",
    "hint": "ころがすとまっすぐすすむよ。"
  },
  {
    "id": "g1-core-math-041",
    "grade": 1,
    "subject": "算数",
    "cat": "かたち",
    "type": "choice",
    "question": "さいころのめんは、どんなかたち？",
    "choices": [
      "つつ",
      "さんかく",
      "まる",
      "しかく"
    ],
    "answer": "しかく",
    "explanation": "さいころのめんはしかくだよ。",
    "hint": "めんのかどをかぞえよう。"
  },
  {
    "id": "g1-core-life-001",
    "grade": 1,
    "subject": "生活",
    "cat": "がっこうとまち",
    "type": "choice",
    "question": "がっこうの へやを みてまわるのは どれ？",
    "choices": [
      "きゅうしょく",
      "がっこうたんけん",
      "そうじ",
      "うんどうかい"
    ],
    "answer": "がっこうたんけん",
    "explanation": "がっこうたんけんで、へやの なまえや ばしょを おぼえるよ。",
    "hint": "がっこうの なかを あるいて みるよ。"
  },
  {
    "id": "g1-core-life-002",
    "grade": 1,
    "subject": "生活",
    "cat": "がっこうとまち",
    "type": "choice",
    "question": "たんけんで みつけたことを かくものは どれ？",
    "choices": [
      "きゅうしょくの こんだて",
      "としょカード",
      "たんけんカード",
      "れんらくちょう"
    ],
    "answer": "たんけんカード",
    "explanation": "みつけたことを カードに かくと、あとで おもいだせるよ。",
    "hint": "みつけたことを のこす カードだよ。"
  },
  {
    "id": "g1-core-life-003",
    "grade": 1,
    "subject": "生活",
    "cat": "がっこうとまち",
    "type": "choice",
    "question": "がっこうの ひとに あったら、どうする？",
    "choices": [
      "かくれる",
      "はしって にげる",
      "だまる",
      "こんにちはと あいさつする"
    ],
    "answer": "こんにちはと あいさつする",
    "explanation": "あいさつを すると、きもちよく はなせるよ。",
    "hint": "げんきな こえで つたえよう。"
  },
  {
    "id": "g1-core-life-004",
    "grade": 1,
    "subject": "生活",
    "cat": "がっこうとまち",
    "type": "choice",
    "question": "みんなで あそぶとき、まもるものは どれ？",
    "choices": [
      "きまり",
      "ちりとり",
      "うわばき",
      "こんにちは"
    ],
    "answer": "きまり",
    "explanation": "きまりを まもると、みんなが きもちよく あそべるよ。",
    "hint": "みんなで きめた やくそくだよ。"
  },
  {
    "id": "g1-core-life-005",
    "grade": 1,
    "subject": "生活",
    "cat": "がっこうとまち",
    "type": "choice",
    "question": "つかった どうぐは、どこへ もどす？",
    "choices": [
      "こんにちは",
      "もとの ばしょ",
      "うわばき",
      "がっこうたんけん"
    ],
    "answer": "もとの ばしょ",
    "explanation": "もとの ばしょに もどすと、つぎに みつけやすいよ。",
    "hint": "つかう まえに あった ところだよ。"
  },
  {
    "id": "g1-core-life-006",
    "grade": 1,
    "subject": "生活",
    "cat": "かぞく",
    "type": "choice",
    "question": "いえで できる おてつだいは どれ？",
    "choices": [
      "テレビを みる",
      "ねる",
      "しょっきを はこぶ",
      "あそぶだけ"
    ],
    "answer": "しょっきを はこぶ",
    "explanation": "しょっきを はこぶのは、いえの ひとの たすけに なるよ。",
    "hint": "かぞくの やくに たつ ことを えらぼう。"
  },
  {
    "id": "g1-core-life-007",
    "grade": 1,
    "subject": "生活",
    "cat": "かぞく",
    "type": "choice",
    "question": "かぞくに してもらったら、いう ことばは どれ？",
    "choices": [
      "おてつだい",
      "ようちゅう",
      "しちゅう",
      "ありがとう"
    ],
    "answer": "ありがとう",
    "explanation": "「ありがとう」と いうと、うれしい きもちが つたわるよ。",
    "hint": "かんしゃの ことばだよ。"
  },
  {
    "id": "g1-core-life-008",
    "grade": 1,
    "subject": "生活",
    "cat": "きせつ",
    "type": "choice",
    "question": "はるに さく きいろい はなは どれ？",
    "choices": [
      "たんぽぽ",
      "つくし",
      "どんぐり",
      "もみじ"
    ],
    "answer": "たんぽぽ",
    "explanation": "たんぽぽは はるに きいろい はなが さくよ。",
    "hint": "じめんの ちかくに さく はなだよ。"
  },
  {
    "id": "g1-core-life-009",
    "grade": 1,
    "subject": "生活",
    "cat": "きせつ",
    "type": "choice",
    "question": "なつに よく なく むしは どれ？",
    "choices": [
      "しも",
      "せみ",
      "つくし",
      "たんぽぽ"
    ],
    "answer": "せみ",
    "explanation": "せみは なつに きにとまって、おおきな こえで なくよ。",
    "hint": "なつの きの うえで なく むしだよ。"
  },
  {
    "id": "g1-core-life-010",
    "grade": 1,
    "subject": "生活",
    "cat": "きせつ",
    "type": "choice",
    "question": "じめんに おちた はっぱを、なんという？",
    "choices": [
      "しも",
      "せみ",
      "おちば",
      "つくし"
    ],
    "answer": "おちば",
    "explanation": "きから おちた はっぱを おちばと いうよ。",
    "hint": "あきに じめんに たまるよ。"
  },
  {
    "id": "g1-core-life-011",
    "grade": 1,
    "subject": "生活",
    "cat": "きせつ",
    "type": "choice",
    "question": "ふゆの あさ、くさにつく しろい こおりの つぶは どれ？",
    "choices": [
      "たんぽぽ",
      "せみ",
      "つくし",
      "しも"
    ],
    "answer": "しも",
    "explanation": "しもは さむい あさに くさや じめんにつく しろい こおりだよ。",
    "hint": "あさの くさが しろく みえるよ。"
  },
  {
    "id": "g1-core-life-012",
    "grade": 1,
    "subject": "生活",
    "cat": "いきもの",
    "type": "choice",
    "question": "しょくぶつの つちの なかに のびる ぶぶんは どれ？",
    "choices": [
      "ね",
      "くき",
      "は",
      "はな"
    ],
    "answer": "ね",
    "explanation": "ねは つちの なかに のびて、みずを すうよ。",
    "hint": "じめんの したに かくれているよ。"
  },
  {
    "id": "g1-core-life-013",
    "grade": 1,
    "subject": "生活",
    "cat": "いきもの",
    "type": "choice",
    "question": "はや はなを ささえる ぶぶんは どれ？",
    "choices": [
      "ね",
      "くき",
      "は",
      "み"
    ],
    "answer": "くき",
    "explanation": "くきは はや はなを ささえて、うえへ のびるよ。",
    "hint": "まっすぐ のびる ぶぶんだよ。"
  },
  {
    "id": "g1-core-life-014",
    "grade": 1,
    "subject": "生活",
    "cat": "いきもの",
    "type": "choice",
    "question": "あさがおで、つちの うえに さいしょに でるものは どれ？",
    "choices": [
      "はな",
      "み",
      "め",
      "つる"
    ],
    "answer": "め",
    "explanation": "めが でてから、はが ひらいて そだっていくよ。",
    "hint": "ちいさな みどりの ぶぶんだよ。"
  },
  {
    "id": "g1-core-life-015",
    "grade": 1,
    "subject": "生活",
    "cat": "いきもの",
    "type": "choice",
    "question": "あさがおの はなの あとに できるものは どれ？",
    "choices": [
      "ね",
      "くき",
      "は",
      "み"
    ],
    "answer": "み",
    "explanation": "はなの あとに みが できて、なかに たねが はいるよ。",
    "hint": "まるく ふくらむ ぶぶんだよ。"
  },
  {
    "id": "g1-core-life-016",
    "grade": 1,
    "subject": "生活",
    "cat": "いきもの",
    "type": "choice",
    "question": "ちょうの たまごから うまれるものは どれ？",
    "choices": [
      "あおむし",
      "おたまじゃくし",
      "ひよこ",
      "こいぬ"
    ],
    "answer": "あおむし",
    "explanation": "あおむしは そだつと さなぎに なって、ちょうに なるよ。",
    "hint": "はを たべる むしだよ。"
  },
  {
    "id": "g1-core-life-017",
    "grade": 1,
    "subject": "生活",
    "cat": "いきもの",
    "type": "choice",
    "question": "みずの なかに いる かえるの こどもを、なんという？",
    "choices": [
      "あおむし",
      "おたまじゃくし",
      "ひよこ",
      "こいぬ"
    ],
    "answer": "おたまじゃくし",
    "explanation": "おたまじゃくしは あしが でてくると かえるに なるよ。",
    "hint": "しっぽで およぐ こどもだよ。"
  },
  {
    "id": "g1-core-life-018",
    "grade": 1,
    "subject": "生活",
    "cat": "いきもの",
    "type": "choice",
    "question": "いきものの ようすを かく カードは どれ？",
    "choices": [
      "きゅうしょくカード",
      "としょカード",
      "かんさつカード",
      "れんらくカード"
    ],
    "answer": "かんさつカード",
    "explanation": "みた いきものの いろや かたちを カードに かくよ。",
    "hint": "よく みて かく カードだよ。"
  },
  {
    "id": "g1-core-life-019",
    "grade": 1,
    "subject": "生活",
    "cat": "がっこうとまち",
    "type": "choice",
    "question": "かじの とき、たすけてくれる ばしょは どれ？",
    "choices": [
      "びょういん",
      "としょかん",
      "ゆうびんきょく",
      "しょうぼうしょ"
    ],
    "answer": "しょうぼうしょ",
    "explanation": "しょうぼうしょの ひとが しょうぼうしゃで きて、ひを けすよ。",
    "hint": "あかい くるまが ある ところだよ。"
  },
  {
    "id": "g1-core-life-020",
    "grade": 1,
    "subject": "生活",
    "cat": "がっこうとまち",
    "type": "choice",
    "question": "けがや びょうきを みてもらう ばしょは どれ？",
    "choices": [
      "びょういん",
      "しょうぼうしょ",
      "としょかん",
      "ひなまつり"
    ],
    "answer": "びょういん",
    "explanation": "びょういんでは おいしゃさんが からだを みてくれるよ。",
    "hint": "からだの ぐあいが わるいときに いくよ。"
  }
];
// もとの additional-grade1.js と同じく、additional-core.js の1年生分（core-1-*）は出題しない。
['1-japanese', '1-math', '1-life'].forEach((key) => {
  const previous = Array.isArray(window.QUESTION_BANK_EXTRA[key]) ? window.QUESTION_BANK_EXTRA[key] : [];
  window.QUESTION_BANK_EXTRA[key] = previous.filter((q) => !String(q.id || '').startsWith('core-' + key + '-'));
});
const GRADE1_KEYS = { '国語': '1-japanese', '算数': '1-math', '生活': '1-life' };
GRADE1_REWRITTEN.forEach((q) => {
  const key = GRADE1_KEYS[q.subject];
  window.QUESTION_BANK_EXTRA[key] = (window.QUESTION_BANK_EXTRA[key] || []).concat([q]);
});

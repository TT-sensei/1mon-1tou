// 第30弾・生活・家庭の基礎基本を補う追加問題（四択）
// 生活40問（学校生活・町たんけん・季節・生きもの・安全・自分の成長・年中行事と季節の行事）、家庭40問（食生活・衣生活・住生活・家庭生活・買い物とお金・家庭生活と消費・環境・調理と裁縫）。
window.QUESTION_BANK_EXTRA = window.QUESTION_BANK_EXTRA || {};
const ROUND30_QUESTIONS = [
  {
    "id": "g1-round30-life-001",
    "grade": 1,
    "subject": "生活",
    "cat": "がっこうとまち",
    "type": "choice",
    "question": "がっこうに ついたら、くつを なにに はきかえる？",
    "choices": [
      "うわばき",
      "サンダル",
      "ながぐつ",
      "スリッパ"
    ],
    "answer": "うわばき",
    "explanation": "がっこうの なかでは うわばきを はいて すごすよ。",
    "hint": "きょうしつで はく くつだよ。"
  },
  {
    "id": "g1-round30-life-002",
    "grade": 1,
    "subject": "生活",
    "cat": "がっこうとまち",
    "type": "choice",
    "question": "チャイムが なったら、どうすると よい？",
    "choices": [
      "こうていで あそびつづける",
      "きょうしつへ もどって せきに つく",
      "ろうかを はしる",
      "かばんを かたづける"
    ],
    "answer": "きょうしつへ もどって せきに つく",
    "explanation": "チャイムは じゅぎょうが はじまる あいずだよ。",
    "hint": "じゅぎょうの はじまりの おとだよ。"
  },
  {
    "id": "g1-round30-life-003",
    "grade": 1,
    "subject": "生活",
    "cat": "がっこうとまち",
    "type": "choice",
    "question": "ほうきで はいた ごみを いれるものは どれ？",
    "choices": [
      "バケツの みず",
      "ランドセル",
      "ちりとり",
      "つくえの ひきだし"
    ],
    "answer": "ちりとり",
    "explanation": "はいた ごみは ちりとりに いれて、ごみばこへ もっていくよ。",
    "hint": "ほうきと いっしょに つかうものだよ。"
  },
  {
    "id": "g2-round30-life-004",
    "grade": 2,
    "subject": "生活",
    "cat": "学校生活",
    "type": "choice",
    "question": "給食当番が、給食を配る前に身につけるものはどれ？",
    "choices": [
      "手ぶくろ・マフラー",
      "体育着・赤白帽子",
      "エプロン・帽子・マスク",
      "雨がっぱ・長ぐつ"
    ],
    "answer": "エプロン・帽子・マスク",
    "explanation": "食べ物に髪の毛などが入らないように身につけるよ。"
  },
  {
    "id": "g2-round30-life-005",
    "grade": 2,
    "subject": "生活",
    "cat": "学校生活",
    "type": "choice",
    "question": "図書室で借りた本を、返す日までに返すのはなぜ？",
    "choices": [
      "本の字を消すため",
      "ほかの人も読めるようにするため",
      "本を重くするため",
      "借りたことを忘れるため"
    ],
    "answer": "ほかの人も読めるようにするため",
    "explanation": "みんなで使う本だから、約束の日までに返そう。"
  },
  {
    "id": "g2-round30-life-006",
    "grade": 2,
    "subject": "生活",
    "cat": "学校生活",
    "type": "choice",
    "question": "学校で忘れ物に気づいたら、どうするとよい？",
    "choices": [
      "友だちの物を勝手に使う",
      "家に帰るまで何も言わない",
      "先生に伝える",
      "だまって隠す"
    ],
    "answer": "先生に伝える",
    "explanation": "困ったときは先生に伝えると、どうすればよいか分かるよ。"
  },
  {
    "id": "g1-round30-life-007",
    "grade": 1,
    "subject": "生活",
    "cat": "がっこうとまち",
    "type": "choice",
    "question": "てがみを いれる あかい はこは どれ？",
    "choices": [
      "じどうはんばいき",
      "でんわボックス",
      "ごみばこ",
      "ポスト"
    ],
    "answer": "ポスト",
    "explanation": "ポストに てがみを いれると、とどけてもらえるよ。",
    "hint": "まちに ある あかい はこだよ。"
  },
  {
    "id": "g1-round30-life-008",
    "grade": 1,
    "subject": "生活",
    "cat": "がっこうとまち",
    "type": "choice",
    "question": "バスを まつ ばしょは どれ？",
    "choices": [
      "バスてい",
      "おうだんほどう",
      "こうえんの すべりだい",
      "えきの ホーム"
    ],
    "answer": "バスてい",
    "explanation": "バスは バスていに とまるので、そこで まつよ。",
    "hint": "バスが とまる ところだよ。"
  },
  {
    "id": "g1-round30-life-009",
    "grade": 1,
    "subject": "生活",
    "cat": "がっこうとまち",
    "type": "choice",
    "question": "たべものを たくさん うる みせは どれ？",
    "choices": [
      "びょういん",
      "スーパー",
      "としょかん",
      "ゆうびんきょく"
    ],
    "answer": "スーパー",
    "explanation": "スーパーでは たべものや くらしに つかうものを うっているよ。",
    "hint": "かいものを する みせだよ。"
  },
  {
    "id": "g2-round30-life-010",
    "grade": 2,
    "subject": "生活",
    "cat": "町たんけん",
    "type": "choice",
    "question": "交番で働く警察官の仕事はどれ？",
    "choices": [
      "パンを焼いて売る",
      "手紙を配る",
      "本を貸し出す",
      "道を教えたり、落とし物を受け付けたりする"
    ],
    "answer": "道を教えたり、落とし物を受け付けたりする",
    "explanation": "交番では、町の安全を守る警察官が働いているよ。"
  },
  {
    "id": "g2-round30-life-011",
    "grade": 2,
    "subject": "生活",
    "cat": "町たんけん",
    "type": "choice",
    "question": "車の多い道路を、安全に渡るために作られた橋はどれ？",
    "choices": [
      "船着き場",
      "歩道橋",
      "つり橋",
      "石橋"
    ],
    "answer": "歩道橋",
    "explanation": "歩道橋を使うと、車の上を渡って向こう側へ行けるよ。"
  },
  {
    "id": "g2-round30-life-012",
    "grade": 2,
    "subject": "生活",
    "cat": "町たんけん",
    "type": "choice",
    "question": "田んぼでは、主に何を育てる？",
    "choices": [
      "魚",
      "りんご",
      "牛",
      "米"
    ],
    "answer": "米",
    "explanation": "田んぼに水を入れて、米になる稲を育てるよ。"
  },
  {
    "id": "g2-round30-life-013",
    "grade": 2,
    "subject": "生活",
    "cat": "町たんけん",
    "type": "choice",
    "question": "図書館や公民館など、みんなで使う場所ではどうするとよい？",
    "choices": [
      "大きな声で走り回る",
      "物を勝手に持ち帰る",
      "大切に使い、決まりを守る",
      "落書きをしてよい"
    ],
    "answer": "大切に使い、決まりを守る",
    "explanation": "みんなの場所だから、大切に使おう。"
  },
  {
    "id": "g1-round30-life-014",
    "grade": 1,
    "subject": "生活",
    "cat": "きせつ",
    "type": "choice",
    "question": "あきに きの したで ひろえる、まるい みは どれ？",
    "choices": [
      "さくらんぼ",
      "すいか",
      "どんぐり",
      "みかん"
    ],
    "answer": "どんぐり",
    "explanation": "あきには どんぐりが きから おちて、じめんに あるよ。",
    "hint": "ぼうしみたいな ものが ついているよ。"
  },
  {
    "id": "g1-round30-life-015",
    "grade": 1,
    "subject": "生活",
    "cat": "きせつ",
    "type": "choice",
    "question": "ふゆに ゆきで つくる にんぎょうは どれ？",
    "choices": [
      "かがみもち",
      "ひなにんぎょう",
      "てるてるぼうず",
      "ゆきだるま"
    ],
    "answer": "ゆきだるま",
    "explanation": "ゆきを まるめて かさねると、ゆきだるまが できるよ。",
    "hint": "まるい ゆきを かさねて つくるよ。"
  },
  {
    "id": "g1-round30-life-016",
    "grade": 1,
    "subject": "生活",
    "cat": "きせつ",
    "type": "choice",
    "question": "はるに つちから でる ふわふわした あたまの くさは どれ？",
    "choices": [
      "つくし",
      "ひまわり",
      "もみじ",
      "すすき"
    ],
    "answer": "つくし",
    "explanation": "つくしは はるに つちから でてくるよ。",
    "hint": "はるの じめんから のびてくるよ。"
  },
  {
    "id": "g2-round30-life-017",
    "grade": 2,
    "subject": "生活",
    "cat": "季節",
    "type": "choice",
    "question": "6月ごろ、雨の日が多くなる時期を何という？",
    "choices": [
      "梅雨",
      "お盆",
      "冬至",
      "節分"
    ],
    "answer": "梅雨",
    "explanation": "梅雨は、雨や曇りの日が多くなる時期だよ。"
  },
  {
    "id": "g2-round30-life-018",
    "grade": 2,
    "subject": "生活",
    "cat": "季節",
    "type": "choice",
    "question": "夏と冬では、昼の長さはどう違う？",
    "choices": [
      "夏は昼がない",
      "夏のほうが昼が長い",
      "冬のほうが昼が長い",
      "どちらも同じ"
    ],
    "answer": "夏のほうが昼が長い",
    "explanation": "夏は日が出ている時間が長く、冬は短いよ。"
  },
  {
    "id": "g2-round30-life-019",
    "grade": 2,
    "subject": "生活",
    "cat": "季節",
    "type": "choice",
    "question": "秋にピンクや白の花を咲かせる植物はどれ？",
    "choices": [
      "ひまわり",
      "コスモス",
      "あじさい",
      "チューリップ"
    ],
    "answer": "コスモス",
    "explanation": "コスモスは秋に花が咲くよ。"
  },
  {
    "id": "g1-round30-life-020",
    "grade": 1,
    "subject": "生活",
    "cat": "いきもの",
    "type": "choice",
    "question": "バッタが おおきく とべるのは、どの あしが ながいから？",
    "choices": [
      "まえあし",
      "うしろあし",
      "まんなかの あし",
      "あしは ない"
    ],
    "answer": "うしろあし",
    "explanation": "バッタは ながい うしろあしで じめんを けって とぶよ。",
    "hint": "いちばん ながい あしだよ。"
  },
  {
    "id": "g1-round30-life-021",
    "grade": 1,
    "subject": "生活",
    "cat": "いきもの",
    "type": "choice",
    "question": "アリは みつけた えさを、どこへ はこぶ？",
    "choices": [
      "みずの なか",
      "きの うえ",
      "す",
      "そら"
    ],
    "answer": "す",
    "explanation": "アリは えさを すへ はこんで、みんなで たべるよ。",
    "hint": "つちの なかの いえだよ。"
  },
  {
    "id": "g1-round30-life-022",
    "grade": 1,
    "subject": "生活",
    "cat": "いきもの",
    "type": "choice",
    "question": "あさがおの つるが のぼるために、たてるものは どれ？",
    "choices": [
      "ものさし",
      "かさ",
      "ほうき",
      "ぼう"
    ],
    "answer": "ぼう",
    "explanation": "ぼうを たてると、あさがおの つるが まきついて のぼれるよ。",
    "hint": "ながくて まっすぐなものだよ。"
  },
  {
    "id": "g2-round30-life-023",
    "grade": 2,
    "subject": "生活",
    "cat": "生きもの",
    "type": "choice",
    "question": "カブトムシが夏の夜、木で主に吸うものはどれ？",
    "choices": [
      "葉っぱ",
      "花の蜜だけ",
      "水だけ",
      "木の汁（樹液）"
    ],
    "answer": "木の汁（樹液）",
    "explanation": "カブトムシは、木から出る甘い汁を吸うよ。"
  },
  {
    "id": "g2-round30-life-024",
    "grade": 2,
    "subject": "生活",
    "cat": "生きもの",
    "type": "choice",
    "question": "ザリガニの体の前にある、大きくてはさむ部分はどれ？",
    "choices": [
      "つの",
      "はさみ",
      "しっぽ",
      "ひれ"
    ],
    "answer": "はさみ",
    "explanation": "ザリガニは大きなはさみで物をはさむよ。"
  },
  {
    "id": "g2-round30-life-025",
    "grade": 2,
    "subject": "生活",
    "cat": "生きもの",
    "type": "choice",
    "question": "キュウリは、どうやって上へ伸びていく？",
    "choices": [
      "葉で飛ぶ",
      "つるを支柱などに巻きつける",
      "根を空に伸ばす",
      "実で転がる"
    ],
    "answer": "つるを支柱などに巻きつける",
    "explanation": "キュウリのつるが巻きついて、体を支えるよ。"
  },
  {
    "id": "g1-round30-life-026",
    "grade": 1,
    "subject": "生活",
    "cat": "あんぜん",
    "type": "choice",
    "question": "じしんが おきたら、きょうしつで まず どうする？",
    "choices": [
      "つくえの したに はいって あたまを まもる",
      "ほんを よみつづける",
      "まどから とびだす",
      "ろうかを はしる"
    ],
    "answer": "つくえの したに はいって あたまを まもる",
    "explanation": "つくえの したに はいると、おちてくるものから あたまを まもれるよ。",
    "hint": "あたまを まもることが たいせつだよ。"
  },
  {
    "id": "g1-round30-life-027",
    "grade": 1,
    "subject": "生活",
    "cat": "あんぜん",
    "type": "choice",
    "question": "はさみを ひとに わたすとき、きをつけることは どれ？",
    "choices": [
      "はを あけて わたす",
      "はの さきを あいてに むけない",
      "めを つぶって わたす",
      "はしりながら わたす"
    ],
    "answer": "はの さきを あいてに むけない",
    "explanation": "はの さきが あいてに むくと、きずつけてしまうことが あるよ。",
    "hint": "もつ ところを あいてに むけよう。"
  },
  {
    "id": "g1-round30-life-028",
    "grade": 1,
    "subject": "生活",
    "cat": "からだ",
    "type": "choice",
    "question": "プールに はいる まえの じゅんびうんどうは、なんのため？",
    "choices": [
      "みずを あたためるため",
      "およぎを はやくするためだけ",
      "からだを ほぐして けがを ふせぐため",
      "ふくを ぬらすため"
    ],
    "answer": "からだを ほぐして けがを ふせぐため",
    "explanation": "からだを ほぐすと、けがを しにくく なるよ。",
    "hint": "からだを あたためて ほぐそう。"
  },
  {
    "id": "g2-round30-life-029",
    "grade": 2,
    "subject": "生活",
    "cat": "安全",
    "type": "choice",
    "question": "雷の音が聞こえたら、どうすると安全？",
    "choices": [
      "プールで泳ぎ続ける",
      "大きな木の下で待つ",
      "鉄棒につかまる",
      "建物の中に入る"
    ],
    "answer": "建物の中に入る",
    "explanation": "雷は高い木などに落ちやすいので、建物の中へ入ろう。"
  },
  {
    "id": "g2-round30-life-030",
    "grade": 2,
    "subject": "生活",
    "cat": "安全",
    "type": "choice",
    "question": "駐車場で車の後ろで遊んではいけないのはなぜ？",
    "choices": [
      "車が大きくなるから",
      "運転する人から見えにくいから",
      "音がうるさいから",
      "地面が熱いから"
    ],
    "answer": "運転する人から見えにくいから",
    "explanation": "車の後ろは、運転する人から見えにくい場所だよ。"
  },
  {
    "id": "g1-round30-life-031",
    "grade": 1,
    "subject": "生活",
    "cat": "あんぜん",
    "type": "choice",
    "question": "ぼうはんブザーは、どんな ときに つかう？",
    "choices": [
      "じかんを はかる",
      "あそびで なんども ならす",
      "おんがくを きく",
      "あぶないときに ならして しらせる"
    ],
    "answer": "あぶないときに ならして しらせる",
    "explanation": "おおきな おとで、ちかくの ひとに たすけを もとめる どうぐだよ。",
    "hint": "こわいときに おとを だそう。"
  },
  {
    "id": "g1-round30-life-032",
    "grade": 1,
    "subject": "生活",
    "cat": "からだ",
    "type": "choice",
    "question": "あかちゃんが できるように なる じゅんばんは どれ？",
    "choices": [
      "ハイハイ → つかまりだち → あるく",
      "はしる → あるく → ハイハイ",
      "あるく → ハイハイ → ねがえり",
      "つかまりだち → ねがえり → ハイハイ"
    ],
    "answer": "ハイハイ → つかまりだち → あるく",
    "explanation": "あかちゃんは すこしずつ からだを うごかせるように なって、あるけるように なるよ。",
    "hint": "さいしょは よつんばいで うごくよ。"
  },
  {
    "id": "g1-round30-life-033",
    "grade": 1,
    "subject": "生活",
    "cat": "からだ",
    "type": "choice",
    "question": "こどもの はが ぬけた あと、はえてくるのは どれ？",
    "choices": [
      "つの",
      "おとなの は",
      "あたらしい こどもの はだけ",
      "はは はえない"
    ],
    "answer": "おとなの は",
    "explanation": "こどもの はは、おとなの はに はえかわるよ。",
    "hint": "おおきく なっても つかう はだよ。"
  },
  {
    "id": "g2-round30-life-034",
    "grade": 2,
    "subject": "生活",
    "cat": "自分の成長",
    "type": "choice",
    "question": "2年生が1年生に学校を案内できるようになるのは、何の表れ？",
    "choices": [
      "体が小さくなったこと",
      "学校がなくなったこと",
      "成長して、できることが増えたこと",
      "忘れ物が増えたこと"
    ],
    "answer": "成長して、できることが増えたこと",
    "explanation": "年上として、下の学年の子を助けられるようになったよ。"
  },
  {
    "id": "g2-round30-life-035",
    "grade": 2,
    "subject": "生活",
    "cat": "自分の成長",
    "type": "choice",
    "question": "去年できなかった縄跳びができるようになったら、どう考えるとよい？",
    "choices": [
      "もう練習しなくてよい",
      "偶然だから数えない",
      "練習して成長した",
      "友だちよりえらい"
    ],
    "answer": "練習して成長した",
    "explanation": "できるようになったことは、自分の成長だよ。"
  },
  {
    "id": "g2-round30-life-036",
    "grade": 2,
    "subject": "生活",
    "cat": "自分の成長",
    "type": "choice",
    "question": "自分の名前の由来を知るには、だれに聞くとよい？",
    "choices": [
      "知らない人",
      "だれにも聞けない",
      "家族",
      "お店の人だけ"
    ],
    "answer": "家族",
    "explanation": "名前をつけた家族に聞くと、由来が分かることが多いよ。"
  },
  {
    "id": "g1-round30-life-037",
    "grade": 1,
    "subject": "生活",
    "cat": "きせつのおいわい",
    "type": "choice",
    "question": "おしょうがつに かざる、まるい もちは どれ？",
    "choices": [
      "さくらもち",
      "かしわもち",
      "かがみもち",
      "くさもち"
    ],
    "answer": "かがみもち",
    "explanation": "おしょうがつには かがみもちを かざるよ。",
    "hint": "まるい もちを かさねたものだよ。"
  },
  {
    "id": "g1-round30-life-038",
    "grade": 1,
    "subject": "生活",
    "cat": "きせつのおいわい",
    "type": "choice",
    "question": "こどものひに かぶとを かざるのは、なんのため？",
    "choices": [
      "ほんが ふえるため",
      "ゆきが ふるため",
      "あめが やむため",
      "こどもが げんきに そだつように ねがうため"
    ],
    "answer": "こどもが げんきに そだつように ねがうため",
    "explanation": "かぶとは こどもを まもり、げんきに そだつ ねがいを あらわすよ。",
    "hint": "こどもの げんきを ねがうよ。"
  },
  {
    "id": "g2-round30-life-039",
    "grade": 2,
    "subject": "生活",
    "cat": "年中行事と季節の行事",
    "type": "choice",
    "question": "七夕の伝説で、天の川をはさんで会うとされる二人はどれ？",
    "choices": [
      "織姫と彦星",
      "桃太郎と鬼",
      "かぐや姫と月",
      "浦島太郎と亀"
    ],
    "answer": "織姫と彦星",
    "explanation": "七夕は、織姫と彦星の伝説にちなんだ行事だよ。"
  },
  {
    "id": "g2-round30-life-040",
    "grade": 2,
    "subject": "生活",
    "cat": "年中行事と季節の行事",
    "type": "choice",
    "question": "大みそかに食べる習慣がある麺はどれ？",
    "choices": [
      "年越しそば",
      "焼きそば",
      "うどんだけ",
      "冷やし中華"
    ],
    "answer": "年越しそば",
    "explanation": "大みそかには年越しそばを食べる習慣があるよ。"
  },
  {
    "id": "g5-round30-home-001",
    "grade": 5,
    "subject": "家庭",
    "cat": "食生活",
    "type": "choice",
    "question": "朝ごはんを食べるよい点はどれ？",
    "choices": [
      "午前の活動に必要なエネルギーを補える",
      "歯を磨かなくてよい",
      "夜まで何も食べなくてよい",
      "睡眠が不要になる"
    ],
    "answer": "午前の活動に必要なエネルギーを補える",
    "explanation": "朝ごはんは、午前中を元気に過ごす力になるよ。"
  },
  {
    "id": "g5-round30-home-002",
    "grade": 5,
    "subject": "家庭",
    "cat": "食生活",
    "type": "choice",
    "question": "牛乳に多く含まれるカルシウムは、主に何のもとになる？",
    "choices": [
      "汗",
      "爪だけ",
      "骨や歯",
      "髪の毛だけ"
    ],
    "answer": "骨や歯",
    "explanation": "カルシウムは骨や歯をつくるもとになる無機質だよ。"
  },
  {
    "id": "g5-round30-home-003",
    "grade": 5,
    "subject": "家庭",
    "cat": "食生活",
    "type": "choice",
    "question": "野菜や海藻に多い食物繊維のはたらきはどれ？",
    "choices": [
      "視力を上げる",
      "体温を下げるだけ",
      "便通を整える助けをする",
      "骨を溶かす"
    ],
    "answer": "便通を整える助けをする",
    "explanation": "食物繊維は腸のはたらきを助けるよ。"
  },
  {
    "id": "g6-round30-home-004",
    "grade": 6,
    "subject": "家庭",
    "cat": "食生活",
    "type": "choice",
    "question": "和食の配膳で、ご飯と汁物の置き方はどれ？",
    "choices": [
      "どちらも奥",
      "どちらも手前中央",
      "ご飯は左、汁物は右",
      "ご飯は右、汁物は左"
    ],
    "answer": "ご飯は左、汁物は右",
    "explanation": "ご飯を左、汁物を右に置くのが基本だよ。"
  },
  {
    "id": "g6-round30-home-005",
    "grade": 6,
    "subject": "家庭",
    "cat": "食生活",
    "type": "choice",
    "question": "食物アレルギーがある人が食品表示で確かめることはどれ？",
    "choices": [
      "原材料に、食べられない物が入っていないか",
      "店の名前だけ",
      "値段だけ",
      "袋の色"
    ],
    "answer": "原材料に、食べられない物が入っていないか",
    "explanation": "原材料名を見て、アレルギーの原因になる物がないか確かめよう。"
  },
  {
    "id": "g5-round30-home-006",
    "grade": 5,
    "subject": "家庭",
    "cat": "衣生活",
    "type": "choice",
    "question": "綿の衣服が肌着に向いている理由はどれ？",
    "choices": [
      "重いから",
      "水をはじき続けるから",
      "伸びないから",
      "汗を吸いやすいから"
    ],
    "answer": "汗を吸いやすいから",
    "explanation": "綿は吸湿性があり、肌ざわりもよいよ。"
  },
  {
    "id": "g5-round30-home-007",
    "grade": 5,
    "subject": "家庭",
    "cat": "衣生活",
    "type": "choice",
    "question": "洗濯で色の濃い服と白い服を分けるのはなぜ？",
    "choices": [
      "色移りを防ぐため",
      "服を大きくするため",
      "早く乾かすためだけ",
      "水を増やすため"
    ],
    "answer": "色移りを防ぐため",
    "explanation": "濃い色が白い服に移るのを防げるよ。"
  },
  {
    "id": "g6-round30-home-008",
    "grade": 6,
    "subject": "家庭",
    "cat": "衣生活",
    "type": "choice",
    "question": "毛（ウール）の衣服が冬に向いている理由はどれ？",
    "choices": [
      "薄くて冷たいから",
      "保温性が高いから",
      "汗を吸わないから",
      "風をよく通すから"
    ],
    "answer": "保温性が高いから",
    "explanation": "毛は空気を含み、体を暖かく保ちやすいよ。"
  },
  {
    "id": "g6-round30-home-009",
    "grade": 6,
    "subject": "家庭",
    "cat": "衣生活",
    "type": "choice",
    "question": "洗濯ネットを使うよい点はどれ？",
    "choices": [
      "衣服の傷みや型くずれを防げる",
      "洗剤が不要になる",
      "汚れが増える",
      "色が必ず変わる"
    ],
    "answer": "衣服の傷みや型くずれを防げる",
    "explanation": "からまりやこすれを減らして衣服を守るよ。"
  },
  {
    "id": "g6-round30-home-010",
    "grade": 6,
    "subject": "家庭",
    "cat": "衣生活",
    "type": "choice",
    "question": "衣替えで服をしまう前に洗うのはなぜ？",
    "choices": [
      "汚れを落とし、虫食いなどを防ぐため",
      "色を濃くするため",
      "服を小さくするため",
      "しわを増やすため"
    ],
    "answer": "汚れを落とし、虫食いなどを防ぐため",
    "explanation": "汗や汚れを残すと、傷みや虫食いの原因になるよ。"
  },
  {
    "id": "g5-round30-home-011",
    "grade": 5,
    "subject": "家庭",
    "cat": "住生活",
    "type": "choice",
    "question": "掃除は、ほこりの動きを考えるとどの順がよい？",
    "choices": [
      "外から内へだけ",
      "真ん中だけ",
      "下から上へ",
      "上から下へ"
    ],
    "answer": "上から下へ",
    "explanation": "ほこりは下に落ちるので、高い所から掃除しよう。"
  },
  {
    "id": "g5-round30-home-012",
    "grade": 5,
    "subject": "家庭",
    "cat": "住生活",
    "type": "choice",
    "question": "窓の結露やカビを防ぐ工夫はどれ？",
    "choices": [
      "部屋を閉め切る",
      "水をまく",
      "カーテンを濡らす",
      "換気して湿気を出す"
    ],
    "answer": "換気して湿気を出す",
    "explanation": "湿った空気を出すと、結露やカビを防ぎやすいよ。"
  },
  {
    "id": "g5-round30-home-013",
    "grade": 5,
    "subject": "家庭",
    "cat": "住生活",
    "type": "choice",
    "question": "夜に家で大きな音を出さないのはなぜ？",
    "choices": [
      "電気が増えるから",
      "近所の人の迷惑になるから",
      "部屋が広くなるから",
      "音が消えるから"
    ],
    "answer": "近所の人の迷惑になるから",
    "explanation": "住まいでは、周りの人への配慮も大切だよ。"
  },
  {
    "id": "g6-round30-home-014",
    "grade": 6,
    "subject": "家庭",
    "cat": "住生活",
    "type": "choice",
    "question": "暖房を使うとき、ときどき換気するのはなぜ？",
    "choices": [
      "電気を増やすため",
      "窓を汚すため",
      "部屋を冷やし続けるため",
      "室内の空気を入れかえるため"
    ],
    "answer": "室内の空気を入れかえるため",
    "explanation": "換気で、よごれた空気を外へ出そう。"
  },
  {
    "id": "g6-round30-home-015",
    "grade": 6,
    "subject": "家庭",
    "cat": "住生活",
    "type": "choice",
    "question": "夏に冷房の効きをよくする工夫はどれ？",
    "choices": [
      "窓を全開にする",
      "照明を増やす",
      "ドアを開け放す",
      "カーテンで日差しを遮る"
    ],
    "answer": "カーテンで日差しを遮る",
    "explanation": "日差しを遮ると、部屋が熱くなりにくいよ。"
  },
  {
    "id": "g6-round30-home-016",
    "grade": 6,
    "subject": "家庭",
    "cat": "住生活",
    "type": "choice",
    "question": "住宅用火災警報器のはたらきはどれ？",
    "choices": [
      "電気をつくる",
      "部屋を暖める",
      "火を水で消す",
      "煙や熱を感知して音で知らせる"
    ],
    "answer": "煙や熱を感知して音で知らせる",
    "explanation": "火事に早く気づいて避難する助けになるよ。"
  },
  {
    "id": "g5-round30-home-017",
    "grade": 5,
    "subject": "家庭",
    "cat": "家庭生活",
    "type": "choice",
    "question": "睡眠時間をしっかりとるよい点はどれ？",
    "choices": [
      "食事が不要になる",
      "勉強が不要になる",
      "背が一気に伸びる",
      "生活リズムが整い、元気に過ごせる"
    ],
    "answer": "生活リズムが整い、元気に過ごせる",
    "explanation": "よく寝ることは、健康な生活の基本だよ。"
  },
  {
    "id": "g5-round30-home-018",
    "grade": 5,
    "subject": "家庭",
    "cat": "家庭生活",
    "type": "choice",
    "question": "自分の持ち物の置き場所を決めるよい点はどれ？",
    "choices": [
      "探す時間が減り、片付けやすい",
      "部屋が狭くなる",
      "忘れ物が必ず増える",
      "物が増える"
    ],
    "answer": "探す時間が減り、片付けやすい",
    "explanation": "置き場所が決まると、使ったあとに戻しやすいよ。"
  },
  {
    "id": "g5-round30-home-019",
    "grade": 5,
    "subject": "家庭",
    "cat": "家庭生活",
    "type": "choice",
    "question": "家族で食事をしながら話す時間のよい点はどれ？",
    "choices": [
      "家族の様子が分かり、関わりが深まる",
      "食事が必ず速くなる",
      "片付けが不要になる",
      "栄養が増える"
    ],
    "answer": "家族の様子が分かり、関わりが深まる",
    "explanation": "一緒に過ごす時間は、家族のつながりを深めるよ。"
  },
  {
    "id": "g6-round30-home-020",
    "grade": 6,
    "subject": "家庭",
    "cat": "家庭生活",
    "type": "choice",
    "question": "家計で大切な考え方はどれ？",
    "choices": [
      "支出を収入より増やす",
      "記録をしない",
      "収入と支出のバランスを考える",
      "欲しい物を全部買う"
    ],
    "answer": "収入と支出のバランスを考える",
    "explanation": "入るお金と使うお金のバランスが大切だよ。"
  },
  {
    "id": "g6-round30-home-021",
    "grade": 6,
    "subject": "家庭",
    "cat": "家庭生活",
    "type": "choice",
    "question": "地域の行事に参加するよい点はどれ？",
    "choices": [
      "近所の人との関わりが深まる",
      "買い物が無料になる",
      "家庭の仕事がなくなる",
      "学校が休みになる"
    ],
    "answer": "近所の人との関わりが深まる",
    "explanation": "地域の人と顔見知りになると、助け合いやすくなるよ。"
  },
  {
    "id": "g6-round30-home-022",
    "grade": 6,
    "subject": "家庭",
    "cat": "家庭生活",
    "type": "choice",
    "question": "幼い子や高齢の人と一緒に歩くときの配慮はどれ？",
    "choices": [
      "急に引っ張る",
      "相手の歩く速さに合わせる",
      "先に走って置いていく",
      "道の真ん中を歩く"
    ],
    "answer": "相手の歩く速さに合わせる",
    "explanation": "相手に合わせることが、思いやりのある行動だよ。"
  },
  {
    "id": "g5-round30-home-023",
    "grade": 5,
    "subject": "家庭",
    "cat": "買い物とお金",
    "type": "choice",
    "question": "消費税とは何？",
    "choices": [
      "値引きのこと",
      "送料のこと",
      "商品やサービスの値段に加わる税金",
      "店がくれるお金"
    ],
    "answer": "商品やサービスの値段に加わる税金",
    "explanation": "買い物をするときに、代金と一緒に払う税金だよ。"
  },
  {
    "id": "g5-round30-home-024",
    "grade": 5,
    "subject": "家庭",
    "cat": "買い物とお金",
    "type": "choice",
    "question": "エコマークが付いた商品は、どんな商品の目印？",
    "choices": [
      "期限のない商品",
      "環境に配慮した商品",
      "一番高い商品",
      "外国製の商品だけ"
    ],
    "answer": "環境に配慮した商品",
    "explanation": "環境への負担が少ないと認められた商品の目印だよ。"
  },
  {
    "id": "g5-round30-home-025",
    "grade": 5,
    "subject": "家庭",
    "cat": "買い物とお金",
    "type": "choice",
    "question": "通信販売で買う前に確かめることはどれ？",
    "choices": [
      "配達員の名前",
      "箱の色だけ",
      "店の音楽",
      "送料など、代金以外にかかる費用"
    ],
    "answer": "送料など、代金以外にかかる費用",
    "explanation": "送料や手数料で、合計金額が変わることがあるよ。"
  },
  {
    "id": "g6-round30-home-026",
    "grade": 6,
    "subject": "家庭",
    "cat": "買い物とお金",
    "type": "choice",
    "question": "クレジットカードの支払いの仕組みはどれ？",
    "choices": [
      "先に現金を入れるだけ",
      "買った代金を後で支払う",
      "代金が無料になる",
      "お金が無限に使える"
    ],
    "answer": "買った代金を後で支払う",
    "explanation": "後払いなので、使いすぎに気をつけよう。"
  },
  {
    "id": "g6-round30-home-027",
    "grade": 6,
    "subject": "家庭",
    "cat": "買い物とお金",
    "type": "choice",
    "question": "プラスチック容器の識別表示マークは、何の目印？",
    "choices": [
      "食べられる目印",
      "分別して出すときの目印",
      "作った人の名前",
      "値段の目印"
    ],
    "answer": "分別して出すときの目印",
    "explanation": "地域の決まりに合わせて分別する助けになるよ。"
  },
  {
    "id": "g6-round30-home-028",
    "grade": 6,
    "subject": "家庭",
    "cat": "買い物とお金",
    "type": "choice",
    "question": "広告を見るときに大切なことはどれ？",
    "choices": [
      "よい点だけでなく、必要な情報も比べて考える",
      "書いてあることを全部信じる",
      "値段を見ない",
      "一番大きい文字だけ見る"
    ],
    "answer": "よい点だけでなく、必要な情報も比べて考える",
    "explanation": "広告はよい点を強調するので、冷静に比べよう。"
  },
  {
    "id": "g6-round30-home-029",
    "grade": 6,
    "subject": "家庭",
    "cat": "買い物とお金",
    "type": "choice",
    "question": "詰め替え用商品を選ぶよい点はどれ？",
    "choices": [
      "期限がなくなる",
      "容器をくり返し使えて、ごみを減らせる",
      "値段が必ず無料になる",
      "中身が必ず増える"
    ],
    "answer": "容器をくり返し使えて、ごみを減らせる",
    "explanation": "容器を捨てずに使えるので、ごみを減らせるよ。"
  },
  {
    "id": "g6-round30-home-030",
    "grade": 6,
    "subject": "家庭",
    "cat": "家庭生活と消費・環境",
    "type": "choice",
    "question": "歯磨きのときに水を止めることは、何につながる？",
    "choices": [
      "歯を白くすることだけ",
      "水を大切に使うこと",
      "水を汚すこと",
      "時間を増やすこと"
    ],
    "answer": "水を大切に使うこと",
    "explanation": "必要なときだけ水を出すと、節水になるよ。"
  },
  {
    "id": "g6-round30-home-031",
    "grade": 6,
    "subject": "家庭",
    "cat": "家庭生活と消費・環境",
    "type": "choice",
    "question": "長く使わない電化製品のプラグを抜くと、何を減らせる？",
    "choices": [
      "製品の大きさ",
      "部屋の広さ",
      "待機電力",
      "電気の明るさ"
    ],
    "answer": "待機電力",
    "explanation": "使っていないときも使う電気を減らせるよ。"
  },
  {
    "id": "g6-round30-home-032",
    "grade": 6,
    "subject": "家庭",
    "cat": "家庭生活と消費・環境",
    "type": "choice",
    "question": "生ごみの水を切ってから出すよい点はどれ？",
    "choices": [
      "燃えにくくなる",
      "虫が増える",
      "重さや臭いを減らせる",
      "ごみが増える"
    ],
    "answer": "重さや臭いを減らせる",
    "explanation": "水を切ると、ごみ出しもしやすくなるよ。"
  },
  {
    "id": "g5-round30-home-033",
    "grade": 5,
    "subject": "家庭",
    "cat": "家庭生活と消費・環境",
    "type": "choice",
    "question": "ごみの分別で守ることはどれ？",
    "choices": [
      "自分の好きな分け方",
      "住んでいる地域の決まり",
      "決まりはない",
      "隣の県の決まりだけ"
    ],
    "answer": "住んでいる地域の決まり",
    "explanation": "分別や出す日は、地域ごとに決まっているよ。"
  },
  {
    "id": "g5-round30-home-034",
    "grade": 5,
    "subject": "家庭",
    "cat": "調理と裁縫",
    "type": "choice",
    "question": "大さじ1は、何mL？",
    "choices": [
      "100mL",
      "30mL",
      "5mL",
      "15mL"
    ],
    "answer": "15mL",
    "explanation": "大さじ1は15mLだよ。"
  },
  {
    "id": "g5-round30-home-035",
    "grade": 5,
    "subject": "家庭",
    "cat": "調理と裁縫",
    "type": "choice",
    "question": "小さじ1は、何mL？",
    "choices": [
      "1mL",
      "15mL",
      "5mL",
      "50mL"
    ],
    "answer": "5mL",
    "explanation": "小さじ1は5mLだよ。"
  },
  {
    "id": "g5-round30-home-036",
    "grade": 5,
    "subject": "家庭",
    "cat": "調理と裁縫",
    "type": "choice",
    "question": "みそ汁のだしに使う組み合わせはどれ？",
    "choices": [
      "昆布やかつお節",
      "砂糖や塩だけ",
      "小麦粉や油",
      "牛乳や卵"
    ],
    "answer": "昆布やかつお節",
    "explanation": "昆布やかつお節から、うま味のだしがとれるよ。"
  },
  {
    "id": "g5-round30-home-037",
    "grade": 5,
    "subject": "家庭",
    "cat": "調理と裁縫",
    "type": "choice",
    "question": "大根を丸い形に切る切り方を何という？",
    "choices": [
      "千切り",
      "短冊切り",
      "輪切り",
      "いちょう切り"
    ],
    "answer": "輪切り",
    "explanation": "丸い断面になる切り方が輪切りだよ。"
  },
  {
    "id": "g5-round30-home-038",
    "grade": 5,
    "subject": "家庭",
    "cat": "調理と裁縫",
    "type": "choice",
    "question": "裁ちばさみを布専用にするのはなぜ？",
    "choices": [
      "色が変わるから",
      "布が増えるから",
      "重くなるから",
      "紙を切ると切れ味が落ちるから"
    ],
    "answer": "紙を切ると切れ味が落ちるから",
    "explanation": "裁ちばさみは布を切るための道具だよ。"
  },
  {
    "id": "g6-round30-home-039",
    "grade": 6,
    "subject": "家庭",
    "cat": "調理と裁縫",
    "type": "choice",
    "question": "熱い揚げ油に水を入れてはいけないのはなぜ？",
    "choices": [
      "味がよくなるから",
      "油がはねて、やけどの危険があるから",
      "色がきれいになるから",
      "油が冷えて安全になるから"
    ],
    "answer": "油がはねて、やけどの危険があるから",
    "explanation": "水は油の中で急に蒸気になり、油をはねさせるよ。"
  },
  {
    "id": "g6-round30-home-040",
    "grade": 6,
    "subject": "家庭",
    "cat": "調理と裁縫",
    "type": "choice",
    "question": "ミシンで縫う前に確かめることはどれ？",
    "choices": [
      "布の値段",
      "上糸と下糸が正しくかかっているか",
      "部屋の温度だけ",
      "針の色"
    ],
    "answer": "上糸と下糸が正しくかかっているか",
    "explanation": "糸のかけ方が違うと、きれいに縫えないよ。"
  }
];
const ROUND30_SUBJECT_KEYS = {"国語":"japanese","算数":"math","生活":"life","理科":"science","社会":"social","英語":"english","家庭":"home"};
ROUND30_QUESTIONS.forEach((q) => {
  const key = String(q.grade) + '-' + ROUND30_SUBJECT_KEYS[q.subject];
  if (!window.QUESTION_BANK_EXTRA[key]) window.QUESTION_BANK_EXTRA[key] = [];
  window.QUESTION_BANK_EXTRA[key].push(q);
});

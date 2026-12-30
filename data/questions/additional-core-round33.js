// 第33弾・理科の基礎基本の穴を補う追加問題（四択）140問
// 5年60問・6年80問。既存で薄い具体場面・仕組み・数値問題を中心にし、中学校範囲は入れていない。
window.QUESTION_BANK_EXTRA = window.QUESTION_BANK_EXTRA || {};
const ROUND33_QUESTIONS = [
  {
    "id": "g5-round33-science-001",
    "grade": 5,
    "subject": "理科",
    "cat": "植物の発芽と成長",
    "type": "choice",
    "question": "インゲンマメの種子が発芽するとき、最初に種皮を破って出てくるのはどれ？",
    "choices": [
      "芽",
      "根",
      "子葉",
      "花"
    ],
    "answer": "根",
    "explanation": "発芽ではまず根が出て、水を吸い始めるよ。"
  },
  {
    "id": "g5-round33-science-002",
    "grade": 5,
    "subject": "理科",
    "cat": "植物の発芽と成長",
    "type": "choice",
    "question": "種子を水の底に深く沈めたままにすると発芽しにくいのは、主に何が足りなくなるから？",
    "choices": [
      "日光",
      "肥料",
      "空気",
      "土"
    ],
    "answer": "空気",
    "explanation": "水の底では種子が空気にふれにくく、発芽しにくくなるよ。"
  },
  {
    "id": "g5-round33-science-003",
    "grade": 5,
    "subject": "理科",
    "cat": "植物の発芽と成長",
    "type": "choice",
    "question": "水を与えた種子を冷蔵庫の中に置くと発芽しにくいのは、主に何が足りないから？",
    "choices": [
      "水",
      "空気",
      "肥料",
      "適した温度"
    ],
    "answer": "適した温度",
    "explanation": "発芽には水・空気のほかに、適した温度が必要だよ。"
  },
  {
    "id": "g5-round33-science-004",
    "grade": 5,
    "subject": "理科",
    "cat": "植物の発芽と成長",
    "type": "choice",
    "question": "発芽した芽が子葉の養分を使い切ったあと、よく育つために葉で受け取る必要があるのはどれ？",
    "choices": [
      "日光",
      "花粉",
      "肥料だけ",
      "風"
    ],
    "answer": "日光",
    "explanation": "子葉の養分がなくなると、葉が日光を受けて養分を作るよ。"
  },
  {
    "id": "g5-round33-science-005",
    "grade": 5,
    "subject": "理科",
    "cat": "植物の発芽と成長",
    "type": "choice",
    "question": "箱でおおって日光を当てずに育てた苗は、日なたの苗と比べてどうなりやすい？",
    "choices": [
      "茎が太く、葉が濃い緑色",
      "茎が細長く、葉の色がうすい",
      "花が早くさく",
      "根がなくなる"
    ],
    "answer": "茎が細長く、葉の色がうすい",
    "explanation": "日光が足りないと、茎は細長く伸びて葉の色がうすくなりやすいよ。"
  },
  {
    "id": "g5-round33-science-006",
    "grade": 5,
    "subject": "理科",
    "cat": "花から実へ",
    "type": "choice",
    "question": "ヘチマの雌花を見分ける手がかりは、花のどこにある？",
    "choices": [
      "花びらの色の濃さ",
      "おしべの長さ",
      "花の下の小さな実のようなふくらみ",
      "つるの太さ"
    ],
    "answer": "花の下の小さな実のようなふくらみ",
    "explanation": "雌花には花の下に子房のふくらみがあり、受粉後に実になるよ。"
  },
  {
    "id": "g5-round33-science-007",
    "grade": 5,
    "subject": "理科",
    "cat": "花から実へ",
    "type": "choice",
    "question": "ヘチマの雄花が実にならないのは、雄花に何がないから？",
    "choices": [
      "花びら",
      "花粉",
      "茎",
      "子房"
    ],
    "answer": "子房",
    "explanation": "雄花には子房がないので、実にはならないよ。"
  },
  {
    "id": "g5-round33-science-008",
    "grade": 5,
    "subject": "理科",
    "cat": "花から実へ",
    "type": "choice",
    "question": "アブラナの花で、真ん中に1本あって先が柱頭になっているのはどれ？",
    "choices": [
      "めしべ",
      "おしべ",
      "がく",
      "花びら"
    ],
    "answer": "めしべ",
    "explanation": "花の真ん中にあるのがめしべで、先の柱頭に花粉がつくよ。"
  },
  {
    "id": "g5-round33-science-009",
    "grade": 5,
    "subject": "理科",
    "cat": "花から実へ",
    "type": "choice",
    "question": "柱頭についた花粉から花粉管が伸びていく先は、子房の中の何？",
    "choices": [
      "種皮",
      "胚珠",
      "子葉",
      "がく"
    ],
    "answer": "胚珠",
    "explanation": "花粉管は胚珠まで伸びて、受精が行われるよ。"
  },
  {
    "id": "g5-round33-science-010",
    "grade": 5,
    "subject": "理科",
    "cat": "花から実へ",
    "type": "choice",
    "question": "トマトの実の中にある種子は、受粉の前は花の何だった？",
    "choices": [
      "柱頭",
      "やく",
      "胚珠",
      "花びら"
    ],
    "answer": "胚珠",
    "explanation": "子房の中の胚珠が育って種子になるよ。"
  },
  {
    "id": "g5-round33-science-011",
    "grade": 5,
    "subject": "理科",
    "cat": "花から実へ",
    "type": "choice",
    "question": "受粉しなかったヘチマの雌花は、そのあとどうなることが多い？",
    "choices": [
      "大きな実になる",
      "雄花に変わる",
      "種子だけが増える",
      "実が大きくならずにしぼむ"
    ],
    "answer": "実が大きくならずにしぼむ",
    "explanation": "受粉しないと子房は育たず、実は大きくならないよ。"
  },
  {
    "id": "g5-round33-science-012",
    "grade": 5,
    "subject": "理科",
    "cat": "植物の発芽と成長",
    "type": "choice",
    "question": "茎を色水につけた植物で、葉の葉脈が色づいて見えるのは、水がどこを通って葉まで運ばれるから？",
    "choices": [
      "茎の中の通り道",
      "葉の表面",
      "根の外側",
      "花びらの中"
    ],
    "answer": "茎の中の通り道",
    "explanation": "水は茎の中の通り道を通って葉まで運ばれるよ。"
  },
  {
    "id": "g5-round33-science-013",
    "grade": 5,
    "subject": "理科",
    "cat": "魚のたんじょう",
    "type": "choice",
    "question": "メダカの雌のしりびれの形に近いのはどれ？",
    "choices": [
      "平行四辺形に近い形",
      "三角形に近い形",
      "切れこみのある形",
      "丸いうちわの形"
    ],
    "answer": "三角形に近い形",
    "explanation": "雌のしりびれは三角形に近く、雄は平行四辺形に近い形だよ。"
  },
  {
    "id": "g5-round33-science-014",
    "grade": 5,
    "subject": "理科",
    "cat": "魚のたんじょう",
    "type": "choice",
    "question": "メダカの卵を観察すると、中で動いているのが見えることがあるのはどれ？",
    "choices": [
      "えら",
      "ひれ",
      "心臓",
      "うろこ"
    ],
    "answer": "心臓",
    "explanation": "卵の中で子が育つと、心臓が動く様子が見えることがあるよ。"
  },
  {
    "id": "g5-round33-science-015",
    "grade": 5,
    "subject": "理科",
    "cat": "魚のたんじょう",
    "type": "choice",
    "question": "かえったばかりのメダカの子のおなかがふくらんでいるのは、中に何があるから？",
    "choices": [
      "空気",
      "水草",
      "卵の殻",
      "育つための養分"
    ],
    "answer": "育つための養分",
    "explanation": "子魚はおなかの中の養分を使ってしばらく育つよ。"
  },
  {
    "id": "g5-round33-science-016",
    "grade": 5,
    "subject": "理科",
    "cat": "魚のたんじょう",
    "type": "choice",
    "question": "メダカの水槽にえさを入れすぎると困るのは、主にどうなるから？",
    "choices": [
      "水が汚れやすくなる",
      "水が透明になる",
      "卵が増えすぎる",
      "水草が大きくなる"
    ],
    "answer": "水が汚れやすくなる",
    "explanation": "食べ残しが水を汚すので、えさは食べ切れる量にするよ。"
  },
  {
    "id": "g5-round33-science-017",
    "grade": 5,
    "subject": "理科",
    "cat": "魚と人のたんじょう",
    "type": "choice",
    "question": "メダカと人の赤ちゃんの育ち方で、大きくちがうところはどれ？",
    "choices": [
      "メダカは卵を産まず、人は卵を産む",
      "メダカは卵が体の外で育ち、人は母親の体の中で育つ",
      "どちらも母親の体の中で育つ",
      "どちらも卵が体の外で育つ"
    ],
    "answer": "メダカは卵が体の外で育ち、人は母親の体の中で育つ",
    "explanation": "メダカの卵は水の中で育ち、人の赤ちゃんは子宮の中で育つよ。"
  },
  {
    "id": "g5-round33-science-018",
    "grade": 5,
    "subject": "理科",
    "cat": "人のたんじょう",
    "type": "choice",
    "question": "胎盤を通して胎児から母親へ渡されるものはどれ？",
    "choices": [
      "食べ物そのもの",
      "空気の泡",
      "いらなくなったもの",
      "羊水"
    ],
    "answer": "いらなくなったもの",
    "explanation": "胎盤では養分や酸素が胎児へ、いらなくなったものが母親へ渡されるよ。"
  },
  {
    "id": "g5-round33-science-019",
    "grade": 5,
    "subject": "理科",
    "cat": "人のたんじょう",
    "type": "choice",
    "question": "へそのおの中を通っているのは何？",
    "choices": [
      "空気",
      "食べ物",
      "羊水",
      "血液"
    ],
    "answer": "血液",
    "explanation": "へそのおの中の血管を血液が通って、養分や酸素を運ぶよ。"
  },
  {
    "id": "g5-round33-science-020",
    "grade": 5,
    "subject": "理科",
    "cat": "人のたんじょう",
    "type": "choice",
    "question": "生まれた赤ちゃんが、母親のおなかの中とちがって自分でし始めることはどれ？",
    "choices": [
      "肺で呼吸すること",
      "心臓を動かすこと",
      "血液を流すこと",
      "眠ること"
    ],
    "answer": "肺で呼吸すること",
    "explanation": "生まれると肺で空気を吸って呼吸し始めるよ。"
  },
  {
    "id": "g5-round33-science-021",
    "grade": 5,
    "subject": "理科",
    "cat": "人のたんじょう",
    "type": "choice",
    "question": "母親が食べた食べ物が、そのまま胎児の口に届かないのは、養分が何にのって運ばれるから？",
    "choices": [
      "羊水",
      "血液",
      "空気",
      "へそのおの外側"
    ],
    "answer": "血液",
    "explanation": "養分は母親の血液にのって胎盤まで運ばれるよ。"
  },
  {
    "id": "g5-round33-science-022",
    "grade": 5,
    "subject": "理科",
    "cat": "魚のたんじょう",
    "type": "choice",
    "question": "冬に水温が低くなると、メダカの産卵はどうなりやすい？",
    "choices": [
      "多くなる",
      "毎日必ず産む",
      "少なくなる",
      "卵が大きくなる"
    ],
    "answer": "少なくなる",
    "explanation": "メダカは水温が適した春から夏に産卵しやすいよ。"
  },
  {
    "id": "g5-round33-science-023",
    "grade": 5,
    "subject": "理科",
    "cat": "天気",
    "type": "choice",
    "question": "夏の午後、もくもくと高く育った雲から急に強い雨が降ることがある。この雲はどれ？",
    "choices": [
      "すじのようなうすい雲",
      "霧",
      "朝もや",
      "積乱雲"
    ],
    "answer": "積乱雲",
    "explanation": "積乱雲が発達すると、急な強い雨や雷が起こりやすいよ。"
  },
  {
    "id": "g5-round33-science-024",
    "grade": 5,
    "subject": "理科",
    "cat": "天気",
    "type": "choice",
    "question": "雲がだんだん厚くなって暗くなってきたとき、その後の天気はどうなりやすい？",
    "choices": [
      "雨が降りやすくなる",
      "必ず晴れる",
      "雪だけが降る",
      "風が止まる"
    ],
    "answer": "雨が降りやすくなる",
    "explanation": "雲が厚く暗くなると、雨が近づいていることが多いよ。"
  },
  {
    "id": "g5-round33-science-025",
    "grade": 5,
    "subject": "理科",
    "cat": "天気",
    "type": "choice",
    "question": "西の空から雲が広がってくると、天気はどう変わりやすい？",
    "choices": [
      "晴れが続く",
      "くずれて雨になりやすい",
      "気温が必ず上がる",
      "台風が消える"
    ],
    "answer": "くずれて雨になりやすい",
    "explanation": "雲は西から東へ動くことが多く、西から広がると天気がくずれやすいよ。"
  },
  {
    "id": "g5-round33-science-026",
    "grade": 5,
    "subject": "理科",
    "cat": "天気",
    "type": "choice",
    "question": "台風が生まれることが多いのは、どんな海の上？",
    "choices": [
      "北の冷たい海の上",
      "山の上",
      "南の暖かい海の上",
      "川の上"
    ],
    "answer": "南の暖かい海の上",
    "explanation": "台風は南の暖かい海の上で生まれることが多いよ。"
  },
  {
    "id": "g5-round33-science-027",
    "grade": 5,
    "subject": "理科",
    "cat": "天気",
    "type": "choice",
    "question": "台風の中心の気圧は、まわりと比べてどうなっている？",
    "choices": [
      "高くなっている",
      "同じになっている",
      "測れない",
      "低くなっている"
    ],
    "answer": "低くなっている",
    "explanation": "台風の中心は気圧が低く、まわりから風が吹きこむよ。"
  },
  {
    "id": "g5-round33-science-028",
    "grade": 5,
    "subject": "理科",
    "cat": "天気",
    "type": "choice",
    "question": "天気図で等圧線の間隔が狭い所では、風はどうなりやすい？",
    "choices": [
      "強く吹きやすい",
      "弱くなりやすい",
      "必ず止まる",
      "向きが分からなくなる"
    ],
    "answer": "強く吹きやすい",
    "explanation": "等圧線の間隔が狭いほど、風は強く吹きやすいよ。"
  },
  {
    "id": "g5-round33-science-029",
    "grade": 5,
    "subject": "理科",
    "cat": "天気",
    "type": "choice",
    "question": "秋に長く雨を降らせることがある前線を何という？",
    "choices": [
      "梅雨前線",
      "秋雨前線",
      "台風の目",
      "高気圧"
    ],
    "answer": "秋雨前線",
    "explanation": "秋の長雨は秋雨前線によることが多いよ。"
  },
  {
    "id": "g5-round33-science-030",
    "grade": 5,
    "subject": "理科",
    "cat": "天気",
    "type": "choice",
    "question": "空気が上へ上がると温度が下がり、雲ができやすくなるのは、空気中の何が水のつぶに変わるから？",
    "choices": [
      "酸素",
      "二酸化炭素",
      "水蒸気",
      "ちりだけ"
    ],
    "answer": "水蒸気",
    "explanation": "上がった空気が冷えると、水蒸気が小さな水のつぶになって雲ができるよ。"
  },
  {
    "id": "g5-round33-science-031",
    "grade": 5,
    "subject": "理科",
    "cat": "流れる水のはたらき",
    "type": "choice",
    "question": "川の中流の川原で見られる石は、上流の石と比べてどうなっていることが多い？",
    "choices": [
      "大きくて角ばっている",
      "砂のように細かい",
      "平らな板の形",
      "少し小さく、角が取れてきている"
    ],
    "answer": "少し小さく、角が取れてきている",
    "explanation": "石は運ばれる間にぶつかり合って小さく丸くなっていくよ。"
  },
  {
    "id": "g5-round33-science-032",
    "grade": 5,
    "subject": "理科",
    "cat": "流れる水のはたらき",
    "type": "choice",
    "question": "山から平地へ出た所に土や石が積もってできる、扇のような形の土地を何という？",
    "choices": [
      "扇状地",
      "三角州",
      "川原",
      "谷"
    ],
    "answer": "扇状地",
    "explanation": "山を出た所で流れが弱まり、土や石が積もって扇状地ができるよ。"
  },
  {
    "id": "g5-round33-science-033",
    "grade": 5,
    "subject": "理科",
    "cat": "流れる水のはたらき",
    "type": "choice",
    "question": "大雨で川の水の量が増えると、土や石を運ぶ力はどうなる？",
    "choices": [
      "小さくなる",
      "大きくなる",
      "なくなる",
      "上流へ運ぶようになる"
    ],
    "answer": "大きくなる",
    "explanation": "水の量が増えるほど、運ぶ力もけずる力も大きくなるよ。"
  },
  {
    "id": "g5-round33-science-034",
    "grade": 5,
    "subject": "理科",
    "cat": "流れる水のはたらき",
    "type": "choice",
    "question": "川が曲がっている所で、水の深さが深くなりやすいのはどちら？",
    "choices": [
      "内側",
      "真ん中だけ",
      "外側",
      "どちらも同じ"
    ],
    "answer": "外側",
    "explanation": "外側は流れが速くてけずられ、深くなりやすいよ。"
  },
  {
    "id": "g5-round33-science-035",
    "grade": 5,
    "subject": "理科",
    "cat": "流れる水のはたらき",
    "type": "choice",
    "question": "支流が本流に合流したあと、川の水の量はどうなる？",
    "choices": [
      "減る",
      "なくなる",
      "必ず同じ",
      "増える"
    ],
    "answer": "増える",
    "explanation": "支流の水が加わるので、合流のあとは水の量が増えるよ。"
  },
  {
    "id": "g5-round33-science-036",
    "grade": 5,
    "subject": "理科",
    "cat": "流れる水のはたらき",
    "type": "choice",
    "question": "流水の実験で、土地の傾きを同じにして流す水の量を多くすると、けずられ方はどうなる？",
    "choices": [
      "大きくなる",
      "小さくなる",
      "変わらない",
      "積もるだけになる"
    ],
    "answer": "大きくなる",
    "explanation": "水の量が多いほど、土地をけずるはたらきは大きくなるよ。"
  },
  {
    "id": "g5-round33-science-037",
    "grade": 5,
    "subject": "理科",
    "cat": "流れる水のはたらき",
    "type": "choice",
    "question": "川の水に運ばれた粒のうち、流れが弱くなったときに先に沈みやすいのはどれ？",
    "choices": [
      "細かいどろ",
      "大きなれき",
      "細かい砂",
      "水に溶けたもの"
    ],
    "answer": "大きなれき",
    "explanation": "大きな粒ほど先に沈み、細かいどろは遠くまで運ばれるよ。"
  },
  {
    "id": "g5-round33-science-038",
    "grade": 5,
    "subject": "理科",
    "cat": "流れる水のはたらき",
    "type": "choice",
    "question": "川が曲がっている所の内側に砂が積もって浅くなった場所を何ということがある？",
    "choices": [
      "扇状地",
      "三角州",
      "砂州",
      "堤防"
    ],
    "answer": "砂州",
    "explanation": "内側に砂が積もってできた浅い場所を砂州というよ。"
  },
  {
    "id": "g5-round33-science-039",
    "grade": 5,
    "subject": "理科",
    "cat": "もののとけ方",
    "type": "choice",
    "question": "水80gに食塩20gを全部とかした食塩水の重さはどれ？",
    "choices": [
      "80g",
      "60g",
      "120g",
      "100g"
    ],
    "answer": "100g",
    "explanation": "とかした食塩の重さも加わるので、80gと20gで100gになるよ。"
  },
  {
    "id": "g5-round33-science-040",
    "grade": 5,
    "subject": "理科",
    "cat": "もののとけ方",
    "type": "choice",
    "question": "とけ残った食塩をろ過で取り除いたあとの液を蒸発させると、どうなる？",
    "choices": [
      "食塩が出てくる",
      "何も残らない",
      "水だけが増える",
      "砂が出てくる"
    ],
    "answer": "食塩が出てくる",
    "explanation": "ろ液にも食塩がとけているので、蒸発させると食塩が残るよ。"
  },
  {
    "id": "g5-round33-science-041",
    "grade": 5,
    "subject": "理科",
    "cat": "もののとけ方",
    "type": "choice",
    "question": "ミョウバンの結晶を大きく育てるには、温かい水溶液をどうするとよい？",
    "choices": [
      "急いで冷やす",
      "ゆっくり冷ます",
      "強くかき混ぜ続ける",
      "水を足し続ける"
    ],
    "answer": "ゆっくり冷ます",
    "explanation": "ゆっくり冷ますと、結晶が大きく育ちやすいよ。"
  },
  {
    "id": "g5-round33-science-042",
    "grade": 5,
    "subject": "理科",
    "cat": "もののとけ方",
    "type": "choice",
    "question": "食塩水から水だけが蒸発して減っていくと、食塩水の濃さはどうなる？",
    "choices": [
      "うすくなる",
      "変わらない",
      "濃くなる",
      "食塩が消える"
    ],
    "answer": "濃くなる",
    "explanation": "水が減る分、食塩水は濃くなっていくよ。"
  },
  {
    "id": "g5-round33-science-043",
    "grade": 5,
    "subject": "理科",
    "cat": "もののとけ方",
    "type": "choice",
    "question": "ホウ酸は水の温度を上げると、とける量はどうなる？",
    "choices": [
      "大きく減る",
      "全くとけなくなる",
      "食塩と同じで変わらない",
      "大きく増える"
    ],
    "answer": "大きく増える",
    "explanation": "ホウ酸やミョウバンは、温かい水ほど多くとけるよ。"
  },
  {
    "id": "g5-round33-science-044",
    "grade": 5,
    "subject": "理科",
    "cat": "もののとけ方",
    "type": "choice",
    "question": "同じ温度で水の量を2倍にすると、とける食塩の量はおよそどうなる？",
    "choices": [
      "約2倍になる",
      "半分になる",
      "変わらない",
      "4倍になる"
    ],
    "answer": "約2倍になる",
    "explanation": "水の量が増えた分だけ、とける量も増えるよ。"
  },
  {
    "id": "g5-round33-science-045",
    "grade": 5,
    "subject": "理科",
    "cat": "もののとけ方",
    "type": "choice",
    "question": "食塩を水に入れてかき混ぜると、とける速さととける量の限度はどうなる？",
    "choices": [
      "速くとけて、限度も増える",
      "速くとけるが、限度は変わらない",
      "おそくとけて、限度は減る",
      "とけなくなる"
    ],
    "answer": "速くとけるが、限度は変わらない",
    "explanation": "かき混ぜると速くとけるけれど、とける量の限度は変わらないよ。"
  },
  {
    "id": "g5-round33-science-046",
    "grade": 5,
    "subject": "理科",
    "cat": "もののとけ方",
    "type": "choice",
    "question": "にごった泥水が水溶液とはいえないのは、なぜ？",
    "choices": [
      "色がついているから",
      "重いから",
      "泥が水にとけていないから",
      "冷たいから"
    ],
    "answer": "泥が水にとけていないから",
    "explanation": "水溶液は物が水にとけて透明になっている液だよ。"
  },
  {
    "id": "g5-round33-science-047",
    "grade": 5,
    "subject": "理科",
    "cat": "ふりこの運動",
    "type": "choice",
    "question": "ふりこの1往復とは、どこからどこまでの動き？",
    "choices": [
      "一番下を通るまで",
      "反対側まで行くまで",
      "止まるまで",
      "出発した位置にもどるまで"
    ],
    "answer": "出発した位置にもどるまで",
    "explanation": "もとの位置にもどるまでが1往復だよ。"
  },
  {
    "id": "g5-round33-science-048",
    "grade": 5,
    "subject": "理科",
    "cat": "ふりこの運動",
    "type": "choice",
    "question": "同じ長さのふりこを2つ並べ、おもりの重さだけを変えて同時に振らすと、振れ方はどうなる？",
    "choices": [
      "ほぼそろって振れる",
      "重い方が速く振れる",
      "軽い方が速く振れる",
      "重い方だけ止まる"
    ],
    "answer": "ほぼそろって振れる",
    "explanation": "ふりこの長さと振れ幅をそろえると、1往復の時間は長さで決まるので、おもりの重さがちがってもほぼそろうよ。"
  },
  {
    "id": "g5-round33-science-049",
    "grade": 5,
    "subject": "理科",
    "cat": "ふりこの運動",
    "type": "choice",
    "question": "ふりこがだんだん小さく振れるようになるのは、主に何のはたらきによる？",
    "choices": [
      "おもりが軽くなるから",
      "空気や支点の摩擦",
      "ひもが伸びるから",
      "重力がなくなるから"
    ],
    "answer": "空気や支点の摩擦",
    "explanation": "空気や支点の摩擦で、振れ幅は少しずつ小さくなるよ。"
  },
  {
    "id": "g5-round33-science-050",
    "grade": 5,
    "subject": "理科",
    "cat": "ふりこの運動",
    "type": "choice",
    "question": "ふりこが10往復するのに15秒かかった。1往復の時間はどれ？",
    "choices": [
      "15秒",
      "0.15秒",
      "1.5秒",
      "25秒"
    ],
    "answer": "1.5秒",
    "explanation": "15秒を10でわると、1往復は1.5秒だよ。"
  },
  {
    "id": "g5-round33-science-051",
    "grade": 5,
    "subject": "理科",
    "cat": "ふりこの運動",
    "type": "choice",
    "question": "おもりの重心が下へずれるように付け替えると、ふりこの長さはどうなる？",
    "choices": [
      "短くなる",
      "変わらない",
      "なくなる",
      "長くなる"
    ],
    "answer": "長くなる",
    "explanation": "ふりこの長さは支点から重心までなので、重心が下がると長くなるよ。"
  },
  {
    "id": "g5-round33-science-052",
    "grade": 5,
    "subject": "理科",
    "cat": "電磁石",
    "type": "choice",
    "question": "電磁石のコイルの中の鉄心を取り除くと、磁力はどうなる？",
    "choices": [
      "弱くなる",
      "強くなる",
      "変わらない",
      "極が増える"
    ],
    "answer": "弱くなる",
    "explanation": "鉄心があると磁力は強くなるので、抜くと弱くなるよ。"
  },
  {
    "id": "g5-round33-science-053",
    "grade": 5,
    "subject": "理科",
    "cat": "電磁石",
    "type": "choice",
    "question": "電磁石のS極に方位磁針を近づけると、方位磁針のN極はどうなる？",
    "choices": [
      "しりぞけられる",
      "引きつけられる",
      "回り続ける",
      "南を指して止まる"
    ],
    "answer": "引きつけられる",
    "explanation": "磁石のちがう極どうしは引き合うよ。"
  },
  {
    "id": "g5-round33-science-054",
    "grade": 5,
    "subject": "理科",
    "cat": "電磁石",
    "type": "choice",
    "question": "リニアモーターカーが浮いて進むのに使われている力はどれ？",
    "choices": [
      "ゴムの力",
      "風の力",
      "電磁石の力",
      "水の力"
    ],
    "answer": "電磁石の力",
    "explanation": "リニアモーターカーは電磁石の力で浮いて進むよ。"
  },
  {
    "id": "g5-round33-science-055",
    "grade": 5,
    "subject": "理科",
    "cat": "電磁石",
    "type": "choice",
    "question": "電磁石に引きつけられるものはどれ？",
    "choices": [
      "アルミニウムの缶",
      "銅の導線",
      "木の棒",
      "鉄のクリップ"
    ],
    "answer": "鉄のクリップ",
    "explanation": "電磁石は鉄を引きつけるけれど、アルミニウムや銅は引きつけないよ。"
  },
  {
    "id": "g5-round33-science-056",
    "grade": 5,
    "subject": "理科",
    "cat": "電磁石",
    "type": "choice",
    "question": "コイルの巻き数を同じにして、乾電池を2個直列につなぐと電磁石はどうなる？",
    "choices": [
      "強くなる",
      "弱くなる",
      "極がなくなる",
      "磁石でなくなる"
    ],
    "answer": "強くなる",
    "explanation": "電流が大きくなると、電磁石の磁力は強くなるよ。"
  },
  {
    "id": "g5-round33-science-057",
    "grade": 5,
    "subject": "理科",
    "cat": "実験器具",
    "type": "choice",
    "question": "水の温度をはかるとき、温度計の目盛りを読む正しい方法はどれ？",
    "choices": [
      "水から出してから読む",
      "液だめを水の中に入れたまま読む",
      "温度計を振ってから読む",
      "手で温めてから読む"
    ],
    "answer": "液だめを水の中に入れたまま読む",
    "explanation": "水から出すと温度が変わるので、液だめを水の中に入れたまま読むよ。容器の底や壁には触れないようにするよ。"
  },
  {
    "id": "g5-round33-science-058",
    "grade": 5,
    "subject": "理科",
    "cat": "実験器具",
    "type": "choice",
    "question": "メスシリンダーの目盛りを読むとき、液面のどこに合わせる？",
    "choices": [
      "液面の一番高い所",
      "水面の上の空気",
      "液面の一番低い所",
      "目盛りの一番上"
    ],
    "answer": "液面の一番低い所",
    "explanation": "液面のへこんだ一番低い所を、目と同じ高さで読むよ。"
  },
  {
    "id": "g5-round33-science-059",
    "grade": 5,
    "subject": "理科",
    "cat": "実験器具",
    "type": "choice",
    "question": "ろ過するとき、漏斗の足の先をビーカーの内側の壁につけるのはなぜ？",
    "choices": [
      "速くろ過するため",
      "ろ紙を破るため",
      "液を温めるため",
      "液が飛び散らないようにするため"
    ],
    "answer": "液が飛び散らないようにするため",
    "explanation": "足の先を壁につけると、液がはねずに静かに流れるよ。"
  },
  {
    "id": "g5-round33-science-060",
    "grade": 5,
    "subject": "理科",
    "cat": "実験の条件",
    "type": "choice",
    "question": "ふりこの時間を3回はかって平均を出すのは、なぜ？",
    "choices": [
      "はかり方のずれを小さくするため",
      "時間を長くするため",
      "おもりを重くするため",
      "振れ幅を大きくするため"
    ],
    "answer": "はかり方のずれを小さくするため",
    "explanation": "何回かはかって平均すると、ずれの影響が小さくなるよ。"
  },
  {
    "id": "g6-round33-science-061",
    "grade": 6,
    "subject": "理科",
    "cat": "燃焼",
    "type": "choice",
    "question": "ろうそくの炎の中心の暗い部分にあるのは、主に何？",
    "choices": [
      "酸素だけ",
      "まだ燃えていないろうの気体",
      "二酸化炭素だけ",
      "水"
    ],
    "answer": "まだ燃えていないろうの気体",
    "explanation": "中心部はろうの気体で、まわりで燃えて明るくなるよ。"
  },
  {
    "id": "g6-round33-science-062",
    "grade": 6,
    "subject": "理科",
    "cat": "燃焼",
    "type": "choice",
    "question": "二酸化炭素を集めた集気びんに火のついたろうそくを入れると、どうなる？",
    "choices": [
      "激しく燃える",
      "炎が青くなる",
      "火が消える",
      "ろうそくがとけるだけ"
    ],
    "answer": "火が消える",
    "explanation": "二酸化炭素の中では物は燃えないので、火は消えるよ。"
  },
  {
    "id": "g6-round33-science-063",
    "grade": 6,
    "subject": "理科",
    "cat": "燃焼",
    "type": "choice",
    "question": "酸素を発生させる実験で、うすい過酸化水素水に加えるものはどれ？",
    "choices": [
      "石灰水",
      "食塩",
      "砂糖",
      "二酸化マンガン"
    ],
    "answer": "二酸化マンガン",
    "explanation": "過酸化水素水に二酸化マンガンを加えると酸素が出るよ。"
  },
  {
    "id": "g6-round33-science-064",
    "grade": 6,
    "subject": "理科",
    "cat": "燃焼",
    "type": "choice",
    "question": "二酸化炭素を発生させる実験で、塩酸に加えるものはどれ？",
    "choices": [
      "石灰石",
      "二酸化マンガン",
      "鉄くぎ",
      "木炭"
    ],
    "answer": "石灰石",
    "explanation": "塩酸に石灰石を加えると二酸化炭素が出るよ。"
  },
  {
    "id": "g6-round33-science-065",
    "grade": 6,
    "subject": "理科",
    "cat": "燃焼",
    "type": "choice",
    "question": "木が燃えたあとに残る灰は、燃える前の木と比べて重さはどうなっていることが多い？",
    "choices": [
      "重くなっている",
      "軽くなっている",
      "必ず同じ",
      "測れない"
    ],
    "answer": "軽くなっている",
    "explanation": "燃えて気体になって逃げる分、灰は軽くなるよ。"
  },
  {
    "id": "g6-round33-science-066",
    "grade": 6,
    "subject": "理科",
    "cat": "水溶液",
    "type": "choice",
    "question": "塩酸にアルミニウムを入れると、泡を出してとけていく。この泡の気体はどれ？",
    "choices": [
      "酸素",
      "二酸化炭素",
      "水素",
      "窒素"
    ],
    "answer": "水素",
    "explanation": "塩酸に金属がとけると水素が出るよ。"
  },
  {
    "id": "g6-round33-science-067",
    "grade": 6,
    "subject": "理科",
    "cat": "水溶液",
    "type": "choice",
    "question": "水酸化ナトリウム水溶液が危険なのは、どんな性質があるから？",
    "choices": [
      "強い酸性で、金属をとかす",
      "中性で、甘い味がする",
      "気体が出て爆発する",
      "強いアルカリ性で、タンパク質をとかす"
    ],
    "answer": "強いアルカリ性で、タンパク質をとかす",
    "explanation": "水酸化ナトリウム水溶液は強いアルカリ性で、皮膚につくと危険だよ。"
  },
  {
    "id": "g6-round33-science-068",
    "grade": 6,
    "subject": "理科",
    "cat": "水溶液",
    "type": "choice",
    "question": "アンモニア水の性質として正しいものはどれ？",
    "choices": [
      "アルカリ性で、刺激のあるにおいがする",
      "酸性で、甘いにおいがする",
      "中性で、においがない",
      "酸性で、青色リトマス紙を赤くする"
    ],
    "answer": "アルカリ性で、刺激のあるにおいがする",
    "explanation": "アンモニア水はアルカリ性で、つんとしたにおいがするよ。"
  },
  {
    "id": "g6-round33-science-069",
    "grade": 6,
    "subject": "理科",
    "cat": "水溶液",
    "type": "choice",
    "question": "食酢に青色リトマス紙をつけると、どうなる？",
    "choices": [
      "青色に変わる",
      "赤色に変わる",
      "変わらない",
      "緑色に変わる"
    ],
    "answer": "赤色に変わる",
    "explanation": "食酢は酸性なので、青色リトマス紙を赤色に変えるよ。"
  },
  {
    "id": "g6-round33-science-070",
    "grade": 6,
    "subject": "理科",
    "cat": "水溶液",
    "type": "choice",
    "question": "BTB液が黄色になるのは、どんな液に入れたとき？",
    "choices": [
      "アルカリ性の液",
      "中性の液",
      "酸性の液",
      "食塩水"
    ],
    "answer": "酸性の液",
    "explanation": "BTB液は酸性で黄色、中性で緑色、アルカリ性で青色になるよ。"
  },
  {
    "id": "g6-round33-science-071",
    "grade": 6,
    "subject": "理科",
    "cat": "水溶液",
    "type": "choice",
    "question": "ムラサキキャベツ液が赤っぽくなるのは、どんな液に入れたとき？",
    "choices": [
      "アルカリ性の液",
      "中性の液",
      "水だけ",
      "酸性の液"
    ],
    "answer": "酸性の液",
    "explanation": "ムラサキキャベツ液は酸性で赤っぽく、アルカリ性で緑色っぽくなるよ。"
  },
  {
    "id": "g6-round33-science-072",
    "grade": 6,
    "subject": "理科",
    "cat": "水溶液",
    "type": "choice",
    "question": "塩酸に石灰石を入れると泡が出る。この泡の気体を石灰水に通すとどうなる？",
    "choices": [
      "白くにごる",
      "赤くなる",
      "青くなる",
      "何も起こらない"
    ],
    "answer": "白くにごる",
    "explanation": "出てくる気体は二酸化炭素で、石灰水を白くにごらせるよ。"
  },
  {
    "id": "g6-round33-science-073",
    "grade": 6,
    "subject": "理科",
    "cat": "水溶液",
    "type": "choice",
    "question": "食塩水を蒸発させて残った食塩は、とかす前の食塩と比べてどうなっている？",
    "choices": [
      "ちがう物になっている",
      "同じ物である",
      "金属になっている",
      "気体になっている"
    ],
    "answer": "同じ物である",
    "explanation": "食塩はとけても食塩のままで、蒸発させると取り出せるよ。"
  },
  {
    "id": "g6-round33-science-074",
    "grade": 6,
    "subject": "理科",
    "cat": "水溶液",
    "type": "choice",
    "question": "うすい塩酸に入れても、ほとんどとけない金属はどれ？",
    "choices": [
      "鉄",
      "アルミニウム",
      "銅",
      "亜鉛"
    ],
    "answer": "銅",
    "explanation": "銅はうすい塩酸にはほとんどとけないよ。"
  },
  {
    "id": "g6-round33-science-075",
    "grade": 6,
    "subject": "理科",
    "cat": "人の体",
    "type": "choice",
    "question": "だ液とでんぷんの液を混ぜて温めたあとヨウ素液を入れると、青紫色になりにくくなるのはなぜ？",
    "choices": [
      "でんぷんが増えたから",
      "ヨウ素液が消えたから",
      "液が冷えたから",
      "でんぷんが分解されたから"
    ],
    "answer": "でんぷんが分解されたから",
    "explanation": "だ液がでんぷんを分解するので、ヨウ素液の色が出にくくなるよ。"
  },
  {
    "id": "g6-round33-science-076",
    "grade": 6,
    "subject": "理科",
    "cat": "人の体",
    "type": "choice",
    "question": "胃液が主に消化するのは、食べ物の何？",
    "choices": [
      "タンパク質",
      "でんぷん",
      "水",
      "ビタミンだけ"
    ],
    "answer": "タンパク質",
    "explanation": "胃液はタンパク質の消化を始めるよ。"
  },
  {
    "id": "g6-round33-science-077",
    "grade": 6,
    "subject": "理科",
    "cat": "人の体",
    "type": "choice",
    "question": "すい液が流れこんで、食べ物の消化を助ける器官はどれ？",
    "choices": [
      "胃",
      "小腸",
      "大腸",
      "食道"
    ],
    "answer": "小腸",
    "explanation": "すい液は小腸に流れこんで消化を助けるよ。"
  },
  {
    "id": "g6-round33-science-078",
    "grade": 6,
    "subject": "理科",
    "cat": "人の体",
    "type": "choice",
    "question": "肝臓で作られた胆汁をためておく器官はどれ？",
    "choices": [
      "腎臓",
      "ぼうこう",
      "胆のう",
      "肺"
    ],
    "answer": "胆のう",
    "explanation": "胆汁は胆のうにためられ、小腸へ送られるよ。"
  },
  {
    "id": "g6-round33-science-079",
    "grade": 6,
    "subject": "理科",
    "cat": "人の体",
    "type": "choice",
    "question": "小腸の内側がひだになって表面が広くなっているのは、何のため？",
    "choices": [
      "食べ物を温めるため",
      "血液を作るため",
      "空気を取り入れるため",
      "養分を吸収しやすくするため"
    ],
    "answer": "養分を吸収しやすくするため",
    "explanation": "表面が広いほど、養分をたくさん吸収できるよ。"
  },
  {
    "id": "g6-round33-science-080",
    "grade": 6,
    "subject": "理科",
    "cat": "人の体",
    "type": "choice",
    "question": "心臓へ血液がもどってくる血管を何という？",
    "choices": [
      "静脈",
      "動脈",
      "気管",
      "食道"
    ],
    "answer": "静脈",
    "explanation": "心臓から出ていくのが動脈、もどってくるのが静脈だよ。"
  },
  {
    "id": "g6-round33-science-081",
    "grade": 6,
    "subject": "理科",
    "cat": "人の体",
    "type": "choice",
    "question": "肺の中が小さな袋がたくさん集まったつくりになっているのは、何のため？",
    "choices": [
      "肺を重くするため",
      "空気と血液がふれる面を広くするため",
      "声を出すため",
      "血液をためるため"
    ],
    "answer": "空気と血液がふれる面を広くするため",
    "explanation": "ふれる面が広いほど、酸素を取り入れやすくなるよ。"
  },
  {
    "id": "g6-round33-science-082",
    "grade": 6,
    "subject": "理科",
    "cat": "人の体",
    "type": "choice",
    "question": "息を吸うとき、肺の下にある横隔膜はどうなる？",
    "choices": [
      "上がる",
      "消える",
      "下がる",
      "回る"
    ],
    "answer": "下がる",
    "explanation": "横隔膜が下がると胸が広がり、空気が肺に入るよ。"
  },
  {
    "id": "g6-round33-science-083",
    "grade": 6,
    "subject": "理科",
    "cat": "人の体",
    "type": "choice",
    "question": "運動したあと呼吸が速くなるのは、体に何を多く取り入れるため？",
    "choices": [
      "二酸化炭素",
      "水蒸気",
      "窒素",
      "酸素"
    ],
    "answer": "酸素",
    "explanation": "運動すると酸素が多く必要になり、呼吸が速くなるよ。同時に、二酸化炭素を体外に出しているよ。"
  },
  {
    "id": "g6-round33-science-084",
    "grade": 6,
    "subject": "理科",
    "cat": "人の体",
    "type": "choice",
    "question": "腎臓で作られた尿をためておく器官はどれ？",
    "choices": [
      "ぼうこう",
      "胆のう",
      "胃",
      "肺"
    ],
    "answer": "ぼうこう",
    "explanation": "尿はぼうこうにためられて、体の外へ出されるよ。"
  },
  {
    "id": "g6-round33-science-085",
    "grade": 6,
    "subject": "理科",
    "cat": "人の体",
    "type": "choice",
    "question": "骨格のはたらきとして正しいものはどれ？",
    "choices": [
      "血液を送り出す",
      "体を支え、内臓を守る",
      "食べ物を消化する",
      "酸素を取り入れる"
    ],
    "answer": "体を支え、内臓を守る",
    "explanation": "骨格は体を支え、頭蓋骨や肋骨は内臓を守るよ。"
  },
  {
    "id": "g6-round33-science-086",
    "grade": 6,
    "subject": "理科",
    "cat": "人の体",
    "type": "choice",
    "question": "骨と骨がつながって、曲げたり伸ばしたりできる部分を何という？",
    "choices": [
      "筋肉",
      "血管",
      "関節",
      "神経"
    ],
    "answer": "関節",
    "explanation": "関節があるので、腕や脚を曲げ伸ばしできるよ。"
  },
  {
    "id": "g6-round33-science-087",
    "grade": 6,
    "subject": "理科",
    "cat": "人の体",
    "type": "choice",
    "question": "腕を曲げるとき、腕の内側の筋肉はどうなる？",
    "choices": [
      "ゆるむ",
      "消える",
      "骨になる",
      "ちぢむ"
    ],
    "answer": "ちぢむ",
    "explanation": "内側の筋肉がちぢむと、骨が引っぱられて腕が曲がるよ。"
  },
  {
    "id": "g6-round33-science-088",
    "grade": 6,
    "subject": "理科",
    "cat": "人の体",
    "type": "choice",
    "question": "食べ物が通る順番で正しいものはどれ？",
    "choices": [
      "口→食道→胃→小腸→大腸",
      "口→胃→食道→大腸→小腸",
      "口→小腸→胃→食道→大腸",
      "口→大腸→小腸→胃→食道"
    ],
    "answer": "口→食道→胃→小腸→大腸",
    "explanation": "食べ物は口から食道、胃、小腸、大腸の順に進むよ。"
  },
  {
    "id": "g6-round33-science-089",
    "grade": 6,
    "subject": "理科",
    "cat": "植物",
    "type": "choice",
    "question": "葉の一部をアルミはくでおおって日光を当てたあとヨウ素液をつけると、おおった部分はどうなる？",
    "choices": [
      "青紫色になる",
      "青紫色にならない",
      "赤色になる",
      "緑色が濃くなる"
    ],
    "answer": "青紫色にならない",
    "explanation": "日光が当たらなかった部分ではでんぷんができていないよ。"
  },
  {
    "id": "g6-round33-science-090",
    "grade": 6,
    "subject": "理科",
    "cat": "植物",
    "type": "choice",
    "question": "植物が呼吸をするのはいつ？",
    "choices": [
      "昼だけする",
      "夜だけする",
      "昼も夜もする",
      "花がさくときだけする"
    ],
    "answer": "昼も夜もする",
    "explanation": "植物は昼も夜も呼吸をして、酸素を取り入れているよ。"
  },
  {
    "id": "g6-round33-science-091",
    "grade": 6,
    "subject": "理科",
    "cat": "植物",
    "type": "choice",
    "question": "根から吸い上げられた水の大部分は、葉からどうなる？",
    "choices": [
      "でんぷんになる",
      "酸素に変わる",
      "実にためられる",
      "水蒸気として出ていく"
    ],
    "answer": "水蒸気として出ていく",
    "explanation": "吸い上げた水の大部分は蒸散で葉から出ていくよ。"
  },
  {
    "id": "g6-round33-science-092",
    "grade": 6,
    "subject": "理科",
    "cat": "植物",
    "type": "choice",
    "question": "ジャガイモのいもにでんぷんが多くふくまれているのは、葉で作られた養分がどうされたから？",
    "choices": [
      "運ばれてたくわえられたから",
      "根で作られたから",
      "土から吸収されたから",
      "水に溶けていたから"
    ],
    "answer": "運ばれてたくわえられたから",
    "explanation": "葉で作られた養分は運ばれて、いもにたくわえられるよ。"
  },
  {
    "id": "g6-round33-science-093",
    "grade": 6,
    "subject": "理科",
    "cat": "植物",
    "type": "choice",
    "question": "気孔が開いたり閉じたりするのは、主に何を調節するため？",
    "choices": [
      "花の色",
      "水蒸気の出ていく量",
      "根の長さ",
      "種子の数"
    ],
    "answer": "水蒸気の出ていく量",
    "explanation": "気孔の開閉で、蒸散の量が調節されるよ。"
  },
  {
    "id": "g6-round33-science-094",
    "grade": 6,
    "subject": "理科",
    "cat": "植物",
    "type": "choice",
    "question": "水草に日光を当てると葉から泡が出ることがある。この泡に多くふくまれる気体はどれ？",
    "choices": [
      "二酸化炭素",
      "窒素",
      "酸素",
      "水素"
    ],
    "answer": "酸素",
    "explanation": "光合成でできた酸素が泡になって出てくるよ。"
  },
  {
    "id": "g6-round33-science-095",
    "grade": 6,
    "subject": "理科",
    "cat": "植物",
    "type": "choice",
    "question": "森の木が光合成をすると、地球温暖化の原因の一つである気体はどうなる？",
    "choices": [
      "酸素が減る",
      "窒素が増える",
      "水蒸気がなくなる",
      "二酸化炭素が減る"
    ],
    "answer": "二酸化炭素が減る",
    "explanation": "木は光合成で二酸化炭素を取り入れるよ。森林は、空気中の二酸化炭素を減らす働きをしているよ。"
  },
  {
    "id": "g6-round33-science-096",
    "grade": 6,
    "subject": "理科",
    "cat": "植物",
    "type": "choice",
    "question": "植物の体の中で水が上へ運ばれるのを助けている、葉のはたらきはどれ？",
    "choices": [
      "蒸散",
      "受粉",
      "発芽",
      "呼吸だけ"
    ],
    "answer": "蒸散",
    "explanation": "葉から水蒸気が出る蒸散が、水を吸い上げる助けになるよ。"
  },
  {
    "id": "g6-round33-science-097",
    "grade": 6,
    "subject": "理科",
    "cat": "植物",
    "type": "choice",
    "question": "葉の枚数が多い枝ほど、ビニル袋の中の水滴が多くつきやすいのはなぜ？",
    "choices": [
      "光合成が止まるから",
      "蒸散する葉の面が広いから",
      "根が水を吸わないから",
      "葉が重いから"
    ],
    "answer": "蒸散する葉の面が広いから",
    "explanation": "葉が多いほど蒸散がさかんで、水滴が多くつくよ。"
  },
  {
    "id": "g6-round33-science-098",
    "grade": 6,
    "subject": "理科",
    "cat": "植物",
    "type": "choice",
    "question": "でんぷんにヨウ素液をつけると、何色に変わる？",
    "choices": [
      "赤色",
      "黄色",
      "青紫色",
      "緑色"
    ],
    "answer": "青紫色",
    "explanation": "ヨウ素液はでんぷんがあると青紫色に変わるよ。"
  },
  {
    "id": "g6-round33-science-099",
    "grade": 6,
    "subject": "理科",
    "cat": "大地のつくり",
    "type": "choice",
    "question": "地層の中で大きなれきが多くふくまれる層は、どんな水の流れでできたと考えられる？",
    "choices": [
      "遅い流れ",
      "止まった水",
      "風の流れ",
      "速い流れ"
    ],
    "answer": "速い流れ",
    "explanation": "速い流れでなければ、大きなれきは運ばれないよ。"
  },
  {
    "id": "g6-round33-science-100",
    "grade": 6,
    "subject": "理科",
    "cat": "大地のつくり",
    "type": "choice",
    "question": "地層の中でどろの層ができるとき、水の流れはどうだったと考えられる？",
    "choices": [
      "とても遅く、静かだった",
      "とても速かった",
      "滝のように落ちていた",
      "逆向きに流れていた"
    ],
    "answer": "とても遅く、静かだった",
    "explanation": "細かいどろは、流れが静かな所で沈んで積もるよ。"
  },
  {
    "id": "g6-round33-science-101",
    "grade": 6,
    "subject": "理科",
    "cat": "大地のつくり",
    "type": "choice",
    "question": "地層から木の葉の化石が見つかったら、その土地は昔どんな所だったと考えられる？",
    "choices": [
      "深い海の底",
      "陸地の近く",
      "火山の中",
      "氷の上"
    ],
    "answer": "陸地の近く",
    "explanation": "木の葉の化石は、昔そこが陸地の近くだった手がかりになるよ。"
  },
  {
    "id": "g6-round33-science-102",
    "grade": 6,
    "subject": "理科",
    "cat": "大地のつくり",
    "type": "choice",
    "question": "離れた場所の地層で同じ火山灰の層が見つかると、何が分かる手がかりになる？",
    "choices": [
      "同じ高さであること",
      "同じ生き物がいたことだけ",
      "同じころにできた層であること",
      "地震が起きたこと"
    ],
    "answer": "同じころにできた層であること",
    "explanation": "火山灰の層は、離れた地層の年代を比べる手がかりになるよ。"
  },
  {
    "id": "g6-round33-science-103",
    "grade": 6,
    "subject": "理科",
    "cat": "大地のつくり",
    "type": "choice",
    "question": "火山の噴火で出てくるものとして正しい組み合わせはどれ？",
    "choices": [
      "溶岩・海水・砂",
      "火山灰・雪・雨",
      "火山ガス・石油・石炭",
      "溶岩・火山灰・火山ガス"
    ],
    "answer": "溶岩・火山灰・火山ガス",
    "explanation": "噴火では溶岩や火山灰、火山ガスなどが出てくるよ。"
  },
  {
    "id": "g6-round33-science-104",
    "grade": 6,
    "subject": "理科",
    "cat": "大地のつくり",
    "type": "choice",
    "question": "砂が積もって固まってできた岩石を何という？",
    "choices": [
      "砂岩",
      "れき岩",
      "泥岩",
      "火山岩"
    ],
    "answer": "砂岩",
    "explanation": "砂が固まると砂岩、れきが固まるとれき岩になるよ。"
  },
  {
    "id": "g6-round33-science-105",
    "grade": 6,
    "subject": "理科",
    "cat": "大地のつくり",
    "type": "choice",
    "question": "れきが積もって固まってできた岩石を何という？",
    "choices": [
      "砂岩",
      "れき岩",
      "泥岩",
      "石灰岩"
    ],
    "answer": "れき岩",
    "explanation": "大きなれきが固まってできたのがれき岩だよ。"
  },
  {
    "id": "g6-round33-science-106",
    "grade": 6,
    "subject": "理科",
    "cat": "大地のつくり",
    "type": "choice",
    "question": "どろが積もって固まってできた岩石を何という？",
    "choices": [
      "砂岩",
      "れき岩",
      "泥岩",
      "火山岩"
    ],
    "answer": "泥岩",
    "explanation": "細かいどろが固まってできたのが泥岩だよ。"
  },
  {
    "id": "g6-round33-science-107",
    "grade": 6,
    "subject": "理科",
    "cat": "大地のつくり",
    "type": "choice",
    "question": "海の底で大きな地震が起きると、陸地に押し寄せることがある大きな波を何という？",
    "choices": [
      "高潮",
      "うねり",
      "洪水",
      "津波"
    ],
    "answer": "津波",
    "explanation": "海底の地震では津波が起こることがあるよ。"
  },
  {
    "id": "g6-round33-science-108",
    "grade": 6,
    "subject": "理科",
    "cat": "大地のつくり",
    "type": "choice",
    "question": "同じ地震でも場所によってちがう、揺れの大きさを表すものはどれ？",
    "choices": [
      "震度",
      "マグニチュード",
      "気圧",
      "地震の起きた時刻"
    ],
    "answer": "震度",
    "explanation": "震度は場所ごとの揺れの大きさ、マグニチュードは地震そのものの大きさだよ。"
  },
  {
    "id": "g6-round33-science-109",
    "grade": 6,
    "subject": "理科",
    "cat": "大地のつくり",
    "type": "choice",
    "question": "緊急地震速報が役立つのは、なぜ？",
    "choices": [
      "地震を止めることができるから",
      "強い揺れが来る前に知らせることができるから",
      "雨を止めることができるから",
      "火山の噴火を防げるから"
    ],
    "answer": "強い揺れが来る前に知らせることができるから",
    "explanation": "速報で身を守る準備が少しでも早くできるよ。"
  },
  {
    "id": "g6-round33-science-110",
    "grade": 6,
    "subject": "理科",
    "cat": "大地のつくり",
    "type": "choice",
    "question": "火山の近くで見られる、火山の恵みといえるものはどれ？",
    "choices": [
      "津波",
      "火山灰の被害",
      "温泉",
      "溶岩の流れ"
    ],
    "answer": "温泉",
    "explanation": "火山の熱で温められた温泉は、火山の恵みの一つだよ。"
  },
  {
    "id": "g6-round33-science-111",
    "grade": 6,
    "subject": "理科",
    "cat": "月と太陽",
    "type": "choice",
    "question": "月が地球のまわりを1周するのにかかる時間は、およそどれくらい？",
    "choices": [
      "約1日",
      "約1年",
      "約1週間",
      "約1か月"
    ],
    "answer": "約1か月",
    "explanation": "月は約1か月で地球のまわりを1周するよ。"
  },
  {
    "id": "g6-round33-science-112",
    "grade": 6,
    "subject": "理科",
    "cat": "月と太陽",
    "type": "choice",
    "question": "満月から次の満月までの日数は、およそ何日？",
    "choices": [
      "約29.5日",
      "約7日",
      "約15日",
      "約365日"
    ],
    "answer": "約29.5日",
    "explanation": "満月から次の満月までは約29.5日だよ。"
  },
  {
    "id": "g6-round33-science-113",
    "grade": 6,
    "subject": "理科",
    "cat": "月と太陽",
    "type": "choice",
    "question": "上弦の月は、どちらの半分が光って見える？",
    "choices": [
      "左半分",
      "右半分",
      "上半分",
      "下半分"
    ],
    "answer": "右半分",
    "explanation": "上弦の月は右半分が光って見えるよ。"
  },
  {
    "id": "g6-round33-science-114",
    "grade": 6,
    "subject": "理科",
    "cat": "月と太陽",
    "type": "choice",
    "question": "下弦の月は、どちらの半分が光って見える？",
    "choices": [
      "右半分",
      "上半分",
      "左半分",
      "下半分"
    ],
    "answer": "左半分",
    "explanation": "下弦の月は左半分が光って見えるよ。"
  },
  {
    "id": "g6-round33-science-115",
    "grade": 6,
    "subject": "理科",
    "cat": "月と太陽",
    "type": "choice",
    "question": "太陽の表面の温度は、およそ何度？",
    "choices": [
      "約600度",
      "約100度",
      "約60度",
      "約6000度"
    ],
    "answer": "約6000度",
    "explanation": "太陽の表面は約6000度もあるよ。"
  },
  {
    "id": "g6-round33-science-116",
    "grade": 6,
    "subject": "理科",
    "cat": "月と太陽",
    "type": "choice",
    "question": "太陽の黒点が暗く見えるのは、まわりと比べてどうなっているから？",
    "choices": [
      "温度が低いから",
      "温度が高いから",
      "穴が開いているから",
      "雲がかかっているから"
    ],
    "answer": "温度が低いから",
    "explanation": "黒点はまわりより温度が低いので暗く見えるよ。"
  },
  {
    "id": "g6-round33-science-117",
    "grade": 6,
    "subject": "理科",
    "cat": "月と太陽",
    "type": "choice",
    "question": "日食が起こるときの太陽・月・地球の並び方はどれ？",
    "choices": [
      "太陽―地球―月",
      "太陽―月―地球",
      "月―太陽―地球",
      "地球―太陽―月"
    ],
    "answer": "太陽―月―地球",
    "explanation": "月が太陽と地球の間に入ると日食が起こるよ。"
  },
  {
    "id": "g6-round33-science-118",
    "grade": 6,
    "subject": "理科",
    "cat": "月と太陽",
    "type": "choice",
    "question": "月食が起こりやすいのは、月がどんな形のとき？",
    "choices": [
      "新月のとき",
      "三日月のとき",
      "満月のとき",
      "上弦のとき"
    ],
    "answer": "満月のとき",
    "explanation": "月食は満月のときに起こることがあるよ。"
  },
  {
    "id": "g6-round33-science-119",
    "grade": 6,
    "subject": "理科",
    "cat": "月と太陽",
    "type": "choice",
    "question": "月の表面のクレーターが長く残りやすいのは、月に何がほとんどないから？",
    "choices": [
      "岩石",
      "太陽の光",
      "重力",
      "空気や水"
    ],
    "answer": "空気や水",
    "explanation": "空気や水による風化がほとんどないので、クレーターが残りやすいよ。"
  },
  {
    "id": "g6-round33-science-120",
    "grade": 6,
    "subject": "理科",
    "cat": "てこ",
    "type": "choice",
    "question": "てこの左の支点から30cmの所に20gのおもりをつるした。右の60cmの所でつり合わせるには何g必要？",
    "choices": [
      "10g",
      "20g",
      "30g",
      "40g"
    ],
    "answer": "10g",
    "explanation": "左は20×30＝600、右は600÷60で10gだよ。"
  },
  {
    "id": "g6-round33-science-121",
    "grade": 6,
    "subject": "理科",
    "cat": "てこ",
    "type": "choice",
    "question": "つり合っているてこの右のおもりを支点に近づけると、棒はどうなる？",
    "choices": [
      "右側が下がる",
      "左側が下がる",
      "水平のまま",
      "両側が上がる"
    ],
    "answer": "左側が下がる",
    "explanation": "右の力が弱くなるので、左側が下がるよ。"
  },
  {
    "id": "g6-round33-science-122",
    "grade": 6,
    "subject": "理科",
    "cat": "てこ",
    "type": "choice",
    "question": "実験用のてこで、実験の前に棒を水平に合わせるために回すものはどれ？",
    "choices": [
      "支点の台",
      "おもり",
      "調節ねじ",
      "目盛り"
    ],
    "answer": "調節ねじ",
    "explanation": "調節ねじを回して、棒が水平になるように合わせるよ。"
  },
  {
    "id": "g6-round33-science-123",
    "grade": 6,
    "subject": "理科",
    "cat": "てこ",
    "type": "choice",
    "question": "栓抜きで、栓に力がはたらく作用点はどこ？",
    "choices": [
      "手で持つ部分",
      "先端の支える部分",
      "真ん中のくぼみ",
      "栓にかかる金具の部分"
    ],
    "answer": "栓にかかる金具の部分",
    "explanation": "栓抜きは先端が支点、栓の所が作用点、手で持つ所が力点だよ。"
  },
  {
    "id": "g6-round33-science-124",
    "grade": 6,
    "subject": "理科",
    "cat": "てこ",
    "type": "choice",
    "question": "ピンセットで力を加える力点は、どこにある？",
    "choices": [
      "支点と作用点の間",
      "支点の外側",
      "作用点の先",
      "支点と同じ所"
    ],
    "answer": "支点と作用点の間",
    "explanation": "ピンセットは端が支点、先が作用点、真ん中あたりが力点だよ。"
  },
  {
    "id": "g6-round33-science-125",
    "grade": 6,
    "subject": "理科",
    "cat": "てこ",
    "type": "choice",
    "question": "天秤がつり合うのは、左右の皿で何が等しいとき？",
    "choices": [
      "皿の色",
      "物の重さ",
      "支点からの高さ",
      "棒の長さだけ"
    ],
    "answer": "物の重さ",
    "explanation": "天秤は支点から同じ距離にあるので、重さが等しいとつり合うよ。"
  },
  {
    "id": "g6-round33-science-126",
    "grade": 6,
    "subject": "理科",
    "cat": "てこ",
    "type": "choice",
    "question": "重い荷物をてこで持ち上げるとき、棒を長くして力点を支点から遠くすると、必要な力はどうなる？",
    "choices": [
      "大きくなる",
      "変わらない",
      "小さくなる",
      "なくなる"
    ],
    "answer": "小さくなる",
    "explanation": "力点が支点から遠いほど、小さい力で動かせるよ。"
  },
  {
    "id": "g6-round33-science-127",
    "grade": 6,
    "subject": "理科",
    "cat": "電気の利用",
    "type": "choice",
    "question": "手回し発電機を反対向きに回すと、流れる電流の向きはどうなる？",
    "choices": [
      "同じまま強くなる",
      "止まってしまう",
      "音に変わる",
      "反対になる"
    ],
    "answer": "反対になる",
    "explanation": "回す向きを変えると、電流の向きも反対になるよ。"
  },
  {
    "id": "g6-round33-science-128",
    "grade": 6,
    "subject": "理科",
    "cat": "電気の利用",
    "type": "choice",
    "question": "太陽電池は、何のエネルギーを電気エネルギーに変えている？",
    "choices": [
      "光のエネルギー",
      "熱のエネルギー",
      "運動のエネルギー",
      "音のエネルギー"
    ],
    "answer": "光のエネルギー",
    "explanation": "太陽電池は日光の光エネルギーを電気に変えるよ。"
  },
  {
    "id": "g6-round33-science-129",
    "grade": 6,
    "subject": "理科",
    "cat": "電気の利用",
    "type": "choice",
    "question": "地熱発電で発電機を回すのに使うものはどれ？",
    "choices": [
      "川の水の落下",
      "地下の熱で作った水蒸気",
      "風の力",
      "日光"
    ],
    "answer": "地下の熱で作った水蒸気",
    "explanation": "地熱発電は地下の熱で水蒸気を作って発電機を回すよ。"
  },
  {
    "id": "g6-round33-science-130",
    "grade": 6,
    "subject": "理科",
    "cat": "電気の利用",
    "type": "choice",
    "question": "電気ストーブの中の電熱線は、電気を主に何に変えている？",
    "choices": [
      "光だけ",
      "音",
      "熱",
      "運動"
    ],
    "answer": "熱",
    "explanation": "電熱線は電気を熱に変えて部屋を温めるよ。"
  },
  {
    "id": "g6-round33-science-131",
    "grade": 6,
    "subject": "理科",
    "cat": "電気の利用",
    "type": "choice",
    "question": "LEDに乾電池をつなぐとき、向きを反対にするとどうなる？",
    "choices": [
      "もっと明るく光る",
      "色が変わる",
      "音が出る",
      "光らない"
    ],
    "answer": "光らない",
    "explanation": "LEDは電流の向きが決まっていて、反対では光らないよ。"
  },
  {
    "id": "g6-round33-science-132",
    "grade": 6,
    "subject": "理科",
    "cat": "電気の利用",
    "type": "choice",
    "question": "発電所で作られた電気は、何を通って家庭まで運ばれる？",
    "choices": [
      "送電線",
      "水道の管",
      "ガス管",
      "道路"
    ],
    "answer": "送電線",
    "explanation": "電気は送電線を通って家庭や工場へ運ばれるよ。"
  },
  {
    "id": "g6-round33-science-133",
    "grade": 6,
    "subject": "理科",
    "cat": "電気の利用",
    "type": "choice",
    "question": "電気自動車が走るとき、蓄電池にためた電気はモーターで何に変えられる？",
    "choices": [
      "光",
      "運動（回る力）",
      "音だけ",
      "熱だけ"
    ],
    "answer": "運動（回る力）",
    "explanation": "モーターが電気を回る力に変えて車を動かすよ。"
  },
  {
    "id": "g6-round33-science-134",
    "grade": 6,
    "subject": "理科",
    "cat": "生物と環境",
    "type": "choice",
    "question": "草原の草が減ると、草を食べる動物はどうなりやすい？",
    "choices": [
      "数が増える",
      "肉を食べるようになる",
      "食べ物が減って数も減りやすい",
      "大きくなる"
    ],
    "answer": "食べ物が減って数も減りやすい",
    "explanation": "食べ物が減ると、その動物の数も減りやすいよ。"
  },
  {
    "id": "g6-round33-science-135",
    "grade": 6,
    "subject": "理科",
    "cat": "生物と環境",
    "type": "choice",
    "question": "落ち葉が土に返っていくのは、主に何のはたらきによる？",
    "choices": [
      "風が吹き飛ばすはたらき",
      "日光がとかすはたらき",
      "雨が流すはたらきだけ",
      "微生物などが分解するはたらき"
    ],
    "answer": "微生物などが分解するはたらき",
    "explanation": "菌類や細菌などが落ち葉を分解して土に返すよ。"
  },
  {
    "id": "g6-round33-science-136",
    "grade": 6,
    "subject": "理科",
    "cat": "生物と環境",
    "type": "choice",
    "question": "川の水が汚れると、水の中の生き物はどうなりやすい？",
    "choices": [
      "種類や数が減りやすい",
      "種類や数が増える",
      "大きく育つ",
      "陸に上がって暮らす"
    ],
    "answer": "種類や数が減りやすい",
    "explanation": "水が汚れると、すめる生き物が減ってしまうよ。"
  },
  {
    "id": "g6-round33-science-137",
    "grade": 6,
    "subject": "理科",
    "cat": "生物と環境",
    "type": "choice",
    "question": "人や動物が酸素を取り入れて二酸化炭素を出し、植物が光合成で二酸化炭素を取り入れて酸素を出すことで保たれているものはどれ？",
    "choices": [
      "水の量",
      "空気中の気体のつり合い",
      "土の重さ",
      "気温だけ"
    ],
    "answer": "空気中の気体のつり合い",
    "explanation": "酸素と二酸化炭素が循環することで、空気中の気体のつり合いが保たれているよ。"
  },
  {
    "id": "g6-round33-science-138",
    "grade": 6,
    "subject": "理科",
    "cat": "実験器具",
    "type": "choice",
    "question": "顕微鏡で明るさを調節するために、光を集める部分はどれ？",
    "choices": [
      "接眼レンズ",
      "対物レンズ",
      "反射鏡",
      "ステージ"
    ],
    "answer": "反射鏡",
    "explanation": "反射鏡の向きを変えて、光の集まり方を調節するよ。"
  },
  {
    "id": "g6-round33-science-139",
    "grade": 6,
    "subject": "理科",
    "cat": "実験器具",
    "type": "choice",
    "question": "接眼レンズが10倍、対物レンズが40倍の顕微鏡の倍率はどれ？",
    "choices": [
      "50倍",
      "14倍",
      "40倍",
      "400倍"
    ],
    "answer": "400倍",
    "explanation": "倍率は接眼レンズと対物レンズの倍率をかけたものだよ。"
  },
  {
    "id": "g6-round33-science-140",
    "grade": 6,
    "subject": "理科",
    "cat": "実験器具",
    "type": "choice",
    "question": "物の燃え方を調べるとき、気体を集めてろうそくを入れるのに使う器具はどれ？",
    "choices": [
      "集気びん",
      "ビーカー",
      "メスシリンダー",
      "試験管立て"
    ],
    "answer": "集気びん",
    "explanation": "集気びんに気体を集めて、燃え方のちがいを調べるよ。"
  }
];
const ROUND33_SUBJECT_KEYS = {"国語":"japanese","算数":"math","生活":"life","理科":"science","社会":"social","英語":"english","家庭":"home"};
ROUND33_QUESTIONS.forEach((q) => {
  const key = String(q.grade) + '-' + ROUND33_SUBJECT_KEYS[q.subject];
  if (!window.QUESTION_BANK_EXTRA[key]) window.QUESTION_BANK_EXTRA[key] = [];
  window.QUESTION_BANK_EXTRA[key].push(q);
});

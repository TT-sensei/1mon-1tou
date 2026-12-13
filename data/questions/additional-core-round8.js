// 小学3〜6年生の理科・社会の基礎基本を補う追加問題・第8弾
// 発展・先取りは行わず、学年で学ぶ基本事項の確認に限定する。
window.QUESTION_BANK_EXTRA = window.QUESTION_BANK_EXTRA || {};
const ROUND8_QUESTIONS = [
  {
    "id": "g3-round8-science-001",
    "grade": 3,
    "subject": "理科",
    "cat": "植物",
    "type": "text",
    "question": "ホウセンカの花がさいたあとにできる、種子が入っている部分は？",
    "answer": "実",
    "explanation": "花がさいたあと、めしべのもとがふくらんで実になり、その中に種子ができるよ。"
  },
  {
    "id": "g3-round8-science-002",
    "grade": 3,
    "subject": "理科",
    "cat": "光",
    "type": "text",
    "question": "鏡ではね返した日光を、別の鏡に当てることはできる？",
    "answer": "できる",
    "explanation": "鏡ではね返った光は、別の鏡にも当てることができるよ。"
  },
  {
    "id": "g3-round8-science-003",
    "grade": 3,
    "subject": "理科",
    "cat": "音",
    "type": "text",
    "question": "音が出ているたいこの表面に紙をのせると、紙はどうなる？",
    "answer": "ふるえる",
    "explanation": "音が出ているものはふるえている。たいこの表面のふるえが紙に伝わるよ。"
  },
  {
    "id": "g3-round8-science-004",
    "grade": 3,
    "subject": "理科",
    "cat": "磁石",
    "type": "text",
    "question": "磁石につけた鉄くぎは、ほかの鉄くぎを引きつけることがある？",
    "answer": "ある",
    "explanation": "鉄くぎは磁石につけると磁石のような性質をもつことがあるよ。"
  },
  {
    "id": "g3-round8-science-005",
    "grade": 3,
    "subject": "理科",
    "cat": "電気",
    "type": "text",
    "question": "豆電球のガラスの部分をさわっても、電気は流れる？",
    "answer": "流れない",
    "explanation": "電気を通す金属部分を回路につなぐ必要があるよ。"
  },
  {
    "id": "g3-round8-social-006",
    "grade": 3,
    "subject": "社会",
    "cat": "地図",
    "type": "text",
    "question": "地図の記号が表すものを確かめるために、地図のどこを見る？",
    "answer": "地図の記号の説明",
    "explanation": "地図の記号の説明を見ると、建物や土地の様子を表す記号の意味が分かるよ。"
  },
  {
    "id": "g3-round8-social-007",
    "grade": 3,
    "subject": "社会",
    "cat": "店の仕事",
    "type": "text",
    "question": "店で売れ残った商品を減らすために、店の人が確かめることの一つは？",
    "answer": "売れた数や売れ残った数",
    "explanation": "売れ方を調べると、仕入れる量や品ぞろえを考えることができるよ。"
  },
  {
    "id": "g3-round8-social-008",
    "grade": 3,
    "subject": "社会",
    "cat": "地域の仕事",
    "type": "text",
    "question": "地域でとれた農産物を、地元の人に売る場所の一つは？",
    "answer": "直売所",
    "explanation": "直売所では、地域でとれた野菜や果物などを販売しているよ。"
  },
  {
    "id": "g3-round8-social-009",
    "grade": 3,
    "subject": "社会",
    "cat": "地域の安全",
    "type": "text",
    "question": "交通事故を防ぐため、道路に設けられている歩行者用の場所は？",
    "answer": "歩道",
    "explanation": "歩道がある道路では、歩行者は歩道を通るよ。"
  },
  {
    "id": "g3-round8-social-010",
    "grade": 3,
    "subject": "社会",
    "cat": "地域の様子",
    "type": "text",
    "question": "地域の土地の使われ方を調べるとき、地図で確かめるものの一つは？",
    "answer": "田や畑、住宅地などの分布",
    "explanation": "地図を見ると、田や畑、住宅地、商店などの位置や広がりが分かるよ。"
  },
  {
    "id": "g4-round8-science-011",
    "grade": 4,
    "subject": "理科",
    "cat": "空気と水",
    "type": "text",
    "question": "空気を冷やすと、体積はどうなる？",
    "answer": "大きくなる",
    "explanation": "空気は冷やすと体積が小さくなるよ。"
  },
  {
    "id": "g4-round8-science-012",
    "grade": 4,
    "subject": "理科",
    "cat": "空気と水",
    "type": "text",
    "question": "水を冷やしていくと、0℃より低くなったとき、どうなる？",
    "answer": "こおる",
    "explanation": "水はふつう0℃でこおり始め、氷になるよ。"
  },
  {
    "id": "g4-round8-science-013",
    "grade": 4,
    "subject": "理科",
    "cat": "雨水",
    "type": "text",
    "question": "雨水が地面にしみこみやすいのは、土の地面とコンクリートの地面のどちら？",
    "answer": "土の地面",
    "explanation": "土の地面にはすき間があり、水がしみこみやすいよ。"
  },
  {
    "id": "g4-round8-science-014",
    "grade": 4,
    "subject": "理科",
    "cat": "電気",
    "type": "text",
    "question": "乾電池を直列につなぐと、乾電池1個のときより豆電球はどうなる？",
    "answer": "明るくなる",
    "explanation": "乾電池を直列につなぐと、回路に流れる電流が大きくなり、豆電球が明るくなるよ。"
  },
  {
    "id": "g4-round8-science-015",
    "grade": 4,
    "subject": "理科",
    "cat": "月と星",
    "type": "text",
    "question": "月の形が日によって変わって見えるのは、月そのものの形が変わるから？",
    "answer": "ちがう",
    "explanation": "月の形が変わって見えるのは、太陽に照らされた部分の見え方が変わるからだよ。"
  },
  {
    "id": "g4-round8-social-016",
    "grade": 4,
    "subject": "社会",
    "cat": "都道府県",
    "type": "text",
    "question": "都道府県の位置や形、山や川などを調べるときに使う本は？",
    "answer": "地図帳",
    "explanation": "地図帳には、都道府県の位置や地形、川や山などがまとめられているよ。"
  },
  {
    "id": "g4-round8-social-017",
    "grade": 4,
    "subject": "社会",
    "cat": "ごみの処理",
    "type": "text",
    "question": "燃やしたごみを処理したあとに残る灰を埋め立てる場所は？",
    "answer": "最終処分場",
    "explanation": "ごみを燃やしたあとに残る灰などは、最終処分場に埋め立てることがあるよ。"
  },
  {
    "id": "g4-round8-social-018",
    "grade": 4,
    "subject": "社会",
    "cat": "水の供給",
    "type": "text",
    "question": "使った水を集め、きれいにして川や海へ戻す施設は？",
    "answer": "下水処理場",
    "explanation": "下水処理場では、使った水を処理してから自然に戻しているよ。"
  },
  {
    "id": "g4-round8-social-019",
    "grade": 4,
    "subject": "社会",
    "cat": "自然災害",
    "type": "text",
    "question": "大雨のとき、川の水があふれないように川の両側につくられるものは？",
    "answer": "堤防",
    "explanation": "堤防は、川の水があふれて周りに広がるのを防ぐためにつくられているよ。"
  },
  {
    "id": "g4-round8-social-020",
    "grade": 4,
    "subject": "社会",
    "cat": "県の様子",
    "type": "text",
    "question": "自分たちの県の特色を調べるとき、県の地図と合わせて見るとよい資料の一つは？",
    "answer": "統計資料",
    "explanation": "人口や産業などの統計資料を地図と合わせると、県の特色をつかみやすいよ。"
  },
  {
    "id": "g5-round8-science-021",
    "grade": 5,
    "subject": "理科",
    "cat": "もののとけ方",
    "type": "text",
    "question": "食塩を水にとかしたとき、食塩は水の中で見えなくなっても、重さはどうなる？",
    "answer": "なくならない",
    "explanation": "食塩は水にとけてもなくならず、水溶液全体の重さにふくまれているよ。"
  },
  {
    "id": "g5-round8-science-022",
    "grade": 5,
    "subject": "理科",
    "cat": "もののとけ方",
    "type": "text",
    "question": "水にとける食塩の量は、水の温度を上げると大きく変わる？",
    "answer": "あまり変わらない",
    "explanation": "食塩は水の温度を上げても、とける量の変化は小さいよ。"
  },
  {
    "id": "g5-round8-science-023",
    "grade": 5,
    "subject": "理科",
    "cat": "天気",
    "type": "text",
    "question": "雲の形や量を観察するとき、同じ場所から続けて観察するよさは？",
    "answer": "変化を比べやすい",
    "explanation": "同じ場所から時間をおいて観察すると、雲の動きや量の変化を比べやすいよ。"
  },
  {
    "id": "g5-round8-science-024",
    "grade": 5,
    "subject": "理科",
    "cat": "流れる水",
    "type": "text",
    "question": "川の水が曲がって流れるところでは、外側と内側のどちらがけずられやすい？",
    "answer": "外側",
    "explanation": "曲がった川では、流れが速い外側がけずられやすく、内側には土や砂がたまりやすいよ。"
  },
  {
    "id": "g5-round8-science-025",
    "grade": 5,
    "subject": "理科",
    "cat": "植物の成長",
    "type": "text",
    "question": "植物が発芽したあと、日光に当てずに育てると、葉の色はどうなりやすい？",
    "answer": "黄色っぽくなる",
    "explanation": "植物は日光が十分に当たらないと、葉の色がうすくなり、よく育たないことがあるよ。"
  },
  {
    "id": "g5-round8-social-026",
    "grade": 5,
    "subject": "社会",
    "cat": "日本の国土",
    "type": "text",
    "question": "日本の周りに広がる、世界で最も大きな海洋は？",
    "answer": "太平洋",
    "explanation": "日本の東側には、世界最大の海洋である太平洋が広がっているよ。"
  },
  {
    "id": "g5-round8-social-027",
    "grade": 5,
    "subject": "社会",
    "cat": "農業",
    "type": "text",
    "question": "同じ土地で、年に二回、ちがう作物を育てることを何という？",
    "answer": "二毛作",
    "explanation": "二毛作は、同じ土地で一年に二種類の作物を順に育てることだよ。"
  },
  {
    "id": "g5-round8-social-028",
    "grade": 5,
    "subject": "社会",
    "cat": "水産業",
    "type": "text",
    "question": "魚や貝などを、海や川でとる仕事を何という？",
    "answer": "漁業",
    "explanation": "漁業には、魚などをとる仕事や、育てて出荷する仕事があるよ。"
  },
  {
    "id": "g5-round8-social-029",
    "grade": 5,
    "subject": "社会",
    "cat": "工業",
    "type": "text",
    "question": "工場で製品をつくるとき、材料を加工して組み立てる仕事を何という？",
    "answer": "製造業",
    "explanation": "製造業では、材料を加工したり組み立てたりして製品をつくるよ。"
  },
  {
    "id": "g5-round8-social-030",
    "grade": 5,
    "subject": "社会",
    "cat": "情報",
    "type": "text",
    "question": "情報を受け取ったとき、正しいかどうかを確かめるために比べるものは？",
    "answer": "ほかの情報源",
    "explanation": "一つの情報だけで決めず、複数の情報源を比べて確かめることが大切だよ。"
  },
  {
    "id": "g6-round8-science-031",
    "grade": 6,
    "subject": "理科",
    "cat": "燃焼",
    "type": "text",
    "question": "ものが燃えると、空気中に増える気体は？",
    "answer": "二酸化炭素",
    "explanation": "ものが燃えると、酸素の一部が使われ、二酸化炭素ができるよ。"
  },
  {
    "id": "g6-round8-science-032",
    "grade": 6,
    "subject": "理科",
    "cat": "水溶液",
    "type": "text",
    "question": "うすい塩酸に鉄を入れると、鉄はどうなる？",
    "answer": "とける",
    "explanation": "鉄は塩酸に入れると反応してとけ、別の物質に変わるよ。"
  },
  {
    "id": "g6-round8-science-033",
    "grade": 6,
    "subject": "理科",
    "cat": "月と太陽",
    "type": "text",
    "question": "月が太陽の光を受けて光って見えることを、何という？",
    "answer": "反射",
    "explanation": "月は自分で光を出しているのではなく、太陽の光を反射して見えているよ。"
  },
  {
    "id": "g6-round8-science-034",
    "grade": 6,
    "subject": "理科",
    "cat": "大地のつくり",
    "type": "text",
    "question": "地層は、れき・砂・どろなどが積み重なって何ができたもの？",
    "answer": "しま模様",
    "explanation": "れきや砂、どろなどが積み重なって、しま模様の地層ができるよ。"
  },
  {
    "id": "g6-round8-science-035",
    "grade": 6,
    "subject": "理科",
    "cat": "電気",
    "type": "text",
    "question": "発光ダイオードは、豆電球と比べて少ない電気で光ることができる？",
    "answer": "できる",
    "explanation": "発光ダイオードは、豆電球より少ない電気で光ることができるよ。"
  },
  {
    "id": "g6-round8-social-036",
    "grade": 6,
    "subject": "社会",
    "cat": "歴史",
    "type": "text",
    "question": "奈良時代に、都が置かれた場所は？",
    "answer": "平城京",
    "explanation": "奈良時代には、現在の奈良市にあたる場所に平城京が置かれたよ。"
  },
  {
    "id": "g6-round8-social-037",
    "grade": 6,
    "subject": "社会",
    "cat": "歴史",
    "type": "text",
    "question": "平安時代に、都が置かれた場所は？",
    "answer": "平安京",
    "explanation": "794年に都が平安京に移され、現在の京都市にあたる場所が都になったよ。"
  },
  {
    "id": "g6-round8-social-038",
    "grade": 6,
    "subject": "社会",
    "cat": "歴史",
    "type": "text",
    "question": "江戸時代、将軍が政治を行った幕府の中心地は？",
    "answer": "江戸",
    "explanation": "江戸幕府は、江戸を政治の中心地として全国を治めたよ。"
  },
  {
    "id": "g6-round8-social-039",
    "grade": 6,
    "subject": "社会",
    "cat": "政治",
    "type": "text",
    "question": "国会をつくっている二つの議院は、衆議院と何？",
    "answer": "参議院",
    "explanation": "国会は衆議院と参議院の二つの議院で構成されているよ。"
  },
  {
    "id": "g6-round8-social-040",
    "grade": 6,
    "subject": "社会",
    "cat": "政治",
    "type": "text",
    "question": "内閣が行う仕事の一つで、法律や予算案を国会に提出することを何という？",
    "answer": "議案の提出",
    "explanation": "内閣は、国会に法律案や予算案などの議案を提出するよ。"
  }
];
const ROUND8_SUBJECT_KEYS = {"国語":"japanese","算数":"math","生活":"life","理科":"science","社会":"social","英語":"english","家庭":"home"};
ROUND8_QUESTIONS.forEach((q) => {
  const key = String(q.grade) + '-' + ROUND8_SUBJECT_KEYS[q.subject];
  if (!window.QUESTION_BANK_EXTRA[key]) window.QUESTION_BANK_EXTRA[key] = [];
  window.QUESTION_BANK_EXTRA[key].push(q);
});

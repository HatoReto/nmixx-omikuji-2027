const STORAGE_KEY = "nswer_shrine_2027_result_v1";
// 公開後に固定URLを入れたい場合は、下の行を書き換えてください
const SITE_URL = window.location.href;

const FORTUNES = [
  {
    name: "大大吉",
    prob: 5,
    theme: "theme-daidaikichi",
    messages: [
      "2027年はNMIXXとNSWERの奇跡が重なる超ハッピーイヤー！",
      "どこにいても追い風MAX！願いが次々と形になる一年です。"
    ]
  },
  {
    name: "大吉",
    prob: 20,
    theme: "theme-daikichi",
    messages: [
      "笑顔あふれる最高の一年！推し活も日常もキラキラ輝きます。",
      "うれしいご縁とトキメキがたっぷり巡ってくる大吉運！"
    ]
  },
  {
    name: "中吉",
    prob: 30,
    theme: "theme-daikichi-sub",
    messages: [
      "コツコツ積み重ねた分だけ大きな実りになる安定＆上昇運！",
      "楽しい予定が少しずつ増えていく、心地よい一年になりそう。"
    ]
  },
  {
    name: "小吉",
    prob: 25,
    theme: "theme-kichi",
    messages: [
      "小さなラッキーが毎日を彩る年。見逃さずキャッチしよう！",
      "マイペースに楽しむほど運気が上向く、やさしいおみくじ。"
    ]
  },
  {
    name: "吉",
    prob: 20,
    theme: "theme-kichi",
    messages: [
      "これからどんどん伸びしろが広がるスタート運！前向きにいこう。",
      "新しい発見や出会いから、素敵な一年が始まります。"
    ]
  }
];

const CATEGORIES = [
  {
    key: "live",
    label: "ライブ運",
    ranks: ["最高潮", "絶好調", "好調", "上向き"],
    comments: [
      "神席や視界良好の予感！全力コールで喉を温めておこう。",
      "一体感バツグンのステージを体感できそうな一年。"
    ]
  },
  {
    key: "ticket",
    label: "チケット運",
    ranks: ["当選祈願成就", "強運", "粘り勝ち", "チャンス到来"],
    comments: [
      "エントリー前の深呼吸がカギ！ご縁が繋がる予感。",
      "リセールや先着もあきらめない姿勢が吉を呼ぶ！"
    ]
  },
  {
    key: "oshikatsu",
    label: "推し活運",
    ranks: ["尊さカンスト", "充実", "ときめき満点", "マイペース吉"],
    comments: [
      "カムバもコンテンツも追いかけるほど元気になれる年。",
      "無理のないペースが一番のハッピーにつながるよ。"
    ]
  },
  {
    key: "nswer",
    label: "NSWER交流運",
    ranks: ["仲良しMAX", "良縁あり", "ほっこり", "つながる運"],
    comments: [
      "会場やSNSでのひとことが、素敵な友達との縁に発展！",
      "おすそ分けや挨拶が巡り巡って大きな福になる。"
    ]
  },
  {
    key: "goods",
    label: "グッズ運",
    ranks: ["コンプ気配", "ビジュ大優勝", "狙い撃ち", "お宝発見"],
    comments: [
      "トレカやアクスタの自引き率が上がるかも！？",
      "本当に欲しいものを絞ると満足度100点に。"
    ]
  }
];

const MEMBERS = [
  { name: "LILY", comments: ["圧倒的歌声みたいに、心まで澄み渡るラッキーが到来！", "ユーモアと優しさがあなたの味方になってくれる年。"] },
  { name: "HAEWON", comments: ["テンポよく物事が進む予感！笑い声のそばに福あり。", "頼もしさと可愛さで周りを惹きつける一年になりそう。"] },
  { name: "SULLYOON", comments: ["思わず見惚れるような嬉しいサプライズが舞い込む！", "穏やかな気持ちでいると、最高のチャンスが寄ってくる。"] },
  { name: "BAE", comments: ["元気いっぱいのエネルギーが停滞ムードを吹き飛ばす！", "思いがけない一言が大きなハッピーの合図に。"] },
  { name: "JIWOO", comments: ["芯のある選択が大正解！自分らしい輝きが増す年。", "クールに見えて熱い追い風が背中を押してくれる。"] },
  { name: "KYUJIN", comments: ["キレ味バツグンの決断力で、欲しい未来をキャッチ！", "フレッシュな刺激が毎日をアップデートしてくれる。"] }
];

const SONGS = [
  // ▼ 1回目のコードに入っていた楽曲（主要曲・代表曲）
  { title: "O.O", comment: "新しい世界の扉が開く一年！ワクワク全開で飛び込もう。" },
  { title: "DICE", comment: "サイコロを振るみたいに大胆な挑戦が大吉を呼ぶ！" },
  { title: "Love Me Like This", comment: "自分らしさを愛するほど、周りの運気もどんどん上昇。" },
  { title: "Roller Coaster", comment: "心躍る展開が続く年！ドキドキもまるごと楽しんで。" },
  { title: "Party O'Clock", comment: "いつでも主役はあなた！ハッピーな時間がずっと続く。" },
  { title: "Soñar (Breaker)", comment: "夢の壁を軽やかに超えていける、最強のブレイク運！" },
  { title: "DASH", comment: "迷ったら前へダッシュ！スピード感あふれる幸運が到来。" },
  { title: "See that? (별별별)", comment: "誰の目にも明らかな輝き！注目度＆ラッキー度MAX。" },
  { title: "KNOW ABOUT ME", comment: "新しい魅力が次々と見つかる年。自信を持って進もう！" },

  // ▼ 追加いただいた32曲
  { title: "TANK", comment: "スタートダッシュから勢いMAX！迷いも吹き飛ぶ一年。" },
  { title: "COOL (Your rainbow)", comment: "雨上がりの空みたいに、自分らしさが虹色に輝く予感。" },
  { title: "Funky Glitter Christmas", comment: "季節を問わずキラキラ全開！ご機嫌なサプライズが待ってる。" },
  { title: "Young, Dumb, Stupid", comment: "理屈抜きで楽しむ心が、最高の推し活パワーに変わる。" },
  { title: "PAXXWORD", comment: "秘密の扉が開く日！うれしい暗号みたいなチャンス到来。" },
  { title: "Just Did It", comment: "考え込むより先にGO！行動した分だけ幸運をキャッチ。" },
  { title: "My Gosh", comment: "思わず声が出るほどの尊い瞬間、今年もたくさん更新！" },
  { title: "HOME", comment: "NMIXXとNSWERの居場所はここ。安心とときめきが満ちる年。" },
  { title: "Run For Roses", comment: "トゲも恐れず前へ！満開のバラみたいなご褒美を掴もう。" },
  { title: "BOOM", comment: "ハートの鼓動も会場の熱気も一気に跳ね上がる大爆発！" },
  { title: "Passionfruit", comment: "甘酸っぱくて濃密な推し活時間。記憶に残る名場面に。" },
  { title: "XOXO", comment: "愛とハッピーがぎゅっと詰まった、甘いおすそ分け運。" },
  { title: "Break The Wall", comment: "壁もチケットの難関も軽々突破！限界知らずの運気。" },
  { title: "SICKUHH", comment: "中毒性バツグンの沼運！一度ハマったら抜け出せない。" },
  { title: "Red light sign, but we go", comment: "赤信号も追い風に変わる大胆さ！攻めの選択が大吉。" },
  { title: "BEAT BEAT", comment: "リズムに乗ればすべて順調！軽快なステップで福を呼ぶ。" },
  { title: "Moving On", comment: "過去を脱ぎ捨てて軽やかに！新しいステージへ進める年。" },
  { title: "Love Is Lonely", comment: "切なさすら芸術に変わる日。深い余韻が心を満たす。" },
  { title: "Slingshot (<★)", comment: "引き絞った分だけ遠くへ飛ぶ！大きなチャンス発射直前。" },
  { title: "Golden Recipe", comment: "黄金比率のバランス運！推しも日常も無理なく楽しめる。" },
  { title: "Papillon", comment: "羽ばたきの季節到来！視界が一気に広がる軽やかな運勢。" },
  { title: "Ocean", comment: "どこまでも深く広い愛とスケールの大きな幸運が寄せる。" },
  { title: "Blue Valentine", comment: "エモさもときめきも最高潮！忘れられない一幕が刻まれる。" },
  { title: "Crescendo", comment: "後半に向けてどんどん盛り上がる！右肩上がりの運気。" },
  { title: "Heavy Serenade", comment: "重厚な感動と余韻に包まれる、濃密なステージ運。" },
  { title: "IDESERVEIT", comment: "胸を張って受け取ってOK！努力のご褒美が巡ってくる。" },
  { title: "Different Girl", comment: "いつもと違う一面に出会える年。新しい魅力が開花！" },
  { title: "Superior", comment: "文句なしの主役級オーラ！自信を持って踏み出せる日。" },
  { title: "LOUD", comment: "歓声も願いも大きく響く！存在感たっぷりの一年。" },
  { title: "Birthday Wish", comment: "叶えたい願いが次々近づく、バースデー級の特別運。" },
  { title: "Kerosene", comment: "小さな火花から大きな炎へ！情熱が周りを照らす。" },
  { title: "RudE TaLK", comment: "型破りな痛快さが吉！枠にとらわれない楽しさを満喫。" }
];

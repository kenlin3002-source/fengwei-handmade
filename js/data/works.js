/* =========================================================
   鳳尾手作｜作品集資料庫 (Works Catalog)
   新增作品方式：
   1. 將新照片放入 photo/<分類>/ 資料夾（尚未上架可先放 photo/inbox/）
   2. 執行 python scripts/optimize_assets.py 自動壓縮至 assets/images/works/
   3. 在下方陣列新增一筆作品物件（支援單張 image 或多張 images 陣列；
      加上 featured: true 會出現在首頁「精選作品」中）
   ========================================================= */

window.Fengwei = window.Fengwei || {};

window.Fengwei.works = [
  {
    id: 'flower-tote',
    title: '花朵日常提袋',
    category: 'bags',
    featured: true,
    image: 'assets/images/works/flowerbag.jpg',
    shortDesc: '輕巧隨性的棉麻提袋，陪你輕鬆出門散步與採買。',
    detailDesc:
      '柔軟厚實的布料搭配古銅壓釦，輕巧卻剛好能放進錢包、水壺與隨身小物，是每天出門都想隨手拎起的日常提袋。',
    tags: ['日常提袋', '花朵', '壓釦'],
  },
  {
    id: 'monochrome-crossbody',
    title: '隨性花朵斜背包',
    category: 'bags',
    featured: true,
    image: 'assets/images/works/bag1.jpg',
    shortDesc: '圓弧貼身剪裁搭配可調式背帶，輕鬆融入每天的穿搭。',
    detailDesc:
      '圓潤包底讓袋身自然服貼，搭配可自由調整長度的背帶，無論散步、逛街或輕旅行，都能空出雙手自在移動。',
    tags: ['斜背包', '花朵', '外出包'],
  },
  {
    id: 'mist-blue-cat-tote',
    title: '小貓日常提袋',
    category: 'bags',
    featured: true,
    image: 'assets/images/works/bag2.jpg',
    shortDesc: '方正挺括的手提包型，書本與日常小物都能整齊收納。',
    detailDesc:
      '連提把也細心以同塊布料車縫呼應，袋口加上好開合的壓釦設計，帶本書、水壺或筆記本出門都剛剛好。',
    tags: ['小貓', '日常提袋', '手提包'],
  },
  {
    id: 'snow-fairy-shoulder-bag',
    title: '小鳥圓弧肩背包',
    category: 'bags',
    image: 'assets/images/works/modelbad.jpg',
    shortDesc: '溫柔拼接帆布與圓潤輪廓，背在肩上自然又輕盈。',
    detailDesc:
      '寬版肩帶背起來舒適不勒肩，柔和的圓弧包型自然貼合身形，讓可愛的小鳥陪你走過每一趟日常外出。',
    tags: ['肩背包', '小鳥', '拼接帆布'],
  },
  {
    id: 'dusty-poppy-tissue',
    title: '花開面紙套',
    category: 'tissue',
    image: 'assets/images/works/tissuebag3.jpg',
    shortDesc: '幫面紙穿上布衣裳，為書桌或客廳添上一點生活溫度。',
    detailDesc:
      '立體剪裁讓抽取式面紙整齊有型，上方壓釦方便開合補充，靜靜擺在書桌、客廳或工作台都是溫柔的小風景。',
    tags: ['桌上面紙套', '花朵', '居家小物'],
  },
  {
    id: 'trout-tissue-cover',
    title: '小魚牛奶盒面紙套',
    category: 'tissue',
    featured: true,
    image: 'assets/images/works/tissuebag.jpg',
    images: [
      'assets/images/works/tissuebag.jpg',
      'assets/images/works/tissuebag2.jpg',
    ],
    shortDesc: '可愛的牛奶盒立體造型，搭配手工包布釦與棉繩扣環（點擊可看細節照）。',
    detailDesc:
      '像牛奶盒一樣挺括可愛的面紙套，免拉鍊也能輕鬆套入與更換面紙。每一顆包布釦都細心挑選圖案位置再親手壓製，搭上柔軟棉繩與整齊車線——這些不經意發現的小細節，正是鳳尾手作最珍惜的溫度。',
    tags: ['牛奶盒面紙套', '包布釦', '小魚', '手作細節'],
  },
  {
    id: 'camellia-snap-pouch',
    title: '花花壓釦小方包',
    category: 'pouches',
    featured: true,
    image: 'assets/images/works/squarebag1.jpg',
    shortDesc: '輕巧順手的翻蓋小方包，收納卡片、零錢或耳機都剛剛好。',
    detailDesc:
      '手感紮實又輕薄，一扣即合的設計十分順手，放進隨身小包完全不佔空間，每次拿出來都讓人心情很好。',
    tags: ['壓釦小方包', '花朵', '隨身收納'],
  },
  {
    id: 'black-cat-snap-pouch',
    title: '小黑貓壓釦小方包',
    category: 'pouches',
    featured: true,
    image: 'assets/images/works/squarebad2.jpg',
    shortDesc: '俏皮小貓陪伴的輕巧方包，日常隨身小物輕鬆歸位。',
    detailDesc:
      '圓潤翻蓋搭配古銅壓釦，無論當作小錢包、卡片包或隨身收納袋都非常順手，是包包裡最乖巧的小幫手。',
    tags: ['小貓', '壓釦小方包', '隨身收納'],
  },
  {
    id: 'cream-flower-wrist-wallet',
    title: '花朵手腕短夾',
    category: 'pouches',
    featured: true,
    image: 'assets/images/works/moneybag3.jpg',
    shortDesc: '附可拆式手腕掛繩，午休買咖啡一拎就能輕鬆出門。',
    detailDesc:
      '輕便的壓釦短夾加上同布料手腕掛繩，不必背大包也能俐落帶著常用卡片與零錢，讓短暫外出更自在。',
    tags: ['手腕短夾', '花朵', '壓釦'],
  },
  {
    id: 'cream-cat-tote',
    title: '慵懶小貓提袋',
    category: 'bags',
    image: 'assets/images/works/catbag.jpg',
    shortDesc: '輕盈柔軟的棉麻手提袋，陪愛貓的你度過療癒的每一天。',
    detailDesc:
      '保留布料自然溫潤的手感，袋口加上小巧壓釦，無論日常散步、買點心或當作通勤副袋都十分順手。',
    tags: ['小貓', '日常提袋', '手提包'],
  },
  {
    id: 'silhouette-cat-tote',
    title: '小黑貓提袋',
    category: 'bags',
    image: 'assets/images/works/catbag2.jpg',
    shortDesc: '簡約俏皮的日常手提袋，輕巧好搭又耐看。',
    detailDesc:
      '俐落好提的袋型搭配工整車線與壓釦，單獨拎出門或折起來放進大包當備用袋都很方便。',
    tags: ['小貓', '日常提袋', '手提包'],
  },
  {
    id: 'drink-bottle-carriers',
    title: '日常飲料提袋',
    category: 'bags',
    featured: true,
    image: 'assets/images/works/bottlebag.jpg',
    shortDesc: '立體剪裁搭寬版提把，手搖飲與保溫瓶都能穩穩帶著走。',
    detailDesc:
      '一體成型的寬提把好握不勒手，厚實裡布讓袋身挺括有支撐，陪你把環保變成日常裡最順手的小習慣。',
    tags: ['飲料提袋', '環保生活', '小貓'],
  },
  {
    id: 'blue-cat-coin-pouch',
    title: '小貓拉鍊零錢包',
    category: 'pouches',
    image: 'assets/images/works/catmoneybag.jpg',
    shortDesc: '圓弧底角與柔軟鋪棉手感，零錢與鑰匙都能安心收好。',
    detailDesc:
      '滑順拉鍊配上圓潤可愛的輪廓，拿在手裡蓬鬆舒服，裝零錢、悠遊卡或鑰匙都很剛好，自用送禮都討喜。',
    tags: ['小貓', '拉鍊零錢包', '隨身收納'],
  },
  {
    id: 'indigo-hydrangea-pouch',
    title: '小花拉鍊零錢包',
    category: 'pouches',
    featured: true,
    image: 'assets/images/works/moneybag2.jpg',
    shortDesc: '清爽耐看的拉鍊小包，收票卡、零錢或線材都很順手。',
    detailDesc:
      '簡約樸實的布料織感搭配圓角拉鍊剪裁，放進口袋或隨身包都輕巧俐落，是很實用的日常小袋。',
    tags: ['花朵', '拉鍊零錢包', '隨身收納'],
  },
  {
    id: 'lavender-daisy-pencil-case',
    title: '小雛菊立體筆袋',
    category: 'pouches',
    image: 'assets/images/works/pancelbox.jpg',
    shortDesc: '梯形立體底部穩穩站好，讓書桌上的文具一目了然。',
    detailDesc:
      '輕柔療癒的日常筆袋，立體打角讓容量比看起來更能裝，除了收納文具，當作隨身小物包也很適合。',
    tags: ['立體筆袋', '花朵', '文具收納'],
  },
  {
    id: 'japanese-brocade-sachet',
    title: '和風三角香包',
    category: 'seasonal',
    featured: true,
    image: 'assets/images/works/special.jpg',
    shortDesc: '立體飽滿的三角小香包，綴以溫潤木珠與小掛繩。',
    detailDesc:
      '手工捏出立體圓潤的三角造型，頂端點綴木珠與掛繩，掛在包包、車內或書桌旁都很雅致，也很適合當作節慶祝福小禮。',
    tags: ['三角香包', '節慶贈禮', '季節限定'],
  },
  {
    id: 'fabric-christmas-trees',
    title: '聖誕掛飾・迷你聖誕樹',
    category: 'seasonal',
    featured: true,
    image: 'assets/images/works/season-chrisx1.jpg',
    images: [
      'assets/images/works/season-chrisx1.jpg',
      'assets/images/works/chrismastree.jpg',
      'assets/images/works/season-chrisa.jpg',
      'assets/images/works/season-chrisb.jpg',
      'assets/images/works/season-3.jpg',
    ],
    shortDesc: '用喜愛的布塊與毛絨素材做出立體小樹，點亮冬日儀式感（點擊可看多款造型）。',
    detailDesc:
      '集結拼布款、毛絨款與經典花色迷你聖誕樹，每棵都有不同的布料表情與小掛環，無論擺在桌角、夾成一串掛旗或掛在包包上，都能為冬日添上一抹溫暖。',
    tags: ['聖誕掛飾', '季節限定', '居家小物'],
  },
  {
    id: 'crochet-bottle-carrier',
    title: '鉤織網格水壺袋',
    category: 'seasonal',
    image: 'assets/images/works/season-capbagx.jpg',
    images: [
      'assets/images/works/season-capbagx.jpg',
      'assets/images/works/season-capbagx1.jpg',
      'assets/images/works/season-capbagx2.jpg',
    ],
    shortDesc: '焦糖暖棕色手工鉤織網袋，透氣貼合瓶身（點擊可看編織細節）。',
    detailDesc:
      '一針一線手工鉤織出紮實杯底與透氣菱格網身，搭配同色系手提織帶，裝上冰霸杯或隨行水壺輕巧又充滿手作質感。',
    tags: ['鉤織', '水壺袋', '季節限定'],
  },
  {
    id: 'cat-plaid-coasters',
    title: '小貓格紋布杯墊',
    category: 'seasonal',
    featured: true,
    image: 'assets/images/works/season-catcup.jpg',
    shortDesc: '格紋圓形布杯墊搭配立體貓咪頭與小貓爪，療癒餐桌時光。',
    detailDesc:
      '柔霧綠與乾燥粉格紋棉布縫製的圓潤杯墊，角落藏著打盹的小貓與立體小手手，為午後咖啡或茶飲時光添上一點可愛陪伴。',
    tags: ['小貓', '居家小物', '布杯墊'],
  },
  {
    id: 'crochet-flower-charms',
    title: '鉤織小花迷你掛飾',
    category: 'seasonal',
    image: 'assets/images/works/season-cupbag.jpg',
    shortDesc: '立體五瓣毛線鉤織小花，掛在帆布包或鑰匙上溫柔又吸睛。',
    detailDesc:
      '選用乾燥玫瑰粉、芥末黃與莫蘭迪藍等暖秋配色毛線鉤織而成，厚實飽滿的花瓣造型搭配掛繩，為日常包款點綴一抹季節感。',
    tags: ['鉤織', '小花掛飾', '季節限定'],
  },
  {
    id: 'winter-keyhole-scarf',
    title: '冬日毛絨穿孔圍巾',
    category: 'seasonal',
    featured: true,
    image: 'assets/images/works/season-winter.jpg',
    images: [
      'assets/images/works/season-winter.jpg',
      'assets/images/works/season-1.jpg',
      'assets/images/works/season-2.jpg',
    ],
    shortDesc: '日系印花棉布搭配羊羔絨內裡，穿孔設計保暖不滑落（點擊可看實戴與多款花色）。',
    detailDesc:
      '外層選用挺括俏皮的日系印花棉布，內裡拼接柔軟暖呼呼的米白羊羔絨，一穿即固定在頸間，騎車或冬日散步都輕便暖和。',
    tags: ['冬日暖物', '穿孔圍巾', '季節限定'],
  },
  {
    id: 'fabric-scrunchies',
    title: '手作印花大腸髮圈',
    category: 'seasonal',
    image: 'assets/images/works/season-hair.jpg',
    shortDesc: '精選日系小鳥、碎花與格紋布料縫製的蓬鬆布髮圈。',
    detailDesc:
      '保留棉麻與二重紗的柔軟蓬鬆度，綁起來溫柔不扯髮，戴在手腕上也像小巧的布藝飾品，是市集最受歡迎的日常小驚喜。',
    tags: ['布髮圈', '市集小物', '隨身配件'],
  },
  {
    id: 'cat-flap-crossbody',
    title: '小貓翻蓋斜背包',
    category: 'bags',
    featured: true,
    image: 'assets/images/works/bags-3-1.jpg',
    images: [
      'assets/images/works/bags-3-1.jpg',
      'assets/images/works/bags-3-2.jpg',
    ],
    shortDesc: '圓弧翻蓋搭古銅壓釦，可愛貓咪陪你輕鬆出門散步（點擊可看不同款式）。',
    detailDesc:
      '貼身圓潤的包型配上可調式斜背帶，翻蓋一扣就能安心收好隨身物品，無論逛書店、散步或日常採買都很自在。',
    tags: ['斜背包', '小貓', '外出包'],
  },
  {
    id: 'storybook-pocket-tote',
    title: '童話畫框口袋提袋',
    category: 'bags',
    featured: true,
    image: 'assets/images/works/bags-1.jpg',
    shortDesc: '溫暖焦糖帆布拼接可愛畫框布料，袋前口袋好收好拿。',
    detailDesc:
      '厚實挺括的帆布袋身搭配古銅壓釦，前方外口袋方便隨手放進手機、鑰匙或悠遊卡，拎著出門就自帶好心情。',
    tags: ['日常提袋', '手提包', '壓釦'],
  },
  {
    id: 'lakeside-sunny-tote',
    title: '暖陽花朵口袋提袋',
    category: 'bags',
    featured: true,
    image: 'assets/images/works/bags-5.jpg',
    shortDesc: '清爽明亮的外口袋帆布提袋，裝進一天的好天氣與隨身小物。',
    detailDesc:
      '原色帆布搭上明快活潑的印花外袋，袋型立體好裝又不笨重，從日常通勤到週末湖畔散步都很合適。',
    tags: ['日常提袋', '花朵', '壓釦'],
  },
  {
    id: 'indigo-patchwork-mini-crossbody',
    title: '靛藍格紋隨身斜背包',
    category: 'bags',
    image: 'assets/images/works/bags-2.jpg',
    shortDesc: '輕巧直立的隨身小包，手機、錢包與鑰匙剛好一袋帶著走。',
    detailDesc:
      '沉穩耐看的靛藍布面配上古銅壓釦與可調式背帶，出門買咖啡或輕裝散步時，免提大包也能輕鬆自在。',
    tags: ['斜背包', '外出包', '壓釦'],
  },
  {
    id: 'mocha-dot-tote',
    title: '咖啡圓花日常提袋',
    category: 'bags',
    image: 'assets/images/works/bags-4.jpg',
    shortDesc: '溫潤大地色系手提袋，簡約耐看又好搭配日常穿搭。',
    detailDesc:
      '直立式的袋身能穩穩放進書本、筆記本與水壺，同布料車縫的提把與袋口壓釦，讓每次出門都俐落順手。',
    tags: ['日常提袋', '手提包', '壓釦'],
  },
  {
    id: 'hanging-tissue-cover',
    title: '掛式雙釦面紙套',
    category: 'tissue',
    featured: true,
    image: 'assets/images/works/tissue-5.jpg',
    images: [
      'assets/images/works/tissue-5.jpg',
      'assets/images/works/tissue-2-1.jpg',
      'assets/images/works/tissue-2-2.jpg',
    ],
    shortDesc: '附可拆式壓釦掛環，掛在車上、椅背或牆面都順手好用（點擊可看多款花色）。',
    detailDesc:
      '上方貼心的壓釦提環可隨處吊掛，正面雙壓釦方便快速補充抽取式面紙，省空間又為居家或車內添上一抹日系風景。',
    tags: ['掛式面紙套', '花朵', '居家小物'],
  },
  {
    id: 'bird-pocket-tissue-pouch',
    title: '花鳥隨身面紙包',
    category: 'tissue',
    featured: true,
    image: 'assets/images/works/tissue-4-1.jpg',
    images: [
      'assets/images/works/tissue-4-1.jpg',
      'assets/images/works/tissue-4-2.jpg',
    ],
    shortDesc: '對折壓釦收納的隨身面紙套，放進包包不散落也不弄皺（點擊可看展開細節）。',
    detailDesc:
      '把常用的面紙包溫柔收進可愛布套裡，翻蓋壓釦一扣即可整齊放進隨身包，取用衛生紙時也多了份手作儀式感。',
    tags: ['隨身面紙包', '小鳥', '隨身收納'],
  },
  {
    id: 'nordic-doodle-tissue-box',
    title: '幾何塗鴉桌上面紙套',
    category: 'tissue',
    featured: true,
    image: 'assets/images/works/tissue-1.jpg',
    shortDesc: '清爽北歐感筆觸布料縫製的立體面紙套，讓桌面瞬間亮起來。',
    detailDesc:
      '立體打角讓軟包裝抽取式面紙也能挺括有型，上方雙側壓釦設計讓更換面紙快速又輕鬆。',
    tags: ['桌上面紙套', '居家小物', '壓釦'],
  },
  {
    id: 'patchwork-floral-tissue-box',
    title: '拼布與小花桌上面紙套',
    category: 'tissue',
    image: 'assets/images/works/tissue-3.jpg',
    shortDesc: '溫柔綠意格紋與小花布款，為餐桌與書桌換上自然氣息。',
    detailDesc:
      '厚實棉麻布料搭配工整壓線，服貼包覆日常抽取式面紙，放在客廳茶幾或工作桌旁都很耐看。',
    tags: ['桌上面紙套', '花朵', '居家小物'],
  },
  {
    id: 'animal-fabric-buttons',
    title: '柴犬與小貓手工包布釦',
    category: 'seasonal',
    image: 'assets/images/works/season-4.jpg',
    shortDesc: '精選表情位置親手壓製的圓潤包布釦，每顆都是獨一無二的小可愛。',
    detailDesc:
      '細心對準柴犬與貓咪的臉龐構圖再壓製成形，可作為衣物點綴、髮飾配件或包袋上的手作亮點。',
    tags: ['包布釦', '小貓', '手作細節'],
  },
];

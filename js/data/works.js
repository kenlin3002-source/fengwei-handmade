/* =========================================================
   鳳尾手作｜作品集資料庫 (Works Catalog)
   新增作品方式：
   1. 將新照片放入 photo/ 資料夾
   2. 執行 python scripts/optimize_assets.py 自動壓縮至 assets/images/works/
   3. 在下方陣列新增一筆作品物件，頁面、分類與 #標籤 篩選會自動更新！
   ========================================================= */

window.Fengwei = window.Fengwei || {};

window.Fengwei.works = [
  {
    id: 'flower-tote',
    title: '花朵日常提袋',
    category: 'bags',
    categoryLabel: '包袋提袋',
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
    categoryLabel: '包袋提袋',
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
    categoryLabel: '包袋提袋',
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
    categoryLabel: '包袋提袋',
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
    categoryLabel: '面紙套系列',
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
    categoryLabel: '面紙套系列',
    image: 'assets/images/works/tissuebag.jpg',
    shortDesc: '可愛的牛奶盒立體造型，搭配手工包布釦與棉繩扣環。',
    detailDesc:
      '像牛奶盒一樣挺括可愛的面紙套，免拉鍊也能輕鬆套入與更換面紙，清爽的氣息為日常空間添上一抹小趣味。',
    tags: ['牛奶盒面紙套', '包布釦', '小魚'],
  },
  {
    id: 'trout-button-detail',
    title: '小魚牛奶盒面紙套・細節',
    category: 'tissue',
    categoryLabel: '面紙套系列',
    image: 'assets/images/works/tissuebag2.jpg',
    shortDesc: '藏在手工包布釦與工整車線裡的小小巧思。',
    detailDesc:
      '每一顆包布釦都細心挑選圖案位置再親手壓製，搭上柔軟棉繩與整齊車線——這些不經意發現的小細節，正是鳳尾手作最珍惜的溫度。',
    tags: ['牛奶盒面紙套', '包布釦', '手作細節'],
  },
  {
    id: 'camellia-snap-pouch',
    title: '花花壓釦小方包',
    category: 'pouches',
    categoryLabel: '日常布小物',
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
    categoryLabel: '日常布小物',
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
    categoryLabel: '日常布小物',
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
    categoryLabel: '包袋提袋',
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
    categoryLabel: '包袋提袋',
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
    categoryLabel: '包袋提袋',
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
    categoryLabel: '日常布小物',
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
    categoryLabel: '日常布小物',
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
    categoryLabel: '日常布小物',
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
    categoryLabel: '季節特色',
    image: 'assets/images/works/special.jpg',
    shortDesc: '立體飽滿的三角小香包，綴以溫潤木珠與小掛繩。',
    detailDesc:
      '手工捏出立體圓潤的三角造型，頂端點綴木珠與掛繩，掛在包包、車內或書桌旁都很雅致，也很適合當作節慶祝福小禮。',
    tags: ['三角香包', '節慶贈禮', '季節限定'],
  },
  {
    id: 'fabric-christmas-trees',
    title: '布作迷你聖誕樹',
    category: 'seasonal',
    categoryLabel: '季節特色',
    image: 'assets/images/works/chrismastree.jpg',
    shortDesc: '用喜愛的布塊縫出立體小樹，點亮冬日的小小儀式感。',
    detailDesc:
      '每棵迷你聖誕樹都帶著不同的布料表情，附有小掛環，無論夾成一串掛旗或掛在包包上，都能為季節添上一抹溫暖。',
    tags: ['聖誕掛飾', '季節限定', '居家小物'],
  },
];

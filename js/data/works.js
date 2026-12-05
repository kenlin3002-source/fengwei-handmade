/* =========================================================
   鳳尾手作｜作品集資料庫 (Works Catalog)
   新增作品方式：
   1. 將新照片放入 photo/ 資料夾
   2. 執行 python scripts/optimize_assets.py 自動壓縮至 assets/images/works/
   3. 在下方陣列新增一筆作品物件，頁面與分類統計會自動更新！
   ========================================================= */

window.Fengwei = window.Fengwei || {};

window.Fengwei.works = [
  {
    id: 'flower-tote',
    title: '大花棉麻手提袋',
    category: 'bags',
    categoryLabel: '包袋提袋',
    image: 'assets/images/works/flowerbag.jpg',
    shortDesc: '莫蘭迪綠與米白大花棉麻布，搭配古銅壓釦的輕巧日常提袋。',
    detailDesc:
      '選用溫潤厚實的日系棉麻大花布料，以霧綠、米白與細緻紅點交織出自然清新的氣息。包口點綴古銅壓釦，輕巧卻具足容量，適合散步、買菜或輕鬆出門。',
    tags: ['棉麻手提袋', '古銅壓釦', '日系花卉'],
  },
  {
    id: 'monochrome-crossbody',
    title: '黑白手繪花朵斜背包',
    category: 'bags',
    categoryLabel: '包袋提袋',
    image: 'assets/images/works/bag1.jpg',
    shortDesc: '俐落黑白線條花朵布款搭配可調式織帶，耐看百搭的隨身斜背包。',
    detailDesc:
      '黑白手繪風格的大花印花既率性又典雅，圓弧包底讓袋身自然服貼。搭配可調長度的黑色背帶，無論側背或斜背都能輕鬆融入日常穿搭。',
    tags: ['斜背包', '可調式背帶', '黑白花卉'],
  },
  {
    id: 'mist-blue-cat-tote',
    title: '霧藍貓咪手提包',
    category: 'bags',
    categoryLabel: '包袋提袋',
    image: 'assets/images/works/bag2.jpg',
    shortDesc: '沉靜霧藍色底布搭配手繪虎斑與賓士貓插畫，質感耐看的日常書袋。',
    detailDesc:
      '柔和霧藍布面印滿姿態各異的可愛貓咪，連提把也以同花色細心車縫呼應。方正挺括的包型搭配古銅壓釦，書本、筆記本與隨身物品都能整齊安放。',
    tags: ['貓咪布花', '手提包', '日常書袋'],
  },
  {
    id: 'snow-fairy-shoulder-bag',
    title: '銀喉長尾山雀圓弧肩背包',
    category: 'bags',
    categoryLabel: '包袋提袋',
    image: 'assets/images/works/modelbad.jpg',
    shortDesc: '溫柔灰紫與淺灰帆布拼接，圓潤包身點綴蓬鬆可愛的雪精靈山雀。',
    detailDesc:
      '以低飽和莫蘭迪灰與煙燻粉紫拼接出溫柔層次，寬版背帶減輕肩部負擔。圓弧輪廓自然貼合身形，讓圓滾滾的銀喉長尾山雀陪伴每一趟外出。',
    tags: ['肩背包', '拼接帆布', '長尾山雀'],
  },
  {
    id: 'dusty-poppy-tissue',
    title: '煙粉大花桌上面紙套',
    category: 'tissue',
    categoryLabel: '面紙套系列',
    image: 'assets/images/works/tissuebag3.jpg',
    shortDesc: '沉靜墨底搭溫柔煙粉與霧灰花卉，讓居家或辦公桌面多一分質感。',
    detailDesc:
      '立體包覆剪裁讓一般抽取式面紙瞬間化身空間裡的溫柔風景。上方雙壓釦方便開合補充，煙粉與墨灰配色沉穩耐看，擺在書桌、客廳或工作台都十分契合。',
    tags: ['桌上面紙套', '立體包覆', '空間擺飾'],
  },
  {
    id: 'trout-tissue-cover',
    title: '溪流鱒魚桌上面紙套',
    category: 'tissue',
    categoryLabel: '面紙套系列',
    image: 'assets/images/works/tissuebag.jpg',
    shortDesc: '湛藍底布搭配手繪溪流魚群印花，點綴手工包布釦與棉繩扣環。',
    detailDesc:
      '清爽明亮的晴空藍布面印著細緻鱒魚插畫，側邊以立體褶角與手工包布釦固定，免拉鍊即可輕鬆更換面紙，為日常生活添上一抹自然趣味。',
    tags: ['桌上面紙套', '手工包布釦', '清爽風格'],
  },
  {
    id: 'trout-button-detail',
    title: '對花包布釦細節・溪流鱒魚款',
    category: 'tissue',
    categoryLabel: '面紙套系列',
    image: 'assets/images/works/tissuebag2.jpg',
    shortDesc: '刻意取魚眼位置製作的手工包布釦，藏在微距細節裡的手作巧思。',
    detailDesc:
      '每一顆包布釦都仔細挑選布花構圖再手工壓製，工整細密的車線與柔軟棉繩扣環相互呼應——這些不經意發現的小巧思，正是鳳尾手作最珍惜的溫度。',
    tags: ['職人細節', '對花包布釦', '細密車縫'],
  },
  {
    id: 'camellia-snap-pouch',
    title: '黑白山茶花壓釦小方包',
    category: 'pouches',
    categoryLabel: '日常布小物',
    image: 'assets/images/works/squarebag1.jpg',
    shortDesc: '經典黑白山茶花配霧綠葉片與古銅壓釦，輕巧收納卡片與隨身小物。',
    detailDesc:
      '手感紮實的翻蓋壓釦小方包，大小剛好可放入常用卡片、零錢、護唇膏或藍牙耳機。黑白底配莫蘭迪綠葉優雅耐看，從包包拿出來時總能帶來好心情。',
    tags: ['壓釦小方包', '卡片收納', '山茶花'],
  },
  {
    id: 'black-cat-snap-pouch',
    title: '霧灰黑貓壓釦小方包',
    category: 'pouches',
    categoryLabel: '日常布小物',
    image: 'assets/images/works/squarebad2.jpg',
    shortDesc: '莫蘭迪灰底布印滿神氣黑貓剪影，輕薄好收的隨身壓釦小包。',
    detailDesc:
      '以溫和霧灰色襯托俏皮黑貓眼神，翻蓋弧度圓潤細緻並搭配復古壓釦。無論作為小錢包、生理用品包或隨身收納袋都非常順手。',
    tags: ['黑貓布花', '壓釦小方包', '隨身收納'],
  },
  {
    id: 'cream-flower-wrist-wallet',
    title: '米杏花朵手腕短夾',
    category: 'pouches',
    categoryLabel: '日常布小物',
    image: 'assets/images/works/moneybag3.jpg',
    shortDesc: '柔和奶茶米杏大花搭同布料可拆式手腕掛繩，輕便出門一拎就走。',
    detailDesc:
      '溫暖奶茶底色點綴米白與珊瑚紅花蕊，附有古銅五金鉤環與同花色手腕帶。午休買咖啡或附近散步時，不必背大包也能俐落帶著卡片與零錢出門。',
    tags: ['手腕短夾', '可拆掛繩', '古銅五金'],
  },
  {
    id: 'cream-cat-tote',
    title: '米白點點貓咪手提袋',
    category: 'bags',
    categoryLabel: '包袋提袋',
    image: 'assets/images/works/catbag.jpg',
    shortDesc: '原色棉麻底布點綴柔和灰點與慵懶貓咪，輕盈好折疊的日常手提袋。',
    detailDesc:
      '保留棉麻布料的自然肌理與樸實色調，細膩線條描繪出慵懶坐姿與回眸的貓咪模樣，袋口附古銅壓釦，是貓奴每日出門最療癒的陪伴。',
    tags: ['原色棉麻', '貓咪插畫', '輕巧提袋'],
  },
  {
    id: 'silhouette-cat-tote',
    title: '剪影黑貓手提袋',
    category: 'bags',
    categoryLabel: '包袋提袋',
    image: 'assets/images/works/catbag2.jpg',
    shortDesc: '純白底布滿版俏皮黑貓剪影，簡約耐看又帶著一絲靈動趣味。',
    detailDesc:
      '乾淨俐落的黑白對比，讓不同姿態的小黑貓躍然布上。挺括布料搭配工整壓線與壓釦設計，單獨手提或當作通勤副袋都很合適。',
    tags: ['黑貓剪影', '手提袋', '極簡黑白'],
  },
  {
    id: 'drink-bottle-carriers',
    title: '日系印花飲料提袋',
    category: 'bags',
    categoryLabel: '包袋提袋',
    image: 'assets/images/works/bottlebag.jpg',
    shortDesc: '三款人氣日系印花，立體底角設計讓手搖飲與保溫瓶穩固好提。',
    detailDesc:
      '一體成型寬提把好握不勒手，搭配厚實裡布增加挺度。無論是俏皮貓咪、清新青蘋果或經典黑白花朵，都能讓每日環保提飲多一份手作好心情。',
    tags: ['飲料提袋', '水壺袋', '環保生活'],
  },
  {
    id: 'blue-cat-coin-pouch',
    title: '灰藍貓咪拉鍊零錢包',
    category: 'pouches',
    categoryLabel: '日常布小物',
    image: 'assets/images/works/catmoneybag.jpg',
    shortDesc: '圓弧底角與滑順拉鍊，印著呆萌藍白貓臉的實用零錢收納袋。',
    detailDesc:
      '莫蘭迪灰棕底色搭上生動表情的藍白貓咪插畫，柔軟鋪棉手感保護隨身小物。零錢、卡片、鑰匙都能整齊歸位，是接受度最高的日常小禮。',
    tags: ['拉鍊零錢包', '鋪棉手感', '貓咪印花'],
  },
  {
    id: 'indigo-hydrangea-pouch',
    title: '藍染條紋繡球花拉鍊包',
    category: 'pouches',
    categoryLabel: '日常布小物',
    image: 'assets/images/works/moneybag2.jpg',
    shortDesc: '清爽藍白織紋條紋搭繡球花與葉片圖案，充滿夏日日系雜貨氣息。',
    detailDesc:
      '近似丹寧與藍染的清爽織感，結合細緻植物花卉印花與圓角拉鍊剪裁，簡約清雅且男女適用，無論收納票卡、線材或零錢都格外順手。',
    tags: ['日系織紋', '拉鍊包', '清新風格'],
  },
  {
    id: 'lavender-daisy-pencil-case',
    title: '薰衣草雛菊立體筆袋',
    category: 'pouches',
    categoryLabel: '日常布小物',
    image: 'assets/images/works/pancelbox.jpg',
    shortDesc: '淡雅薰衣草紫配米白小雛菊，立體打角設計讓文具與小物一目了然。',
    detailDesc:
      '柔和紫羅蘭底布與藍葉白花交織出溫柔氣質，立體梯形底部讓筆袋能安穩站立於桌面，除了收納文具，也很適合當作隨身彩妝包。',
    tags: ['立體筆袋', '雛菊花卉', '文具收納'],
  },
  {
    id: 'japanese-brocade-sachet',
    title: '和風金襴三角香包',
    category: 'seasonal',
    categoryLabel: '季節特色',
    image: 'assets/images/works/special.jpg',
    shortDesc: '日本青海波與古典和風金襴布手工縫製，綴以溫潤木珠與掛繩。',
    detailDesc:
      '精選華美細緻的日系和風織錦布料，手工捏出立體飽滿的三角造型，頂端搭配雕刻木珠與編織掛繩。可掛於包袋、車內或衣櫃，作為節慶祈福禮格外雅致。',
    tags: ['和風金襴', '三角香包', '節慶贈禮'],
  },
  {
    id: 'fabric-christmas-trees',
    title: '布作迷你聖誕樹掛飾',
    category: 'seasonal',
    categoryLabel: '季節特色',
    image: 'assets/images/works/chrismastree.jpg',
    shortDesc: '善用各式節慶與條紋布塊手工車縫，串起滿滿冬日溫暖儀式感。',
    detailDesc:
      '將每一塊喜愛的印花布化作小巧立體的迷你聖誕樹，搭配棉繩掛環與小樹幹織帶。無論用木夾串成牆面掛旗，或單顆掛在包包上都充滿手作溫度。',
    tags: ['聖誕掛飾', '拼布小物', '季節限定'],
  },
];

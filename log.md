# 鳳尾手作（Fengwei Handmade）— 施工待辦與開發紀錄 (`log.md`)

> **定位**：合併原 `todo.md` 與 `changelog.md` 的唯一執行紀錄檔（上半部為「**已拍板施工待辦**」、下半部為「**階段施工紀錄**」）。
> - **嚴格拍板原則**：上半部待辦**只收錄使用者明確拍板定案的事項**；完成時以 `- [x] ~~項目名稱~~` 畫刪除線保留軌跡，**絕不刪除**。
> - **紀錄順序**：下半部施工紀錄採**最新日期置頂**；階段收尾或長期分支合併時統一整理追加。
> - 品牌憲法請見 [`project.md`](project.md) ｜ 寫死結構請見 [`structure.md`](structure.md) ｜ 遠期構想請見 [`long-term-path.md`](long-term-path.md) ｜ 協作規範請見 [`GEMINI.md`](GEMINI.md)。

---

# Part 1｜網狀施工待辦（已拍板可開工清單）

## 長期主幹總覽（從近到遠）

```text
鳳尾手作（Fengwei Handmade）── 日式 Apple 簡潔風
├── 1. 首頁（src/pages/index.astro）── 少文字、重設計與互動的「實體展品式首頁」
│   ├── 全站視覺提純（A1 / C1 / W2-A、無框畫廊展卡、滑動分段器、霧面實色按鍵、開放式 Contact 與 3 欄 Footer）
│   ├── 精選布作作品一覽（結構／燈箱已定案，持續補照）
│   ├── 頂部導覽列與分層漢堡選單升級（桌機 4 主大門＋右上留給小購物車，Pinkoi 移至次層與 Footer）
│   └── 季節檔期微通知帶（預設關閉無顯示，日後接後台開關控管）
├── 2. 獨立分頁架構（現階段先全力完成主頁，分頁細部功能待後續討論動工）
│   ├── 主力 A：當季與完整產品頁（/products）── 日後接後台；含「為此款挑布 ›」＋加入小購物車
│   ├── 主力 B：線上選布工坊（/fabrics）── 日後接後台；獨立客訂選布＋內嵌訂製須知與訂製 Q&A
│   ├── 核心 C：手作教學與團體研習（/workshop）── 彈性開課資訊＋內嵌課程專屬 Q&A
│   ├── 核心 D：關於鳳尾手作（/about）── 完整品牌故事、創作理念與職人日常
│   ├── 支援 E：布作洗滌保養（/care）── 獨立售後小手冊（收於漢堡次層／Footer，可印吊牌 QR Code）
│   ├── 隨興延伸：光影攝影集（/photography）── 品牌日常攝影畫廊（收於漢堡次層／Footer）
│   ├── 共用 Q&A 資料層（src/data/faq.js）── 單一來源依情境分流至訂製／課程／保養頁（內容待與媽媽確認）
│   └── 跨頁小購物車（我的訂製袋）── 集中已選當季產品與客製布花，產出「訂製組合小卡 PNG」，預留升級正式購物車
└── 3. 管理後台（admin）
    └── 服務選布工坊、當季產品與首頁季節檔期微通知帶開關（核心分頁完成後展開，細節待補）
```

## 分支 1：首頁（`src/pages/index.astro`）

### 1.1 精選布作作品一覽（`#works`）
- **結構與策展**
  - [x] ~~精選上限 12 件（分類均衡避重隨機抽樣）與分類上限 18 件~~
  - [x] ~~多圖系列卡合併、桌機 Hover 預覽第 2 張、`thumbPosition` 焦點微調~~
  - [x] ~~全站零單一標籤收斂（18 顆高頻標籤）與 URL Deep Linking（`?cat=` / `?tag=` / `?work=`）~~
  - [x] ~~圖片增量壓縮腳本（`optimize_assets.py`）與 GitHub Actions 資料健檢（`validate_works.py`）~~
  - [x] ~~A11y 焦點與互動修補（分類／換批焦點恢復、無效 `#標籤` 空狀態提示、燈箱 Focus Trap 與關閉還原焦點、`prefers-reduced-motion` 捲動遵循）~~
- **燈箱（`#workLightbox`）**
  - [x] ~~固定畫框 0px 跳動、暖米灰底色、多圖縮圖列、首尾張跨作品銜接~~
  - [x] ~~1.85× 細節放大、背景圖片預載、手機跟手滑動回饋~~
  - [x] ~~新增「一鍵複製詢價句」副按鈕（點擊自動複製作品詢問句，降低私訊門檻）~~
- **完成照片（持續補圖）**
  - [x] ~~汰換低解析度舊圖並退回 `photo/inbox/`~~
  - [ ] 持續從 `photo/inbox/` 補充高畫質新照至 `pouches`（日常布小物）
  - [ ] 持續補充高畫質新照至 `tissue`（面紙套）

### 1.2 首頁轉換細節、導覽升級與日式 Apple 視覺提純
- **導覽列、手機漢堡選單與跨分頁對接**
  - [x] ~~補齊 Open Graph Meta Tags（`og:title`、`og:description`、`og:image`），確保 LINE／IG 轉傳呈現完整圖文卡片~~
  - [x] ~~將跨分頁預留入口自然融合至首頁各區塊與 3 欄商業 Footer（未上線分頁優雅提示、零 404）~~
  - [x] ~~升級頂部導覽列與手機上下分層漢堡選單（`SiteHeader.astro`）：桌機 4 大門（商品目錄／選布工坊／手作教學／關於鳳尾，全採方案 2 預留獨立分頁路由不跳回首頁錨點；精選作品 `#works` 純留首頁展示）＋**Apple 全寬毛玻璃下拉分支面板**（讓桌機橫向也能直開訂製須知與 Q&A、布作洗滌保養、光影攝影日常）＋右上黃金位留給小購物車（Pinkoi 退居次層與 Footer）；手機版改 2 線漢堡＋上下分層毛玻璃抽屜~~
  - [x] ~~建置後台可開關式「季節檔期微通知帶（`AnnouncementBar.astro`）」前端模組（`siteConfig.announcement.enabled` 平常預設隱藏不顯示，已預留 `window.Fengwei.setAnnouncement()` 供日後後台開關控管）~~
- **去簡報感與日式 Apple 簡潔風升級**
  - [x] ~~優化「從熱愛出發的針線時光（`#about`）」排版：採方案 A1（捲動逐句點亮宣言＋不對稱雙景與日系直書，大幅精簡文字）~~
  - [x] ~~重構「專屬客製選布（`#custom`）」：採方案 C1（Apple 式原布微距展示幕＋6 塊真實花布圓形色票切換＋4 字「訂製須知 ›」＋微距微標與手機滑動切布）~~
  - [x] ~~第二波日式 Apple 提純（統一無框大寫小標、霧面實色按鍵、Hero 無框 26px 主照與毛玻璃浮卡、無縫色階留白、`#works` 滑動分段分類器與無框畫廊展卡、`#contact` 無框雙軌與 3 欄 Footer）~~
  - [x] ~~首頁 80→95 旗艦升級（全站商業漏斗校準：Hero H1 雙主力按鈕與樓層導覽分流、`#about` 雙微連結與捲動掃光／緩縮對焦、`#works` 非對稱頁首與卡片底線齊平＋策展收尾導流帶、燈箱 2.0 單一 `查看更多當季商品 ›` 與彈簧展開、`#custom` 主鈕反轉與 `0.14` Lerp 阻尼微距、`#workshop` 920px 非對稱頁首與 Bento 暖光微追蹤、`#contact` 去重純粹聚焦社群賣場、頂部 `1.5px` 針線捲動進度條與純文字下拉寬鬆呼吸感）~~
  - [x] ~~首頁 90→95+ 精雕封板（全站修長 `42px` 深焙炭棕主鈕＋統一 `1.5px` SVG 細箭頭、Hero `0.92fr 1.08fr` 去冗餘 Eyebrow 與 `LXGW WenKai TC` 手寫詩、`#about` `1240px` 外展跨頁＋照片正下方入口＋`0.16` Lerp 液態阻尼、`#works` 正置中分類欄＋純圖示 `↻`＋去敘述展卡＋桌機 12 件 2×2 雜誌格＋行動版標籤緊貼齊整、燈箱補一鍵複製作品連結、`#custom` 隨布變色柔霧環境光＋克制 `1.16×` 阻尼微距＋桌機單屏完整構圖＋單一主鈕、`#workshop` 紙本底線分頁軌＋柔霧鼠尾草綠磚、統一 Footer 色階、隱藏系統捲軸溝槽與 `Esc` 捲動自動釋放焦點框）~~

### 1.3 團體手作教學與研習邀約（`#workshop`）與文案潤飾
- [x] ~~重構 `#workshop` 為獨立元件 `WorkshopSection.astro`（定案 W2-A 教學三步驟動態窗：920px / 26px Bento、三款手縫線稿 SVG 微動畫、4.5 秒自動輪播與移入/點擊暫停、對稱四字標籤）~~
- [ ] 整理 12/14 臺北市立忠孝國中研習活動花絮與成果作品照（日後補入獨立 `/workshop` 分頁）
- [ ] 全站文案由使用者親自審核與潤飾（不碰程式碼結構）

## 分支 2：獨立核心與支援分頁（現階段先完成主頁，分頁後續依序開工）

### 2.1 當季與完整產品頁（`src/pages/products.astro` — 主力 A）
> 已拍板製作，日後接管理後台；確定導入「為此款挑布 ›」＋加入小購物車（其餘頁內功能待動工前討論）。
- [ ] 動工前討論並定案當季／完整產品頁版面與資料結構

### 2.2 線上選布工坊（`src/pages/fabrics.astro` — 主力 B）
> 已拍板製作，日後接管理後台；支援獨立客訂選布並加入小購物車，頁內整合「訂製須知與訂製 Q&A」（其餘細節待動工前討論）。
- [ ] 動工前討論並定案選布頁互動規格、篩選條件與資料 Schema（`src/data/fabrics.js`）

### 2.3 手作教學與研習頁（`src/pages/workshop.astro` — 核心 C）
> 已拍板獨立成頁，承接完整團體教學資訊、實景花絮與內嵌「課程專屬 Q&A」（細節待動工前討論）。
- [ ] 動工前討論並定案課程分頁結構並與媽媽確認課程 Q&A 內容

### 2.4 關於鳳尾手作（`src/pages/about.astro` — 核心 D）
> 已拍板製作；承接首頁精簡後的深度品牌故事、創作理念與手作細節文字介紹（細節待動工前討論）。
- [ ] 動工前討論並定案「關於鳳尾手作」獨立分頁章節與圖文結構

### 2.5 布作洗滌保養（`src/pages/care.astro`）、光影攝影集（`src/pages/photography.astro`）與共用 Q&A
> 已拍板獨立 `/care` 保養小手冊（可印實體吊牌 QR Code）與隨興風格 `/photography` 攝影集；全站 Q&A 採單一 `src/data/faq.js` 依情境分流（訂製／課程／保養），後續需先與媽媽溝通確認問答內容。
- [ ] 與媽媽對齊訂製、課程、洗滌保養 Q&A 文案並建立 `src/data/faq.js`
- [ ] 建置 `/care`（布作洗滌保養）與 `/photography`（光影攝影集）分頁

### 2.6 跨頁小購物車（我的訂製袋）與組合小卡匯出
> 已拍板方向：跨 `/products`（當季商品）與 `/fabrics`（客製選布）將選好的款式與布花加入小購物車集中預覽，匯出「訂製組合小卡 PNG」供私訊確認，結構預留未來升級正式線上購物結帳。
- [ ] 動工前討論並定案小購物車狀態 Schema 與 PNG 組合小卡版型

## 分支 3：管理後台（`admin.html`）
> 已拍板於「選布頁」與「當季產品頁」完成後啟動，服務選布工坊、當季產品與首頁季節檔期微通知帶開關（技術選型與細節待動工前討論補齊）。
- [ ] 核心分頁穩定後，討論並拍板後台技術方案與資料層切換規格

---

# Part 2｜施工紀錄（最新日期置頂）

## 2026-12-21 — 首頁日式 Apple 簡潔風全階段升級（60→95+，合併自 `editorial_redesign`）

1. **全站視覺語言統一與商業漏斗重校**：
   - 定調「日式 Apple 簡潔風（BALMUDA × Apple × KINTO × 土屋鞄）」：隱藏右側系統捲軸溝槽並以頂緣 `1.5px` 鼠尾草綠針線捲動進度條串聯全頁；統一兩階圓角（`26px` / `18px`）、修長 `42px` 深焙炭棕（`#3E362E`）主鈕與 `1.5px` 內嵌 SVG 細箭頭（`.icon-arrow`）。
   - `SiteHeader.astro` 升級為桌機 4 大主門（方案 2 預留獨立分頁）＋ Apple 純文字全寬毛玻璃下拉面板（固定三欄 CSS Grid 軌道 0px 位移、防 `Hover-Click` 誤關、`focusout` 收合與 `Esc` 關閉後捲動自動 `blur()`）＋右上常駐「訂製袋」＋手機 2 線漢堡上下分層毛玻璃抽屜；新增預設隱藏的後台檔期微通知帶 `AnnouncementBar.astro`（預留 `window.Fengwei.setAnnouncement()`）與全站統一色階 3 欄 `SiteFooter.astro`。
   - 商業漏斗徹底收斂為官網主場：Hero 雙按鈕直通 `/products` 與 `/fabrics`、下方 3 欄專責首頁樓層快速導覽；全站未上線分頁入口統一透過 `data-future-route` 觸發 `#fwSoonToast` 優雅提示（零 404）。
2. **五大核心區塊視覺質變與元件重構**：
   - **Hero**：移除冗餘 Eyebrow、調整為 `0.92fr 1.08fr` 並加上暖日光暈與 `0.16` Lerp 雙層視差；媽媽親筆四行詩換裝 `LXGW WenKai TC`（霞鶩文楷繁體）保留原斷行節奏。
   - **`#about`（`AboutSection.astro`）**：導入捲動逐字漸層掃光宣言、外展至 `1240px` 的不對稱雙景跨頁與日系直書短句、左右照片下方微入口（`品牌故事 →` / `光影日常 →`）及金句純粹留白；掃光／緩縮對焦／視差皆採 `0.16` Lerp 液態阻尼（收斂自動停 rAF）。
   - **`#works` 與燈箱 2.0（`gallery.js` / `Lightbox.astro` / `lightbox.js`）**：左對齊標題＋正置中滑動分段分類器（`1fr auto 1fr`，窄螢幕零橫向捲動自適應折排）＋右側純圖示圓形 `↻` 換一批鈕；展卡去敘述化（照片顯影落定＋標題＋至多 3 顆緊貼標籤消除行動版空洞），桌機 12 件精選啟用首件 `2×2` 主角雜誌非對稱策展格（5 排零空格）；燈箱升級 `blur(16px)` 彈簧展開、單一炭棕主鈕 `查看更多當季商品 →` 與一鍵複製作品分享連結小圖示。
   - **`#custom`（`CustomSection.astro`）**：新增 6 塊高畫質原布實拍素材（`public/assets/images/fabrics/`）與隨布呼吸變色柔霧環境光、畫面內克制 `1.16×` Lerp 阻尼微距、手機單排 6 顆圓形色票與單一主鈕收尾；桌機收斂至 `840px / 16:9 / max-height: 46vh` 達成單屏完整構圖。
   - **`#workshop`（`WorkshopSection.astro`）與 `#contact`**：重構為 W2-A `920px` Bento（紙本底線分頁軌、三款手縫線稿 SVG 微動畫、4.5 秒自動輪播、Bento 暖日光澤微追蹤與柔霧莫蘭迪鼠尾草綠邀約磚）；`#contact` 精簡為純粹開放式 IG／Pinkoi 雙軌結尾。
3. **工程健檢、A11y 與雙端驗證**：
   - 抽出共用 `getWorkImages()`（`src/utils/url.js`）、補齊鍵盤 `.skip-link`、燈箱右欄 `overflow-y: auto`、全面嚴守 `prefers-reduced-motion` 與 `threshold: 0`。
   - 依 `GEMINI.md` 規範完成 `structure.md` 與 `log.md` 拆解歸檔並 `git rm HANDOFF.md`；通過 `validate_works.py`、`npm run build` 及桌機（`1440×900`）／手機（`390×844`）實測（0 Console Error、0 破圖、0 水平溢位）。

---

## 2026-12-19 — 文件系統重構為「4 常駐核心檔＋分支接力檔 `HANDOFF.md`」

1. **執行層文件合一（5 檔 → 4 檔）**：
   - 將原 `todo.md` 與 `changelog.md` 合併為單一 [`log.md`](log.md)（上半部保留網狀施工待辦與刪除線軌跡、下半部維持最新日期置頂的施工紀錄），降低同步漏寫成本。
2. **確立分支接力檔 `HANDOFF.md` 與分層讀取協定**：
   - 重寫 [`GEMINI.md`](GEMINI.md)，依軟體工程 SSOT 與生命週期分離原則制定「4 常駐核心檔＋長期分支臨時 `HANDOFF.md`」協作憲法、分層讀取協定與合併前拆解歸檔 SOP，同步更新 `project.md`、`structure.md`、`long-term-path.md` 與 `README.md` 連結。

---

## 2026-12-15 — 首頁 `#about` / `#custom` 獨立 Astro 元件化、Astro 多頁架構升級與 A11y 修補

1. **首頁 `#about` 與 `#custom` 抽離為獨立 Astro 元件（合併自 `about_custom_sections_refactor`，commit `dab6582`）**：
   - 抽離 `src/components/AboutSection.astro` 與 `src/components/CustomSection.astro`（Scoped `<style>` 與獨立 `<script>`），新增品牌氛圍照 `public/assets/images/hero/photography-101.jpg` 並擴充 `scripts/optimize_assets.py` 自動將 `_brand/` 素材壓縮至 `hero/`。
2. **升級 Astro 靜態優先架構（分支 `feat/migrate-astro`，原純靜態基準封存於 tag `v1.0.0-static`）**：
   - 導入 Astro 5，抽離共用版型 `BaseLayout.astro`、`SiteHeader.astro`、`SiteFooter.astro` 與 `Lightbox.astro`，所有靜態資源透過 `withBase()` 同時相容本機（`/`）、GitHub Pages（`/fengwei-handmade/`）與未來 Cloudflare Pages（`/`）。
   - 將樣式、資料、腳本與圖片完整遷移至 `src/` 與 `public/assets/`；更新 `optimize_assets.py`（加入同名衝突防呆）與 `validate_works.py`（補檢 `shortDesc` / `detailDesc`）。
   - 新增 `.github/workflows/deploy.yml`（自動編譯並部署至 GitHub Pages）與升級 `validate.yml`（資料健檢＋Astro build 雙重驗證）。
3. **作品集與燈箱無障礙（A11y）與互動修補（commit `d0e97aa`）**：
   - `gallery.js` 補齊分類按鈕、「換一批精選」與清除 `#標籤` 重繪後的鍵盤焦點還原；新增失效 `?tag=` 或零結果時的 `.works-empty` 空狀態提示卡與「回到精選作品」按鈕。
   - 修正關閉燈箱觸發 `popstate` 時無謂重繪網格導致原卡片焦點遺失的問題（分類與標籤未變時保留既有 DOM）。
   - `lightbox.js` 補齊開啟移入焦點（`#lbClose`）、`Tab` / `Shift+Tab` Focus Trap、關閉還原焦點回原卡片與 `aria-hidden` 狀態同步。
   - `base.css` 與 `sections.css` 移除未使用的 `.nav-links a.is-active` 死程式碼，並讓 `scroll-behavior` 與標籤捲動遵循 `prefers-reduced-motion`。
4. **社群分享 Meta、SEO 補齊與文件去重瘦身**：
   - 補齊完整絕對網址之 `canonical`、`og:url`、`og:image`、`og:site_name`、`og:locale`、`og:image:alt` 與 `twitter:card` 系列標籤。
   - 消除跨檔重複內容並更新 `README.md`。

---

## 2026-12-11 — 「精選布作作品一覽」架構定案、燈箱全面升級、標籤收斂與手冊分工

1. **作品區策展與第一階架構定案**：
   - `siteConfig.js` 設定 `featuredLimit: 12`（桌機 3×4、手機 2×6 皆齊整）與 `categoryLimit: 18`（各分類持續補圖，暫不加「顯示更多」）。
   - `gallery.js` 實作精選池分類均衡隨機抽樣（Round-Robin）＋ 換批避重機制（「換一批精選」優先抽出上一輪未出現作品），支援 `thumbPosition` 縮圖焦點微調與桌機多圖卡 Hover 預覽第 2 張。
2. **第二階燈箱質感與互動全面升級**：
   - 修正 `lightbox.js` 多圖系列卡受困無法按左／右切回上下件作品的 Bug，改為首尾張自動銜接上下件作品。
   - 桌機鎖定 `min(560px, 86vh)`、手機鎖定 `clamp(275px, 44vh, 360px)` 消除跨比例切換跳動（0px jump）；改採暖米灰畫廊底色（`#F3EDE4`）、底部多圖縮圖列、1.85× 細節放大（`#lbZoom` 與點擊主圖，手機防重疊位移）、背景預載與手機跟手滑動微動畫。
3. **素材畫質把關與全站標籤收斂**：
   - 移除 3 張低解析度舊圖（`pancelbox.jpg`、`chrismastree.jpg`、`tissue-4-2.jpg`）並退回 `photo/inbox/`，全站 31 件作品／42 張展示圖均為高畫質。
   - 全站 `#標籤` 由 37 個（含 20 個單一標籤）收斂為 **18 個高頻標籤（0 個單一標籤）**，每顆標籤皆可逛多件作品。
4. **工程防呆與手冊分工定案**：
   - `scripts/optimize_assets.py` 升級增量壓縮（支援 `--force`）；新增 `scripts/validate_works.py` 與 `.github/workflows/validate.yml` 自動健檢。
   - 建立全站結構導航 [`structure.md`](structure.md) 與專案工作區規則 [`GEMINI.md`](GEMINI.md)。

---

## 2026-12-10 — 作品集策展架構升級、RWD 修復與季節特色擴充（commit `2fb6bd5`）

1. **原始素材庫 (`photo/`) 分類管理與腳本升級**：
   - 建立 `_brand/`、`bags/`、`pouches/`、`tissue/`、`seasonal/` 與未上架暫存區 `inbox/` 子資料夾。
   - 升級 `scripts/optimize_assets.py` 為遞迴掃描各分類資料夾，並自動略過 `inbox/`。
2. **「全部作品」改為「精選作品」策展上限機制**：
   - `siteConfig.js` 將預設分類改為 `精選作品`（`featured`）並設定初始 `featuredLimit: 9`，`gallery.js` 亦保留舊版 `?cat=all` URL 相容映射。
3. **多圖系列卡片與無拉條燈箱升級**：
   - `works.js` 支援 `images: [...]` 多圖陣列，將「小魚牛奶盒面紙套」與其細節圖合併，並收斂多款聖誕樹為「聖誕掛飾・迷你聖誕樹」系列卡。
   - `gallery.js` 卡片縮圖新增 `N 張照片` 提示標籤；`lightbox.js` 支援圖片內建圓點切換、計數器（`照片 X / Y`）、手機觸控左右滑動（Touch Swipe）及開啟/切換自動重設捲軸。
   - `sections.css` 移除 `.lightbox-info` 內部垂直拉條並收斂手機版高度比例，僅於極限矮螢幕（`@media (max-height: 540px)`）啟用外層 `.lightbox` 捲動備援。
4. **「關於鳳尾手作」跨裝置拼貼修復**：
   - 修正 `.about-collage` 在窄螢幕因 `align-items: end` 造成的左側上方留白問題，手機版改採 `display: contents` 讓兩張照片等高並排、標語框滿版置底。
5. **季節特色擴充**：
   - 經 Instagram `@fengwei36` 挑選並匯入 10 張高畫質原圖至 `photo/seasonal/`，使「季節特色」擴充至 7 張代表卡（全站當時共 22 件作品、33 個資產檔案，桌機／手機全站結構驗證零錯誤）。

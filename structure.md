# 鳳尾手作｜全站架構導航與結構規則手冊 (`structure.md`)

> 本文件專寫全站各功能區的**「寫死結構規則、唯一檔案導航、資料 Schema、互動規範與圖片／健檢 SOP」**，供不同對話窗與日後擴充無縫接續、不誤改既定規則或踩到地雷。
> - **品牌靈魂與技術憲法**請見 [`project.md`](project.md)；**施工待辦與開發紀錄**請見 [`log.md`](log.md)；**遠期藍圖**請見 [`long-term-path.md`](long-term-path.md)。
> - **更新原則**：僅在修改「寫死的結構規則」或使用者明確指示時更新本檔；日常換圖、改字、微調顏色不需異動（見 [`GEMINI.md`](GEMINI.md)）。

---

## 1. 全站檔案與模組導航

採 **Astro 靜態優先架構**（共用版型元件 ＋ ES Modules，編譯輸出 100% 純靜態檔案，同時相容 GitHub Pages 與未來 Cloudflare Pages）：

```text
Fengwei/
├── astro.config.mjs              # Astro 設定（支援 SITE_URL / BASE_PATH 切換 GitHub Pages 與 Cloudflare）
├── package.json                  # scripts: dev / build / preview
├── src/
│   ├── layouts/
│   │   └── BaseLayout.astro      # 全站共用 <head>（SEO/OG/字體/CSS）、.skip-link、三色織帶、Header、AnnouncementBar、Footer、#fwSoonToast
│   ├── components/
│   │   ├── SiteHeader.astro      # 桌機 4 主大門＋Apple 純文字固定三欄下拉面板、右上小購物車、頂緣 1.5px 針線進度條、手機 2 線漢堡分層抽屜
│   │   ├── AnnouncementBar.astro # 後台可開關式季節檔期微通知帶（預設隱藏，預留 window.Fengwei.setAnnouncement()）
│   │   ├── SiteFooter.astro      # 3 欄商業頁尾（統一色階、版權年份下限 2027）
│   │   ├── AboutSection.astro    # 首頁品牌理念區（方案 A1：Lerp 捲動逐字掃光宣言＋1240px 不對稱雙景與日系直書＋照片下雙入口）
│   │   ├── CustomSection.astro   # 首頁客製選布區（方案 C1：隨花布變色柔霧環境光＋1.16× 畫面內阻尼微距＋6 圓形色票＋單一主鈕）
│   │   ├── WorkshopSection.astro # 首頁手作教學與團體研習區（方案 W2-A：920px Bento、紙本底線分頁軌、手縫 SVG 微動畫、柔霧鼠尾草綠邀約磚）
│   │   └── Lightbox.astro        # 共用作品大圖燈箱 2.0（固定畫框、blur(16px) 彈簧進場、單一主鈕＋複製分享連結按鈕）
│   ├── pages/
│   │   └── index.astro           # 首頁（Hero、About、Works、Custom、Workshop、Contact）
│   ├── styles/
│   │   ├── tokens.css            # 色彩（含深焙炭棕主鈕 #3E362E）、字型（含 LXGW WenKai TC）、兩階圓角（26px / 18px）、陰影 Design Tokens
│   │   ├── base.css              # Reset、隱藏右側系統捲軸、修長 42px 膠囊按鈕、統一 SVG 細箭頭 (.icon-arrow)、.apple-link、.soon-toast、.reveal
│   │   └── sections.css          # 全站各區塊版面、2×2 雜誌非對稱格、燈箱與 RWD 斷點
│   ├── data/
│   │   ├── siteConfig.js         # 品牌設定、外部連結、公告帶預設設定、分類定義 (categories)、featuredLimit (12)、categoryLimit (18)
│   │   └── works.js              # 作品資料庫（image / images、featured、選填 thumbPosition、tags）
│   ├── scripts/
│   │   ├── navigation.js         # Sticky Header、1.5px 針線進度條、Hero Lerp 視差、全寬下拉面板（防誤關/Esc 捲動釋放焦點）、手機抽屜、公告帶與籌備中 Toast
│   │   ├── gallery.js            # 精選均衡避重抽樣、桌機 12 件 2×2 雜誌格切換、分類上限、多圖 Hover、#標籤篩選、空狀態、焦點恢復
│   │   ├── lightbox.js           # 固定畫框燈箱、跨作品切換、縮圖列、1.85× 放大、一鍵複製作品連結、手機滑動、Focus Trap
│   │   └── main.js               # 首頁作品集與燈箱初始化入口
│   └── utils/
│       └── url.js                # withBase() 路徑工具與 getWorkImages() 共用作品圖陣列解析
├── public/
│   └── assets/
│       ├── brand/                # 去背原創 Logo、人像小圖示、OG 圖卡、Favicon（禁止以 AI 圖替換）
│       └── images/
│           ├── hero/             # 主視覺與品牌氛圍圖（長邊 1600px, JPEG q86）
│           ├── fabrics/          # 客製選布原布近拍素材（長邊 1400px, JPEG q86，全小寫檔名）
│           └── works/            # 作品展示圖（長邊 1200px, JPEG q86，全小寫檔名）
├── photo/                        # 原始高畫質素材庫（.gitignore 排除，不上傳 GitHub）
│   ├── _brand/ | fabrics/ | bags/ | pouches/ | tissue/ | seasonal/
│   └── inbox/                    # 未上架／退回暫存區（optimize_assets.py 自動略過）
├── scripts/
│   ├── optimize_assets.py        # Windows WIC 增量壓縮＋同名衝突防呆＋EXIF 轉正＋Logo 去背
│   └── validate_works.py         # Zero-Dependency 資料、文案必填、圖檔大小寫與解析度健檢腳本
├── .github/workflows/
│   ├── validate.yml              # Push / PR 自動執行 validate_works.py + Astro build 驗證
│   └── deploy.yml                # Push main 自動編譯 Astro 並部署至 GitHub Pages
├── structure.md                  # 本文件（網站建築藍圖與寫死結構規則）
├── project.md                    # 品牌靈魂與技術憲法（紅線、Design Tokens、ADR、已知地雷）
├── long-term-path.md             # 遠期藍圖與方向討論區（未定案構想與長期路線）
├── log.md                        # 施工待辦與開發紀錄（上半部待辦完成畫線、下半部最新紀錄置頂）
└── GEMINI.md                     # 工作區 AI 協作與 4+1 文件架構規範（含長期分支 HANDOFF.md SOP）
```

---

## 2. 全站區塊架構與跨區硬規則

| 區塊 ID | 名稱 | 核心結構與寫死規則 |
|---|---|---|
| `#siteHeader` | 頂部導覽列 | Sticky 導覽列＋頂緣 `1.5px` 針線捲動進度條；桌機 4 主大門（方案 2 預留獨立分頁）展開純文字 Apple 全寬毛玻璃下拉面板（固定三欄 CSS Grid 軌道 0px 位移、具 `Hover-Click` 防誤關、`focusout` 收合與 `Esc` 後捲動自動 `blur()`）；右上常駐「訂製袋」小購物車；`≤ 760px` 切換為 2 線漢堡與上下分層毛玻璃抽屜（配 `#navFlyoutScrim` 遮罩）。 |
| `#siteAnnouncement` | 季節檔期微通知帶 | 獨立元件 `AnnouncementBar.astro`；平常預設隱藏（`siteConfig.announcement.enabled: false`），已預留 `window.Fengwei.setAnnouncement()` 供日後管理後台開關控管。 |
| `.hero` | 品牌主視覺 | 左文案（原創手繪 Logo、無多餘 Eyebrow、Slogan、媽媽親筆四行詩採 `LXGW WenKai TC` 保留原斷行節奏、雙主力按鈕直通 `/products` 與 `/fabrics`、下方 3 欄專責首頁樓層快速導覽 `#works` / `#custom` / `#workshop`）＋ 右側 `0.92fr 1.08fr` 無框 `26px` 主照與毛玻璃浮卡（含暖日光暈與 `0.16` Lerp 雙層捲動視差）。 |
| `#about` | 品牌理念 | 獨立元件 `AboutSection.astro`（方案 A1）；上半部捲動逐字漸層掃光宣言，下半部外展至 `1240px` 的不對稱雙景跨頁（戶外擺攤＋101 布旗）配日系直書短句、左右照片正下方微入口（`品牌故事 →` `/about`、`光影日常 →` `/photography`）與底部純粹留白金句；掃光／緩縮對焦／視差全面採 `0.16` Lerp 液態阻尼（收斂自動停 rAF），嚴守 `threshold: 0` 與 `prefers-reduced-motion`。 |
| `#works` | 精選布作作品一覽 | **詳見第 3 節**。左對齊標題＋正置中滑動分段分類器（`1fr auto 1fr`、窄螢幕零橫向捲動自動折排）＋右側純圖示圓形 `↻` 換一批鈕＋底部策展收尾導流鈕（動態帶 `?cat=`）。⚠️ `#galleryGrid` **禁止**加 `.reveal`（避免容器過高導致 IntersectionObserver 永遠不觸發）。 |
| `#custom` | 客製選布服務 | 獨立元件 `CustomSection.astro`（方案 C1）；隨 6 塊原布呼吸變色的柔霧環境光＋畫面內克制 `1.16×` Lerp 阻尼微距（不放浮動放大鏡圈）＋6 顆圓形真實布料色票（手機單排不落單）＋極簡一行三步節奏＋單一炭棕主鈕（動態帶 `/fabrics?pick=<id>`）；桌機（`> 768px`）收斂至 `840px` / `16:9` / `max-height: 46vh` 確保單屏完整呈現。 |
| `#workshop` | 手作教學與研習邀約 | 獨立元件 `WorkshopSection.astro`（方案 W2-A）；`920px` / `26px` Apple Bento（左大窗紙本底線分頁軌＋三款手縫線稿 SVG 微動畫＋4.5 秒自動輪播與移入/點擊暫停＋Bento 暖日光澤微追蹤；右上對稱四字標籤；右下柔霧莫蘭迪鼠尾草綠邀約磚）。 |
| `#contact` | 聯絡與賣場 | 無框開放式雙軌結尾，純粹聚焦 Instagram (`@fengwei36`) 與 Pinkoi 設計館（訂製須知與洗滌保養統一收斂於 Footer）。 |
| `footer` | 頁尾 | 3 欄商業目錄（探索作品／體驗與服務／關於鳳尾），全連結統一 `--text-sub` 色階；版權年份下限寫死為 **`2027`** 起跳（`Math.max(2027, new Date().getFullYear())`）。 |

- **全站視覺與互動硬規則（日式 Apple 簡潔風）**：
  - 隱藏右側系統捲軸溝槽（全幅亞麻底紋，以頂緣 `1.5px` 針線捲動進度條取代）；全站統一兩階圓角（大舞台 `26px` / 中展卡 `18px`）、修長 `42px` 深焙炭棕（`#3E362E`）主鈕與 `1.5px` 筆畫內嵌 SVG 細箭頭（`.icon-arrow`，不混用字體 `›`/`↗`）。
  - 尚未上線的獨立分頁入口統一標記 `data-future-route` 與 `aria-disabled="true"`，點擊由 `navigation.js` 觸發 `#fwSoonToast` 優雅提示，維持零 404。
- **Scroll Reveal 全站防呆**：`navigation.js` 的 `IntersectionObserver` 維持 `{ threshold: 0, rootMargin: '0px 0px -10px 0px' }`，確保矮螢幕與手機橫向正常顯示；`@media (prefers-reduced-motion: reduce)` 同步關閉平滑捲動、Lerp 阻尼、掃光與進場動畫。
- **Deep Linking 狀態同步**：支援 `?cat=`、`?tag=`、`?work=` 與瀏覽器 `popstate` 返回鍵（舊版 `?cat=all` 自動相容映射至 `featured`）；`popstate` 若分類與標籤未變（僅關閉燈箱），不重繪 `#galleryGrid` 以避免焦點遺失。
- **SEO 與社群分享 Meta**：`BaseLayout.astro` 維持完整絕對網址的 `canonical`、`og:url`、`og:image` 與 `twitter:card`。

---

## 3. 作品集（`#works`）與燈箱（`#workLightbox`）結構規範

### 3.1 容量上限與響應式網格（`src/data/siteConfig.js`）
桌機 **3 欄**（`> 960px`）、平板／手機 **2 欄**（`≤ 960px`），上限皆採 **6 的倍數** 以確保跨裝置無落單空格：

| 區塊 | 設定鍵 | 上限（卡片數） | 桌機 (3 欄) | 手機 (2 欄) |
|---|---|---:|---|---|
| **精選作品 (`featured`)** | `featuredLimit` | **12** | 5 排齊整（首件 `2×2` 主角雜誌格＋其餘 11 件，零空格） | 6 排齊整 |
| **四大分類 (`bags` / `tissue` / `pouches` / `seasonal`)** | `categoryLimit` | **18** | 最多 6 排 | 最多 9 排 |

> 目前各分類仍在持續補圖階段，**暫不導入「顯示更多（Load More）」折疊機制**，也不於分類列下方另加「熱門 `#標籤` 快捷列」。

### 3.2 精選池與均衡避重隨機策展（`src/scripts/gallery.js`）
1. **精選池（Featured Pool）**：在 `works.js` 標記 `featured: true` 即可入池；主圖長邊必須 `≥ 900px`（由 `validate_works.py` 把關）。
2. **分類均衡抽樣（Round-Robin Quota）**：將精選池依四大分類分組、各自洗牌後輪流各抽 1 件至滿 12 件，確保四大分類均衡露面（只要各類 ≥ 3 件即為 3:3:3:3）。
3. **換批避重機制**：點擊「換一批精選（`#shuffleFeaturedBtn`）」時，各分類優先抽出上一輪未出現的作品。
4. **狀態穩定性**：同一瀏覽階段內切換其他分類再切回「精選作品」不會無故重洗；`?work=<id>` 若未抽中當批精選，會自動 fallback 至全站作品開啟燈箱。

### 3.3 第一階卡片互動、欄位 Schema 與標籤原則
- **`works.js` 欄位 Schema**：
  - 必填：`id`（唯一）、`title`、`category`、`image`、`shortDesc`、`detailDesc`、`tags`
  - 選填：`featured`（`boolean`）、`images`（多圖陣列，首張即主圖）、`thumbPosition`（CSS `object-position`，如 `'center 25%'`，用於微調非正方圖在 `1:1` 縮圖的裁切焦點）
- **無框畫廊展卡與去敘述化**：首頁展卡採無框設計，僅保留照片（含微幅顯影落定）、標題與至多 3 顆 `#標籤`（`.work-card-tags` 採固定 `margin-top: 6px`，避免行動版 2 欄跨行空洞），完整敘述統一收斂至燈箱內。桌機（`≥ 961px`）於 `featured` 滿 12 件時自動加上 `.is-editorial` 啟用首件 `2×2` 主角跨欄雜誌策展格。
- **多圖系列卡 Hover 預覽**：具多圖的卡片會加上 `.has-multi` 並渲染 `.work-thumb-secondary`（共用 `getWorkImages()`）；僅在桌機（`@media (hover: hover) and (pointer: fine)`）懸停時淡入顯示第 2 張花色，觸控裝置維持單圖不干擾捲動。
- **標籤收斂與空狀態原則**：`#標籤` 應維持**零單一標籤**（每顆標籤至少涵蓋 ≥ 2 件作品），歸納於既有高頻主題／品項／工藝標籤下。若篩選結果為 0 筆（例如失效的 `?tag=` 連結），渲染 `.works-empty` 提示卡與「回到精選作品」按鈕。
- **鍵盤焦點維持（A11y）**：切換分類、點擊「換一批精選」或清除標籤重繪 DOM 後，須自動將焦點還原至對應控制按鈕，避免焦點掉回 `body`。

### 3.4 第二階燈箱規範（`src/scripts/lightbox.js`）
1. **固定畫框尺寸（0px 跳動）與藝廊視覺 2.0**：
   - 桌機 `.lightbox-dialog` 固定高度 `min(570px, 86vh)`、`26px` 圓角與背景 `blur(16px)` 彈簧進場；`.lightbox-info` 啟用 `overflow-y: auto` 防止矮螢幕裁切。
   - 手機（`≤ 960px`）`.lightbox-media` 固定高度 `clamp(275px, 44vh, 360px)`，橫圖／正方圖／直圖切換不跳動；媒體區採暖米灰畫廊底色（`#F3EDE4`）；手機版 `#lbZoom` 位移至 `right: 56px` 避免與右上 `#lbClose` 重疊。
   - 底部導流收斂為單一霧面炭棕主鈕 `查看更多當季商品 →`（預留 `/products?work=<id>`）＋ 右側極簡圓形「複製作品分享連結」按鈕（`#lbShareBtn`）。
2. **多圖縮圖列與跨作品銜接**：
   - 多圖系列卡於底部顯示獨立小縮圖列（`#lbDots` / `.lightbox-thumbs`），單圖作品自動隱藏。
   - 第 1 張按左（或 `←`／右滑）→ 切至**上一個作品的最後一張**；最後 1 張按右（或 `→`／左滑）→ 切至**下一個作品的第 1 張**。
3. **細節放大、背景預載與手機滑動手感**：
   - 點擊主圖或 `#lbZoom` 切換 `1.85×` 放大檢視（桌機滑鼠移動跟隨焦點，切圖／關閉自動還原）。
   - 開啟與切圖時自動預載相鄰照片；手機左右滑動具跟手微位移與淡出回饋（放大狀態下停用滑動切換）。
4. **無障礙焦點管理（A11y）**：
   - 開啟時將 `aria-hidden` 設為 `"false"` 並移入焦點至 `#lbClose`；`Tab` / `Shift+Tab` 啟用 Focus Trap 鎖定於燈箱內循環。
   - 關閉時設回 `aria-hidden="true"`，並將焦點還原回原本觸發的作品卡片按鈕（點燈箱內 `#標籤` 導向篩選時除外）。

---

## 4. 未來功能區結構預留（擴充時直接補寫於此）

- **`#custom` 數位「小物選布區」**：未來新增 `src/data/fabrics.js` 與 `src/pages/fabrics.astro` 時，於此記錄布料 schema（`id` / `status: available|low|soldout`）與客製詢價規則。
- **媽媽的攝影小札（光影日常）**：未來新增獨立攝影專區時，於此記錄相簿排版上限與圖片規格。
- **`#workshop` 研習花絮區**：未來整合忠孝國中研習成果照片時，於此記錄卡片上限與圖說結構。

---

## 5. 圖片管線、資料健檢與新增作品 SOP

1. 將原圖放入 `photo/<分類>/`（未上架或暫退圖放 `photo/inbox/`）。
2. 檔名一律**全小寫、無空白與中文**（避免 GitHub Pages Linux 大小寫破圖）。
3. 執行壓縮腳本（預設增量壓縮，跳過未變動原圖；全量重壓加 `--force`；自動偵測同名衝突）：
   ```powershell
   python scripts/optimize_assets.py
   ```
4. 更新 `src/data/works.js`（新增物件或併入既有系列卡 `images`）。
5. 執行資料健檢與 Astro 編譯驗證（GitHub Actions `.github/workflows/validate.yml` 亦會在 push / PR 自動執行）：
   ```powershell
   python scripts/validate_works.py
   npm run build
   ```
   檢查項目：ID 唯一性、分類合法性、`shortDesc` / `detailDesc` 必填、圖檔存在且大小寫完全一致、各分類 `≤ 18`、精選主圖 `≥ 900px`、單一標籤提示與靜態站編譯無誤。

> 各階段施工待辦與開發演進紀錄統一維護於 [`log.md`](log.md)。

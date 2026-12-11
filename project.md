# 鳳尾手作（Fengwei Handmade）— 專案技術與品牌手冊 (`project.md`)

> 本文件為專案的 **Single Source of Truth（唯一真實來源）**，供開發者與 AI 協作時快速載入脈絡，涵蓋品牌規範、系統架構、ADR（架構決策紀錄）、已知地雷、優化待辦與長期路線圖。

---

## 1. 專案總覽

- **專案名稱**：鳳尾手作（Fengwei Handmade）官方形象網站
- **經營團隊**：使用者（工程與架構主導）× 母親「婉碧老師」（品牌主理人與創作者）
- **本機專案路徑**：`D:\vibecoding\Fengwei`
- **GitHub Repository**：`https://github.com/kenlin3002-source/fengwei-handmade`（`main` 分支，Public）
- **正式上線網址（GitHub Pages）**：`https://kenlin3002-source.github.io/fengwei-handmade/`
- **關聯專案**：`D:\vibecoding\HANDCLASS`（2026/12/14 臺北市立忠孝國中英語科增能研習之課前選樣 Web App，GAS + Google Sheets）。研習結束後可將活動花絮與作品照片整合至本網站 `#workshop` 區塊。

---

## 2. 協作模式與開發規範

1. **技術溝通風格**：
   - 使用繁體中文（台灣），**技術討論不設限，可中英混用**。
   - 以 **Senior Engineer** 的標準溝通：直接討論架構權衡（Trade-offs）、底層原理、效能、A11y（無障礙）、Edge Cases 與可維護性。
2. **分工邊界**：
   - **使用者**：透過 VS Code（Live Server + Source Control）微調文案、調整 `js/data/works.js` 單筆資料。
   - **AI**：負責結構重構、新功能開發、CSS/JS 元件設計、圖片管線腳本、除錯與自動化／瀏覽器驗證。
3. **Git 與預覽紀律**：
   - **禁止未經授權自動 `git push`**：修改並驗證完成後，先在本機 `git commit`，待使用者明確指示推送時才執行 `git push`。
   - **結構修改必驗證**：涉及版面、JS 互動或資料結構調整時，須透過本機預覽或瀏覽器實測確認無 Console Error、無破圖、RWD 正常。

---

## 3. 品牌核心與內容紅線

- **品牌名稱**：鳳尾手作 / Fengwei Handmade
- **官方 Slogan**：「因為喜歡而開始～ 因為開始而喜歡～」
- **Hero 品牌詩句（媽媽親筆，保留原斷行節奏）**：
  > 以雙手慢慢完成的布作品牌  
  > 將生活中的風景，一針一線縫進作品  
  > 每一件都獨一無二  
  > 願它成為你日常裡溫柔的陪伴
- **創作主軸**：手工布作包袋與生活小物（托特包、手拿包、零錢包、筆袋、牛奶盒面紙套、掛式／桌上面紙套、餐墊杯墊等）、客製選布（「小物選布區」）、團體手作教學與研習邀約（零基礎友善、全套備料）、日常攝影。
- **官方連結**：
  - Instagram：`https://www.instagram.com/fengwei36/`
  - Pinkoi 設計館：`https://www.pinkoi.com/store/joe68823`
- **文案與內容紅線**：
  1. **不把鉤針／編織當主力**：編織為媽媽個人興趣，僅作為季節點綴。
  2. **不刻意渲染市集／展覽經歷**：僅作背景理解，不作為主要行銷賣點。
  3. **作品命名簡短、可愛、親切**：避免過長或過度書面化（例：`小魚牛奶盒面紙套`、`小貓日常提袋`）。
  4. **敘述自然不刻意**：不逐一硬性描述布料花色配色，重點放在手感、實用性與生活氛圍。
  5. **強化 `#標籤` 系統**：標籤是核心瀏覽體驗之一，需維持卡片與燈箱的雙向點擊篩選。
  6. **版權年份下限**：Footer 版權年份維持 `2027` 起跳（`Math.max(2027, new Date().getFullYear())`）。

---

## 4. 視覺設計系統

- **風格定位**：溫潤日系布作職人風（延續研習表單視覺語言），搭配亞麻底紋與縫線虛線分隔。
- **Design Tokens（`css/tokens.css`）**：
  - 背景底色：`#FAF7F2`（暖米白亞麻）
  - 主文字色：`#3E362E`（深焙咖啡棕）
  - 主點綴色：`#73866E` / `#53654E`（莫蘭迪鼠尾草綠）
  - 次點綴色：`#C26D53` / `#A4543C`（暖陶土紅）
- **Logo 規範**：使用由原版吊牌手繪人像與手寫字去背優化之資產（`assets/brand/`），**禁止**以 AI 生成圖替換。

---

## 5. 系統架構與檔案職責

採用 **Zero-Build 純靜態模組化架構**，以 `<script defer>` 依序載入並掛載於 `window.Fengwei` 命名空間，確保在 `file://`、VS Code Live Server 與 GitHub Pages 皆可零設定運行：

```text
Fengwei/
├── index.html                  # 主頁結構（Hero、理念、精選作品、客製選布、研習、聯絡、Footer、LightBox）
├── css/
│   ├── tokens.css              # Design Tokens（色票、間距、字級、圓角）
│   ├── base.css                # CSS Reset、基礎排版、按鈕與共用元件
│   └── sections.css            # 各區塊版面、Grid、LightBox、RWD 斷點
├── js/
│   ├── data/
│   │   ├── siteConfig.js       # 品牌設定、外部連結、分類定義 (categories)、featuredLimit (12) 與 categoryLimit (18)
│   │   └── works.js            # 作品資料庫（image / images、featured、選填 thumbPosition、收斂後零單一標籤）
│   ├── components/
│   │   ├── gallery.js          # 精選均衡避重抽樣、分類上限、多圖 Hover 預覽、#標籤篩選與 URL Deep Linking
│   │   ├── lightbox.js         # 固定畫框燈箱、多圖縮圖列、跨作品銜接、1.85× 細節放大、手機跟手滑動與背景預載
│   │   └── navigation.js       # Sticky Header、手機抽屜選單、IntersectionObserver 淡入
│   └── main.js                 # 入口初始化與版權年份下限邏輯
├── assets/
│   ├── brand/                  # logo-transparent.png, logo-portrait.png, logo-card.png, favicon.png
│   ├── images/hero/            # 主視覺圖（最大邊 1600px, JPEG q86）
│   └── images/works/           # 作品圖（最大邊 1200px, JPEG q86）
├── photo/                      # 原始未壓縮照片庫（.gitignore 排除，不上傳 GitHub）
│   ├── _brand/                 # Logo 與主視覺原圖
│   ├── bags/                   # 包袋提袋原圖
│   ├── pouches/                # 日常布小物原圖
│   ├── tissue/                 # 面紙套系列原圖
│   ├── seasonal/               # 季節特色原圖
│   └── inbox/                  # 尚未整理／暫退收件匣（optimize_assets.py 自動略過）
├── scripts/
│   ├── optimize_assets.py      # 遞迴增量壓縮（mtime 比對，--force 可全量重壓）與 EXIF 自動轉正腳本
│   └── validate_works.py       # Zero-Dependency 作品資料、圖檔大小寫、解析度與單一標籤健檢腳本
├── .github/workflows/
│   └── validate.yml            # GitHub Actions 自動執行 validate_works.py
├── project.md                  # 本技術與品牌總手冊（大方向與長期規劃）
├── structure.md                # 全站架構導航與寫死結構規則手冊（跨對話接續規範）
├── GEMINI.md                   # 專案工作區 AI 協作與手冊分工規則
├── .gitignore
└── README.md
```

---

## 6. Architecture Decision Records (ADR) 與已知地雷

### ADR-01：Zero-Build + `window.Fengwei` 命名空間（不使用 ES Modules / Bundler）
- **原因**：本機無 Node.js 環境，且需讓使用者在無建置工具的情況下直接雙擊 `index.html`（`file://` 協定下 ES Modules `<script type="module">` 會觸發 CORS 阻擋）或用 Live Server 開啟。
- **規範**：新增 JS 模組時維持 IIFE + `window.Fengwei.<module>` 模式，並在 `index.html` 注意 `<script defer>` 載入順序（`data` → `components` → `main`）。

### ADR-02：圖片處理使用 Windows WIC（`PresentationCore`）而非 Pillow
- **原因**：本機 Python 3.15.2 未安裝 `Pillow`，且實際素材曾出現副檔名為 `.jpg` 但實際編碼為 `WebP (RIFF/VP8)` 的檔案。
- **規範**：`scripts/optimize_assets.py` 透過環境變數傳遞路徑給 PowerShell 呼叫 `.NET PresentationCore` 解碼（支援中文路徑 `林恩廷`、自動讀取 EXIF Orientation `274` 轉正、並相容 WebP/JPEG/PNG）。

### 已知地雷（Regression Prevention）
1. **Scroll Reveal 高度陷阱**：
   - `#galleryGrid` **禁止**加上 `.reveal` class。作品數量增加時，容器總高度可能超過螢幕可視高度 / `threshold` 門檻，導致 IntersectionObserver 永遠無法觸發而整區維持 `opacity: 0`。
   - `navigation.js` 的 `IntersectionObserver` 必須保持 `{ threshold: 0, rootMargin: '0px 0px -10px 0px' }`，確保手機橫向（如 `844×390`）也能正常觸發。
2. **Windows vs. Linux 檔名大小寫差異**：
   - Windows 檔案系統不區分大小寫，本機測試 `FlowerBag.jpg` 與 `flowerbag.jpg` 皆可讀取；但 GitHub Pages 運行於 Linux，**嚴格區分大小寫**。所有圖片檔名與 `works.js` 路徑必須**全小寫且完全一致**。
3. **PowerShell 5.1 語法限制**：
   - 本機終端機為 Windows PowerShell 5.1，不支援 `&&` / `||` 串接指令，應使用 `;` 並檢查 `$LASTEXITCODE`。

---

## 7. 技術債與架構優化清單

| 優先級 | 狀態 | 項目 | 說明與實作方式 |
|---|---|---|---|
| **P0** | ✅ 已實作 | **消除 `categoryLabel` 資料冗餘** | `siteConfig.js` 提供 `getCategoryLabel()`（`Map` 快取查詢），`works.js` 僅維護 `category` ID，由 `gallery.js` 與 `lightbox.js` 動態取得顯示名稱。 |
| **P0** | ✅ 已實作 | **修復卡片 DOM 巢狀互動結構（A11y）與 XSS 防護** | `gallery.js` 全面改用 `createElement` + `textContent` 安全渲染；卡片點擊使用 `<h3 class="work-title"><button class="work-card-trigger">` 搭配 CSS stretched-link（`::after`），與 `z-index: 2` 的 `#tag` 按鈕完全分離。 |
| **P1** | ✅ 已實作 | **URL Query State 同步（Deep Linking）** | 整合 `URLSearchParams`（`?cat=`、`?tag=`、`?work=`）與 `popstate` 監聽，支援直接分享篩選／作品連結，並支援手機按返回鍵關閉燈箱。 |
| **P1** | ✅ 已實作 | **GitHub Actions 靜態資料驗證 CI** | 建立 `scripts/validate_works.py` 與 `.github/workflows/validate.yml`，於每次 push / PR 自動檢查 `id` 唯一性、分類合法性、圖檔大小寫完全比對、分類上限 `≤ 18`、精選圖 `≥ 900px` 與單一標籤提示。 |
| **P2** | ✅ 增量已實作 | **`optimize_assets.py` 增量壓縮與 WebP 支援** | 已實作 `LastWriteTimeUtc` 增量壓縮跳過未變動原圖（支援 `--force` 全量重壓）；未來可視需要再評估同步輸出 `.webp`。 |
| **P2** | ✅ 已實作 | **燈箱預設空 `src` 處理** | `#lbImage` 預設與關閉時改用 `1×1` 透明 SVG Data URI，避免空 `src=""` 觸發多餘請求。 |

---

## 8. 未來擴充方向（Roadmap - 暫緩實作）

- **現階段目標**：先將純靜態前台（作品展示、布料選擇區等核心體驗）打磨至 **80%～90%** 完成度，維持 Zero-Build 純靜態架構，**目前不引入任何後端或外部資料庫**。
- **遠期可能性**：待前台穩定且未來作品／布料數量大幅增加後，可能會評估導入外部資料源與後台管理機制，用來動態管理商品圖文、多張細節對照圖與布料庫存狀態。候選方案為：
  - **方案 A**：Google Sheets + Google Apps Script（延續零成本表單與試算表生態）
  - **方案 B**：Supabase + 獨立 `admin.html` 管理頁（支援結構化關聯資料、圖片 Storage 與即時更新）
- **設計原則（Decoupling Data & View）**：撰寫前台資料讀取邏輯（如 `works.js` 與未來的布料資料層）時，保持「**資料結構與 DOM 渲染分離**」的模組化設計（例如 `gallery.js` 透過 `getAllWorks()` / `setWorks()` 抽象資料存取層），確保未來從本地靜態資料切換為非同步 API（`fetch`）讀取外部資料庫時，能以最小改動無痛銜接。

---

## 9. 長期升級路線圖（功能階段規劃）

### Phase 1 — 作品擴充與相簿體驗升級（12 月中～1 月初）
- **✅ 「精選布作作品一覽」全區架構定案（2026-12-11 完成）**：完成精選 12 件均衡避重隨機策展、分類上限 18 件、零單一標籤收斂、多圖 Hover 預覽、`thumbPosition` 焦點支援、固定畫框暖色燈箱（含縮圖列／細節放大／跨作品導覽／手機跟手滑動）、增量壓縮與 CI 健檢；後續只需陸續補充各分類作品內容即可。
- **✅ 單件作品多角度輪播（2026-12-10 已實作）**：已擴充 `works.js` schema 支援 `images: [...]` 陣列（同時向後相容單張 `image`），同一件作品的細節照或同主題系列可合併為單張代表卡並在燈箱內切換檢視。
- **12/14 研習成果**：活動結束後將忠孝國中研習現場照與成果作品補充至 `#workshop` 區塊。
- *(已評估暫緩)* **熱門 `#標籤` 快捷列**：因頂部已有分類篩選列，避免過度複雜化，改以「全站零單一標籤收斂」取代。

### Phase 2 — 品牌差異化核心功能（1 月寒假）
- **數位「小物選布區」布花圖鑑（`js/data/fabrics.js`）**：
  - 建立布料資料庫（花色圖、材質、庫存狀態：`available` / `low` / `soldout`）。
  - 客製互動器：讓訪客勾選「想要的包款 ＋ 喜愛的布花」，一鍵產生並複製格式化詢價訊息，直接貼上 IG 私訊婉碧老師，大幅降低來回溝通成本。
- **媽媽的攝影小札（光影日常）**：獨立輕量專區展示媽媽的日常自然攝影與創作隨筆，完整體現「布作 × 攝影」品牌靈魂。

### Phase 3 — 互動與自動化串接（1 月底～2 月）
- **客製詢問／研習邀約表單**：延續 `HANDCLASS` 零維護費架構，前端靜態表單透過 `fetch` 串接 Google Apps Script Web App，自動寫入 Google 試算表並觸發 Email 通知。
- **研習選樣模板化**：將 `HANDCLASS` 抽離為可快速複製設定的通用研習選樣模板。

### Phase 4 — 品牌門面進階打磨（選配）
- 綁定專屬網域（Custom Domain）至 GitHub Pages、新增 LINE 官方連結（於 `siteConfig.js` 擴充）、製作實體市集／研習立牌用 QR Code 小卡。

---

## 10. 結構演進與變更紀錄（Changelog）

### 2026-12-10 — 作品集策展架構升級、RWD 修復與季節特色擴充（commit `2fb6bd5`）
1. **原始素材庫 (`photo/`) 分類管理與腳本升級**：
   - 建立 `_brand/`、`bags/`、`pouches/`、`tissue/`、`seasonal/` 與未上架暫存區 `inbox/` 子資料夾。
   - 升級 `scripts/optimize_assets.py` 為遞迴掃描各分類資料夾，並自動略過 `inbox/`。
2. **「全部作品」改為「精選作品」策展上限機制**：
   - `siteConfig.js` 將預設分類改為 `精選作品`（`featured`）並設定 `featuredLimit: 9`（桌機 3×3 排），`gallery.js` 亦保留舊版 `?cat=all` URL 相容映射。
3. **多圖系列卡片與無拉條燈箱升級**：
   - `works.js` 支援 `images: [...]` 多圖陣列，將「小魚牛奶盒面紙套」與其細節圖合併，並收斂多款聖誕樹為「聖誕掛飾・迷你聖誕樹」系列卡。
   - `gallery.js` 卡片縮圖新增 `N 張照片` 提示標籤；`lightbox.js` 支援圖片內建圓點切換、計數器（`照片 X / Y`）、手機觸控左右滑動（Touch Swipe）及開啟/切換自動重設捲軸。
   - `sections.css` 移除 `.lightbox-info` 內部垂直拉條並收斂手機版高度比例，僅於極限矮螢幕（`@media (max-height: 540px)`）啟用外層 `.lightbox` 捲動備援。
4. **「關於鳳尾手作」跨裝置拼貼修復**：
   - 修正 `.about-collage` 在窄螢幕因 `align-items: end` 造成的左側上方留白問題，手機版改採 `display: contents` 讓兩張照片等高並排、標語框滿版置底。
5. **季節特色擴充**：
   - 經 Instagram `@fengwei36` 挑選並匯入 10 張高畫質原圖至 `photo/seasonal/`，使「季節特色」擴充至 7 張代表卡（全站共 22 件作品、33 個資產檔案，桌機／手機全站結構驗證零錯誤）。

### 2026-12-11 — 「精選布作作品一覽」架構定案、燈箱全面升級、標籤收斂與全站手冊分工
1. **作品區策展與第一階架構定案**：
   - `siteConfig.js` 設定 `featuredLimit: 12`（桌機 3×4、手機 2×6 皆齊整）與 `categoryLimit: 18`（各分類持續補圖，暫不加「顯示更多」）。
   - `gallery.js` 實作精選池分類均衡隨機抽樣（Round-Robin）＋ 換批避重機制（「換一批精選」優先抽出上一輪未出現作品），支援 `thumbPosition` 縮圖焦點微調與桌機多圖卡 Hover 預覽第 2 張。
2. **第二階燈箱質感與互動全面升級**：
   - 修正 `lightbox.js` 多圖系列卡受困無法按左／右切回上下件作品的 Bug，改為首尾張自動銜接上下件作品。
   - 桌機鎖定 `min(560px, 86vh)`、手機鎖定 `clamp(275px, 44vh, 360px)` 消除跨比例切換跳動（0px jump）；改採暖米灰畫廊底色（`#F3EDE4`）、底部多圖縮圖列、1.85× 細節放大（`#lbZoom` 與點擊主圖，手機防重疊位移）、背景預載與手機跟手滑動微動畫。
3. **素材畫質把關與全站標籤收斂**：
   - 移除 3 張低解析度舊圖（`pancelbox.jpg`、`chrismastree.jpg`、`tissue-4-2.jpg`）並退回 `photo/inbox/`，全站 31 件作品／42 張展示圖均為高畫質。
   - 全站 `#標籤` 由 37 個（含 20 個單一標籤）收斂為 **18 個高頻標籤（0 個單一標籤）**，每顆標籤皆可逛多件作品。
4. **工程防呆與雙軌手冊分工定案**：
   - `scripts/optimize_assets.py` 升級增量壓縮（支援 `--force`）；新增 `scripts/validate_works.py` 與 `.github/workflows/validate.yml` 自動健檢。
   - 建立全站結構導航 [`structure.md`](structure.md) 與專案工作區規則 [`GEMINI.md`](GEMINI.md)，明確區分「`structure.md` 專管寫死結構規則主動同步」與「`project.md` 專管大方向由使用者決定更新」。

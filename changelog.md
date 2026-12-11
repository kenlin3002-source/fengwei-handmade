# 鳳尾手作（Fengwei Handmade）— 開發變更紀錄 (`changelog.md`)

> 本文件專門記錄網站各階段的**結構演進、功能上線與重要修正紀錄**（最新日期在最上方）。  
> - 大方向與長期規劃請見 [`project.md`](project.md)  
> - 全站寫死結構規則與導航請見 [`structure.md`](structure.md)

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
4. **工程防呆與三軌手冊分工定案**：
   - `scripts/optimize_assets.py` 升級增量壓縮（支援 `--force`）；新增 `scripts/validate_works.py` 與 `.github/workflows/validate.yml` 自動健檢。
   - 建立全站結構導航 [`structure.md`](structure.md)、獨立開發紀錄 [`changelog.md`](changelog.md) 與專案工作區規則 [`GEMINI.md`](GEMINI.md)。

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

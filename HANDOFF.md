# 分支施工接力板：`homepage_redesign_vibe_upgrade`（臨時檔，合併回 `main` 前拆解歸檔並刪除）

> **分支路徑**：`C:\Users\林恩廷\.gemini\antigravity\worktrees\Fengwei\homepage_redesign_vibe_upgrade`  
> **已同步基準**：`main`（`8803e80`，4+1 文件架構）｜**狀態**：第一波首頁 Apple 規格全面升級完成（未合併回 `main`、未 `git push`）  
> **最後更新**：2026-12-20

---

## 一、 本分支目標、品味紅線與已確認全站架構

1. **首頁定位定案**：`src/pages/index.astro` 全面對標 Apple 統一極簡展品規格（`max-width: 920px` / `26px` 圓角 Bento / 無厚重白卡 / 克制動效），專注傳達質感、互動與氛圍；長篇故事、規格流程與 Q&A 全數分流至獨立分頁。
2. **五大核心外接分頁定案（本輪僅預留優雅入口、暫不建頁）**：
   - `/about`（關於鳳尾手作）、`/products`（當季與完整產品）、`/fabrics`（線上選布工坊）、`/workshop`（手作教學與團體研習）、`/guide`（訂製須知 `#order`・布作保養 `#care`・常見問題 `#faq`）。
   - **光影攝影集（`/photography`）列為遠期擴充**。
3. **跨頁「我的訂製袋（類購物車）」方向定案**：
   - 後續於 `/products` 與 `/fabrics` 導入跨頁集中選物功能：訪客點選款式與布花集中預覽，一鍵匯出「**訂製組合小卡 PNG**」（零外部套件 Canvas）方便 IG／LINE 私訊，底層資料結構預留日後無痛升級為正式線上結帳購物車。
4. **視覺與工程紅線**：
   - 嚴禁等寬條列簡報白框、系統 Emoji、教學操作長文案；`#works` 放成品照、`#about` 放生活氛圍照、`#custom` 放未裁切原布近拍、`#workshop` 零現場照且不鎖定固定品項。
   - 零外部套件、圖片與連結全走 `withBase()`、檔名全小寫、嚴守 `#galleryGrid` 不加 `.reveal`、`IntersectionObserver { threshold: 0, rootMargin: '0px 0px -10px 0px' }`、`prefers-reduced-motion` 與禁止未授權 `git push`。

---

## 二、 本分支已完成進度（第一波：首頁全面 Apple 規格拉齊）

- [x] **Hero 主視覺升級**：加入克制進場編排與桌機微視差；左下舊數據改為三項極簡可點擊索引；次按鈕改為站內探索「`探索客製選布`」（保留原創 Logo、Slogan 與媽媽親筆四行詩句）。
- [x] **`#about`（方案 A1，`AboutSection.astro`）**：捲動逐句點亮宣言＋雙景視差＋日系直書虛線進場描繪微動態＋金句下極簡短連結「`品牌故事 ›`」（預留 `/about`）。
- [x] **`#works` 與燈箱（`index.astro` / `gallery.js` / `Lightbox.astro` / `lightbox.js`）**：精簡副標去操作說明感、補純 CSS 切類微浮現（嚴守 `#galleryGrid` 不加 `.reveal`）、底部補克制出口「`瀏覽完整作品 ›`」（預留 `/products`）、燈箱補「**一鍵複製詢價句**」副鈕。
- [x] **`#custom`（方案 C1，`CustomSection.astro`）**：Apple 式原布微距展示幕＋6 顆圓形色票＋極簡一行三步節奏＋4 字小連結「`訂製須知 ›`」（預留 `/guide#order`）。
- [x] **`#workshop`（方案 W2-A，`WorkshopSection.astro`）**：Apple Bento `920px`／`26px` 圓角三磚；左大窗三步驟改為統一細緻「手縫線稿微動畫 SVG」＋進入視口每 4.5 秒柔和自動輪播（附極細進度線、滑鼠移入或點擊即暫停）；右上對稱四字標籤（`學校研習`、`企業教學`、`社團包班`）；右下深色磚雙入口（`課程資訊` 預留 `/workshop`＋`私訊洽詢 ›` IG）。
- [x] **`#contact` 與 `SiteFooter.astro` 升級**：拿掉 IG／Pinkoi 雙白卡改無框開放式雙軌結尾（附「`訂製須知與 Q&A ›`」）；Footer 升級清爽 3 欄商業目錄收錄五大分頁（未上線分頁以 `data-future-route` 搭配柔滑提示優雅預留、零 404）；清理 `sections.css` 全數舊版死碼。

---

## 三、 後續波段待做清單（開新對話窗直接挑項目開工）

1. **第二波（文字分流分頁建置）**：依序建置 `/workshop`、`/about`、`/guide`（訂製須知／洗滌保養／常見 Q&A）並將首頁與 Footer 對應預留入口接通為正式連結。
2. **第三波（雙引擎功能分頁＋我的訂製袋）**：設計並建置 `/products` 與 `/fabrics`，導入「我的訂製袋」跨頁選物集中預覽與「訂製組合小卡 PNG」匯出（預留正式購物車資料結構）。
3. **第四波（導覽列與漢堡選單總整合）**：待核心分頁到位後，再統一升級 `SiteHeader.astro` 與手機上下分層抽屜選單。

---

## 四、 合併回 `main` 前的拆解歸檔 SOP

確認滿意準備合併回 `main` 時，依 [`GEMINI.md`](GEMINI.md) 執行四步驟：
1. **結構歸檔 → `structure.md`**：同步寫入 `WorkshopSection.astro`、`fabrics/`、`#about` A1、`#custom` C1、`#contact` 開放式結尾、3 欄 `SiteFooter` 與燈箱複製詢價句規則。
2. **待辦歸檔 → `log.md`（Part 1）**：已完成項目畫刪除線 `- [x] ~~項目~~`。
3. **紀錄歸檔 → `log.md`（Part 2）**：將本分支整體成果濃縮置頂追加一筆最新日期條目。
4. **清理臨時檔**：`git rm HANDOFF.md` 提交後再合併回 `main`。

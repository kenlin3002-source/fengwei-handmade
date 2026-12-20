# 分支施工接力板：`homepage_redesign_vibe_upgrade`（臨時檔，合併回 `main` 前拆解歸檔並刪除）

> **分支路徑**：`C:\Users\林恩廷\.gemini\antigravity\worktrees\Fengwei\homepage_redesign_vibe_upgrade`  
> **已同步基準**：`main`（`8803e80`，4+1 文件架構）｜**狀態**：首頁全數工程定案項目已完成（未合併回 `main`、未 `git push`）  
> **最後更新**：2026-12-20

---

## 一、 品牌定位與已定案全站架構（詳見 `log.md`）

1. **風格定調**：**「日式 Apple 簡潔風（Japanese Apple Minimalism）」** — 對標 BALMUDA × Apple × KINTO × 土屋鞄，全站統一霧面實色按鍵、無框大寫小標、兩階圓角（大舞台 `26px` / 中展卡 `18px`）、無縫色階與大留白（手縫虛線僅留作微細節點睛）、等寬數字 `tabular-nums`。
2. **全站分頁定案（先全力完成主頁，分頁後續依序建置）**：
   - **雙主力（日後接後台）**：`/products`（當季與完整產品，含「為此款挑布 ›」＋加入小購物車）、`/fabrics`（線上選布工坊，含內嵌訂製須知與訂製 Q&A）。
   - **雙核心**：`/workshop`（手作教學與研習，內嵌課程 Q&A）、`/about`（關於鳳尾手作）。
   - **支援與隨興延伸（收於手機漢堡下半層與 3 欄 Footer）**：`/care`（布作洗滌保養，可印實體吊牌 QR Code）、`/photography`（光影攝影集）。
   - **共用 Q&A 單一資料層**：`src/data/faq.js` 依情境分流至訂製／課程／保養（文案待與媽媽對齊）。
3. **跨頁小購物車（我的訂製袋）＆ 後台檔期公告帶定案**：
   - 集中收容從 `/products` 與 `/fabrics` 挑選的款式與布花，產出「**訂製組合小卡 PNG**」，底層結構預留升級正式結帳購物車。
   - 頂部「季節檔期微通知帶」由日後後台開關控管（平常預設隱藏）；頂部導覽未來改為桌機 4 大門＋右上留給小購物車（Pinkoi 退居次層與 Footer）。
4. **工程紅線**：零外部套件、全走 `withBase()`、檔名全小寫、嚴守 `#galleryGrid` 不加 `.reveal`、`IntersectionObserver { threshold: 0, rootMargin: '0px 0px -10px 0px' }`、`prefers-reduced-motion`、禁止未授權 `git push`。

---

## 二、 本分支已完成進度（第一波＋第二波主頁升級）

- [x] **視覺文法全面統一**：移除全站膠囊 `.eyebrow` 與漸層重彩陰影按鈕，統一為無框大寫細字標、霧面實色按鍵、無縫 `.section-tinted` 色階留白與 `26px / 18px` 兩階圓角＋`tabular-nums`。
- [x] **Hero 升級**：無框 `26px` 主照、薄透毛玻璃浮卡、克制進場編排、桌機微視差、底部捲動細線、左下三項可點擊索引與站內探索次按鈕（原創 Logo、Slogan 與媽媽四行詩句完整保留）。
- [x] **`#about`（A1）**：捲動逐句點亮宣言、雙景 `26px` 圓角視差、日系直書虛線向下描繪微動態、金句下極簡「`品牌故事 ›`」。
- [x] **`#works` 與燈箱**：升級為 **Apple 式滑動分段分類器**＋**無框畫廊展卡**（去白盒與角落貼紙、改霧面 `1 / N` 微標與去框輕量 `#標籤`）、純 CSS 切類微浮現、底部「`瀏覽完整作品 ›`」、燈箱「**一鍵複製詢價句**」。
- [x] **`#custom`（C1）**：原布微距展示幕＋右上桌機光學微標 `1.2× 織紋微距`＋手機左右滑動切布＋6 圓形色票＋4 字「`訂製須知 ›`」。
- [x] **`#workshop`（W2-A）**：`WorkshopSection.astro` 920px / 26px Apple Bento、三款手縫線稿微動畫 SVG、4.5 秒自動輪播（移入／點擊暫停＋按壓觸感＋手動暫停後極小重播 `↻` 鍵）、對稱四字標籤（`學校研習`、`企業教學`、`社團包班`）、右下深色磚雙入口。
- [x] **`#contact` 與 3 欄 `SiteFooter`**：無框開放式雙軌結尾＋3 欄商業目錄（涵蓋所有已定案分頁預留與柔和 Toast 回饋、零 404），並修復全站 6 項邊界 Bug 與清空舊版 CSS 死碼。
- [x] **頂部導覽列與分層漢堡（`SiteHeader.astro`）＋季節檔期微通知帶（`AnnouncementBar.astro`）**：桌機升級為極簡置中 4 大門（作品目錄／選布工坊／手作教學／關於鳳尾）＋右上常駐小購物車「我的訂製袋」（Pinkoi 退居次層與 Footer）；手機版改為 2 線極簡漢堡＋上下分層毛玻璃抽屜（上半 4 主門／虛線分隔／下半雙欄支援與賣場）；檔期微通知帶預設隱藏並預留 `window.Fengwei.setAnnouncement()` 後台控管介面。

---

## 三、 後續待做與合併歸檔 SOP

1. 待首頁驗收滿意後，先依 [`GEMINI.md`](GEMINI.md) 四步驟將本分支成果同步歸檔至 `structure.md`、`log.md`（Part 2 施工紀錄）並 `git rm HANDOFF.md` 合併回 `main`。
2. 下一階段開工順序：討論並啟動主力分頁（`/products`、`/fabrics`＋小購物車 PNG 小卡）或支線分頁（`/workshop`、`/about`、`/care`、`/photography`），同步升級頂部導覽列與上下分層漢堡選單。

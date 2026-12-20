# 分支施工接力板：`editorial_redesign`（臨時檔，合併回 `main` 前拆解歸檔並刪除）

> **工作路徑**：`D:\vibecoding\Fengwei`（分支：`editorial_redesign`）  
> **最新進度 Commit**：`26f4aed`（同步自 `main` `8803e80` 4+1 文件架構；已修補桌機下拉分支面板跨分頁三欄等位對齊）｜**狀態**：首頁 Phase 1（60→80）＋ Phase 2（80→95）旗艦升級全數完成並通過桌機／手機實測（未合併回 `main`、未 `git push`）  
> **最後更新**：2026-12-21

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
   - 頂部「季節檔期微通知帶」由日後後台開關控管（平常預設隱藏）；頂部導覽為桌機 4 大門＋右上小購物車（Pinkoi 退居次層與 Footer）。
4. **已拍板品味紅線（下個對話窗勿回退）**：
   - 下拉面板維持**純文字 Apple 留白風格**（不放右側照片／情境圖卡），並採**固定軌道 CSS Grid 三欄對齊**（`.nav-flyout-panel`＋`.nav-flyout-side` 等寬雙欄，嚴禁改回 `flex + space-between` 造成切換主選單時欄位左右跳動）；燈箱只留單一主鈕 `查看更多當季商品 ›`（不放「用這款版型選布」、不放 IG 大鈕與一鍵複製句）。
   - `#works` 卡片齊平採 `.work-card-tags { margin-top: auto }`（不硬切單行截斷文案）；`#contact` 保持純粹 IG／Pinkoi，訂製須知與洗滌保養統一留在 Footer。
5. **工程紅線**：零外部套件、全走 `withBase()`、檔名全小寫、嚴守 `#galleryGrid` 不加 `.reveal`、`IntersectionObserver { threshold: 0, rootMargin: '0px 0px -10px 0px' }`、`prefers-reduced-motion`、禁止未授權 `git push`。

---

## 二、 本分支已完成進度（Phase 1 60→80 ＋ Phase 2 80→95）

- [x] **頂部導覽、純文字 Apple 全寬下拉面板與針線捲動進度條（`SiteHeader.astro` / `navigation.js` / `sections.css`）**：4 大主門（商品目錄／選布工坊／手作教學／關於鳳尾）＋純文字寬鬆欄距呼吸感（不放圖卡）＋**固定三欄 CSS Grid 軌道對齊（四個主選單切換時 0px 位移、不隨文字長短左右跳動，已驗證 `1440px` / `820px`）**＋連結輕交錯浮現＋移至 Logo／訂製袋柔和收合＋`Hover-Click` 防誤關與 `focusout` 收合＋頂緣 `1.5px` 鼠尾草綠針線捲動進度條；手機版 2 線漢堡＋上下分層毛玻璃抽屜＋預設隱藏的後台檔期公告帶。
- [x] **全站商業漏斗與接口校準（Phase 2 定案）**：
  - **Hero（方案 H1）**：上方雙按鈕直通主力分頁（`逛當季商品 ›` `/products` ＋ `進入選布工坊` `/fabrics`）；下方 3 欄專責首頁樓層快速導覽（`精選作品 #works` / `原布微距 #custom` / `手作教學 #workshop`），零重疊。
  - **`#about`（接法 A）**：捲動逐字漸層掃光點亮宣言＋雙景照片緩縮對焦落定（`1.07 → 1.0` 與 Hover 分層無衝突）＋底部對稱雙微連結（`閱讀完整品牌故事 ›` `/about` ｜ `光影攝影日常 ›` `/photography`）。
  - **`#works` 與燈箱 2.0**：左對齊標題＋同排「左分類器＋右換一批精選」＋`margin-top: auto` 卡片底線 100% 齊平不截字＋底部策展收尾導流帶（`前往當季商品 ›`，動態帶 `?cat=`）；燈箱升級 `blur(16px)` 彈簧進場、無框細字分類標，移除 IG 大鈕與一鍵複製詢價句、收斂為單一霧面主鈕 `查看更多當季商品 ›`（並調高 `#fwSoonToast` `z-index: 1100` 確保浮於燈箱上方）。
  - **`#custom`（C1 升級）**：主次反轉為霧面主鈕 `進入線上選布工坊 ›`（動態帶 `/fabrics?pick=<id>`）＋下方雙微連結（`訂製須知 ›` · `IG 私訊訂製 ↗`）＋微距放大鏡 `0.14` Lerp 物理阻尼慣性（靜止停 rAF 省電）＋極微晨光環境色層。
  - **`#workshop`（W2-A 升級）**：非對稱左標右短語對齊 `920px` Bento 寬度＋極淡 Bento 暖日光澤微追蹤＋晨光環境色層＋4.5 秒自動輪播與三款手縫線稿 SVG 微動畫。
  - **`#contact` 與 3 欄 `SiteFooter`**：`#contact` 移除重複訂製須知連結、純粹聚焦 IG 與 Pinkoi 雙軌；`訂製須知與 Q&A` 與 `布作洗滌保養` 統一收斂於下方 Footer 版權底頁。

---

## 三、 後續待做與合併歸檔 SOP

1. 待首頁驗收滿意後，先依 [`GEMINI.md`](GEMINI.md) 四步驟將本分支成果同步歸檔至 `structure.md`、`log.md`（Part 2 施工紀錄）並 `git rm HANDOFF.md` 合併回 `main`（經使用者指示再 `git push`）。
2. 下一階段開工順序：討論並啟動主力分頁（`/products`、`/fabrics`＋小購物車 PNG 小卡）或支線分頁（`/workshop`、`/about`、`/care`、`/photography`）。

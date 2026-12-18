# 分支施工接力板：`editorial_redesign`（臨時檔，合併回 `main` 時拆解歸檔並刪除）

> **分支路徑**：`C:\Users\林恩廷\.gemini\antigravity\worktrees\Fengwei\editorial_redesign`  
> **基準分支**：`main`（`dab6582`）｜**狀態**：施工中（未合併、未 `git push`）  
> **最後更新**：2026-12-19

---

## 一、 本分支目標與設計定調（核心品味紅線）

1. **首頁定位定案**：把 `src/pages/index.astro` 打造成「**少文字、重設計美感與真實互動的實體展品式門面**」，用版面與照片直接給訪客感覺，不寫長篇說明書。
2. **深度文字分流**：品牌詳細故事改由未來的獨立分頁「關於鳳尾手作（`src/pages/about.astro`）」承接。
3. **視覺品味備忘（踩雷防呆）**：
   - **徹底去簡報感**：避免 `01 / 02 / 03` 等寬條列卡片、避免厚重圓角大白框、避免多餘的教學提示文字（如「滑鼠移過去切換…」）。
   - **圖片分工明確**：`#works` 放成品照；`#about` 只放生活與氛圍照（戶外擺攤 `outside2.jpg`＋101 布旗 `photography-101.jpg`）；`#custom` 只放**未裁切原布近拍**（`public/assets/images/fabrics/`）。
   - **技術底線**：零外部套件、圖片全走 `withBase()`、檔名全小寫、嚴守 `IntersectionObserver { threshold: 0, rootMargin: '0px 0px -10px 0px' }` 與 `prefers-reduced-motion`、禁止未授權自動 `git push`。

---

## 二、 本分支已完成進度（截至 `362c4da`）

- [x] **`#about` 方案 A1 重構**（`src/components/AboutSection.astro`）：
  - 上半部 Apple 風格捲動逐句點亮大字宣言：「`把日常裡的光影與花布，慢慢縫進每一天。`」（已去掉「不趕工、不量產」）。
  - 下半部不對稱雙景跨頁（`outside2.jpg`＋`photography-101.jpg`）搭日系直書短句（`一針一線，慢慢完成`、`街角光影，留進日常`）與底部置中留白金句。
- [x] **`#custom` 方案 C1 重構**（`src/components/CustomSection.astro`）：
  - Apple 式互動原布微距展示幕（桌機游標跟隨微距賞紋＋手機點擊換布）＋6 顆圓形真實布料色票切換＋極簡一行「`挑布花 — 私訊確認 — 手工車縫寄達`」＋雙按鈕（`前往 IG 挑布私訊`、`線上選布工坊（即將上線）` `aria-disabled="true"`）。
- [x] **6 張原布素材入庫**：`scripts/optimize_assets.py` 已支援 `photo/fabrics/` → `public/assets/images/fabrics/`（1400px, q86），已收錄 6 張示範原布（日後可隨時替換）。
- [x] **驗證狀態**：桌機（`1280×900`）與手機（`390×844`）均已實測 0 Console Error、0 404、0 水平溢位；`validate_works.py` 與 `npm run build` 皆通過。

---

## 三、 本分支後續待做清單（開新對話窗直接挑項目開工）

1. **`#workshop`（團體手作教學與研習邀約）升級**：首頁最後一塊略帶簡報感的區塊；日後評估破框設計，並結合 12/14 忠孝國中研習花絮照一併改造。
2. **頂部導覽列與手機漢堡選單（`src/components/SiteHeader.astro`）升級**：擴充支援獨立功能分頁入口（選布工坊、當季商品、關於鳳尾手作等，手機版採上下分層抽屜）。
3. **首頁各區塊跨分頁對接按鈕融合**：
   - `#about` 底部低調加入極簡文字連結 → 關於鳳尾手作（`about.astro`）
   - `#works` 作品網格下方加入質感入口按鈕 → 當季與完整產品頁（`products.astro`）
   - `#custom` 既有「線上選布工坊」按鈕日後接通 `fabrics.astro`
4. **全站文案審核與示範原布微調**：由使用者親自審核潤飾各區字句，必要時替換 `#custom` 的示範原布照。

---

## 四、 合併回 `main` 前的拆解歸檔 SOP（重要！）

本分支確認滿意、準備合併回 `main` 時，**請將本檔內容依類別拆解歸檔，再刪除此臨時檔**：

1. **結構規則 → 歸檔至 `structure.md`**：確認 `fabrics/` 目錄、A1/C1/`#workshop`/導覽列新結構皆已同步寫入。
2. **已完成項目 → 歸檔至 `todo.md`**：將本分支所有已完成項目在 `todo.md` 標記 `- [x] ~~項目~~` 畫刪除線保留紀錄。
3. **階段紀錄 → 歸檔至 `changelog.md`（或合併後的 log 檔）**：將本分支整體成果濃縮為一筆最新日期紀錄置頂追加。
4. **清理臨時設定**：移除 `GEMINI.md` 頂部指向本檔的分支提醒行，並 `git rm WORKTREE_HANDOFF.md` 後再合併回 `main`。

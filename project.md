# 鳳尾手作（Fengwei Handmade）— 專案技術與品牌手冊 (`project.md`)

> 本文件專責記錄**品牌核心紅線、Design Tokens、技術決策（ADR）與已知地雷**。  
> - 全站檔案樹與寫死結構規則請見 [`structure.md`](structure.md)  
> - 已拍板施工清單請見 [`todo.md`](todo.md) ｜ 遠期藍圖請見 [`long-term-path.md`](long-term-path.md) ｜ 施工紀錄請見 [`changelog.md`](changelog.md) ｜ 文件分工規範請見 [`GEMINI.md`](GEMINI.md)

---

## 1. 專案總覽

- **專案名稱**：鳳尾手作（Fengwei Handmade）官方形象網站
- **經營團隊**：使用者（工程與架構主導）× 母親「婉碧老師」（品牌主理人與創作者）
- **本機專案路徑**：`D:\vibecoding\Fengwei`
- **GitHub Repository**：`https://github.com/kenlin3002-source/fengwei-handmade`（`main` 分支，Public）
- **正式上線網址（GitHub Pages）**：`https://kenlin3002-source.github.io/fengwei-handmade/`
- **關聯專案**：`D:\vibecoding\HANDCLASS`（2026/12/14 臺北市立忠孝國中英語科增能研習之課前選樣 Web App，GAS + Google Sheets）。

---

## 2. 協作模式與開發規範

1. **技術溝通風格**：
   - 使用繁體中文（台灣），**技術討論不設限，可中英混用**。
   - 以 **Senior Engineer** 的標準溝通：直接討論架構權衡（Trade-offs）、底層原理、效能、A11y（無障礙）、Edge Cases 與可維護性。
2. **分工邊界**：
   - **使用者**：透過 VS Code（`npm run dev` + Source Control）微調文案、調整 `src/data/works.js` 單筆資料。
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
- **Design Tokens（`src/styles/tokens.css`）**：
  - 背景底色：`#FAF7F2`（暖米白亞麻）
  - 主文字色：`#3E362E`（深焙咖啡棕）
  - 主點綴色：`#73866E` / `#53654E`（莫蘭迪鼠尾草綠）
  - 次點綴色：`#C26D53` / `#A4543C`（暖陶土紅）
- **Logo 規範**：使用由原版吊牌手繪人像與手寫字去背優化之資產（`assets/brand/`），**禁止**以 AI 生成圖替換。

---

## 5. 系統架構原則

- 採用 **Astro 靜態優先架構**（共用 `BaseLayout.astro` 版型元件 ＋ ES Modules），本機透過 `npm run dev` 即時預覽，編譯後輸出 100% 純靜態檔案，同時相容 GitHub Pages（子路徑 `/fengwei-handmade`）與未來 Cloudflare Pages（根路徑 `/`）。
- 完整的全站目錄結構、各功能區寫死規則、資料 Schema 與圖片／健檢 SOP，統一維護於 [`structure.md`](structure.md)（不在此重複維護）。

---

## 6. Architecture Decision Records (ADR) 與已知地雷

### ADR-01：採用 Astro 靜態網站架構（2026-12-15 升級，取代原 Zero-Build）
- **背景**：網站即將擴充至 7～8 個功能分頁（選布工坊、當季產品、攝影集、職人誌、管理後台），且規劃未來遷移至 Cloudflare Pages。原 Zero-Build 純 HTML 在多頁階段會面臨 `<head>`、導覽列、頁尾與共用元件同步維護成本。
- **規範**：
  - 共用外框統一收斂於 `src/layouts/BaseLayout.astro`、`src/components/SiteHeader.astro` 與 `src/components/SiteFooter.astro`。
  - 所有靜態資源與站內連結一律透過 `src/utils/url.js` 的 `withBase()` 處理，確保在 `/`（本機／Cloudflare）與 `/fengwei-handmade/`（GitHub Pages）皆不破圖。
  - 原純靜態基準版本永久保留於 git tag `v1.0.0-static`。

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

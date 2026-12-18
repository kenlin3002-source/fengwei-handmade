# 鳳尾手作 Fengwei Handmade｜官方品牌形象網站

> 「因為喜歡而開始～ 因為開始而喜歡～」

以溫潤日系布作質感（暖米白亞麻 × 深焙咖啡棕 × 莫蘭迪鼠尾草綠 × 暖陶土紅）打造的長期品牌形象網站。採 **Astro 靜態優先架構**，編譯輸出 100% 純靜態檔案，透過 GitHub Actions 自動部署至 **GitHub Pages**（亦相容 **Cloudflare Pages**）。

- **正式官網**：https://kenlin3002-source.github.io/fengwei-handmade/
- **Instagram**：[@fengwei36](https://www.instagram.com/fengwei36/)
- **Pinkoi 設計館**：[pinkoi.com/store/joe68823](https://www.pinkoi.com/store/joe68823)

---

## 本機開發與預覽

```powershell
npm install       # 首次下載專案時安裝相依套件
npm run dev       # 啟動本機即時預覽伺服器（http://localhost:4321）
npm run build     # 編譯靜態網站至 dist/
```

---

## 日常維護：新增作品速查

1. 將新照片放入對應分類原圖資料夾 `photo/<bags|pouches|tissue|seasonal>/`（未整理或暫退圖放 `photo/inbox/`，檔名一律**全小寫、無空白與中文**）。
2. 執行增量壓縮腳本（自動轉正 EXIF、偵測同名衝突並輸出至 `public/assets/images/works/`）：
   ```powershell
   python scripts/optimize_assets.py
   ```
3. 在 `src/data/works.js` 新增作品物件（或併入既有系列卡的 `images` 陣列）。
4. 執行資料健檢與編譯驗證（GitHub Actions 亦會在 push / PR 自動執行）：
   ```powershell
   python scripts/validate_works.py
   npm run build
   ```

> 完整的資料夾結構、資料欄位 Schema、容量上限與圖片規範，請統一查閱 [`structure.md`](structure.md)。

---

## 專案文件導覽（4 常駐核心檔＋分支接力檔）

| 檔案 | 職責定位 |
|---|---|
| [`project.md`](project.md) | 品牌靈魂與技術憲法（品牌紅線、Design Tokens、ADR 與已知地雷） |
| [`structure.md`](structure.md) | 網站建築藍圖（唯一檔案樹、寫死結構規則、資料 Schema 與 SOP） |
| [`long-term-path.md`](long-term-path.md) | 遠期藍圖與方向討論區（未定案構想、商業標竿與長期架構演進） |
| [`log.md`](log.md) | 施工待辦與開發紀錄（上半部已拍板待辦完成畫線、下半部施工紀錄最新置頂） |
| [`GEMINI.md`](GEMINI.md) | 文件憲法與協作規則（含長期分支臨時接力檔 `HANDOFF.md` 讀寫與歸檔 SOP） |

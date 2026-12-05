# 鳳尾手作 Fengwei Handmade｜官方品牌形象網站

> 「因為喜歡而開始～ 因為開始而喜歡～」

以溫潤日系布作質感（米白亞麻 × 深棕 × 莫蘭迪暖綠 × 陶土紅）打造的長期品牌形象網站，採零框架、高結構化靜態架構，本機雙擊 `index.html` 即可預覽，也能一鍵透過 **GitHub Pages** 免費上線。

---

## 專案資料夾結構

```text
fengwei/
├── index.html                  # 主頁結構（SEO / OpenGraph / 響應式版面）
├── css/
│   ├── tokens.css              # 品牌色彩、字體、圓角與間距設計系統
│   ├── base.css                # 亞麻底紋、共用按鈕與捲動浮現動畫
│   └── sections.css            # 導覽列、Hero、理念、作品集、客製、研習與燈箱樣式
├── js/
│   ├── data/
│   │   ├── siteConfig.js       # 品牌名稱、IG / Pinkoi 連結與分類設定
│   │   └── works.js            # ⭐ 作品資料中心（新增作品改這裡即可）
│   ├── components/
│   │   ├── gallery.js          # 作品分類篩選與卡片渲染
│   │   ├── lightbox.js         # 大圖檢視燈箱（支援鍵盤左右切換）
│   │   └── navigation.js       # 黏性導覽列、手機選單與捲動動畫
│   └── main.js                 # 程式入口
├── assets/
│   ├── brand/                  # 優化去背後的透明 Logo、人像小圖示、Favicon
│   └── images/
│       ├── hero/               # 主視覺與品牌氛圍壓縮圖
│       └── works/              # 所有作品集網頁最佳化圖檔
├── scripts/
│   └── optimize_assets.py      # 圖片壓縮、EXIF 自動轉正與 Logo 去背腳本
└── photo/                      # 原始高畫質素材保留區（不推送至 GitHub）
```

---

## 日後維護：3 步驟新增作品

1. 把新拍好的作品照片放到 `photo/` 資料夾（建議用英文小寫檔名，例如 `new_tote.jpg`）。
2. 在本資料夾打開終端機執行：
   ```powershell
   python scripts/optimize_assets.py
   ```
   腳本會自動把新照片轉正壓縮至 `assets/images/works/`。
3. 打開 `js/data/works.js`，複製其中一筆物件改寫標題、分類、圖片路徑與介紹文字，存檔後推上 GitHub 就會自動更新！

---

## 發布至 GitHub Pages（免費上線）

1. 在 GitHub 建立一個新的公開儲存庫（例如命名為 `fengwei-handmade`）。
2. 將本資料夾內容推送至該儲存庫的 `main` 分支。
3. 進入儲存庫的 **Settings → Pages**：
   - **Source** 選擇 `Deploy from a branch`
   - **Branch** 選擇 `main` / `/ (root)`，按 **Save**
4. 約 1 分鐘後即可獲得專屬免費官網網址：
   `https://<您的GitHub帳號>.github.io/fengwei-handmade/`
   可直接放進 Instagram (`@fengwei36`) 個人簡介連結！

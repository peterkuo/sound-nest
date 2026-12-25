# sound-nest 接手紀錄

## 施工前查核與適用條件

- **查核日期**：2026-12-25
- **設計藍本**：`08-soundnest.md` 規格書與 `08-soundnest.html` 互動原型（已移除原型專用「← 總覽看板」連結）。
- **主要裝置**：全裝置工具（桌面 3×2 混音台／4 欄配方、平板 2×3、手機單欄大觸控推桿），無登入牆、零廣告。
- **適用規範**：`v001 · Beta`（`version.js` 固定 `v001`，頁首低調顯示 `v001 · Beta by TaiOne`）、R020（禁止無聲音訊防休眠，暫停 650ms 後 `suspend`）、R034（說明分段重點粗體）、R037（`?from=webApps` 優先走瀏覽器更新快取）、R042（純文字署名 + 問號底部公開清單連結，單檔亦保留）、R053（帶參數設定型 App → 主頁「分享配方」按鈕 + 問號內手動複製欄）。
- **Beta 暫緩項目**：其餘 16 語系混音台專屬 UI 與配方文案（目前以 `zh-TW`＋`en` 精雕為主、系統說明與 `directory-names.json` 已齊備 18 語系）、實機 iOS/Android 實體靜音鍵與鎖屏測試。

## 預覽編號與版號

- 首發版本：`v001`（頁首顯示 `v001 · Beta`）。
- 建置指令：`node tools/icons.mjs`、`node tools/prepare-preview.mjs`、`node --test tools/verify.mjs`、`node tools/preview.mjs`。

## 歷史版本

- 首發版無舊版，`history/index.json` 為 `[]`。
- `tools/history.mjs` 僅精準放行 R042 的 `https://peterkuo.github.io/webApps/` 原生連結，並隔離 `localStorage` 前綴 `archive:sound-nest:<ver>:`。

## 正式站瀏覽統計

- 使用 `taione` 的 GoatCounter（`https://taione.goatcounter.com/count`），限定 `https://peterkuo.github.io/sound-nest/`（含 `index.html`）頂層可見時送出一次。
- 固定路徑 `/sound-nest/`、固定標題 `sound-nest`，排除網址參數、Hash 混音配方、操作與輸入。

## GitHub 儲存庫、Pages 與清單狀態

- **儲存庫**：`https://github.com/peterkuo/sound-nest`（公開，分支 `main`，Pages 來源 `main` 根目錄，About 與 Homepage 已設定）
- **首發提交（交付版）**：`e01342482b4d9ec3465cd83c958bbfcd9ea3cadf`（`feat: release SoundNest v001 Beta`，18/18 單元測試 PASS）
- **GitHub Pages**：build `1501879324`（`built`）、deployment `8834084246`（`state: success`，actions run `51702833616`）
- **正式站網址**：`https://peterkuo.github.io/sound-nest/`
  - 註：2026-12-25 驗證當下本機 DNS（含 `8.8.8.8` 查詢）對 `peterkuo.github.io` 異常解析至 `202.39.62.156` 導致預設連線逾時；改以 GitHub Pages 官方邊緣 IP `185.199.108.153` 搭配完整 TLS/SNI 驗證：`https://peterkuo.github.io/sound-nest/`、`version.js`（`const RELEASE = 'v001';`）、`offline.html`、`history/index.json`（`[]`）、`sitemap.xml` 皆 HTTP 200，首頁確認含 `<title>SoundNest</title>`、`v001 · Beta`、`by TaiOne` 與 `https://peterkuo.github.io/webApps/`。
- **公開清單 `webApps`**：已收錄為第 55 款（分類 `music`，`data-version-file data-beta`，含 18 語系名稱與摘要、中英文 `about/` 展示頁、`sitemap.xml`），提交 `21c1699` + `release: v120`（`9a3d0ea455816206f1ea745f1d889c8120b223a5`），36/36 測試 PASS，GitHub Pages deployment `8834113944`（`state: success`）。經邊緣 IP `185.199.108.153` 驗證 `version.js` 為 `v120`、`id="total">55</output>`、含唯一一筆 `sound-nest` 連結。
- **主站 Sitemap 同步**：`sitemap-sync.mjs` 因本機 DNS 逾時回報 `pending`（`preflight-failed`）；待本機 DNS 恢復後，於乾淨 `webApps` `main` 重跑 `node tools/publish.mjs` 即可補同步（無須重發 `sound-nest`）。
- **Local 測試清單**：`catalog.local` 已登記 `"sound-nest": "白噪音混音台"`，`webApps.html` 既有快照含 `http://192.168.1.25:4417/sound-nest/`（`v001`）；本次 `catalog.mjs --refresh` 因 4417 服務逐一核對線上站遭遇本機 DNS 逾時而中止（快照仍停於 `2026-12-25T01:35:35.759Z`），待網路恢復後再執行 `node tools/catalog.mjs --refresh` 補刷 `url`／`live` 與 `webApps v120` 狀態。

## 檔案分工

- `index.html` / `style.css` / `app.js` / `locales.js`：核心介面、6 軌 WebAudio DSP 引擎、視覺化、Hash 配方分享、18 語系系統殼與 Beta 中英詞庫。
- `version.js` / `site.js` / `sw.js` / `download.js` / `versions.js` / `offline.html`：版號、R037 更新隔離與 GoatCounter 統計、離線快取、單檔下載、歷史版本。
- `tools/`：圖示產生、離線打包、預覽、驗證、歷史封存與發布工具。
- `sitemap.xml`：單頁子 Sitemap。

## 實機待測項目

- iPhone / iPad Safari（含實體靜音開關行為、鎖屏／切換 App、頂端安全區與動態島清晰度、加入主畫面獨立啟動）。
- Android Chrome（安裝圖示、直橫向、觸控推桿順滑度）。
- GoatCounter 後台實際入帳確認（程式已載入與發送邏輯已驗證）。

## 已知限制與下一步

- Beta 轉正前建議補齊其餘 16 語系混音台詞彙、依使用者實機試聽微調 6 軌音量平衡與雨滴密度，並視需求加入自訂配方命名收藏功能。

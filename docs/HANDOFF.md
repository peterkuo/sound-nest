# sound-nest 接手紀錄

## 施工前查核與適用條件

- **查核日期**：2026-12-25（R2 規範升級 `v002 · Beta`）
- **主要裝置**：全裝置工具（桌面 3×2 混音台／4 欄配方、平板 2×3、手機單欄大觸控推桿），無登入牆、零廣告。
- **適用規範**：`webapp-kit` `d6540e5`（四層 `KNOWLEDGE.md`、防禦性前端、`schemaVersion`、全域錯誤逃生出口、零 CDN、Design Tokens、44×44px 觸控、WCAG AA、`:focus-visible`、`prefers-reduced-motion`、1.8s 非擠動 Toast、快捷鍵 `Esc`/`?`/`Ctrl/⌘+S`、Open Graph、GitHub Actions CI）、`v002 · Beta`（保留 `Beta` 試作標記）、R020、R034、R037、R042、R053（主頁「分享配方」保留 + 「？」頂端新增「分享 SoundNest」乾淨網址）。
- **Beta 暫緩項目**：其餘 16 語系混音台專屬 UI 與配方文案（系統殼、`directory-names.json`、錯誤自救與分享按鈕已齊備 18 語系）、實機 iOS/Android 實體靜音鍵與鎖屏測試。

## R2（`v002 · Beta`）升級與 UI 打磨摘要

- **穩健性底線**：`localStorage` 持久化資料補 `schemaVersion: 1` 與向後相容遷移／損毀 JSON 安全降級；新增全域 `error` / `unhandledrejection` 逃生出口 `#errorBanner`（逐鍵清除偏好 + `history.go(0)` 重載，符合 `offline.html` 靜態掃描規定）；維持零 CDN 執行期依賴。
- **UI/UX 與系列一致性**：
  - 補齊 `--bg`、`--surface`、`--ink`、`--accent`、`--line`、`--radius`、`--tap-min: 44px`，`--text-muted` 提亮至 `#8FA3C9` 強化暗底玻璃卡片 WCAG AA 對比。
  - 全部主要互動控制項（語言選單、`?`、關閉、靜音、定時、工具按鈕、`switch-btn`、`sn-slider`、`#helpShareBtn`、下載／更新／連結）皆達 ≥ 44×44px，並補齊 slider `:focus-visible` 與按鈕按壓微縮回饋。
  - `#helpDialog` 頂端新增 R053 乾淨網址分享卡 `#helpShareBtn`（`navigator.share` → Clipboard → 手動複製欄，彈窗內使用獨立 `#helpShareStatus` 1.8s 淡出，避免被 Top Layer 遮蔽 `.toast`）；主頁 `#shareBtn` 同步升級 `navigator.share`＋1.8s Toast。
  - 新增 `Reset All` 非擠動 Toast「復原（Undo）」鍵；新增 `?` 快捷鍵開關說明與彈窗背景點擊關閉；補齊快捷鍵 `<kbd>` 提示與暗色捲軸。
  - 關閉粒子或啟用 `prefers-reduced-motion` 時停止背景粒子 `requestAnimationFrame` 以省電；手機 `390px` 頂部列改為左欄堆疊 `SoundNest` / `v002 · Beta by TaiOne`，右欄穩定對齊語言選單與 `?`。
  - 補齊 Open Graph 標籤（`og:type`、`og:title`、`og:description`、`og:url`、`og:image`）。
- **CI 與工具**：新增 `tools/smoke.mjs` 與 `.github/workflows/verify.yml`（Node 24、`tools/verify.mjs`、Playwright 桌機＋手機煙霧測試、發布後 Pages 健康檢查）。
- **公開清單提醒**：本輪未更動 `webApps` 公開清單（交由協調者統一批次同步）；`webApps` 既有的 `sound-nest` 連結仍透過 `data-version-file` 自動讀取最新 `version.js`。

## 版號與歷史版本

- 目前版本：`v002`（頁首顯示 `v002 · Beta by TaiOne`）。
- 已封存舊版：`history/v001.html`（自 commit `72c02502315bfabcb9af4dbe32617e4b3358a210` 封存並登記 `history/index.json`，具 CSP 與 `archive:sound-nest:v001:` 隔離）。
- 建置與測試指令：
  ```sh
  node tools/icons.mjs
  node tools/prepare-preview.mjs
  node --test tools/verify.mjs
  node tools/preview.mjs
  ```

## 已測項目與結果

- **靜態與單元測試**：`node --test tools/verify.mjs` → **19/19 PASS**（含 R2 Tokens / OG / `schemaVersion` / `navigator.share` / 錯誤逃生出口 / 18 語系 / 離線單檔 / 歷史封存 / 無重複 ID / 預覽白名單）。
- **無頭 Edge CDP 煙霧測試**（臨時腳本測完已刪除）：**34/34 PASS** — 涵蓋桌面 `1280×800` 與手機 `390×844` 無水平溢位、`0 console.error / pageerror / failed requests`、主控按鈕與開關滑桿 ≥ 44px、Open Graph、reduced-motion、`?` / `Esc`、`zh-TW` 切換、雙分享鍵與 `AbortError` 靜音處理、`Reset All` + `Undo`、`localStorage` 重整還原、損毀 JSON 安全降級、`#errorBanner` 顯示與關閉、`offline.html` `file://` 與 `history/v001.html` 隔離開啟。
- **實機待測**：iPhone / iPad Safari（實體靜音鍵、鎖屏／切換 App、動態島安全區、加入主畫面獨立啟動）、Android Chrome（安裝與滑桿手感）、GoatCounter 後台入帳確認。

## GitHub 儲存庫、Pages 與發布狀態

- **儲存庫**：`https://github.com/peterkuo/sound-nest`（公開，`main` 分支，Pages 來源 `main` 根目錄）
- **正式網址**：`https://peterkuo.github.io/sound-nest/`
- **版本狀態**：`v001` 首發提交 `e013424`、交接 `72c0250`；本輪 `v002 · Beta` 將接續提交並推送至 `origin/main`（實際 SHA 以 `git log -1` 為準）。
- **既有待補網路項**：先前記錄本機 DNS 解析異常導致 `sitemap-sync` 與 `catalog.mjs --refresh` 待網路恢復後重跑（本輪未觸碰 `webApps`）。

## 檔案分工

- `index.html` / `style.css` / `app.js` / `locales.js`：核心介面、Design Tokens、6 軌 WebAudio DSP 引擎、視覺化、Hash 配方分享、錯誤逃生出口、18 語系系統殼與 Beta 中英詞庫。
- `version.js` / `site.js` / `sw.js` / `download.js` / `versions.js` / `offline.html` / `history/`：版號、R037 更新隔離與 GoatCounter 統計、離線快取、單檔下載、歷史封存。
- `tools/` / `.github/workflows/verify.yml`：圖示、離線打包、預覽、驗證、煙霧測試、封存、發布與 GitHub Actions CI。
- `docs/KNOWLEDGE.md` / `docs/HANDOFF.md` / `docs/RIGHTS.md`：四層專案知識庫、交接紀錄與授權清單。

## 已知限制與下一步

- Beta 轉正前建議補齊其餘 16 語系混音台詞彙、依實機試聽微調 6 軌音量平衡與雨滴密度，並視需求加入自訂配方命名收藏功能。
- GitHub Actions 首次執行 `verify.yml` 可於推送後至 Actions 分頁確認綠燈。

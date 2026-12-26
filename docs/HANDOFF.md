# sound-nest 接手紀錄

## 施工前查核與適用條件

- **查核日期**：2026-12-26（`v004` 評審團 Top 3 與關鍵 Bug 修繕）
- **主要裝置**：全裝置工具（桌面 3×2 混音台／4 欄配方、平板 2×3、手機單欄大觸控推桿），無登入牆、零廣告。
- **適用規範**：`webapp-kit`（R020、R034、R037、R042、R053、R098 Top Layer Toast、R099 破壞性操作 Undo／防誤觸、R100 手機首屏與 44px 熱區）。已於 `v003` 正式自 Beta 畢業並加入回饋連結，本輪推進至 `v004`。
- **待補項目**：其餘 16 語系混音台專屬 UI 與配方文案（系統殼、`directory-names.json`、錯誤自救與分享按鈕已齊備 18 語系）、實機 iOS/Android 實體靜音鍵與鎖屏測試。

## `v004`（2026-12-26）評審團 `docs/REVIEW.md` Top 3 與關鍵 Bug 修繕摘要

- **統一符號語言與省電降噪（Top 1）**：
  - 將 `PRESETS`、`#activeSceneTitle`、`#timerCountdown`、`locales.js` 按鈕與提示中的 Emoji（`🎧🌧️🌙☕⏱✨🔗🎲`）全數改為與 6 軌一致的單色線條 SVG 與純淨文字。
  - 移除 `#engineBadge` 工程師技術標籤；`.visualizer-wrap` 高度由 `156px`/`124px` 收斂至 `78px`/`68px` 改善手機首屏露出（R100）。
  - `initWaveVisualizer()` 改為播放中且未啟用減少動態／未切背景分頁時才排程 `requestAnimationFrame`，暫停或減少動態時改繪靜止水平呼吸細線，徹底停止 60fps 空轉耗電；`initBackgroundParticles()` 同步加入 `visibilitychange` 暫停。
- **修復微互動狀態不一致與防誤觸（Top 2 + R098/R099/R100）**：
  - `#clearBtn`（Reset All）歸零時同步呼叫 `togglePlay(false)` 停止呼吸燈並休眠 AudioContext，按 Undo 時若原先播放中則同步恢復播放。
  - 拖曳任一軌推桿至 `> 0` 且目前暫停時，比照軌道開關自動啟動播放。
  - `#clearBtn` 加入 `.ghost-btn-danger` 視覺降階與間距區隔防誤觸（R099）；`.toast-action` 觸控高度拉齊至 `44px`（R100）；`#toast` 升級 `popover="manual"` Top Layer 顯示（R098）。
  - `shareUrlWithFallback()` 改為僅在實際落入手動複製降級分支時才顯示 `#shareFallback`，避免複製成功後殘留連結框在「？」彈窗內。
- **拉長與去縫化 6 軌合成緩衝區（Top 3）＋版號對齊**：
  - 白／粉／棕噪緩衝區拉長至質數秒數（`11s`、`13s`）並於接縫處執行餘弦交叉淡化；棕噪音加 DC-blocker 與 20Hz High-pass 濾波消除低頻接縫噗聲；雨滴層改由 `11s`＋`17s` 雙質數循環緩衝區疊加（總週期 187 秒），消滅 5 秒重複感。
  - 升版至 `v004`，同步修正 `index.html` 靜態預設版號並重建 `offline.html`。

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

- 目前版本：`v004`（頁首顯示 `v004 by TaiOne`）。
- 已封存舊版：`history/v001.html`（自 commit `72c02502315bfabcb9af4dbe32617e4b3358a210` 封存並登記 `history/index.json`，具 CSP 與 `archive:sound-nest:v001:` 隔離）。
- 建置與測試指令：
  ```sh
  node tools/icons.mjs
  node tools/prepare-preview.mjs
  node --test tools/verify.mjs
  node tools/preview.mjs
  ```

## 已測項目與結果

- **`v004` 驗證（2026-12-26）**：
  - `node tools/offline.mjs` 重建離線單檔通過。
  - `node --test tools/verify.mjs` → **19/19 PASS**。
  - `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs sound-nest` → **PASS (0 error, 0 warn)**。
  - `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs sound-nest` → **PASS (5/5 gates)**。
- **歷史紀錄（`v002`）**：無頭 Edge CDP 煙霧測試 34/34 PASS。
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

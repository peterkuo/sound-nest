# sound-nest 專案知識庫

> 最後壓縮日期：2026-12-25（R2 規範升級與 `v002 · Beta` 整理）
> 本檔為 `sound-nest` 專案專屬知識（純標準 Markdown、隨專案 Git 保存，換任何 AI 皆可無痛接手；壓縮後建議 ≤ 150 行，不抄錄全域共通規範）。完整規則見 `../webapp-kit/docs/KNOWLEDGE.md`。

## ⚠️ 待裁決衝突／待確認是否過時

- （目前無；備註：`v001 · Beta` 期間混音台專屬 UI 與配方文案仍以 `zh-TW`＋`en` 精雕、其餘 16 語系暫由英文備援，待轉正版時再決策補齊。）

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

> 僅在使用者明確拍板後才可增修或廢止；壓縮時不得自動刪除或改寫。任何 AI 接手前必先完整閱讀此區。

### 專案願景與「為什麼要做」
- 打造零外部音檔、零 CDN、零廣告、100% 離線即時合成的 6 軌 WebAudio 白噪音混音台，提供專注、台北雨夜自習室與溫柔睡眠漸弱定時體驗。

### 🏛️ 不可動憲法原則
- 零外部音檔、零 CDN 執行期依賴、零廣告、100% 離線可合成運作（含單檔 `offline.html`）。
- 嚴禁使用無聲音訊防休眠（R020）：暫停時平滑淡出並於 650ms 後呼叫 `ctx.suspend()` 釋放運算資源。
- 瀏覽器 Autoplay 防呆：僅於使用者主動操作後建立或喚醒 `AudioContext`。
- Beta 期間保留 `· Beta` 標記與不可點擊純文字 `by TaiOne`（R042），未經確認不得擅自轉正。

### 🗣️ 真人關鍵原話摘錄（原汁原味保留，公開專案不含個資）
- `2026-12-25`（R2 委任授權）：全面升級最新 `webapp-kit` 規範（`d6540e5`）、依專業打磨 UI/互動、自動封存舊版、自動 `git commit` 與 `git push` 並收尾；不修改 `webApps` 公開清單，維持既有 `Beta` 標記。

## 💡 第二層：給人看的技術真相與決策依據（消滅 AI 黑盒）

- `2026-12-25`｜`history.mjs` 封存與 `offline.html` 靜態掃描限制｜封存器只允許 `localStorage.getItem/setItem/removeItem(` 三種呼叫，且禁止 `fetch(`、`location.reload`、非 R042 `href=`/`src=`；因此錯誤自救重載改用 `history.go(0)`、重設設定逐鍵 `removeItem`，連註解都不能寫裸 `localStorage` 字樣｜未來若需更多儲存鍵須同步加入重設清單。
- `2026-12-25`｜`<dialog>` Top Layer 遮蔽 Toast｜原生 `showModal()` 彈窗位於瀏覽器 Top Layer，高於頁面任何 `z-index` 的固定 `.toast`；因此在說明彈窗頂端按「分享 SoundNest」改用彈窗內不擠動版面的 `#helpShareStatus`（1.8 秒自動淡出），主頁動作才走 `.toast`｜避免使用者按分享卻看不到提示。
- `2026-12-25`｜雙分享入口分工（R053）｜`sound-nest` 屬於「帶參數設定型 App」（支援短 Hash `#b74-r52-d18-m65`），故保留主頁混音台標題列「分享配方」，並在「？」說明頁頂端加設乾淨正式網址的「分享 SoundNest」；兩者皆優先呼叫 `navigator.share`（取消 `AbortError` 靜音），不支援時降級複製＋1.8s 提示，最後才展開手動複製欄。
- `2026-12-25`｜16 語系混音文案備援｜系統框架、說明、錯誤自救與分享按鈕（含 `tools/directory-names.json`）皆已齊備 18 語系；混音台專屬 UI 與場景配方 Beta 版僅精雕 `zh-TW`＋`en`，其餘暫用英文備援避免低質機翻｜轉正前補齊。
- `2026-12-25`｜行動端與鎖屏限制｜iOS 實體靜音鍵或系統省電策略可能阻斷/暫停 WebAudio，已在「？」內明確提醒，無軟體繞過方案。

## ⭐ 第三層：核心決策與踩坑解法（按重要度排序）

### 關鍵決策（為何這樣做）
- `2026-12-25`｜`v002 · Beta` 穩健性與一致化升級｜導入共用 Design Tokens（`--bg`/`--surface`/`--ink`/`--accent`/`--line`/`--radius`/`--tap-min: 44px`）、全面 44×44px 觸控目標、`:focus-visible`、`prefers-reduced-motion` 全域降動態、`schemaVersion: 1` 安全遷移、全域錯誤逃生出口 `#errorBanner`、Reset All 非擠動 Toast 復原鍵、Open Graph 標籤與 `.github/workflows/verify.yml` CI。
- `2026-12-25`｜R042 單檔外連放行｜`tools/history.mjs` 與 `tools/verify.mjs` 精準放行唯一安全原生連結 `<a id="moreAppsLink" href="https://peterkuo.github.io/webApps/" ...>`。
- `2026-12-25`｜版號與歷史封存｜`version.js` 嚴格 `const RELEASE = 'v002';`，頁首顯示 `v002 · Beta` + 純文字 `by TaiOne`；發布前以 `tools/history.mjs` 從已發布 commit `72c0250` 封存 `history/v001.html`。
- `2026-12-25`｜電池省電與背景動畫｜關閉漂浮粒子或啟用減少動態時停止背景 Canvas 的 `requestAnimationFrame` 迴圈，切換開啟才恢復。

### 踩坑與解法（防重踩）
- `2026-12-25`｜Range slider 44px 觸控與視覺軌道衝突｜若直接把 `<input type="range">` 設高 44px 並對本體上漸層，整條軌道會變粗；改為 `height: 44px; background: transparent;` 搭配 CSS 變數 `--track-fill`/`--track-color` 畫在 `::-webkit-slider-runnable-track` 與 `::-moz-range-track`，兼顧 8px 精緻軌道與 44px 好拖曳熱區，並補上 `:focus-visible`。
- `2026-12-25`｜Switch 按鈕僅 26px 高｜改為 `48×44px` 透明按鈕本體，用 `::before` 畫 46×26px 膠囊軌道、`::after` 畫圓點，無負 margin 外溢即可達標 44px 觸控。
- `2026-12-25`｜`verify.mjs` 舊版寫死 `v001 · Beta`｜升版時改為正則 `v\d{3,} · Beta` 並維持 `by TaiOne` 非連結檢查，避免後續每次升版重複破測試。
- `2026-12-25`｜`tools/verify.mjs` 須於專案根目錄執行｜內含相對路徑 `readFileSync('index.html')`，執行測試前須先 `cd` 至 `sound-nest`。

## 📥 第四層：近期討論收件區（待壓縮）

（目前無）

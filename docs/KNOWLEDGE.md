# sound-nest 專案知識庫

> 最後壓縮日期：2026-12-25（首發建檔）
> 本檔只記錄 `sound-nest` 專案專屬的關鍵原則、決策與踩坑（壓縮後建議 ≤ 120 行）。完整規則見 `../webapp-kit/docs/KNOWLEDGE.md`。

## ⚠️ 待裁決衝突／待確認是否過時

（目前無）

## 🏛️ 第一層：憲法原則（不可動底線）

- 零外部音檔、零 CDN、零廣告、100% 離線可合成運作。
- 嚴禁使用無聲音訊防休眠（R020）：暫停後 650ms 須 `ctx.suspend()` 釋放運算資源。
- 瀏覽器 Autoplay 防呆：僅於使用者主動操作後建立或喚醒 `AudioContext`。

## ⭐ 第二層：核心重點與現行決策（按重要度排序）

### 關鍵決策（為何這樣做）
- `2026-12-25`｜`v001 · Beta` 語言策略｜系統說明與 `tools/directory-names.json` 完整提供 18 語系；混音台專屬 UI 與場景配方 Beta 版優先精雕 `zh-TW`＋`en`，其餘 16 語系以英文備援｜避免倉促機翻影響品質，轉正時補齊。
- `2026-12-25`｜分享按鈕配置（R053）｜屬「帶參數設定型 App」，主頁標題列放「分享配方」按鈕，編碼成極短 Hash（如 `#b74-r52-d18-m65`），不覆寫本機預設配方，也不送進 GoatCounter。
- `2026-12-25`｜R042 單檔外連放行｜`tools/history.mjs` 與 `tools/verify.mjs` 精準放行唯一安全原生連結 `<a id="moreAppsLink" href="https://peterkuo.github.io/webApps/" ...>`，符合 R042 且不削弱其餘外連封鎖。
- `2026-12-25`｜版號格式｜`version.js` 維持嚴格 `const RELEASE = 'v001';`，頁首顯示 `v001 · Beta` + 不可點擊純文字 `by TaiOne`。

### 踩坑與解法（防重踩）
- `2026-12-25`｜`history.mjs` 封存限制｜`fixedHTML()` 會掃描並阻擋 `fetch(`、`href=`、`src=`、`sessionStorage` 等字樣與非 `getItem/setItem/removeItem` 的 `localStorage` 呼叫，因此 `app.js` 嚴格只用標準 `localStorage` 三方法且不放外連字串。

## 📥 第三層：近期討論收件區（待壓縮）

（目前無）

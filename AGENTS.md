# sound-nest 專案規則

此為獨立的 GitHub Pages Web App。先讀相鄰的 `../webapp-kit/AGENTS.md` 及其共用章節。無法存取時，讀 [完整規則快照](docs/WEBAPP-RULES.md)。本專案的具體例外優先。用繁體中文（台灣）溝通。

- 每次施工先依共用開工流程檢查規範更新。已登記時從共用庫執行 `node tools/audit.mjs changes sound-nest`，核對收件匣和適用範圍。無可靠基準時重讀完整原文。再按固定順序查本專案的 `README.md`、`docs/HANDOFF.md`、`docs/KNOWLEDGE.md`、`docs/RIGHTS.md` 和 Git 工作區；預設嚴格隔離不讀其他專案。保留既有修改。
- 只有本產品負責窗口可依授權改本產品。直接討論、指定文件化、疑慮、取捨與回顧依共用庫的私人工作紀錄規範辦理。跨案問題回報，不代改其他 App。
- 版號用小寫 `v` 加至少三位十進位整數（`version.js` 目前為 `const RELEASE = 'v002';`）。維持使用者授權之試作版標記，頁首顯示 `v002 · Beta`（緊接不可點擊的純文字 `by TaiOne`）。
- 瀏覽器及公開清單（`?from=webApps`，R037）開啟工具自動查版；主畫面／獨立安裝圖示啟動則只在「？」按「檢查更新並安裝」才更新，且播放中（`isPlaying === true`）不自動重載。下載版 `offline.html` 固定版本。
- 公開收錄的 `tools/directory-names.json` 已填妥 18 語系當地名稱；README 含公開目錄連結 `https://peterkuo.github.io/webApps/`。

## 本專案特有需求與例外

- **產品定位**：SoundNest（白噪音混音台）— 零外部音檔、零 CDN、純 WebAudio DSP 6 軌即時合成混音台，主打專注、雨夜自習與睡眠漸弱定時。
- **裝置策略**：一般全裝置工具（桌面 3×2 混音台、平板 2×3、手機單欄大觸控推桿），無登入牆、零廣告。
- **無聲音訊防休眠規範（R020）**：嚴禁使用無聲音訊防休眠。暫停時平緩淡出並於 650ms 後呼叫 `ctx.suspend()` 釋放運算資源。
- **Beta 試作期語言例外**：`tools/directory-names.json` 與系統說明框架支援完整 18 語系；混音台專屬 UI 與場景文案於 `v001 · Beta` 優先精雕 `zh-TW`（台灣繁體）與 `en`（英文），其餘 16 語系暫時沿用英文混音文案作為備援，待轉正版時補齊。
- **分享按鈕配置（R053）**：屬於「帶參數設定型 App」（支援短 Hash `#b38-r78-w30-h20` 分享自訂配方），因此在主頁混音台標題列保留低調「分享配方」按鈕，並於「？」說明頁頂端加設乾淨網址的「分享 SoundNest」按鈕與手動複製欄；兩者皆優先呼叫 `navigator.share`，不支援時降級複製並顯示 1.8s 非擠動提示。
- **瀏覽器儲存隔離**：僅使用 `localStorage.getItem/setItem/removeItem`（鍵名前綴 `sound-nest.`），以便 `tools/history.mjs` 自動封存隔離歷史版本。
- **R042 單檔外連放行**：`offline.html` 與歷史單檔僅放行唯一的使用者主動外連 `<a id="moreAppsLink" href="https://peterkuo.github.io/webApps/" ...>`，其餘任何外部資源或統計請求一律禁止。

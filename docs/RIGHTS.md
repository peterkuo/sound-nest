# sound-nest 素材與授權

起始程式、通用翻譯與工具來自本機 webapp-kit，包含既有 MIT 授權的共用部分，保留原聲明。TaiOne 僅作個人筆名，商標已查核過，不再重複查核。

| 內容與來源 | 權利人與授權 | 修改與散布條件 | 聲明位置及查核日期 |
| --- | --- | --- | --- |
| WebAudio 6 軌合成引擎、Canvas 粒子與聲波、版面樣式與互動邏輯（自製） | TaiOne · MIT License | 可依 MIT 自由使用、修改與再散布 | `LICENSE`、`app.js`、`style.css`（2026-12-25） |
| 應用程式圖示 `icons/app-180.png`、`192.png`、`512.png`（`tools/icons.mjs` 純數學繪製） | TaiOne · MIT License | 原創點陣圖，無外部素材 | `tools/icons.mjs`（2026-12-25） |
| 內嵌 SVG 音軌圖示與 UI 圖示（自製精簡幾何線條） | TaiOne · MIT License | 原創 SVG，無第三方圖示庫 | `app.js`、`index.html`（2026-12-25） |
| 字型 | 系統預設無襯線字型（`system-ui` 等） | 不載入外部字型檔 | `style.css`（2026-12-25） |
| 音效 | 零外部音檔，全部瀏覽器端即時 DSP 合成 | 無版權音檔引用 | `app.js`（2026-12-25） |
| 通用 18 語系系統說明／更新／下載／離線打包框架 | TaiOne（`webapp-kit`）· MIT License | 保留原聲明 | `locales.js`、`sw.js`、`download.js`、`versions.js`（2026-12-25） |

## 歷史版本

每次封存核對原版 LICENSE、第三方素材與再散布條件，保留原始署名及完整授權。封存自乾淨的單檔，為隔離偏好、限制連線與下載加入必要程式，未新增外部服務。歷史檔不載入統計，排除重大風險版時也要撤下檔案。

## 瀏覽統計（2026-12-25）

正式站以 [GoatCounter 計數端點](https://www.goatcounter.com/help/pixel) 統計連線瀏覽。未散布第三方統計程式。固定路徑 `/sound-nest/` 與標題 `sound-nest`，排除網址參數、Hash 混音配方、操作與輸入。服務會處理 IP 與瀏覽器資訊以辨識工作階段。見[隱私說明](https://www.goatcounter.com/help/privacy)和[使用條款](https://www.goatcounter.com/help/terms)。公開說明見 README，下載版不啟用。

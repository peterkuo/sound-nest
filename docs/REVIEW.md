# 產品評審團審查意見：`sound-nest`

> 修繕進度：已於 v004 完成 Top 3 與關鍵 Bug 修繕
> 審閱日期：2026-12-26｜審閱模式：多觀點產品評審團（唯讀審閱，未修改任何程式碼）
> 綜合評分：**76 / 100**（🟡 75-89 堪用待打磨）｜美學 75 · 介面合理性 80 · 極簡 76 · 傳播 78 · 護城河 66
> 一句總評：音訊工程底子與防禦性設計非常扎實，但廉價 Emoji 預設圖示、暫停時空轉 60fps 的大波形與「Reset 歸零卻不停止播放」露出了未經挑剔打磨的破綻。

---

## 1. 一句總評與五維短評

**總評（76／100｜🟡 75-89 堪用待打磨）**：工程體質扎實、音訊平滑防爆音與離線體驗完整，但被「廉價 Emoji 混搭精緻 SVG、暫停時波形動畫空轉耗電、Reset 歸零卻不停止播放」等細節拖累了最後一哩的精品感。

| 審查維度 | 分數 | 一句短評 |
| :--- | :---: | :--- |
| 🎨 美學與視覺氣質 | **75** | 6 軌單色線條 SVG 與等寬數字很克制，但 `#presetsGrid` 與 `#activeSceneTitle` 的 Emoji＋156px 大波形舞台顯得雜亂廉價。 |
| 🖐️ 互動與介面合理性 | **80** | 44×44px 熱區與 Undo Toast 到位，但 `#clearBtn` 歸零不停播、推桿拖曳與開關行為不一致、`waveCanvas` 暫停仍 60fps 空轉。 |
| ✂️ 80/20 極簡與直覺 | **76** | 主動線清楚，但 `#engineBadge` 工程師炫技標籤、過高的波形區與「僅 2 語系完整翻譯卻掛 18 語系選單」增加了認知負擔。 |
| 🚀 病毒傳播與分享力 | **78** | R053 雙分享（Hash 配方 `#b38-r78-w30-h20`＋「？」乾淨網址）規格正確，但缺乏「情境命名」與視覺卡片感，分享動機偏工具性。 |
| 🛡️ 差異化與護城河 | **66** | 「零音檔純合成＋單檔離線」是工程賣點非體感優勢；5 秒循環緩衝區易聽出重複規律，且白噪音混音器屬高度紅海市場。 |

---

## 2. 七問直擊

### 賣點是什麼？
- **表面賣點**：免下載 MP3、零廣告、100% 離線的 6 軌 WebAudio 即時合成白噪音混音台，主打專注、台北雨夜自習室與溫柔睡眠漸弱定時。
- **真實受眾與情境**：最受益的是「需要在無網／公司內網／飛航模式下快速開個背景音專注」的工程師、學生，或想把單檔 `SoundNest.html` 存進電腦／iPad 當隨身自習室的人。
- **誠實診斷（賣點錯位）**：README 與 `#engineBadge` 把「Zero-file procedural WebAudio DSP」當成頭號賣點，但對聽眾而言，「無外部音檔」是開發者的技術潔癖，**耳朵只在乎好不好聽、像不像真的雨聲**。現有 `app.js` 的白噪音濾波＋隨機水滴只有 4～5 秒循環緩衝區，長期使用時其實比真實錄音更容易出現聽覺疲勞與人工感；真正能打中人的差異化反而是「台北雨夜氛圍＋一鍵離線隨身攜帶＋免註冊網址帶參數配方」。

### 操作方式與介面配置合理、最佳化了嗎？
1. **首屏優先序倒置（手機尤甚）**：`index.html` 把 `.visualizer-wrap`（桌機 `156px`、手機 `124px`）放在最上方，接著才是 `#playBtn`、預設、與 6 軌推桿。在 390×844 手機螢幕上，使用者得先滑過巨型裝飾波形，往下捲動調整第 5、6 軌（`Warm Hum`、`Deep Drone`）後，想按暫停或調大聲還得一路捲回最上面。
2. **「全部重設」不停止播放的邏輯斷層**：點擊 `#clearBtn`（Reset All）會把 6 軌歸零，但 **未呼叫 `togglePlay(false)`**，導致畫面繼續亮著琥珀色呼吸燈環與 `Playing` 狀態，卻輸出 0dB 靜音，直到使用者困惑為何沒聲音才發現自己還在播放「無聲」。
3. **軌道開關與推桿的行為不一致**：點擊 `.switch-btn` 開啟軌道時，若當下暫停會貼心自動開播（`if (st.on && !state.isPlaying) togglePlay(true)`）；但直接拖曳 `[data-slider]` 從 `0` 拉高到 `60` 時，軌道卡片亮起來了，**卻不會自動播放**，讓使用者誤以為壞了或沒聲音。
4. **危險鍵緊貼高頻分享鍵**：`.section-actions` 把 `#shareBtn`（分享配方）、`#randomBtn`（隨機）、`#clearBtn`（全部重設）用完全長相一樣的 `.ghost-btn` 並排在一起，中間零留白或降階區隔；手機版折行後直接壓在第一軌正上方，極易誤觸（雖有 4.5 秒 Undo Toast，但 `.toast-action` 按鈕高度僅 `32px`，未達 44px 拇指舒適標準）。
5. **效能與省電漏洞**：`initBackgroundParticles()` 會在關閉粒子或 `prefers-reduced-motion` 時停止 `requestAnimationFrame`；但 `initWaveVisualizer()`（`app.js` 第 1317 行）**永遠以 60fps 無條件重繪 3 層漸層波形**——即使處於暫停狀態、甚至使用者已開啟系統「減少動態效果」都照樣空轉耗電。
6. **分享降級副作用**：`shareUrlWithFallback()` 一開始就先執行 `dom.shareFallback.hidden = false`，即使透過 `navigator.clipboard` 成功複製而未打開彈窗，該「複製連結欄位」仍會默默遺留在 `#helpDialog` 內，導致使用者下次打開「？」時看到一組不明所以的連結框。

### KISS 了嗎？最簡了嗎？
- **不該出現在主畫面的工程師腔與資訊冗餘**：
  - `#engineBadge`（`WebAudio DSP · 6 Live Tracks`）浮在波形右上角，是純粹對開發者喊話的技術術語，一般人根本不知道何謂 DSP。
  - `#activeSceneSub`（`Press Play for a smooth, gentle fade-in`）與頁尾 `#footerLine1`（`100% Offline · Zero Audio Files`）重複說明同一件事，佔用視覺版面。
- **過度展示的動態背景**：40 顆漂浮粒子（`#bgCanvas`）＋ 2 顆 560～620px 高斯模糊光球（`.ambient-orb`）＋ 156px 即時頻譜波形，把一個原本應該「安靜隱形退到背景」的專注工具，做成了存在感過強的視覺秀。
- **語系選單與實際覆蓋落差**：右上角 `#language` 給了 18 國語言選項，但實際上除 `en` 與 `zh-TW` 外，其餘 16 語系的主畫面（預設名稱、6 軌名稱、狀態列）全數退回英文，只翻了「？」彈窗，容易造成他語系使用者的期待落空。

### 有達到預期的目標嗎？
- **核心引擎與規範目標大致達成**：平滑淡入淡出（`setTargetAtTime`）、總線壓縮器防爆音、暫停 650ms 後 `ctx.suspend()`（嚴守 R020 禁無聲音訊保活）、`schemaVersion: 1` 損毀安全降級、`#errorBanner` 逃生出口、R053 雙分享與單檔離線皆完整落地。
- **明確的文件／版本／憲法落差**：
  - **版號與 `· Beta` 標記打架**：`version.js` 已推進到 `v003`，但 `index.html` 靜態預設仍寫 `v002`，且 `README.md`、`AGENTS.md`、`docs/HANDOFF.md`、`docs/KNOWLEDGE.md` 全數寫著 `v002 · Beta` 並將「保留 `· Beta` 標記」列為不可動憲法；然而 `app.js` 第 552 行僅寫 `const VERSION_DISPLAY = RELEASE;`，把 `· Beta` 悄悄拿掉了（顯示為 `v003`）。
  - **音質自然度的先天限制**：`README.md` 宣稱模擬「Midnight Rain」與自然風聲，但 `app.js` 僅用 `4s` 白噪音與 `5s` 隨機脈衝水滴循環，連續聽 15 秒就能抓出「每 5 秒重複一次」的雨滴節拍，離真正耐聽的長時段自習背景音仍有差距。

### 有更好的做法嗎？
1. **視覺降噪＋統一極簡線條語彙**：拿掉 `PRESETS` 與 `#activeSceneTitle` 的 4 顆 Emoji（`🎧🌧️🌙☕`）與倒數內的 `⏱`，改用與下方 6 軌同系列的單色線條 SVG；將 156px 波形舞台收斂成控制列內一條優雅的低對比呼吸細線（節省約 100px 高度，手機首屏立刻多露出一半混音器），且**暫停即停止 RAF 重繪**。
2. **用「雙質數長度交錯循環＋高通去直流」消滅 5 秒重複感**：雨滴層拆成兩條不同質數秒數（如 `11s` 與 `17s`）微錯位疊加，布朗噪音在 20Hz 加一道高通濾波消除隨機漫步造成的循環接縫低頻噗聲（thump），不用加音檔也能讓合成自然度翻倍。
3. **手機版單手拇指友善**：當捲動超過 `.hero-card` 時，底部浮出一條極簡 56px 膠囊迷你播放列（播放／暫停＋目前音量＋定時倒數），解決長頁來回捲動痛點。

---

## 3. 六大評審犀利點評

- 🎨 **美學與視覺總監**：6 軌卡片的幾何線條 SVG 其實很有質感，結果被上面 4 顆系統 Emoji（`🎧🌧️🌙☕`）一口氣拉低成免費模板；再加上雙光球＋粒子＋三層彩色大波浪，深夜看著螢幕反而比聲音還吵。
- 🖐️ **互動與介面合理性審查員**：`Reset All` 把聲音全歸零卻不停止播放、拉動未開啟軌道的推桿卻不像按開關一樣自動開播——這兩個微小的狀態不一致，足以讓第一次用的人懷疑是不是手機沒聲音。
- ✂️ **80/20 減法極簡師**：把 `#engineBadge`（`WebAudio DSP · 6 Live Tracks`）和頁尾冗餘的「Zero Audio Files」拿掉，沒有一個聽白噪音的人在乎這件事；把 `Reset All` 移離分享與隨機鈕旁，別讓毀滅性動作穿著跟分享一樣的衣服。
- 🚀 **病毒傳播與分享顧問**：短 Hash 配方（`#b38-r78-w30-h20`）是極聰明的零後端設計，但收到連結的人只看到「自訂配方」跟幾個數字；若能讓分享連結附帶一個精選場景情緒標籤，甚至在開啟時呈現「有人送你一帖雨夜配方」的一鍵收聽感，傳播率會好得多。
- 😈 **魔鬼代言人**：iOS 買 iPhone 的人控制中心下拉就有免費的官方「背景音（雨聲、暗噪音）」，桌面瀏覽器打開 YouTube／Spotify 也有無數真實錄音；如果 SoundNest 的合成音色還停留在 5 秒重複循環，使用者憑什麼留著這個書籤？
- 🎯 **領域／目標族群專家**：136.1 Hz 頌缽泛音與 `Taipei Rainy Study` 的配方比例調得很有巧思，15 秒睡眠漸弱定時與 `ctx.suspend()` 不耗電也是真正懂夜間使用者痛點的設計，唯獨雨聲水滴太規律重複容易讓淺眠者出戲。

> **⚡ 評審觀點衝突點**：
> **美學總監＋極簡師**強烈主張砍掉 156px `#waveCanvas` 與背景粒子、徹底退回安靜低對比的無印風；但**傳播顧問**提醒，主視覺的琥珀／冰藍深海氛圍與「台北雨夜」意象正是 SoundNest 區隔冷冰冰系統內建白噪音的情緒錨點——折衷之道是**保留暖琥珀×深海配色與極低存在感的波形呼吸線，拿掉高耗電的 60fps 巨型舞台與漂浮粒子**。

---

## 4. 🏆 Top 3 最該改的高槓桿升級建議

1. **統一符號語言＋停止暫停空轉波形（投入低 × 質感＆省電雙殺）**
   - **位置**：`app.js` `PRESETS` 陣列、`#activeSceneTitle`、`#timerCountdown`、`#engineBadge`、`initWaveVisualizer()`。
   - **怎麼改**：將 `🎧🌧️🌙☕⏱` 全數改為與 `TRACKS` 一致的單色線條 SVG；刪除 `#engineBadge` 工程師標籤；在 `initWaveVisualizer()` 加入「當 `!state.isPlaying || reducedMotion` 時只繪製靜止水平呼吸線並暫停 `requestAnimationFrame`」；將 `.visualizer-wrap` 高度由 `156px`/`124px` 縮減為 `76px` 左右。
   - **改了多爽**：消除介面廉價感、省下手機瀏覽器待機 60fps GPU 耗電，並讓手機首屏一口氣露出主控台＋預設＋混音軌前排。

2. **修復 3 個「狀態與直覺打架」的微互動（投入極低 × 零困惑爽度）**
   - **位置**：`app.js` `dom.clearBtn`、`buildMixerDOM()` 內 `slider` 監聽器、`shareUrlWithFallback()`、`style.css` `.toast-action` 與 `.section-actions`。
   - **怎麼改**：
     1. 按下 `#clearBtn`（Reset All）將 6 軌歸零後，同步呼叫 `togglePlay(false)` 停止呼吸燈並休眠 AudioContext（按 Undo 復原時可恢復播放）。
     2. 拖曳任一軌 `[data-slider]` 且 `val > 0 && !state.isPlaying` 時，比照切換開關自動呼叫 `togglePlay(true)`（或至少給予即時聽覺確認）。
     3. 將 `#clearBtn` 視覺降階並與 `#shareBtn`/`#randomBtn` 拉開間距，`.toast-action` 高度拉至 `44px`；`shareUrlWithFallback()` 僅在確實走手動複製分支時才設 `dom.shareFallback.hidden = false`。

3. **拉長並去縫化 6 軌合成緩衝區＋釐清 `v003` Beta 狀態（投入中低 × 真正耐聽合規）**
   - **位置**：`app.js` `_generateBrownBuffer` / `_generatePinkBuffer` / `_buildRain`、`VERSION_DISPLAY`、`index.html` `#version`。
   - **怎麼改**：將白／粉／棕噪緩衝區從 4～5 秒拉長至質數長度（如 `11s`、`13s`）並於接縫處做 0.3s 交叉淡化，Brown 噪音加一道 20Hz High-pass 去直流漂移；雨滴改用雙層不同長度緩衝區疊加消除 5 秒週期節拍感。同時對齊 `version.js`（`v003`）、`index.html` 與文件，確認是要恢復 `v003 · Beta` 還是正式移除 Beta 標記並補齊 16 語系。

---

## 5. 💎 最值得保留、千萬別改壞的原亮點

- **R020 真・節能 AudioContext 生命週期管理**：暫停時先 `0.22s` 平滑淡出再於 `650ms` 後呼叫 `ctx.suspend()`，徹底不用空白音軌騙休眠，且總線掛載 `DynamicsCompressorNode` 防止多軌疊加削波爆音，這是非常正規的音訊工程手筆。
- **520ms 跨預設平滑插值＋44px 精緻軌道設計**：切換 4 個預設時所有推桿與音量採三次緩動同步滑行，視覺不突兀、聽覺不跳接；`input[type="range"]` 用透明 44px 熱區包裹 8px 視覺軌道，手感極佳。
- **防禦性前端與無縫 Hash 分享隔離**：支援 `#b38-r78-w30-h20` 分享而不覆寫接收者 `localStorage` 原本存好的自訂預設（`loadedFromShare` 鎖定），加上 `schemaVersion: 1` 與全域 `#errorBanner` 逃生出口，非常耐操。

---

## 6. 📋 給開發窗口的討論起手式（精準改版指令）

> 請優先盤點並確認三件事，其餘不動核心音訊架構：
> 1. **憲法與版本對齊**：目前 `version.js` 為 `v003`、但 `index.html` 靜態寫 `v002` 且 `AGENTS.md`/`KNOWLEDGE.md` 仍規定顯示 `v002 · Beta`，請確認 `v003` 是否維持 `v003 · Beta`（補回 `VERSION_DISPLAY`）或已拍板轉正並同步更新文件。
> 2. **消滅視覺割裂與待機耗電**：將 `PRESETS`、`#activeSceneTitle`、`#timerCountdown` 的 Emoji 全數改為與 `TRACKS` 一致的單色線條 SVG；移除 `#engineBadge` 技術標籤；縮減 `.visualizer-wrap` 高度並讓 `initWaveVisualizer()` 在 `!state.isPlaying` 或 `reducedMotion` 時停止 `requestAnimationFrame` 空轉。
> 3. **修復 3 處微互動與緩衝區重複感**：(a) `#clearBtn` 歸零時同步 `togglePlay(false)`，Undo 時恢復狀態，且 `#clearBtn` 在 `.section-actions` 與分享／隨機鈕做視覺區隔；(b) 拖動靜音軌道推桿 `>0` 比照開關自動啟動播放；(c) `shareUrlWithFallback()` 僅在降級手動複製時顯示 `#shareFallback`；(d) 拉長噪音與雨滴緩衝區至質數秒數並做接縫交叉淡化，消除 5 秒重複循環感。

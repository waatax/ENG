# 全站 UI/UX：清新日系「和紙白／墨黑」雙主題（2026-12-01）

## R — 現況研究
- 6 個 HTML 入口（首頁 `index.html`、`EN/`、`quest/`、`quest/simulation.html`、`mnemonics/`、`roots/`）各有自己的配色系統：
  - 首頁 `styles.css` 4 套主題（light / warm / dark / sage），但首頁 `start.mjs` 不會呼叫 `initDisplaySettings()`，**存好的淺色設定在首頁不生效**；系統為深色時首頁永遠是深綠色。
  - `EN/` 用 `data-en-theme`（light / warm / dark），`quest/` 只跟系統 `prefers-color-scheme`，`mnemonics/`、`roots/` 只有淺色。
- 色碼大量寫死：CSS 約 900 處、JS 模板內嵌 `style="…"` 約 1,200 處；側欄深綠、頂部深綠條、遊戲頁鮮豔卡通綠，各頁觀感不一致。

## P — 計畫
1. **語意色票**（`dist/theme.css`）：中性 9 階（紙、卡、淡底、線、強線、淡字、次字、本文、墨）＋ 7 個日本傳統色系（若竹綠、浅葱青、藍、山吹黃、茜紅、藤紫、桜粉），每色 6 階（淡底、邊框、淺中、主色、深字、最深）。淺色＝白瓷紙 `#FCFBF8`、卡片純白；深色＝墨 `#121314`、卡片 `#1B1C1E`。warm（生成り）與 sage（若竹）保留為淡色變體。
2. **自動轉換**（`scripts/apply_wa_theme.mjs`）：把所有 CSS 與 JS 內嵌 style 的實色，依 CIELAB 明度＋色相對應到色票變數。寫在深色規則（`[data-theme=dark]`、`prefers-color-scheme:dark`）裡的色碼以「深色語境」反向判讀，使原本的深色覆寫也落在同一套語意色票上。含透明度的顏色（陰影、遮罩）與 `url()` 內容不動。腳本可重複執行（已轉換的不會再轉）。
3. **全站切換**（`dist/theme.js`，各頁 `<head>` 同步載入）：開頁前就設好 `data-theme`，避免閃白；右上角固定 ☀/☾ 按鈕一鍵切換白／黑；與既有閱讀設定（`eq_reading_theme`）共用同一個儲存值，EN 學院的主題按鈕也同步。
4. **結構微調**（`theme.css` 後段）：側欄與頂部條改為淺色紙感、細線分隔、柔和圓角、低陰影、Noto Serif TC 大標、按鈕與焦點框統一。

## D／C／A
見文末「執行紀錄」。

## 執行紀錄

### D — 實作
- 新增 `dist/theme.css`（色票＋結構微調）、`dist/theme.js`（開頁前套用主題＋切換鈕）、`scripts/apply_wa_theme.mjs`（色碼轉換）、`scripts/test_wa_theme.mjs`（回歸測試）。
- 轉換腳本把 34 個檔案中 3,626 個實色換成 68 種色票變數；225 個半透明色（陰影、遮罩）保留原值。
- 6 個頁面 `<head>` 最前面同步載入 `theme.js`，最後載入 `theme.css`；Service Worker 快取名稱改為 `v20261201-wa`（測試中的釘選值同步更新）。
- 首頁側欄、頂部「檢測程度」列由深綠色塊改為白紙＋細線；大標用 Noto Serif TC；按鈕改圓角膠囊、低陰影。

### C — 檢查（實際做過的）
- 迭代中修正的問題：
  1. 首頁原本不讀存好的主題 → 改由 `theme.js` 在每頁開頭套用。
  2. 深綠橫幅在深色模式被反轉成淡綠 → 背景依「屬性」判讀：實色背景走 `*-solid`、白字走 `on-solid`，兩種模式都保持白字可讀。
  3. Tailwind slate 灰被當成藍色 → 中性灰判定放寬（OKLCH C < 0.045），內文回到墨色系。
  4. 以自訂屬性為背景（如 `background:var(--green)`）的白字，在深色模式會不清楚 → 同一規則內改用 `on-accent`（淺色白字、深色墨字），共 33 處。
  5. 原深色側欄裡的淺色字（如「閱讀設定」）在白側欄看不見 → 側欄內按鈕與小字統一用次要文字色。
- 瀏覽器（本機 preview，1280×800 與 375×812）：首頁、教材、考試對標、國中路徑、精進課程、字卡、遊戲、聯想卡、字根、EN 學院、模擬考，淺色與深色各跑一次自動對比掃描（文字 vs 實際背景，門檻 3:1）。剩下的只有 emoji 圖示（不受文字色影響）。
- 切換鈕與 EN／字根／聯想卡頂部連結無重疊（以元素座標檢查）。
- `node --test scripts/test_*.mjs`：405 項全數通過（含新增 `test_wa_theme.mjs` 5 項）；`dist/` 與 `site/dist/` 位元組一致。

### A — 限制與後續
- 對比掃描只看「載入後第一屏狀態」與可見文字，互動後才出現的狀態（答錯回饋、彈窗、播放器展開）只抽查，未全面掃描。
- 插圖（SVG、水彩圖）不轉換，深色模式下保持原色。
- warm（生成り）與 sage（若竹）仍可在閱讀設定中選，但主推白／黑兩種。
- 本機網路被 HiNet 擋 GitHub Pages 部分 IP，線上檢查需用 185.199.111.153 指定 IP。

---

## 第二輪：品牌 LOGO 與深度 UI/UX（2026-12-03）

### R
- 原本沒有正式 LOGO：首頁側欄只有文字「English Quest.」，各頁 favicon 是三種不同的 data-URI 小圖（字母 E、綠色青蛙臉），manifest 只有一個 SVG data-URI，沒有 PNG、沒有社群分享圖。
- 側欄與底部導覽的圖示混用 emoji 與符號（⌂、Aa、✦、🧭、💡、🌱、▤），遊戲頁也是 emoji；側欄沒有標出「目前所在頁」。

### P／D
- **LOGO 設計**：以書法「円相」（一筆畫的圓）做成 Q，圓內放 E（EQ 字母組合），Q 的尾巴是一片若竹綠葉（成長），右上一點山吹黃（每天一小步的光）。圓環粗細由左下往右上漸細，兩端收成圓潤筆觸。字標用 Noto Serif TC：「English」墨色、「Quest」若竹綠，下方小字「英語學習之旅」。
- **檔案**（`dist/brand/`）：`logo-mark.svg`（跟隨系統深淺色）、`favicon.svg`（綠底白線）、`icon-192.png`、`icon-512.png`、`icon-maskable-512.png`（Android 自適應）、`apple-touch-icon.png`、`og-image.png`（1200×630 社群分享圖）。PNG 由 headless Chrome 從同一份 SVG 產生。
- **套用**：`theme.js` 自動把每頁的 `.brand` 換成 LOGO＋字標（首頁、教材、遊戲、EN 學院），聯想卡／字根頁頂部改為 LOGO 回首頁；開頁載入畫面改為呼吸動畫的 LOGO。
- **線條圖示**：15 個 24px 同粗細線條圖示取代 emoji／符號（首頁、單字、遊戲、國中、考試對標、精進、聽讀、聯想、字根、教材、學期、考試、練習、故事、我的、模考），套用在側欄、底部導覽、遊戲側欄。
- **側欄目前頁**：依網址標示 `aria-current`，左側綠色細線＋淡綠底。
- **細節**：卡片 hover 微浮起、按鈕按壓回饋、標題 `text-wrap: balance`、內文 `pretty`、manifest 主題色改若竹綠。

### C
- 實際發現並修正：(1) 字標在 210px 側欄被截斷 → 側欄內縮小字級；(2) 遊戲頁側欄同樣問題；(3) 裝飾程式原本等 `requestAnimationFrame`，背景分頁不會觸發，導致遊戲頁 LOGO 沒換上 → 改在 MutationObserver 回呼中直接執行；(4) 子站頂部「←」與 LOGO 重複 → 移除箭頭並加 aria-label。
- 以 iframe 在 1280 與 375 寬、淺色與深色各載入 7 個頁面：無水平捲動、LOGO 無溢出、圖示數量正確（首頁 16、教材 19、遊戲 10、子站 5）。
- `node --test scripts/test_*.mjs`：407 項全數通過；新增 2 項品牌測試（favicon 檔案存在、PNG 實際尺寸與 manifest 一致、maskable、og:image、不依賴 rAF）。

### A
- LOGO 為原創幾何設計，未做商標檢索。
- 遊戲角色「阿芽」保留在遊戲內容中，只有側欄品牌位置改為 LOGO。
- EN 學院頂部仍保留它自己的 Light/Sepia/Dark 按鈕（已與全站切換同步）。

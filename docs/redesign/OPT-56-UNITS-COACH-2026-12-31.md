# 2026-12-31 深度教學優化紀錄：56 單元四技擴充、即時寫作預檢與全站同步

## 一、優化目標與內容增量

在前版（`7dec6c6`，八階段 48 單元）的基礎上，聚焦於「真實主動練習、高頻情境補全與寫作即時回饋」，共計新增並深度改寫 **+72,753 bytes（`dist/path/*.mjs` 淨增 +15.5%）** 實質教學內容，無灌水、無重複題庫：

1. **新增 8 個完整四技能原創單元（`dist/path/units_e.mjs`，48 → 56 單元，+16.7%）**
   - `s1-u7`（Pre-A1）：*It’s cold today*（天氣、冷暖與出門穿搭）
   - `s2-u7`（A1）：*Can we check in early?*（飯店提早入住、寄放行李、早餐與退房確認）
   - `s3-u7`（A2）：*My laptop won’t turn on*（設備故障報修、排查步驟與 `won’t`／`Have you tried -ing?`）
   - `s4-u7`（B1）：*Walk me through your resume*（英文求職面試：痛點→行動→量化結果與反問面試官）
   - `s5-u7`（B2）：*Holding the line on scope*（跨部門專案協商：拒絕加塞需求並提出 A/B 優先順序取捨）
   - `s6-u7`（C1）：*A rebuttal that lands*（政策與專欄反駁寫作：先公允讓步，再用反證拆解前提）
   - `s7-u7`（C2）：*What “we’ll revisit this” means*（解碼美式職場委婉語與潛台詞，不撕破臉追問條件）
   - `s8-u7`（近母語）：*Holding the room in Q&A*（高壓即席答問：拆解帶刺假設題，坦承不知仍守住公信力）
   - 新單元的 16 題讀聽測驗全面附帶逐選項錯因解析（`wrong`），並升級 `views.mjs` 的 `question()` 元件在答錯時即時顯示所選誘答選項為何不對。
2. **新增 8 組單元語用升級與遷移檢核（`dist/path/unit_boosters.mjs`，48 → 56 組，+16.7%）**
   - 為每個 `u7` 單元補齊直譯 vs. 自然說法語音對照、1 組延伸高頻語塊與 1 題換情境遷移測驗。
3. **新增 8 組階段中式英文診所對照（`dist/path/stage_clinics.mjs`，28 → 36 組，+28.6%）**
   - 每階段新增 1 組華語母語者高頻直譯修正（天氣虛主詞、`head home`、`left` vs. `forgot`、`look forward to V-ing`、不可數名詞 `advice`、`The reason … is that`、`worth reading`、職場開場去自貶），皆支援點擊發音跟讀。
4. **全新即時寫作診斷教練（`dist/path/writing_coach.mjs`）**
   - 整合至全站 **56 個單元的「寫」步驟修稿區**與 **16 份升級檢核（A/B 卷）寫作區**。
   - 純前端規則式預檢 20 類高頻華語母語寫作陷阱（重複連接詞 `because…so` / `although…but`、`very like`、`open the light`、小寫 `i`、重複字詞、`forgot … at home`、`discuss about`、`suggest sb to`、`explain me`、`look forward to V`、`price is expensive`、`according to my opinion`、不可數加 `-s`、`despite + 子句`、`oppose to`、`reason is because`、`worth to V`、C1+ 武斷與充字套語、句末漏標點與超過 40 字長句），隨輸入即時更新，並誠實標明僅作預檢輔助，不等於真人批改或 CEFR 評分。
5. **站內對應與細節修正**
   - 在 `dist/path/links.mjs` 為 8 個新單元補上 16 條站內唯一對應教材連結（含唯一未排入的 `#knowledge/passive-instructions` 與各分級練習／考制入口）。
   - 修正 `dist/path/views.mjs` 階段頁原本誤顯示「五個單元」的標題錯誤，更新為「七個單元」，並同步修正首頁卡片、`path/index.html`、`sw.js` 快取清單與版本號（`opt20261231`）。

## 二、驗證紀錄

- 自動化測試：`node --test scripts/test_*.mjs`、`node scripts/audit_quest_quality.mjs`、`node scripts/validate_mnemonic_release.mjs` 全數通過。
- 實機 Chrome 檢查：`node scripts/qa_path.mjs layout`（320 / 390 / 768 / 1280px 零水平溢出、觸控目標 >= 43px）、`node scripts/qa_path.mjs flow`（含聽寫、錯題重做、B 卷重考、56 單元地圖與即時寫作預檢互動）與 `node scripts/qa_path.mjs links` 全數通過。
- `dist/` 與 `site/dist/` 100% 位元組同步。

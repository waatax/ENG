# 從小白到英美母語聽說讀寫等級：全路徑考試全景與學習資料方案（2026-12-24）

入口：[全路徑英美考試全景](https://waatax.github.io/ENG/path/#exams) ｜ [八階段學習資料與個人方案](https://waatax.github.io/ENG/path/#materials) ｜ [考試對標羅盤](https://waatax.github.io/ENG/#benchmark)

## R｜問題盤點與 2026 官方查核

盤點既有站內架構後發現四個關鍵斷點：
1. **考試清單停留在 7 考制（缺口大）**：`#benchmark` 僅涵蓋會考、統測、學測、TOEIC L&R、SAT、GRE、GMAT，缺少走到母語四技必知的 **Cambridge YLE / KET→CPE**、**TOEFL Primary / Junior**、**TOEFL iBT（2026 新制）**、**IELTS**、**Duolingo DET**、**TOEIC S&W**、**Enhanced ACT**、**AP English Language**、**LSAT**、**ACTFL OPI**。
2. **兩條軸線未說清，學習者容易越級硬刷**：許多學習者誤將 SAT／GRE／GMAT 當成高階多益來背單字；其實它們是「美國本土母語者的邏輯與修辭推理考」，必須先具備 B2–C1 語言四技底氣，否則事倍功半。
3. **重筆試、漏口說與語用盲點**：會考、統測、學測、TOEIC L&R、SAT、ACT、GRE、GMAT 全都不考口說；未標明各考制四技覆蓋矩陣與盲點，容易產出「高分啞巴英文」。
4. **資料清單零散、沒有依程度／目標／預算配出可執行課表**：缺乏把 Paul Nation Four Strands、八階段美語語音／寫作書單、11 考制官方免費包與 30 天行動清單整合為一鍵方案產生器的介面。

### 2026-12-24 官方事實查核摘要
- **TOEFL iBT（2026 新制）**：全面導入直接對應 CEFR 的 **1.0–6.0 分制**（0.5 遞增；2028 年 1 月前並列舊制 0–120 參考分）；讀聽採多階段自適應（總長約 1.5 小時），納入 Complete the Words、Build a Sentence、Write an Email、Listen & Repeat、Take an Interview 與 Academic Discussion。
- **IELTS**：官方 CEFR 對照為 B1（4.0–5.0）、B2（5.5–6.5）、C1（7.0–8.0）、C2（8.5–9.0），提供真人考官面試口說與單科重考。
- **Cambridge English Qualifications**：統一劍橋量尺 80–230，由 YLE（Pre-A1–A2）銜接 A2 Key（120–150）→ B1 PET（140–170）→ B2 FCE（160–190）→ C1 CAE（180–210）→ C2 Proficiency CPE（200–230，約 4 小時四卷，終身有效）。
- **TOEIC S&W**：口說 20 分 11 題、寫作 60 分 8 題；ETS 官方 CEFR 門檻為 B1 120/120、B2 160/150、C1 200/200，ETS 明確註記不評定 C2。
- **Duolingo English Test (DET)**：1 小時自適應四技，10–160 分（B1 60–95、B2 100–125、C1 130–150、C2 155–160）。
- **Digital SAT R&W**：兩模組各 27 題 32 分（共 54 題 64 分），200–800，無官方 CEFR 對照。
- **Enhanced ACT（2025–2026 新制）**：English 50 題 35 分、Reading 36 題 40 分（Science 與 Writing 改選修）。
- **AP English Language & Composition**：MCQ 45 題 60 分（45%）＋ FRQ 3 篇長文 2 小時 15 分（55%：Synthesis、Rhetorical Analysis、Argument）。
- **GRE（Verbal + AW）**：Analytical Writing 固定第一節 1 篇 Analyze an Issue 30 分（已移除 Argument）；Verbal 兩節適性 12+15＝27 題 41 分（130–170）。
- **GMAT（Verbal + DI）**：Verbal 23 題 45 分（60–90），僅考 CR 與 RC，**已徹底移除 Sentence Correction 與 AWA**；Data Insights 20 題 45 分。
- **LSAT**：2 節計分 LR＋1 節計分 RC＋1 節實驗題（2027 年 8 月起擬改為內嵌）＋獨立 50 分 Argumentative Writing（2024 年 8 月起已移除 Logic Games）。
- **ACTFL OPI / OPIc**：美國官方口語測頂工具，Superior 對應 C1+/C2，Distinguished 對應近母語級語用與文化典故掌控。

## P & D｜架構設計與實作

| 檔案 | 內容 |
|---|---|
| `dist/path/exams_data.mjs` | 3 條能力軸線、5 條目標篩選路線、19 項英美考制完整官方結構／計分／四技覆蓋／盲點／免費官方連結、10 道全原創題感體驗題（含 TOEFL 2026、IELTS T/F/NG、CPE 搭配、SAT、ACT、AP Lang、GRE 六選二、GRE Issue、GMAT CR、LSAT 必要假設）、五大迷思與「考試之後」近母語檢核。 |
| `dist/path/materials_data.mjs` | Paul Nation Four Strands 四股配速、Pre-A1→近母語八階段四技資料方案（分免費／經典書／進階加速三層預算）、美語語音四階、美式寫作書單四階、11 大考制專屬資料包（官方免費優先＋避坑提醒），以及 `generateStudyBlueprint()` 個人化方案產生器。 |
| `dist/path/exams_views.mjs` | `#exams`（目標篩選＋軸線篩選＋19 考制卡片＋10 題型即時體驗含錯因解剖）與 `#materials`（互動方案產生器＋一鍵複製 30 天方案＋逐階段展開書單＋考制資料包），並於每階段頁 `#stage/s1`–`s8` 嵌入對應考試與資料預覽。 |
| `dist/exam_benchmark_data.mjs`、`dist/exam_benchmark.mjs` | `#benchmark` 的 CEFR 對標階梯擴充納入 TOEFL 2026（1–6 制）、IELTS、Cambridge 五階、DET、ACT/AP、LSAT/OPI；為 SAT、GRE、GMAT 補齊 2026 官方免費資源與避坑重點，並串連 `path/#exams` 與 `path/#materials`。 |
| 首頁與導覽整合 | `dist/home_experience.mjs`、`dist/learning_hub.mjs`、`dist/start.mjs`、`dist/app.js`、`dist/index.html`、`dist/path/index.html`、`dist/sw.js` 全面串接並更新離線快取與快取版本 `roadmap20261224`。 |

## C｜驗證紀錄（2026-12-24）與邊界限制

| 檢查項目 | 結果 |
|---|---|
| 完整自動化測試 `node --test scripts/test_*.mjs` | **471 / 471 通過**（含新增 `test_exam_roadmap.mjs` 6 項測試） |
| 題庫與音訊稽核（`audit_quest_quality.mjs`、`validate_mnemonic_release.mjs`） | 全部通過 |
| 真實 Chrome 多解析度檢查（13 頁 × 320／390／768／1280px） | 零水平溢出、所有觸控目標 ≥ 43px、零主控台錯誤 |
| 互動 E2E 與亮／暗主題實拍（`path/#exams`、`path/#materials`、`#benchmark`） | 19 考制篩選、GRE 六選二體驗、四股配速 90 分鐘與全免費預算篩選、15 列擴充 CEFR 階梯均通過並視覺複核 |
| `dist/` ↔ `site/dist/` 位元同步 | 100% Byte-for-Byte 一致 |

### 邊界與限制
- 10 道題感體驗題均為原創示範題，用來讓學習者在 3 分鐘內辨識各考制思維差異，**不換算任何正式考試分數或 CEFR 等級**。
- 站內所有官方數據均標明查核日期（2026-12-24）並附官方直連；考試政策若於未來調整，以主辦方官網公告為準。
- 寫作書單、發音訓練與預算分級屬本站整理建議；真實語言進步仍仰賴長期可理解輸入、刻意輸出與真人口語／寫作回饋。

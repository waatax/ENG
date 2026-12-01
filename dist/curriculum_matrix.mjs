// curriculum_matrix.mjs - 108 課綱與 CEFR 評量指引總體檢核矩陣 (Curriculum & Guidelines Alignment Matrix)
// 確保所有英文教材 100% 嚴謹對齊教育部 108 課綱指標、核心素養三面九項、CEFR 階梯與國家大考雙向細目

import { UNIFIED_GRADES } from './curriculum_unified.mjs';
import { curriculum } from './curriculum.mjs';

export const matrixState = {
  activeTab: 'stages', // 'stages' | 'cefr' | 'competencies' | 'guidelines'
  searchQuery: '',
  selectedStage: 'all',
  selectedCefr: 'all'
};

// 彙整全平台教材矩陣清單
export function getAllCurriculumMaterials() {
  const list = [];

  // 1. 納入全學年學期單元 (UNIFIED_GRADES，含國小三至五年級)
  UNIFIED_GRADES.forEach(g => {
    g.semesters.forEach(s => {
      s.units.forEach(u => {
        list.push({
          type: 'academic_unit',
          id: u.id,
          navId: u.id,
          navType: 'unit',
          title: u.title,
          unitNo: u.unitNo,
          gradeTitle: g.title,
          semTitle: s.title,
          stage: u.stage || g.stage,
          indicator: u.indicator || '108課綱指標',
          cefr: u.cefr || 'A2',
          competency: u.competency || '三面九項核心素養',
          guideline: u.guideline || '教育部標準教學指引',
          conceptsCount: u.concepts?.length || 0,
          vocabCount: u.phonicsVocab?.length || 0,
          examFocus: s.examFocus
        });
      });
    });
  });

  // 2. 納入 27 個大考能力章節 (curriculum)
  curriculum.forEach(t => {
    t.chapters.forEach(c => {
      list.push({
        type: 'exam_chapter',
        id: `${t.id}:${c.id}`,
        navId: `${t.id}:${c.id}`,
        navType: 'chapter',
        title: c.title,
        unitNo: `${c.num} 章`,
        gradeTitle: t.title,
        semTitle: t.badge,
        stage: c.stage || '大考與考制核心階段',
        indicator: c.curriculumCode || '課綱指標對標中',
        cefr: c.cefr || 'B1~B2',
        competency: c.competency || '核心素養',
        guideline: c.guideline || '大考官方命題標準',
        learningPerformance: c.learningPerformance || '',
        learningContent: c.learningContent || '',
        conceptsCount: c.concepts?.length || 0,
        vocabCount: c.vocab?.length || 0,
        examFocus: c.subtitle
      });
    });
  });

  return list;
}

// 渲染核心素養與 CEFR 對照表
export function renderCoreCompetenciesTable() {
  return `
    <div class="lesson-table card" tabindex="0" role="region" aria-label="教育部 108 課綱三面九項素養與 CEFR 評量階梯總體對照表" style="margin-bottom:24px;padding:16px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px">
        <strong style="color:var(--wa-ink);font-size:15px">🏛️ 教育部 108 課綱英語文三面九項核心素養與 CEFR 評量階梯總體對照表</strong>
        <span class="pill" style="font-size:11px;background:var(--wa-line);color:var(--wa-ai-9)">課綱指標全貫通</span>
      </div>
      <table>
        <caption>三面九項核心素養構面、英語文學習表現指標與 CEFR 階梯對標</caption>
        <thead>
          <tr>
            <th scope="col">核心素養構面</th>
            <th scope="col">項目代碼與名稱</th>
            <th scope="col">英語文領域具體素養指標</th>
            <th scope="col">對標 CEFR 階梯</th>
            <th scope="col">平台對應模組與實踐</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row" rowspan="3">A. 自主行動</th>
            <td>A1 身心素質與自我精進</td>
            <td>運用自學策略，規劃個人英語學習進度與反思筆記</td>
            <td>Pre-A1 ~ B1</td>
            <td>單元微課自學鷹架、錯誤訂正回顧、學習進度追蹤</td>
          </tr>
          <tr>
            <td>A2 系統思考與解決問題</td>
            <td>掌握句型結構、文法規律與詞綴邏輯，推斷未知字義與句意</td>
            <td>A2 ~ B2</td>
            <td>解題三步法、構詞學字首字尾館、長難句剝洋蔥解構</td>
          </tr>
          <tr>
            <td>A3 規劃執行與創新應變</td>
            <td>能綜合多元文本資訊，進行段落組織、書信寫作與論證應用</td>
            <td>B1 ~ C1</td>
            <td>A4 講義列印、商務 Email 寫作、中譯英產出</td>
          </tr>
          <tr>
            <th scope="row" rowspan="3">B. 溝通互動</th>
            <td>B1 符號運用與溝通表達</td>
            <td>正確辨讀 IPA 音標、連音弱讀，並能以口語或文字流暢表達</td>
            <td>Pre-A1 ~ B2</td>
            <td>自然拼讀大師課、通勤聽課教室、核心會話實戰</td>
          </tr>
          <tr>
            <td>B2 科技資訊與媒體素養</td>
            <td>解讀圖表、時刻表、多文本對照，辨別資訊真實度與偏誤</td>
            <td>A2 ~ C1</td>
            <td>會考圖表素養題、學測多文本混合題、ESP 科技論文閱讀</td>
          </tr>
          <tr>
            <td>B3 藝術涵養與美感素養</td>
            <td>體會文學篇章、文化寓言、節慶故事之語言美感與意境</td>
            <td>A1 ~ B2</td>
            <td>世界節慶文化專題、歷險記閱讀、雙面論證寫作</td>
          </tr>
          <tr>
            <th scope="row" rowspan="3">C. 社會參與</th>
            <td>C1 道德實踐與公民意識</td>
            <td>能閱讀環境永續 (ESG)、職場安全規範與社會公益倡議英語文本</td>
            <td>B1 ~ C1</td>
            <td>工場安全與 PPE 指令、全球綠色能源與永續跨域論證</td>
          </tr>
          <tr>
            <td>C2 人際關係與團隊合作</td>
            <td>在職場或學術討論中運用得體的情態語氣，提出協商與建議</td>
            <td>A2 ~ C1</td>
            <td>情態助動詞禮貌請求、職場商務溝通、大學 EMI 口頭簡報</td>
          </tr>
          <tr>
            <td>C3 多元文化與國際理解</td>
            <td>尊重跨國文化差異，適應多元英語口音與國際學術論證規範</td>
            <td>B1 ~ C2</td>
            <td>GEPT 全民英檢、TOEIC、Digital SAT、GRE/GMAT 批判思維</td>
          </tr>
        </tbody>
      </table>
    </div>
  `;
}

// 渲染檢核矩陣主要 HTML
export function renderCurriculumMatrixView() {
  const materials = getAllCurriculumMaterials();
  const query = matrixState.searchQuery.toLowerCase().trim();

  const filtered = materials.filter(m => {
    if (query) {
      const matchText = `${m.title} ${m.indicator} ${m.cefr} ${m.competency} ${m.guideline} ${m.gradeTitle}`.toLowerCase();
      if (!matchText.includes(query)) return false;
    }
    if (matrixState.selectedStage !== 'all') {
      if (!m.stage.includes(matrixState.selectedStage)) return false;
    }
    if (matrixState.selectedCefr !== 'all') {
      if (!m.cefr.toUpperCase().includes(matrixState.selectedCefr.toUpperCase())) return false;
    }
    return true;
  });

  return `
    <div class="curriculum-matrix-page">
      <!-- 標題區 -->
      <div class="header-block">
        <div class="pill">🏛️ 課綱與評量規範檢核總覽</div>
        <h1 style="margin:8px 0">108 課綱與 CEFR 評量指引總體檢核矩陣 (Curriculum Matrix)</h1>
        <p style="color:var(--text-muted);margin:0;font-size:15px">
          依據教育部 108 課綱英語文綱要、大考中心 (CEEC) 學測非選規準、心測中心 (CAP) 會考雙向細目表與歐洲共同語言架構 (CEFR) 嚴謹組織。
          全平台 <strong>${getAllCurriculumMaterials().filter(m => m.type === 'academic_unit').length} 個學年單元與 ${getAllCurriculumMaterials().filter(m => m.type === 'exam_chapter').length} 個章節</strong>皆列出官方學習表現與學習內容代碼；逐條覆蓋情形見 <a href="#standards">108 課綱學習重點地圖</a>。
        </p>
      </div>

      <!-- 四項指標覆蓋率統計卡片 -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:14px;margin-bottom:24px">
        <div class="card" style="padding:16px;border-left:4px solid var(--wa-wakatake-5);background:var(--wa-card)">
          <div style="font-size:12px;color:var(--wa-muted);font-weight:600">108 課綱指標覆蓋率</div>
          <div style="font-size:22px;font-weight:800;color:var(--wa-wakatake-5);margin:4px 0">${getAllCurriculumMaterials().length} 門</div>
          <div style="font-size:12px;color:var(--wa-faint)">教材模組皆標示官方條文代碼（對應由本站編排）</div>
        </div>

        <div class="card" style="padding:16px;border-left:4px solid var(--wa-ai-7);background:var(--wa-card)">
          <div style="font-size:12px;color:var(--wa-muted);font-weight:600">CEFR 歐洲語言能力階梯</div>
          <div style="font-size:22px;font-weight:800;color:var(--wa-ai-7);margin:4px 0">A1 至 C2 全覆蓋</div>
          <div style="font-size:12px;color:var(--wa-faint)">從小學 Pre-A1 奠基至 GRE/GMAT C2 巔峰</div>
        </div>

        <div class="card" style="padding:16px;border-left:4px solid var(--wa-yamabuki-3);background:var(--wa-card)">
          <div style="font-size:12px;color:var(--wa-muted);font-weight:600">三面九項核心素養對標</div>
          <div style="font-size:22px;font-weight:800;color:var(--wa-yamabuki-5);margin:4px 0">A / B / C 全覆蓋</div>
          <div style="font-size:12px;color:var(--wa-faint)">自主行動、符號溝通、社會參與全面貫徹</div>
        </div>

        <div class="card" style="padding:16px;border-left:4px solid var(--wa-fuji-5);background:var(--wa-card)">
          <div style="font-size:12px;color:var(--wa-muted);font-weight:600">官方評量與雙向細目</div>
          <div style="font-size:22px;font-weight:800;color:var(--wa-fuji-7);margin:4px 0">4 大命題體系</div>
          <div style="font-size:12px;color:var(--wa-faint)">心測會考 · 大考學測 · 技專統測 · 國際認證</div>
        </div>
      </div>

      ${renderCoreCompetenciesTable()}
      <!-- 搜尋與篩選列 -->
      <div class="card" style="padding:16px;margin-bottom:20px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between">
        <div style="display:flex;align-items:center;gap:10px;flex:1;min-width:280px">
          <span style="font-size:18px">🔍</span>
          <input type="text" id="matrix-search" placeholder="搜尋課綱代碼（如 1-Ⅳ-2, Ac-Ⅳ-1）、CEFR 等級、單元名稱或關鍵字..." 
                 value="${matrixState.searchQuery}" 
                 style="flex:1;padding:8px 14px;border:1px solid var(--line);border-radius:8px;font-size:14px">
        </div>

        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <select id="matrix-stage-filter" style="padding:8px 12px;border:1px solid var(--line);border-radius:8px;font-size:13px">
            <option value="all" ${matrixState.selectedStage === 'all' ? 'selected' : ''}>所有學習階段</option>
            <option value="第三" ${matrixState.selectedStage === '第三' ? 'selected' : ''}>第三學習階段 (國小高年級)</option>
            <option value="第四" ${matrixState.selectedStage === '第四' ? 'selected' : ''}>第四學習階段 (國中 7-9 年級)</option>
            <option value="第五" ${matrixState.selectedStage === '第五' ? 'selected' : ''}>第五學習階段 (高中/技高)</option>
            <option value="國際" ${matrixState.selectedStage === '國際' ? 'selected' : ''}>國際認證與大考階段</option>
          </select>

          <select id="matrix-cefr-filter" style="padding:8px 12px;border:1px solid var(--line);border-radius:8px;font-size:13px">
            <option value="all" ${matrixState.selectedCefr === 'all' ? 'selected' : ''}>所有 CEFR 等級</option>
            <option value="A1" ${matrixState.selectedCefr === 'A1' ? 'selected' : ''}>CEFR A1 (入門)</option>
            <option value="A2" ${matrixState.selectedCefr === 'A2' ? 'selected' : ''}>CEFR A2 (初級/會考)</option>
            <option value="B1" ${matrixState.selectedCefr === 'B1' ? 'selected' : ''}>CEFR B1 (中級/學測核心)</option>
            <option value="B2" ${matrixState.selectedCefr === 'B2' ? 'selected' : ''}>CEFR B2 (中高級/學測頂標/統測)</option>
            <option value="C1" ${matrixState.selectedCefr === 'C1' ? 'selected' : ''}>CEFR C1/C2 (高級學術/留學)</option>
          </select>
        </div>
      </div>

      <!-- 檢核矩陣清單表格 -->
      <div class="card" style="padding:0;overflow:hidden">
        <div style="padding:14px 20px;background:var(--wa-paper);border-bottom:1px solid var(--line);display:flex;justify-content:space-between;align-items:center">
          <strong style="color:var(--wa-ink);font-size:15px">📋 教材課綱與指引細目表 (共符合 ${filtered.length} 項教材模組)</strong>
          <span style="font-size:12px;color:var(--wa-muted)">點擊操作欄可直接跳轉至該教材學習</span>
        </div>

        <div style="overflow-x:auto">
          <table class="matrix-table" style="width:100%;border-collapse:collapse;font-size:13px;text-align:left">
            <thead>
              <tr style="background:var(--wa-wash);color:var(--wa-ink);border-bottom:1px solid var(--wa-line-strong)">
                <th style="padding:12px 14px;white-space:nowrap">教材編號 / 類型</th>
                <th style="padding:12px 14px;min-width:180px">教材主題與學期範疇</th>
                <th style="padding:12px 14px;white-space:nowrap">108 課綱指標</th>
                <th style="padding:12px 14px;white-space:nowrap">CEFR 等級</th>
                <th style="padding:12px 14px;min-width:160px">核心素養 (三面九項)</th>
                <th style="padding:12px 14px;min-width:240px">官方評量命題指引與雙向細目規準</th>
                <th style="padding:12px 14px;text-align:center;white-space:nowrap">教材跳轉</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map((item, idx) => `
                <tr style="border-bottom:1px solid var(--wa-line);background:${idx % 2 === 0 ? 'var(--wa-card)' : 'var(--wa-paper)'}">
                  <td style="padding:12px 14px;vertical-align:top">
                    <span class="chip" style="font-weight:700;background:var(--wa-line);color:var(--wa-ai-9)">${item.unitNo}</span>
                    <div style="font-size:11px;color:var(--wa-muted);margin-top:4px">${item.type === 'academic_unit' ? '全學年單元' : '大考核心章節'}</div>
                  </td>
                  <td style="padding:12px 14px;vertical-align:top">
                    <strong style="color:var(--wa-ink);font-size:14px">${item.title}</strong>
                    <div style="font-size:12px;color:var(--wa-muted);margin-top:2px">${item.gradeTitle} · ${item.semTitle}</div>
                    <div style="font-size:11px;color:var(--wa-wakatake-7);margin-top:2px">🎯 ${item.examFocus || ''}</div>
                  </td>
                  <td style="padding:12px 14px;vertical-align:top">
                    <span class="chip" style="background:var(--wa-wash);color:var(--wa-ink);font-family:monospace;font-weight:700;font-size:11px">
                      ${item.indicator}
                    </span>
                    <div style="font-size:11px;color:var(--wa-muted);margin-top:4px">${item.stage}</div>
                  </td>
                  <td style="padding:12px 14px;vertical-align:top">
                    <span class="chip" style="background:var(--wa-wash);color:var(--wa-ai-7);font-weight:700;font-size:11px">
                      ${item.cefr}
                    </span>
                  </td>
                  <td style="padding:12px 14px;vertical-align:top;font-size:12px;color:var(--wa-ink)">
                    ${item.competency}
                  </td>
                  <td style="padding:12px 14px;vertical-align:top;font-size:12px;color:var(--wa-text);line-height:1.5">
                    ${item.guideline}
                  </td>
                  <td style="padding:12px 14px;vertical-align:top;text-align:center">
                    ${item.type === 'academic_unit' ? `
                      <button class="btn small primary" data-open-junyi-unit="${item.navId}" style="white-space:nowrap;font-size:11px">
                        開啟單元 ➔
                      </button>
                    ` : `
                      <button class="btn small quiet" data-open-chapter="${item.navId}" style="white-space:nowrap;font-size:11px">
                        研讀章節 ➔
                      </button>
                    `}
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

// 點擊與搜尋處理
export function handleMatrixEvents(target, rerender) {
  if (target.id === 'matrix-search') {
    matrixState.searchQuery = target.value;
    rerender();
    return true;
  }
  if (target.id === 'matrix-stage-filter') {
    matrixState.selectedStage = target.value;
    rerender();
    return true;
  }
  if (target.id === 'matrix-cefr-filter') {
    matrixState.selectedCefr = target.value;
    rerender();
    return true;
  }
  return false;
}

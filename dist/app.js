import {renderJhPath, bindJhPath} from './jh_path.mjs?v=jh20261126';
import {renderExamBenchmark, bindExamBenchmark} from './exam_benchmark.mjs?v=roadmap20261224';
import {renderLearningHub,renderWordPicker,bindLearningHub} from './learning_hub.mjs?v=roadmap20261224';
import {renderMasterclass,bindMasterclass} from './masterclass.mjs?v=advanced20261103';
import {renderAdvancedCourse,bindAdvancedCourse} from './advanced_academy.mjs?v=practice20261126';
import {hideVocabularyCard} from './vocabulary_card.mjs';
import { handleHomeConversationClick, handleHomeConversationInput } from './conversation_home.mjs';
import { renderWordAudio, prepareWordAudio, wordAudioRoute, setWordAudioGroup, stopWordAudio, handleWordAudioClick, handleWordAudioChange, bindWordAudio } from './word_mp3.mjs';
import { enhanceLearningPage } from './learning_navigation.mjs?v=lessons20261020';
import { renderAffixGuide } from './affix_guide.mjs';
import { handleAffixInput, handleAffixClick } from './affix_library.mjs';
import { renderLessonAudio, handleLessonAudioClick, handleLessonAudioChange, syncLessonAudio, pauseLessonAudio } from './lesson_audio.mjs';
import { listeningPage, handleListeningClick, handleListeningChange, handleListeningInput } from './listening.mjs';
import { renderCommuteDialogueStudio, startCommuteDialogue, stopCommuteDialogue } from './commute_dialogues.mjs';
import { grammarPage, grammarRoute, setGrammarTopic, handleGrammarClick } from './grammar.mjs';
import { renderTeachingAid } from './teaching_aids.mjs';
import { renderSchoolWords, handleSchoolWordClick, handleSchoolWordChange, handleSchoolWordSubmit } from './school_words.mjs';
import { knowledgeHome, knowledgePage, searchKnowledge, answerKnowledge } from './knowledge.mjs';
import { standardsMapPage } from './standards_map.mjs';
// app.js - 全方位 108 課綱英語教育旗艦平台 (專家團隊 7 次深度大改造版)
// 7 位跨領域專家委員會指導：課綱總體諮詢、第二語言習得 (SLA)、自主微課架構、大考測驗心理計量、語音聲學、技高ESP與全齡UX
// 深度整合：國小 (Sixth 專案 6上/6下)、國中 (JH 專案 7-9年級 16單元)、高中/技高 (Arch 專案 10-12年級大考先修與學期複習)
// 包含：概念公式、音標單字、雙語會話、多模態跨領域閱讀、步驟0破題思維、雙階鷹架提示檢測、42項致命陷阱避雷雷達、12枚核心素養徽章與 A4 官方講義列印

import { tracks, exams } from './content.mjs';
import { curriculum, examStudy } from './curriculum.mjs';
import { initialSources } from './sources.mjs';
import { questionDB, CATEGORY_META } from './question_db.mjs';
if (typeof window !== 'undefined') {
  window.questionDB = questionDB;
}
import { initialState, createAttempt, recordResponse, finishAttempt, resultOf, remainingSeconds } from './core.mjs';
import { speak, playWord, playSentence, playSequence, stopAudio, isAudioActive } from './audio.mjs';

import { UNIFIED_GRADES } from './curriculum_unified.mjs';
import { sixthLessons, sixthNotes, sixthQuestions, sixthAudioData } from './sixth_assets.mjs';
import { jhUnits, jhCases, jhHandouts, jhCapAnalysis } from './jh_assets.mjs';
import { 
  archTenseModules, archTenseTraps, archTenseQuiz,
  archSentencePillars, archSentenceTraps, archSentenceQuiz,
  archPartsOfSpeech, archSuffixRules, archPosQuiz,
  archPhoneticItems, archStressRules, archDictCodes, archPhoneticsQuiz,
  archVocabCategories, archVocabQuiz
} from './arch_prerequisites.mjs';
import { archSemesters, englishS1Review, englishS2Review, englishS3Review, englishS4Review } from './arch_semesters.mjs';
import { junyi, MASTERY_LEVELS, JUNYI_BADGES, FATAL_TRAPS } from './junyi_engine.mjs';
import { teachingChapter, microLesson, handleLessonClick, handleLessonInput, cleanText, textBlocks } from './lesson_pages.mjs?v=practice20261126';
import { diagnosticPage, handleDiagnosticClick } from './diagnostic.mjs';
import { renderDisplayToolbar, renderReadingDrawer, handleDisplayToolbarClick, initDisplaySettings } from './display_settings.mjs';
import { renderCurriculumMatrixView, handleMatrixEvents } from './curriculum_matrix.mjs';
import { resetDuolingoGame, duolingoState } from './duolingo_game.mjs';
import { renderPhonicsMasteryView, handlePhonicsEvents } from './phonics_mastery.mjs';
// Flashcards and full word practice load on first use (9,500 cards ≈ 1.4 MB gzipped); see flashcards_lazy.mjs.
import { renderFlashcardQuickPlay, startFlashcardQuickPlay, renderFlashcardsStudioView, handleFlashcardEvents, handleFlashcardInput, stopFlashcardAutoPlay, flashcardShortcut, renderFullWordPractice, handleFullWordClick, handleFullWordChange, handleFullWordSubmit, loadFlashcards, FLASHCARDS_READY_EVENT } from './flashcards_lazy.mjs?v=practice20261126';
import { renderUltralearningMasteryHub, renderAllStagesReadinessOverview, setUltralearningStage, recordUltralearningAnswer, toggleExposureStep, resetUltralearningStage, evaluateSweetSpot, STAGE_EXAM_BLUEPRINTS } from './ultralearning_engine.mjs?v=bench20261128';
import { renderGamificationHud, renderGamificationDashboard, recordLearningAction, claimDailyQuest, toggleGamificationPref, celebrateMilestone, SoundJuice } from './game_juice.mjs?v=game20261208';

const KEY = 'english-quest-v5';
let state = initialState(), storageFailed = false;
try {
  const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
  if (saved?.schema === 1 && Array.isArray(saved.attempts) && saved.review) {
    state = saved;
  }
} catch {
  storageFailed = true;
}

// 導覽頁面狀態
let page = 'home';
let knowledgeId = ''; // 預設首頁為 108 課綱學年地圖
let selected = null;
let resultId = null;
let sourceRows = Array.isArray(initialSources) ? [...initialSources] : [];
let sourceError = false;
let sourceFilter = 'all';
let openChapterId = 'jhs:j1';
let audioStudioFilter = 'all';
let audioStudioSearch = '';
let activePlayingDialogueIndex = -1;

// 108 課綱狀態
let activeGradeId = 'g6';
let activeSemId = 'g6-s1';
let activeUnitId = 'g6-s1-u1';
let showExpertDetails = false;

// 專案移植狀態
let activeSixthUnit = 'eng-u1';
let sixthQuizAnswers = {};
let sixthQuizSubmitted = false;

let activeJhTab = 'path';
let activeJhUnit = 'u1';
let activeJhTerm = 'all';
let jhUnitSearch = '';

let activeArchModule = 'basic-tenses-passive';
let vocab1200Category = 'all';
let vocab1200Search = '';

let activePrintTerm = 'g6-s1';
let revealedHints = {}; // unitId: [1, 2, 'all']
let revealedSolutions = {}; // unitId: boolean
let userQuizChoices = {}; // unitId: selectedOptIndex

let quizCategory = 'all';
let quizSubtopic = 'all';
let quizQuestionCount = 20;
let quizNotice = '';
let currentQuizQuestions = [];
let currentQuizIdx = 0;
let userQuizAnswers = {};
let quizSubmitted = false;
let quizRevealedHints = {};
let quizRevealedExplains = {};
let quizLoading = false;
let quizPendingMultiChoices = {}; // qid -> Array<number> for GRE Sentence Equivalence double selection
let quizMistakeDrillActive = false;

const root = document.querySelector('#app') || document.body;

function esc(str) {
  return String(str ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

function due() {
  return Object.keys(state.review).filter(id => state.review[id].dueAt <= Date.now() && questionById(id));
}

function navigate(p) {
  stopFlashcardAutoPlay();
  hideVocabularyCard();
  stopWordAudio(root);
  pauseLessonAudio();
  stopCommuteDialogue(false);
  activePlayingDialogueIndex = -1;
  page = p;
  const route = p === 'wordaudio' ? wordAudioRoute() : p === 'grammar' ? grammarRoute() : p === 'listening' ? '#listening' : p === 'junyi' ? '#unit/' + activeUnitId : ['wordpractice','flashcards','affixes'].includes(p) ? '#'+p : p === 'schoolwords' ? '#schoolwords' : p === 'diagnostic' ? '#diagnostic' : p === 'knowledgePoint' ? '#knowledge/' + knowledgeId : p === 'chapter' ? '#chapter/' + openChapterId.replace(':', '/') : p === 'knowledge' ? '#knowledge' : '#'+p;
  if (location.hash !== route && !(p === 'benchmark' && /^#benchmark\/[a-z]+$/.test(location.hash))) history.pushState(null, '', location.pathname + location.search + route);
  selected = null;
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 輔助教學圖表與對照表組件 (Visual Diagrams & Reference Tables)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// 1. 108 課綱三大學習階段里程碑與素養進階全景圖 (SVG Diagram)
function render108ProgressionDiagram() {
  return `
    <div class="lesson-visual-diagram card" style="background:var(--wa-paper);border:1px solid var(--wa-line-strong);padding:18px;margin:20px 0;border-radius:12px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px">
        <strong style="color:var(--wa-ink);font-size:15px">🏫 108 課綱英語文三大學習階段里程碑與素養進階全景圖</strong>
        <span class="pill" style="font-size:11px;background:var(--wa-line);color:var(--wa-ai-9)">學段無縫銜接</span>
      </div>
      <svg viewBox="0 0 760 130" style="width:100%;height:auto;display:block" aria-label="108課綱三大學習階段里程碑進階圖">
        <defs>
          <linearGradient id="g6Grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#16a34a" />
            <stop offset="100%" stop-color="#15803d" />
          </linearGradient>
          <linearGradient id="jhGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#0284c7" />
            <stop offset="100%" stop-color="#0369a1" />
          </linearGradient>
          <linearGradient id="shGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#7c3aed" />
            <stop offset="100%" stop-color="#6d28d9" />
          </linearGradient>
        </defs>

        <!-- 第三學習階段 (國小 6年級) -->
        <rect x="10" y="15" width="225" height="95" rx="8" fill="#f0fdf4" stroke="#86efac" stroke-width="2" />
        <rect x="20" y="24" width="105" height="20" rx="4" fill="url(#g6Grad)" />
        <text x="72" y="38" fill="#fff" font-size="10" font-weight="700" text-anchor="middle">第三學習階段 · G6</text>
        <text x="22" y="62" fill="#14532d" font-size="13" font-weight="700">🎒 基礎奠基與生活會話</text>
        <text x="22" y="80" fill="#166534" font-size="10.5">字母發音 · be動詞 · 現在簡單式</text>
        <text x="22" y="96" fill="#64748b" font-size="9.5">CEFR Pre-A1~A1 ｜ 核心 300-1,000 字</text>

        <!-- 箭頭 1->2 -->
        <polygon points="242,57 252,62 242,67" fill="#94a3b8" />

        <!-- 第四學習階段 (國中 7-9年級) -->
        <rect x="258" y="15" width="235" height="95" rx="8" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="2" />
        <rect x="268" y="24" width="115" height="20" rx="4" fill="url(#jhGrad)" />
        <text x="325" y="38" fill="#fff" font-size="10" font-weight="700" text-anchor="middle">第四學習階段 · G7-G9</text>
        <text x="270" y="62" fill="#0369a1" font-size="13" font-weight="700">🏫 語法結構與會考衝刺</text>
        <text x="270" y="80" fill="#0284c7" font-size="10.5">四大時態 · 五大句型 · 從屬子句</text>
        <text x="270" y="96" fill="#64748b" font-size="9.5">CEFR A1~B1 ｜ 核心 1,200-2,000 字 ｜ 會考 A++</text>

        <!-- 箭頭 2->3 -->
        <polygon points="500,57 510,62 500,67" fill="#94a3b8" />

        <!-- 第五學習階段 (高中 10-12年級) -->
        <rect x="516" y="15" width="235" height="95" rx="8" fill="#f5f3ff" stroke="#ddd6fe" stroke-width="2" />
        <rect x="526" y="24" width="125" height="20" rx="4" fill="url(#shGrad)" />
        <text x="588" y="38" fill="#fff" font-size="10" font-weight="700" text-anchor="middle">第五學習階段 · G10-G12</text>
        <text x="528" y="62" fill="#5b21b6" font-size="13" font-weight="700">🎓 長難句拆解與學術批判</text>
        <text x="528" y="80" fill="#6d28d9" font-size="10.5">分詞構句 · 倒裝句 · 多文本閱讀</text>
        <text x="528" y="96" fill="#64748b" font-size="9.5">CEFR B1~C1 ｜ 核心 4,500-7,000 字 ｜ 學測頂標</text>
      </svg>
    </div>
  `;
}

// 2. 108 課綱各學年英語學習指標與升學考試對照總表
function render108GradesTable() {
  return `
    <div class="lesson-table card" tabindex="0" role="region" aria-label="108 課綱各學年英語學習指標與升學考試對照總表" style="margin:20px 0;padding:16px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px">
        <strong class="table-card-title">📊 108 課綱各學年英語學習指標與升學考試對照總表</strong>
        <span class="pill table-card-pill good">G6–G12 全景圖</span>
      </div>
      <table>
        <caption>教育部 108 課綱英語各年級學習重點、單字量規準與大考升學對標</caption>
        <thead>
          <tr>
            <th scope="col">學段與年級</th>
            <th scope="col">CEFR 階梯</th>
            <th scope="col">核心句型與語法焦點</th>
            <th scope="col">單字量規準</th>
            <th scope="col">升學與評量對標</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">國小六年級 (G6)</th>
            <td>Pre-A1 ~ A1</td>
            <td>人稱代名詞、be 動詞、現在簡單式三單、時間介系詞、問路情境</td>
            <td>300 – 1,000 字</td>
            <td>小升初能力檢測、國中先修銜接</td>
          </tr>
          <tr>
            <th scope="row">國中七年級 (G7)</th>
            <td>A1 ~ A2</td>
            <td>基本句型骨架、指示代名詞、現在進行式、頻率副詞、There is/are 存在句</td>
            <td>1,200 基礎字</td>
            <td>國中第一次段考奠基</td>
          </tr>
          <tr>
            <th scope="row">國中八年級 (G8)</th>
            <td>A2 ~ A2+</td>
            <td>過去簡單式、未來式 (will/be going to)、形容詞比較級/最高級、動名詞與不定詞</td>
            <td>1,200 – 1,500 字</td>
            <td>國中二段考與模擬考進階</td>
          </tr>
          <tr>
            <th scope="row">國中九年級 (G9)</th>
            <td>A2+ ~ B1</td>
            <td>現在完成式、被動語態、形容詞子句 (關係代名詞)、副詞子句 (because/although)、附加問句</td>
            <td>1,500 – 2,000 字</td>
            <td>國中教育會考 (CAP) 英語 A++ 決勝</td>
          </tr>
          <tr>
            <th scope="row">高中十年級 (G10)</th>
            <td>B1 ~ B1+</td>
            <td>五大基本句型深究、名詞子句、限定與非限定關係子句、篇章轉折連接詞</td>
            <td>4,000 核心字</td>
            <td>高中段考、全民英檢中級初試</td>
          </tr>
          <tr>
            <th scope="row">高中十一年級 (G11)</th>
            <td>B1+ ~ B2</td>
            <td>分詞構句、假設語氣 (與現在/過去事實相反)、否定副詞倒裝、So/Such倒裝、ESP專業閱讀</td>
            <td>5,500 進階字</td>
            <td>學測模考前哨戰、TOEIC 750+</td>
          </tr>
          <tr>
            <th scope="row">高三十二年級 (G12)</th>
            <td>B2 ~ C1</td>
            <td>學測文意選填極速破題、多文本綜合閱讀、雙面論證英文寫作、國際檢定實戰</td>
            <td>7,000 高標字</td>
            <td>大學學測 (GSAT) 15級分頂標、統測、TOEIC 900+、SAT/GRE</td>
          </tr>
        </tbody>
      </table>
    </div>
  `;
}

// 3. 小升初 6 大核心時態與基礎語法銜接總覽表
function renderSixthBridgeTable() {
  return `
    <div class="lesson-table card" tabindex="0" role="region" aria-label="小升初 6 大核心時態與基礎語法銜接總覽表" style="margin:20px 0;padding:16px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px">
        <strong style="color:var(--wa-ink);font-size:15px">🎒 小升初 (國小銜接國中) 6 大核心時態與基礎語法銜接總覽表</strong>
        <span class="pill" style="font-size:11px;background:var(--wa-paper);color:var(--wa-wakatake-7)">國一免恐慌</span>
      </div>
      <table>
        <caption>國小升國中必備 6 大核心時態、句型公式與避雷指南</caption>
        <thead>
          <tr>
            <th scope="col">語法項目</th>
            <th scope="col">結構公式</th>
            <th scope="col">肯定句範例</th>
            <th scope="col">疑問句與否定句</th>
            <th scope="col">升國中關鍵題眼與易錯防呆</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">1. be 動詞現在式</th>
            <td>S + am / is / are + SC</td>
            <td>She is a diligent student.</td>
            <td>Is she a student? / She is not a student.</td>
            <td>主格單複數配合：I am, You are, He/She/It is, We/They are</td>
          </tr>
          <tr>
            <th scope="row">2. 現在簡單式 (三單)</th>
            <td>S + V(s/es)</td>
            <td>He plays basketball every day.</td>
            <td>Does he play? / He does not play.</td>
            <td>遇到 does/do 提問或否定，後方主動詞一律打回原形動詞！</td>
          </tr>
          <tr>
            <th scope="row">3. 現在進行式</th>
            <td>S + am/is/are + V-ing</td>
            <td>They are reading books now.</td>
            <td>Are they reading? / They aren't reading.</td>
            <td>缺一不可！不能寫 *They reading 或 *They are read</td>
          </tr>
          <tr>
            <th scope="row">4. 過去簡單式</th>
            <td>S + V-ed (或不規則)</td>
            <td>I visited Grandma yesterday.</td>
            <td>Did you visit? / I didn't visit.</td>
            <td>did 已經交代過去時間，後面動詞恢復原形！不規則動詞如 go➔went</td>
          </tr>
          <tr>
            <th scope="row">5. 未來式表達</th>
            <td>will + 原形 / be going to + 原形</td>
            <td>We will travel to Tainan next week.</td>
            <td>Will you travel? / We won't travel.</td>
            <td>will 後接原形；be going to 的 be 需隨主詞變化 (am/is/are)</td>
          </tr>
          <tr>
            <th scope="row">6. 情態助動詞</th>
            <td>S + can / may / must / should + 原形</td>
            <td>You must finish your homework.</td>
            <td>Can you swim? / You must not run.</td>
            <td>情態助動詞無人稱單複數變化，後方動詞絕對使用「原形動詞」</td>
          </tr>
        </tbody>
      </table>
    </div>
  `;
}

// 4. 國中教育會考英語科 A++ 滿分考點雙向細目總覽表
function renderJhCapMasteryTable() {
  return `
    <div class="lesson-table card" tabindex="0" role="region" aria-label="國中教育會考英語科 A++ 滿分考點雙向細目總覽表" style="margin:20px 0;padding:16px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px">
        <strong class="table-card-title">👑 國中教育會考 (CAP) 英語科 A++ 滿分考點雙向細目總覽表</strong>
        <span class="pill table-card-pill">會考頂標秘笈</span>
      </div>
      <table>
        <caption>心測中心教育會考題型分佈、素養考察方向與秒殺破題心訣</caption>
        <thead>
          <tr>
            <th scope="col">考點板塊</th>
            <th scope="col">題數佔比</th>
            <th scope="col">核心語法與考察能力</th>
            <th scope="col">典型命題題型</th>
            <th scope="col">考場秒殺技巧與避坑指南</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">單選基礎語法 (1-15題)</th>
            <td>約 35% (15 題)</td>
            <td>時態判定、授與動詞、感官動詞、代名詞格位、反身代名詞、名詞子句</td>
            <td>單句填空、時態配對</td>
            <td>先圈時間副詞與主詞單複數；30 秒內秒殺，為後續閱讀爭取時間</td>
          </tr>
          <tr>
            <th scope="row">生活情境圖表題組</th>
            <td>約 20% (8-10 題)</td>
            <td>非連續性文本轉譯：火車時刻表、展覽地圖、餐廳帳單折價券、氣象圖</td>
            <td>資訊查找、條件篩選</td>
            <td>先讀題目要問的人與條件，再回圖表精準定位，不需通讀所有無關文字</td>
          </tr>
          <tr>
            <th scope="row">克漏字篇章題組</th>
            <td>約 15% (6-8 題)</td>
            <td>篇章邏輯連貫性、轉折副詞 (However/Besides)、時態推進、關係代名詞</td>
            <td>故事敘事、科普說明</td>
            <td>讀空格前後各一句，確認上下文因果或轉折關係；切忌單看空格孤立判斷</td>
          </tr>
          <tr>
            <th scope="row">長篇閱讀測驗題組</th>
            <td>約 30% (12-14 題)</td>
            <td>跨學科議題、文化習俗、寓言哲理、作者寫作目的與細節推論</td>
            <td>主旨大意、推論題、代名詞指涉</td>
            <td>嚴防「常識腦補」非文本內容！正解必定能在文章中找到同義替換 (Paraphrase) 證據</td>
          </tr>
          <tr>
            <th scope="row">聽力測驗 (21 題)</th>
            <td>單獨評量 (21 題)</td>
            <td>辨識句意 (單句圖片)、基本問答 (生活情境反饋)、言談理解 (長對話/廣播)</td>
            <td>聽力三部曲</td>
            <td>播放前利用間隙先掃視題目選項；留意連音、弱讀與說話者語調 (升降調暗示意圖)</td>
          </tr>
        </tbody>
      </table>
    </div>
  `;
}

// 5. 高中先修 5 大核心矩陣速查表
function renderArchPrerequisiteTable() {
  return `
    <div class="lesson-table card" tabindex="0" role="region" aria-label="高中先修 5 大核心矩陣速查表" style="margin:20px 0;padding:16px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px">
        <strong class="table-card-title">🏛️ 高中先修 5 大核心矩陣速查表 (High School Prerequisite Matrix)</strong>
        <span class="pill table-card-pill">銜接高中學測頂標</span>
      </div>
      <table>
        <caption>高中先修核心模組、學測指標與自主檢核規準</caption>
        <thead>
          <tr>
            <th scope="col">先修模組</th>
            <th scope="col">核心句型與規則</th>
            <th scope="col">高中課堂與大考要求</th>
            <th scope="col">自學檢核規準 (自我檢視)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">1. 時態與被動語態</th>
            <td>五大時態矩陣 + be p.p. 被動變身法則</td>
            <td>熟練現在完成進行式、過去完成式與情態被動語態在論文中的應用</td>
            <td>能否在 5 秒內判斷動詞時態與主被動語態？</td>
          </tr>
          <tr>
            <th scope="row">2. 複合句與連接詞</th>
            <td>等立連接詞 (FANBOYS) vs 從屬副詞子句 (because/although/if)</td>
            <td>杜絕中文「因為…所以…」雙重連接病句，精準掌握標點符號與子句結構</td>
            <td>能否正確書寫帶逗號的複雜主從複合句？</td>
          </tr>
          <tr>
            <th scope="row">3. 八大詞性與詞綴</th>
            <td>詞綴 (un-, dis-, -tion, -ment, -ful, -ize) 衍生詞族轉換</td>
            <td>高中單字倍增必備！看到生詞能依據字首字根字尾推測詞性與詞義</td>
            <td>能否將一個基底詞衍生出名詞、形容詞與副詞？</td>
          </tr>
          <tr>
            <th scope="row">4. 音標與發音規律</th>
            <td>44 個 KK 音標發音、母音長短音、雙音節/多音節重音規則</td>
            <td>見字直讀、聽音拼寫，擺脫逐字母死背；口語朗讀具備適當節奏與語調</td>
            <td>能否依據音標正確發出重音節並查閱字典？</td>
          </tr>
          <tr>
            <th scope="row">5. 核心詞彙網絡</th>
            <td>高中必背動詞搭配詞 (Collocations) 與專屬介系詞綁定</td>
            <td>學測綜合測驗克漏字得分關鍵！背單字需打包「動詞 + 名詞 + 介系詞」</td>
            <td>能否流暢使用 make an effort, pay attention to 等搭配？</td>
          </tr>
        </tbody>
      </table>
    </div>
  `;
}

// 6. 大考題目三層排雷與秒殺思維流程圖
function renderExamSolvingFlowchartDiagram() {
  return `
    <div class="lesson-visual-diagram card" style="background:var(--wa-paper);border:1px solid var(--wa-line-strong);padding:18px;margin:20px 0;border-radius:12px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px">
        <strong style="color:var(--wa-ink);font-size:15px">🎯 大考實戰解題「三層排雷」黃金思維流程圖</strong>
        <span class="pill" style="font-size:11px;background:var(--wa-paper);color:var(--wa-wakatake-7)">作答習慣檢查表</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(min(100%, 220px), 1fr));gap:12px">
        <div style="background:var(--wa-wash);border:1px solid var(--wa-ai-2);border-radius:8px;padding:12px">
          <div style="font-weight:700;color:var(--wa-ai-7);font-size:13px;margin-bottom:6px">【第 1 層：圈出題眼】</div>
          <div style="font-size:12px;color:var(--wa-ink);line-height:1.5">
            先看空格前後詞、時間副詞 (yesterday, since)、主詞單複數或連接詞，3 秒內鎖定命題考點！
          </div>
        </div>
        <div style="background:var(--wa-paper);border:1px solid var(--wa-yamabuki-2);border-radius:8px;padding:12px">
          <div style="font-weight:700;color:var(--wa-akane-7);font-size:13px;margin-bottom:6px">【第 2 層：排除干擾】</div>
          <div style="font-size:12px;color:var(--wa-ink);line-height:1.5">
            運用語法排雷法：剔除主謂不一致項、時態錯配項、無被動標記項，快速將四選一縮減至二選一。
          </div>
        </div>
        <div style="background:var(--wa-paper);border:1px solid var(--wa-wakatake-2);border-radius:8px;padding:12px">
          <div style="font-weight:700;color:var(--wa-wakatake-7);font-size:13px;margin-bottom:6px">【第 3 層：語境驗證】</div>
          <div style="font-size:12px;color:var(--wa-ink);line-height:1.5">
            將選定答案代回原句通讀一遍，確認句意邏輯是否通暢、搭配詞是否自然，完成雙重驗收！
          </div>
        </div>
      </div>
    </div>
  `;
}

// 7. 七大考制題型難度、命題核心與解題破局策略全景對照表
function renderExamTracksComparisonTable() {
  return `
    <div class="lesson-table card" tabindex="0" role="region" aria-label="七大考制官方格式、命題核心與解題策略對照表" style="margin:20px 0;padding:16px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px">
        <strong class="table-card-title">📊 七大考制官方格式、命題核心與解題策略對照表</strong>
        <span class="pill table-card-pill">考科全景速覽</span>
      </div>
      <table>
        <caption>官方格式於 2026-11-28 查核；策略為本站教學建議。詳細來源與得分地圖見「考試對標羅盤」。</caption>
        <thead>
          <tr>
            <th scope="col">考科考制</th>
            <th scope="col">適用對象與目標</th>
            <th scope="col">官方格式</th>
            <th scope="col">命題思維與能力考察</th>
            <th scope="col">破局思維與答題策略</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">國中會考 (CAP)</th>
            <td>國三畢業生 · 升高中職</td>
            <td>閱讀 4 選 1 共 40–45 題（60 分鐘）＋聽力 3 選 1 共 20–30 題（25 分鐘）；閱讀分精熟／基礎／待加強，聽力分基礎／待加強</td>
            <td>國中常用字詞與句型、生活情境、圖表與非連續文本</td>
            <td>單題先圈時間詞與連接詞；圖表題先讀題目條件再回圖定位</td>
          </tr>
          <tr>
            <th scope="row">技專統測 (TVE)</th>
            <td>技術型高中 · 四技二專</td>
            <td>共同科目英文 100 分鐘：字彙 10、對話 10、綜合測驗 8、閱讀 14（各 2 分）＋非選擇題 16 分（填充、句子重組、中譯英）</td>
            <td>生活與職場情境、對話應答、公告與電郵閱讀、基本句型產出</td>
            <td>對話題看空格下一句；重組先找主詞與主要動詞，再套句型</td>
          </tr>
          <tr>
            <th scope="row">高中學測 (GSAT)</th>
            <td>高三 · 大學申請</td>
            <td>100 分鐘：選擇題 46 題 62%（詞彙、綜合、文意選填、篇章結構 4 空 5 選項、閱讀）＋混合題 10%＋中譯英 8%＋作文 20%；15 級分</td>
            <td>高中字彙與搭配、篇章組織、跨段落與圖文整合、寫作</td>
            <td>文意選填先判斷詞性；篇章結構看空格前後句，5 選 4 一定有一句放不進去</td>
          </tr>
          <tr>
            <th scope="row">多益測驗 (TOEIC L&amp;R)</th>
            <td>大學畢業門檻 · 職場</td>
            <td>聽力 100 題 45 分鐘（Part 1–4）＋閱讀 100 題 75 分鐘（Part 5–7）；10–990 分</td>
            <td>職場與日常情境、同義改寫、多篇文件交叉比對</td>
            <td>Part 5 先看空格修飾誰；Part 7 把題目條件逐條對回文件</td>
          </tr>
          <tr>
            <th scope="row">SAT Reading and Writing</th>
            <td>美國大學申請</td>
            <td>兩模組各 27 題 32 分鐘，第二模組依表現選路；200–800</td>
            <td>字義與文本結構、證據與推論、標準英語規範、轉折與修辭</td>
            <td>先寫出兩句關係再選轉折；標點題先數完整句子</td>
          </tr>
          <tr>
            <th scope="row">GRE Verbal</th>
            <td>研究所申請</td>
            <td>12 題 18 分鐘＋15 題 23 分鐘；Text Completion、Sentence Equivalence（六選二）、閱讀；130–170</td>
            <td>學術詞彙在語境中的意思、轉折與讓步、論證閱讀</td>
            <td>先自己填一個詞再看選項；選二題要兩個字放進去意思相同</td>
          </tr>
          <tr>
            <th scope="row">GMAT Verbal</th>
            <td>商學院申請</td>
            <td>23 題 45 分鐘：Critical Reasoning＋Reading Comprehension；60–90（總分 205–805 另含 Quant 與 Data Insights）</td>
            <td>因果推論、隱含假設、對照組、作者立場與限制</td>
            <td>假設題用否定測試；因果結論先找替代原因</td>
          </tr>
        </tbody>
      </table>
    </div>
  `;
}

function renderStageQuickNav() {
  const isElem = (/^g[3-6]$/.test(activeGradeId) || page === 'sixth') && page === 'curriculum108';
  const isJh = (['g7', 'g8', 'g9'].includes(activeGradeId) || page === 'jh') && page === 'curriculum108';
  const isSh = (['g10', 'g11', 'g12'].includes(activeGradeId) || page === 'arch') && page === 'curriculum108';

  return `
    <nav class="stage-quick-nav-bar" aria-label="教育階段快速直達導航">
      <div class="stage-nav-inner">
        <div class="stage-nav-title">
          <span class="stage-pulse"></span>
          <strong>快速直達課程：</strong>
        </div>
        <div class="stage-tags-group">
          <!-- 🎒 國小英文 Tag -->
          <button class="stage-tag-btn stage-tag-elem ${isElem ? 'is-active' : ''}" data-quick-stage="elementary" title="點擊直達國小三至六年級課程">
            <span class="stage-emoji">🎒</span>
            <span class="stage-name">國小英文</span>
            <span class="stage-badge">G3-G6 · Pre-A1~A1 (${UNIFIED_GRADES.filter(g => /^g[3-6]$/.test(g.gradeId)).reduce((n, g) => n + g.semesters.reduce((m, s) => m + s.units.length, 0), 0)}單元)</span>
          </button>

          <!-- 🏫 國中英文 Tag -->
          <button class="stage-tag-btn stage-tag-jh ${isJh ? 'is-active' : ''}" data-quick-stage="junior" title="點擊直達國中七至九年級會考課程">
            <span class="stage-emoji">🏫</span>
            <span class="stage-name">國中英文</span>
            <span class="stage-badge">G7-G9 · A1~B1 (17單元)</span>
          </button>

          <!-- 🎓 高中英文 Tag -->
          <button class="stage-tag-btn stage-tag-sh ${isSh ? 'is-active' : ''}" data-quick-stage="senior" title="點擊直達高中十至十二年級學測統測課程">
            <span class="stage-emoji">🎓</span>
            <span class="stage-name">高中英文</span>
            <span class="stage-badge">G10-G12 · B1~C1 (36單元)</span>
          </button>
        </div>
      </div>
    </nav>
  `;
}

function renderEnglishLevelTestTopBanner(currentPage) {
  if (currentPage === 'diagnostic') return '';
  if (['listening','grammar'].includes(currentPage)) return '';
  return `
    <div class="level-test-top-banner" style="background:linear-gradient(90deg,var(--wa-solid-ink) 0%,var(--wa-ai-solid) 50%,var(--wa-ai-solid) 100%);color:var(--wa-on-solid);padding:12px 18px;border-radius:10px;margin-bottom:16px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;border:1px solid var(--wa-ai-3);box-shadow:0 4px 14px rgba(14,165,233,0.25)">
      <div style="display:flex;align-items:center;gap:12px;font-size:14px;flex:1;min-width:260px">
        <span style="font-size:22px;line-height:1">🎯</span>
        <div>
          <strong style="color:var(--wa-ai-3);font-size:15px">【英語練習檢核】跨主題作答回顧：</strong>
          <span style="color:var(--wa-on-solid);font-size:13px">從基礎句型到進階閱讀抽題練習，作答後依錯題選擇複習單元。</span>
        </div>
      </div>
      <button class="btn" data-nav="diagnostic" style="background:var(--wa-ai-3);color:var(--wa-ink);font-weight:700;font-size:13px;padding:8px 18px;border:none;border-radius:8px;cursor:pointer;white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,0.25);display:inline-flex;align-items:center;gap:6px">
        <span>開始練習</span>
        <span>→</span>
      </button>
    </div>
  `;
}

function renderMobileBottomNav(currentPage) {
  const isCurriculum = ['curriculum108', 'junyi', 'sixth', 'jh', 'arch', 'chapter', 'handouts'].includes(currentPage);
  const isKnowledge = ['knowledge', 'knowledgePoint', 'grammar', 'listening'].includes(currentPage);
  const isDiag = currentPage === 'diagnostic';
  const isWords = ['wordpractice', 'flashcards', 'schoolwords', 'affixes', 'phonics', 'studio'].includes(currentPage);

  return `
    <nav class="mobile-bottom-nav" aria-label="手機直式快速導航">
      <button class="mobile-nav-btn ${isCurriculum ? 'active' : ''}" data-nav="curriculum108" aria-label="前往學年課程地圖">
        <span class="mobile-nav-icon">🏫</span>
        <span class="mobile-nav-label">課程</span>
      </button>
      <button class="mobile-nav-btn ${isKnowledge ? 'active' : ''}" data-nav="knowledge" aria-label="前往知識點教室">
        <span class="mobile-nav-icon">🧩</span>
        <span class="mobile-nav-label">知識點</span>
      </button>
      <button class="mobile-nav-btn ${isDiag ? 'active' : ''}" data-nav="diagnostic" aria-label="前往英語練習檢核">
        <span class="mobile-nav-icon">🎯</span>
        <span class="mobile-nav-label">測驗</span>
      </button>
      <button class="mobile-nav-btn ${isWords ? 'active' : ''}" data-nav="wordpractice" aria-label="前往單字字卡練習">
        <span class="mobile-nav-icon">🗂️</span>
        <span class="mobile-nav-label">單字</span>
      </button>
      <button class="mobile-nav-btn" data-toggle-reading-drawer="true" aria-label="開啟閱讀色調與字體設定">
        <span class="mobile-nav-icon">⚙️</span>
        <span class="mobile-nav-label">閱讀設定</span>
      </button>
    </nav>
  `;
}

function shell(body) {
  const nav = [
    ['diagnostic', '00', '🎯 英語練習檢核'],
    ['listening', '🎧', '通勤聽課'],
    ['wordaudio', '🎵', '單字 MP3 播放練習'],
    ['grammar', '🧩', '圖解文法專區'],
    ['knowledge', '01', '知識點教室'],
    ['schoolwords', '02', '國小・國中單字複習'],
    ['curriculum108', '03', '學年課程地圖'],
    ['phonics', '04', '自然拼讀與發音'],
    ['matrix', '05', '課綱對照'],
    ['standards', '05a', '📜 108 課綱學習重點地圖'],
    ['junyi', '06', '單元微課'],
    ['sixth', '07', '國小銜接教材'],
    ['jh', '08', '國中閱讀與會考'],
    ['arch', '09', '高中句法與閱讀'],
    ['handouts', '10', '列印學習講義'],
    ['chapter', '11', '核心教學章節'],
    ['wordpractice', '12', '9,500 張字卡學習'],
    ['flashcards', '12a', '搜尋全部字卡'],
    ['affixes', '12b', '字首・字尾學習館'],
    ['studio', '13', '合成語音練習'],
    ['benchmark', '14', '🧭 考試對標羅盤'],
    ['exams', '14a', '考試練習與資源'],
    ['today', '15', '課程地圖：挑今天的單元'],
    ['progress', '16', '學習紀錄']
  ];

  const summary = junyi.getSummary();

  const pageTitles = {
    wordaudio: '單字 MP3 播放練習',
    listening: '🎧 通勤聽課教室',
    grammar: '🧩 圖解文法專區',
    diagnostic: '🎯 英文程度檢定',
    affixes: '字首・字尾學習館',
    wordpractice: '9,500 張字卡學習',
    schoolwords: '國小・國中單字複習',
    knowledge: '知識點教室', knowledgePoint: '知識點教學',
    curriculum108: '108 課綱英語全學年課程地圖',
    phonics: '自然拼讀 (Phonics) 與發音規則全景大師課 (見字能讀·聽音能寫)',
    flashcards: '多階層英語單字與核心片語記憶閃卡館 (3D翻轉·合成語音)',
    matrix: '108 課綱與 CEFR 評量指引總體檢核矩陣（全學年單元與章節）',
    standards: '108 課綱學習重點地圖',
    junyi: '自主微課與鷹架館 (42 致命陷阱避雷雷達)',
    sixth: '國小六年級小升初 (8 單元名師講義)',
    jh: '國中英語學習路線與備考',
    arch: '高中先修專題 (5 大核心矩陣)',
    handouts: 'A4 考前講義列印庫 (14 學期全收錄)',
    chapter: '考制核心課綱與 CEFR 教學模組 (Duolingo 示範章節 J1)',
    studio: '單字會話合成語音點讀館',
    benchmark: '考試對標羅盤：會考、統測、學測到 TOEIC・SAT・GRE・GMAT',
    exams: '考試練習與官方試題資源',
    today: '學年課程地圖・挑今天要學的單元',
    progress: '我的學習軌跡、經驗值與素養勳章'
  };
  const currentTitle = pageTitles[page] || '108 課綱英語旗艦平台';

  return `
    <div class="shell">
      <aside class="side">
        <div class="brand">English<span> Quest.</span></div>
        <div class="edition">英語自學 · 理解與應用</div><div class="mobile-learning-entry"><a href="#listening">🎧 通勤會話快播</a><a href="#wordaudio">▶ 選單字集・聽讀</a><a href="#flashcards">⚡ 單字片語閃卡</a><a href="mnemonics/index.html">💡 1,000 字聯想記憶卡</a><a href="roots/index.html">🧩 500 組字根字族</a><a href="EN/">English Academy ↗</a></div>

        <div class="user-xp-pill" style="background:rgba(255,255,255,0.08);padding:10px 14px;border-radius:10px;margin-bottom:18px;border:1px solid rgba(255,255,255,0.12)">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--wa-faint);margin-bottom:4px">
            <span>✨ 精熟經驗值 (XP)</span>
            <strong style="color:var(--mint);font-size:15px">${summary.xp} XP</strong>
          </div>
          <div style="display:flex;gap:12px;font-size:11px;color:var(--wa-line-strong)">
            <span>⭐ 精熟: ${summary.masteredCount} / ${summary.totalUnitsCount} 單元</span>
            <span>🔥 連續: ${summary.streak} 天</span>
          </div>
        </div>

        <details class="site-menu" ${typeof window !== 'undefined' && window.innerWidth <= 768 ? '' : 'open'}><summary>學習導覽</summary><nav class="nav" aria-label="主要導覽">
<a href="#home">⌂ 首頁</a><a href="path/">從零到近母語</a><a href="path/#exams">全路徑英美考試</a><a href="path/#materials">學習資料方案</a><a href="fluency/">聽說讀實戰</a><a href="#words">Aa 學單字</a><a href="#advanced">◇ C1→C2 精進課程</a><a href="quest/">✦ 玩遊戲</a><a href="#wordaudio">♫ MP3 聽讀</a><a href="mnemonics/">💡 聯想記憶</a><a href="roots/">🌱 字根字族</a><a href="#knowledge">▤ 教材總覽</a><details><summary>課程、練習與工具</summary><button data-toggle-reading-drawer="true">閱讀設定</button>${nav.map(([id,num,label])=>`<a href="#${id}">${label}</a>`).join('')}</details>
        </nav></details>
        <div class="side-foot">
          <strong>108課綱・自學教材持續更新</strong><br>
          國小、國中與高中教材<br>
          <span style="font-size:11px;color:var(--wa-faint)">Self-Paced Mastery × SLA Cognitive Engine</span>
        </div>
      </aside>

      <div class="main-wrapper">
        <details class="reading-settings"><summary>閱讀設定 · 字體與顯示</summary>${renderDisplayToolbar(currentTitle)}</details>
        ${['knowledge', 'curriculum108'].includes(page) ? '<details class="quick-review-options"><summary>📱 通勤會話・單字・片語集快選 · 一鍵自動播放</summary>' + renderFlashcardQuickPlay() + '</details>' : ''}


        <main class="main" id="main-content">
          ${body}
        </main>
      </div>
    </div>
    ${renderMobileBottomNav(page)}
    ${renderReadingDrawer(currentTitle)}
  `;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 1. 108 課綱學年與學期地圖 (Curriculum 108 Navigator)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function curriculum108Page() {
  const currentGrade = UNIFIED_GRADES.find(g => g.gradeId === activeGradeId) || UNIFIED_GRADES[0];
  const currentSem = currentGrade.semesters.find(s => s.semId === activeSemId) || currentGrade.semesters[0];

  return `
    <div class="header-block">
      <div class="pill">🏫 108 課綱學年與學期導覽 · 依程度選擇單元</div>
      <h1 style="margin:8px 0">教育部 108 課綱英語文全學年課程地圖 (雙倍優質內容版)</h1>
      <p style="color:var(--text-muted);margin:0;font-size:15px">
        完整橫跨國小第三階段 (6上/6下)、國中第四階段 (7上至9下會考)、高中第五階段 (10上至12下學測/統測/國際認證)。
        依年級與主題整理概念、例句、閱讀與練習；請從目前需要複習的單元開始，作答後依解析訂正。
      </p>
    </div>

    <!-- 🎯 30題全階程度確認測驗醒目 Hero Banner -->
    <div class="card" style="margin-bottom:20px;background:linear-gradient(135deg, var(--wa-ai-solid) 0%, var(--wa-ai-solid) 50%, var(--wa-ai-solid) 100%);color:var(--wa-on-solid);border-radius:14px;padding:24px;border:1px solid rgba(255,255,255,0.2);box-shadow:0 10px 25px -5px rgba(49,46,129,0.4)">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px">
        <div style="max-width:700px">
          <span class="pill" style="background:var(--wa-line);color:var(--wa-ai-9);font-weight:700;font-size:12px;margin-bottom:8px">🎯 跨主題練習檢核</span>
          <h2 style="margin:8px 0 10px;font-size:22px;color:var(--wa-on-solid)">30 題英語練習檢核（基礎語法至進階閱讀題型）</h2>
          <p style="color:var(--wa-ai-2);margin:0 0 16px;font-size:14px;line-height:1.6">
            用約 25 分鐘練習不同主題；作答後查看逐題解析與複習建議。結果是本站練習回饋，不換算正式考試分數。
          </p>
          <div style="display:flex;gap:12px;flex-wrap:wrap">
            <button class="btn" data-nav="diagnostic" style="background:var(--wa-ai-3);color:var(--wa-ink);font-weight:700;padding:10px 24px;border:none;border-radius:8px;box-shadow:0 4px 12px rgba(56,189,248,0.3)">
              🚀 立即進入 30 題程度確認測驗
            </button>
          </div>
        </div>
        <div style="text-align:center;background:rgba(255,255,255,0.08);padding:18px 24px;border-radius:12px;border:1px solid rgba(255,255,255,0.15)">
          <div style="font-size:32px">🪜</div>
          <div style="font-weight:700;color:var(--mint);font-size:15px;margin-top:4px">8 大難度階梯</div>
          <div style="font-size:12px;color:var(--wa-line-strong)">2,000 題全階題庫 (零重複)</div>
        </div>
      </div>
    </div>

    <!-- 📋 108 課綱與 CEFR 評量指引總體檢核矩陣 & Duolingo 示範章節快速入口 -->
    <div class="card" style="margin-bottom:20px;background:linear-gradient(135deg, var(--wa-paper) 0%, var(--wa-paper) 100%);border:1px solid var(--wa-wakatake-2);border-radius:12px;padding:16px 20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;box-shadow:var(--shadow-sm)">
      <div>
        <div style="display:flex;align-items:center;gap:8px">
          <span style="font-size:22px">📋</span>
          <strong style="font-size:16px;color:var(--wa-wakatake-7)">108 課綱與 CEFR 評量指引總體檢核矩陣</strong>
          <span class="chip" style="background:var(--wa-wakatake-2);color:var(--wa-wakatake-7);font-weight:700">主題對照索引</span>
        </div>
        <p style="margin:4px 0 0;font-size:13.5px;color:var(--wa-wakatake-7);line-height:1.5">
          彙整全站 61 個學年單元與 27 個考試主題章節，供選課與自我檢核參考；對照標籤仍需逐項核實。
        </p>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button class="btn" data-nav="matrix" style="background:var(--wa-wakatake-solid);color:var(--wa-on-solid);font-weight:700;padding:8px 20px;border-radius:20px;border:none">
          📋 開啟總體檢核矩陣 ➔
        </button>
        <button class="btn quiet" data-duo-action="open" style="border:1px solid var(--wa-wakatake-5);color:var(--wa-wakatake-7);font-weight:700;padding:8px 18px;border-radius:20px;background:var(--card-bg, var(--wa-card))">
          🎮 Duolingo 闖關 (示範章節 J1)
        </button>
    </div>

    <!-- 🔤 自然拼讀大師課 & 🗂️ 全階記憶閃卡館 核心雙擎橫幅 -->
    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(min(100%, 320px), 1fr));gap:16px;margin-bottom:20px">
      <!-- 自然拼讀大師課 -->
      <div class="card" style="background:linear-gradient(135deg, var(--wa-paper) 0%, var(--wa-yamabuki-1) 100%);border:2px solid var(--wa-yamabuki-2);display:flex;flex-direction:column;justify-content:space-between;border-radius:12px;padding:20px">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
            <span class="pill" style="background:var(--wa-yamabuki-3);color:var(--wa-on-solid);font-weight:700;font-size:11px">核心基礎 · 見字能讀</span>
            <span style="font-size:24px">🔤</span>
          </div>
          <h3 style="margin:4px 0 6px;color:var(--wa-akane-7);font-size:18px">自然拼讀與發音規則全景大師課</h3>
          <p style="font-size:13px;color:var(--wa-akane-7);margin:0 0 14px;line-height:1.5">
            從 26 字母基礎音、CVC 短母音到 Magic E 長母音、母音團隊、Bossy R 與多音節直讀拆解法。附口腔發音器官圖示與長單字音節解碼器！
          </p>
        </div>
        <button class="btn" data-nav="phonics" style="background:var(--wa-yamabuki-solid);color:var(--wa-on-solid);font-weight:700;padding:10px 18px;border:none;border-radius:8px;box-shadow:0 3px 8px rgba(217,119,6,0.3)">
          🔤 進入自然拼讀大師課 ➔
        </button>
      </div>

      <!-- 全階記憶閃卡館 -->
      <div class="card" style="background:linear-gradient(135deg, var(--wa-wash) 0%, var(--wa-line) 100%);border:2px solid var(--wa-ai-2);display:flex;flex-direction:column;justify-content:space-between;border-radius:12px;padding:20px">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
            <span class="pill" style="background:var(--wa-ai-solid);color:var(--wa-on-solid);font-weight:700;font-size:11px">分級背誦 · 真人語音</span>
            <span style="font-size:24px">🗂️</span>
          </div>
          <h3 style="margin:4px 0 6px;color:var(--wa-ai-7);font-size:18px">全階英語單字與核心片語記憶閃卡館</h3>
          <p style="font-size:13px;color:var(--wa-ai-9);margin:0 0 14px;line-height:1.5">
            小學 1,000 字、國中會考 2,000 字、高中學測 3,000 字與核心動詞片語、TOEIC、Digital SAT、GRE 與 GMAT。支援 3D 翻轉卡片、KK音標與自動輪播聽讀！
          </p>
        </div>
        <button class="btn" data-nav="flashcards" style="background:var(--wa-ai-solid);color:var(--wa-on-solid);font-weight:700;padding:10px 18px;border:none;border-radius:8px;box-shadow:0 3px 8px rgba(37,99,235,0.3)">
          🗂️ 進入記憶閃卡館開始背誦 ➔
        </button>
      </div>
    </div>

    ${render108ProgressionDiagram()}
    ${render108GradesTable()}

    <aside class="card"><h2>如何使用這份教材</h2><p>先閱讀概念與例句，再獨立作答，依解析訂正。課綱標籤是編排參考，尚需逐項核對；教材數量與點擊次數不代表能力精熟。</p><p>本站的測驗僅提供練習回饋，不換算 CEFR 或正式考試分數。</p></aside>
    <!-- 🎒 國小英文 · 🏫 國中英文 · 🎓 高中英文 三大學段核心直達標籤卡 -->
    <div style="margin:24px 0 16px">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px">
        <span style="font-size:20px">🧭</span>
        <strong style="font-size:16px;color:var(--wa-ink)">三大教育階段快速直達館（點擊按鍵切換對應課程）：</strong>
      </div>
      <div class="stage-hub-grid" style="display:grid;grid-template-columns:repeat(auto-fit, minmax(min(100%, 280px), 1fr));gap:16px">
        <!-- 國小卡 -->
        <div class="card stage-hub-card ${activeGradeId === 'g6' ? 'hub-card-active' : ''}" style="background:linear-gradient(135deg, var(--wa-paper) 0%, var(--wa-wakatake-1) 100%);border:2px solid ${activeGradeId === 'g6' ? 'var(--wa-wakatake-5)' : 'var(--wa-wakatake-2)'};border-radius:14px;padding:18px;display:flex;flex-direction:column;justify-content:space-between">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span class="chip" style="background:var(--wa-wakatake-solid);color:var(--wa-on-solid);font-weight:700">Pre-A1 ~ A1</span>
              <span style="font-size:28px">🎒</span>
            </div>
            <h3 style="margin:8px 0 4px;color:var(--wa-wakatake-7);font-size:18px">國小英文 (Grade 6)</h3>
            <p style="font-size:13px;color:var(--wa-wakatake-7);margin:0 0 12px;line-height:1.5">
              涵蓋 6上 (6A) 與 6下 (6B) 共 8 大核心單元、Sixth 小升初講義、日常生活情境與 1,000 必備單字。
            </p>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px">
              <button class="btn small" data-quick-grade="g6" style="background:var(--card-bg, var(--wa-card));color:var(--wa-wakatake-7);border:1px solid var(--wa-wakatake-2);font-size:12px;padding:4px 10px">6A 上學期</button>
              <button class="btn small" data-quick-grade="g6" style="background:var(--card-bg, var(--wa-card));color:var(--wa-wakatake-7);border:1px solid var(--wa-wakatake-2);font-size:12px;padding:4px 10px">6B 下學期</button>
              <button class="btn small" data-nav="sixth" style="background:var(--card-bg, var(--wa-card));color:var(--wa-wakatake-7);border:1px solid var(--wa-wakatake-2);font-size:12px;padding:4px 10px">Sixth 講義</button>
            </div>
          </div>
          <button class="btn" data-quick-stage="elementary" style="background:var(--wa-wakatake-solid);color:var(--wa-on-solid);font-weight:700;border:none;border-radius:8px;padding:9px;width:100%">
            直達 國小英文課程 ➔
          </button>
        </div>

        <!-- 國中卡 -->
        <div class="card stage-hub-card ${['g7','g8','g9'].includes(activeGradeId) ? 'hub-card-active' : ''}" style="background:linear-gradient(135deg, var(--wa-paper) 0%, var(--wa-wash) 100%);border:2px solid ${['g7','g8','g9'].includes(activeGradeId) ? 'var(--wa-ai-5)' : 'var(--wa-ai-3)'};border-radius:14px;padding:18px;display:flex;flex-direction:column;justify-content:space-between">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span class="chip" style="background:var(--wa-ai-solid);color:var(--wa-on-solid);font-weight:700">A1 ~ B1</span>
              <span style="font-size:28px">🏫</span>
            </div>
            <h3 style="margin:8px 0 4px;color:var(--wa-ai-7);font-size:18px">國中英文 (Grades 7–9)</h3>
            <p style="font-size:13px;color:var(--wa-ai-7);margin:0 0 12px;line-height:1.5">
              橫跨 7年級、8年級與 9年級會考衝刺共 17 大單元、JH 國中會考 16 大主題全案與 2,000 參考單字。
            </p>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px">
              <button class="btn small" data-quick-grade="g7" style="background:var(--card-bg, var(--wa-card));color:var(--wa-ai-7);border:1px solid var(--wa-ai-3);font-size:12px;padding:4px 10px">七年級</button>
              <button class="btn small" data-quick-grade="g8" style="background:var(--card-bg, var(--wa-card));color:var(--wa-ai-7);border:1px solid var(--wa-ai-3);font-size:12px;padding:4px 10px">八年級</button>
              <button class="btn small" data-quick-grade="g9" style="background:var(--card-bg, var(--wa-card));color:var(--wa-ai-7);border:1px solid var(--wa-ai-3);font-size:12px;padding:4px 10px">九年級會考</button>
              <button class="btn small" data-nav="jh" style="background:var(--card-bg, var(--wa-card));color:var(--wa-ai-7);border:1px solid var(--wa-ai-3);font-size:12px;padding:4px 10px">JH 會考館</button>
            </div>
          </div>
          <button class="btn" data-quick-stage="junior" style="background:var(--wa-ai-solid);color:var(--wa-on-solid);font-weight:700;border:none;border-radius:8px;padding:9px;width:100%">
            直達 國中英文課程 ➔
          </button>
        </div>

        <!-- 高中卡 -->
        <div class="card stage-hub-card ${['g10','g11','g12'].includes(activeGradeId) ? 'hub-card-active' : ''}" style="background:linear-gradient(135deg, var(--wa-paper) 0%, var(--wa-wash) 100%);border:2px solid ${['g10','g11','g12'].includes(activeGradeId) ? 'var(--wa-fuji-7)' : 'var(--wa-fuji-3)'};border-radius:14px;padding:18px;display:flex;flex-direction:column;justify-content:space-between">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span class="chip" style="background:var(--wa-fuji-solid);color:var(--wa-on-solid);font-weight:700">B1 ~ C1</span>
              <span style="font-size:28px">🎓</span>
            </div>
            <h3 style="margin:8px 0 4px;color:var(--wa-fuji-9);font-size:18px">高中英文 (Grades 10–12)</h3>
            <p style="font-size:13px;color:var(--wa-fuji-7);margin:0 0 12px;line-height:1.5">
              貫通 高一、高二與高三大考巔峰共 36 大單元、Arch 先修專題、學測統測篇章與 3,000 大考核心片語。
            </p>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px">
              <button class="btn small" data-quick-grade="g10" style="background:var(--card-bg, var(--wa-card));color:var(--wa-fuji-7);border:1px solid var(--wa-fuji-3);font-size:12px;padding:4px 10px">高一 (G10)</button>
              <button class="btn small" data-quick-grade="g11" style="background:var(--card-bg, var(--wa-card));color:var(--wa-fuji-7);border:1px solid var(--wa-fuji-3);font-size:12px;padding:4px 10px">高二 (G11)</button>
              <button class="btn small" data-quick-grade="g12" style="background:var(--card-bg, var(--wa-card));color:var(--wa-fuji-7);border:1px solid var(--wa-fuji-3);font-size:12px;padding:4px 10px">高三大考</button>
              <button class="btn small" data-nav="arch" style="background:var(--card-bg, var(--wa-card));color:var(--wa-fuji-7);border:1px solid var(--wa-fuji-3);font-size:12px;padding:4px 10px">Arch 先修</button>
            </div>
          </div>
          <button class="btn" data-quick-stage="senior" style="background:var(--wa-fuji-solid);color:var(--wa-on-solid);font-weight:700;border:none;border-radius:8px;padding:9px;width:100%">
            直達 高中英文課程 ➔
          </button>
        </div>
      </div>
    </div>

    <!-- 年級切換 Pills -->
    <div class="grade-tabs" style="display:flex;gap:8px;overflow-x:auto;padding-bottom:12px;margin:20px 0;border-bottom:1px solid var(--line)">
      ${UNIFIED_GRADES.map(g => {
        let prefix = '🎒 ';
        if (['g7','g8','g9'].includes(g.gradeId)) prefix = '🏫 ';
        else if (['g10','g11','g12'].includes(g.gradeId)) prefix = '🎓 ';
        return `
          <button class="btn ${g.gradeId === activeGradeId ? 'primary' : 'quiet'}" data-select-grade="${g.gradeId}" style="white-space:nowrap;padding:10px 18px;border-radius:24px;font-size:14px">
            ${prefix}${g.title}
          </button>
        `;
      }).join('')}
    </div>

    <!-- 當前年級卡片 -->
    <div class="card" style="margin-bottom:24px;background:linear-gradient(135deg, var(--wa-solid-ink) 0%, var(--wa-ai-solid) 100%);color:var(--wa-on-solid)">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px">
        <div>
          <span style="background:rgba(255,255,255,0.2);padding:4px 10px;border-radius:6px;font-size:12px;font-weight:600">${currentGrade.stage}</span>
          <h2 style="margin:10px 0 6px;color:var(--wa-on-solid)">${currentGrade.title}</h2>
          <p style="margin:0;color:var(--wa-line-strong);font-size:14px;max-width:700px">${currentGrade.desc}</p>
        </div>
        <div style="background:rgba(255,255,255,0.1);padding:12px 18px;border-radius:12px;text-align:right">
          <div style="font-size:12px;color:var(--wa-ai-3)">${currentGrade.badge}</div>
          <div style="font-size:18px;font-weight:700;color:var(--wa-wakatake-3);margin-top:4px">${currentGrade.semesters.length} 個學期學程 · ${currentGrade.semesters.reduce((acc, s) => acc + s.units.length, 0)} 個核心單元</div>
        </div>
      </div>
    </div>

    <!-- 上下學期切換 Tabs -->
    <div style="display:flex;gap:12px;margin-bottom:20px">
      ${currentGrade.semesters.map(s => `
        <button class="btn ${s.semId === activeSemId ? 'primary' : 'quiet'}" data-select-sem="${s.semId}" style="flex:1;padding:14px;text-align:center;border-radius:12px;border:1px solid var(--line)">
          <div style="font-weight:700;font-size:16px">${s.title}</div>
          <div style="font-size:12px;color:${s.semId === activeSemId ? 'rgba(255,255,255,0.85)' : 'var(--text-muted)'};margin-top:4px">${s.units.length} 個單元模組 (雙倍內容)</div>
        </button>
      `).join('')}
    </div>

    <!-- 學期段考重點橫幅 -->
    <div style="background:var(--wa-wash);border:1px solid var(--wa-ai-2);border-radius:12px;padding:14px 18px;margin-bottom:24px;display:flex;align-items:center;gap:12px">
      <span style="font-size:24px">🎯</span>
      <div>
        <strong style="color:var(--wa-ai-7)">段考與大考重點考核範疇：</strong>
        <span style="color:var(--wa-ai-9);font-size:14px">${currentSem.examFocus}</span>
      </div>
    </div>

    <!-- 單元列表 Cards (含倍增優質教學內容) -->
    <div style="display:grid;gap:24px">
      ${currentSem.units.map(u => {
        const mastery = junyi.getUnitMastery(u.id);
        const masteryCode = typeof mastery === 'string' ? mastery : (mastery?.code || 'unstarted');
        const masteryInfo = MASTERY_LEVELS[masteryCode.toUpperCase()] || MASTERY_LEVELS.UNSTARTED;
        const hints = revealedHints[u.id] || [];
        const isSolutionOpen = !!revealedSolutions[u.id];
        const userChoice = userQuizChoices[u.id];

        return `
          <div class="card" style="border-left:6px solid ${masteryInfo.color};box-shadow:var(--shadow-sm);transition:all 0.2s">
            <!-- 單元頭部 -->
            <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;border-bottom:1px solid var(--line);padding-bottom:12px">
              <div>
                <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap">
                  <span class="chip" style="background:var(--wa-wash);color:var(--wa-ink);font-weight:700">${u.unitNo}</span>
                  <span class="chip" style="background:var(--wa-line);color:var(--wa-ai-9)">課綱: ${u.indicator}</span>
                  <span class="chip" style="background:var(--wa-wash);color:var(--wa-ai-7);font-weight:700">CEFR: ${u.cefr || 'A2'}</span>
                  <span class="chip" style="background:var(--wa-paper);color:var(--wa-wakatake-7)">素養: ${u.competency || '三面九項核心素養'}</span>
                  <span class="chip" style="background:${masteryInfo.color}18;color:${masteryInfo.color};font-weight:700">
                    ${masteryInfo.icon} ${masteryInfo.label}
                  </span>
                </div>
                <h2 style="margin:6px 0;font-size:20px;color:var(--wa-ink)">${u.title}</h2>
                ${u.guideline ? `<div style="font-size:12px;color:var(--wa-text);margin-top:3px;line-height:1.45"><strong>📜 評量指引：</strong>${u.guideline}</div>` : ''}
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                <button class="btn small primary" data-listen-unit="${u.id}">🎧 播放本單元教學</button>
                <button class="btn small primary" data-open-junyi-unit="${u.id}">💡 自主微課深度模式</button>
                <button class="btn small quiet" data-print-handout="${currentSem.semId}">🖨️ A4講義列印</button>
                ${u.sourceRef?.startsWith('sixth:') ? `<button class="btn small quiet" data-open-sixth-unit="${u.sourceRef.split(':')[1]}">🎒 6年級講義</button>` : ''}
                ${u.sourceRef?.startsWith('jh:') ? `<button class="btn small quiet" data-open-jh-unit="${u.sourceRef.split(':')[1]}">🎓 國中會考</button>` : ''}
                ${u.sourceRef?.startsWith('arch:') ? `<button class="btn small quiet" data-open-arch-module="${u.sourceRef.split(':')[1]}">🏛️ Arch專題</button>` : ''}
              </div>
            </div>

            <!-- 1. 學習動機與生活情境 -->
            ${u.motivation ? `
              <div style="margin:14px 0 16px;background:var(--wa-paper);border:1px solid var(--wa-wakatake-2);border-radius:10px;padding:12px 16px;font-size:14px;color:var(--wa-wakatake-7)">
                <strong>💡 學習動機與情境脈絡：</strong> ${u.motivation}
              </div>
            ` : ''}

            <!-- 2. 核心觀念矩陣 (Concepts & Formulas) -->
            ${u.concepts && u.concepts.length > 0 ? `
              <div style="margin-bottom:18px">
                <h3 style="margin:0 0 10px;font-size:15px;color:var(--wa-ai-9);display:flex;align-items:center;gap:6px">
                  <span>🔑</span> 核心觀念結構矩陣與語法公式 (${u.concepts.length} 大核心觀念)
                </h3>
                <div style="display:grid;gap:12px">
                  ${u.concepts.map(c => `
                    <div style="background:var(--paper, var(--wa-paper));border:1px solid var(--line, var(--wa-line));border-radius:10px;padding:14px">
                      <div style="font-weight:700;color:var(--ink, var(--wa-ink));font-size:15px;margin-bottom:6px">📌 ${c.title}</div>
                      ${c.formula ? `
                        <div style="background:var(--card-bg, var(--wa-card));border:1px solid var(--line-strong, var(--wa-line-strong));padding:8px 12px;border-radius:6px;font-family:monospace;font-weight:700;color:var(--wa-ai-7);margin-bottom:8px;font-size:13px">
                          📐 語法公式：${c.formula}
                        </div>
                      ` : ''}
                      <p style="margin:0 0 6px;font-size:14px;color:var(--text-primary, var(--wa-ink));line-height:1.6">${c.explanation}</p>
                      ${c.example ? `
                        <div style="background:var(--wa-wash);padding:6px 10px;border-radius:6px;font-size:13px;color:var(--wa-ai-7);margin-bottom:8px">
                          <strong>💬 經典範例：</strong> <span lang="en">${c.example}</span>
                        </div>
                      ` : ''}
                      ${c.examExample ? `
                        <div class="exam-example-box">
                          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
                            <span class="exam-example-badge">🎯 知識點典型題型範例</span>
                            <span style="font-size:11px;color:var(--wa-muted)">108 課綱與大考對標題型</span>
                          </div>
                          <div class="exam-example-stem" lang="en">
                            ${c.examExample.stem}
                          </div>
                          <div class="exam-example-options">
                            ${c.examExample.options.map((opt, oi) => `
                              <div class="exam-example-option ${oi === c.examExample.answer ? 'is-correct' : ''}">
                                ${String.fromCharCode(65 + oi)}) <span lang="en">${opt}</span> ${oi === c.examExample.answer ? '✔️' : ''}
                              </div>
                            `).join('')}
                          </div>
                          <div class="exam-example-analysis">
                            <strong>💡 考點解析與解構：</strong>${c.examExample.analysis}
                          </div>
                        </div>
                      ` : ''}
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            <!-- 3. 自然拼讀與核心單字卡 (Phonics & Lexical Vocabulary) -->
            ${u.phonicsVocab && u.phonicsVocab.length > 0 ? `
              <div style="margin-bottom:18px">
                <h3 style="margin:0 0 10px;font-size:15px;color:var(--wa-asagi-7);display:flex;align-items:center;gap:6px">
                  <span>🔤</span> 語音聲學與核心字彙卡 (點讀發音與 IPA 標音)
                </h3>
                <div style="display:grid;grid-template-columns:repeat(auto-fill, minmax(min(100%, 280px), 1fr));gap:10px">
                  ${u.phonicsVocab.map(v => `
                    <div style="background:var(--wa-paper);border:1px solid var(--wa-asagi-1);padding:12px;border-radius:10px;display:flex;flex-direction:column;justify-content:space-between">
                       <div>
                        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
                          <strong style="font-size:17px;color:var(--wa-asagi-7)" lang="en">${v.word}</strong>
                          <div style="display:flex;gap:4px">
                            <button class="btn small quiet" style="padding:2px 8px;font-size:12px" data-speak-word="${esc(v.word)}">🔊 正常</button>
                            <button class="btn small quiet" style="padding:2px 8px;font-size:12px" data-speak-word="${esc(v.word)}" data-slow="true">🐢 慢速</button>
                          </div>
                        </div>
                        <div style="font-size:13px;color:var(--wa-asagi-7);margin-bottom:4px">
                          <span style="font-family:monospace;background:var(--card-bg, var(--wa-card));padding:1px 6px;border-radius:4px;border:1px solid var(--wa-asagi-2)">${v.ipa}</span>
                          <span class="chip" style="font-size:11px;padding:1px 6px">${v.pos}</span>
                          <strong>${v.zh}</strong>
                        </div>
                      </div>
                      ${v.sentence ? `
                        <div style="background:var(--card-bg, var(--wa-card));padding:6px 8px;border-radius:6px;border:1px solid var(--wa-paper);font-size:12px;color:var(--text-primary, var(--wa-ink));margin-top:6px" lang="en">
                          "${v.sentence}"
                        </div>
                      ` : ''}
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            <!-- 4. 情境雙語實戰會話 (Dual Dialogues with Full Audio) -->
            ${u.dialogue && u.dialogue.length > 0 ? `
              <div style="margin-bottom:18px">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px">
                  <h3 style="margin:0;font-size:15px;color:var(--wa-ai-7);display:flex;align-items:center;gap:6px">
                    <span>💬</span> 常用生活情境雙語會話 (${u.dialogue.length} 輪生活母語語料)
                  </h3>
                  <div style="display:flex;gap:6px;align-items:center">
                    <button class="btn small primary" data-play-dialogue="${u.id}" style="font-size:12px;padding:3px 10px">
                      ▶️ 全對話自動連播
                    </button>
                    <button class="btn small quiet" data-stop-audio="true" style="font-size:12px;padding:3px 10px">
                      ⏹️ 停止播放
                    </button>
                  </div>
                </div>
                <div style="background:var(--wa-wash);border:1px solid var(--wa-ai-2);border-radius:10px;padding:14px;display:grid;gap:8px">
                  ${u.dialogue.map((d, dIdx) => `
                    <div class="dialogue-turn ${activePlayingDialogueIndex === dIdx ? 'playing-bubble' : ''}">
                      <div style="flex:1">
                        <div style="display:flex;align-items:center;gap:6px">
                          <strong style="color:var(--wa-ai-9);font-size:13px">${d.speaker}</strong>
                          ${activePlayingDialogueIndex === dIdx ? `
                            <span class="soundwave-indicator">
                              <span class="soundwave-bar"></span>
                              <span class="soundwave-bar"></span>
                              <span class="soundwave-bar"></span>
                              <span class="soundwave-bar"></span>
                            </span>
                          ` : ''}
                        </div>
                        <div style="font-size:14px;color:var(--wa-ai-9);margin-top:2px" lang="en">${d.en}</div>
                        <div style="font-size:12px;color:var(--wa-muted);margin-top:2px">${d.zh}</div>
                      </div>
                      <div style="display:flex;gap:4px;margin-left:8px;align-items:center">
                        <button class="btn small quiet" style="padding:2px 8px;font-size:12px" data-speak-sentence="${esc(d.en)}">🔊 正常速</button>
                        <button class="btn small quiet" style="padding:2px 8px;font-size:12px" data-speak-sentence="${esc(d.en)}" data-slow="true">🐢 慢速</button>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}


            <!-- 5. 跨領域多模態閱讀文本 (Multimodal Reading) -->
            ${u.reading ? `
              <div style="margin-bottom:18px">
                <h3 style="margin:0 0 10px;font-size:15px;color:var(--wa-akane-7);display:flex;align-items:center;gap:6px">
                  <span>📖</span> 跨學科多模態素養閱讀：${u.reading.title}
                </h3>
                <div style="background:var(--wa-paper);border:1px solid var(--wa-yamabuki-2);border-radius:10px;padding:14px">
                  ${u.reading.strategy ? `
                    <div style="background:var(--wa-yamabuki-1);display:inline-block;padding:3px 10px;border-radius:6px;font-size:12px;color:var(--wa-akane-7);font-weight:700;margin-bottom:8px">
                      🎯 閱讀策略：${u.reading.strategy}
                    </div>
                  ` : ''}
                  <p style="margin:0 0 12px;font-size:14px;color:var(--wa-akane-7);line-height:1.7;white-space:pre-line" lang="en">
                    ${u.reading.text}
                  </p>
                  ${u.reading.questions && u.reading.questions.length > 0 ? `
                    <div style="border-top:1px solid var(--wa-yamabuki-1);padding-top:10px;display:grid;gap:6px">
                      <strong style="font-size:13px;color:var(--wa-yamabuki-7)">素養檢核問題：</strong>
                      ${u.reading.questions.map((rq, ri) => `
                        <div style="font-size:13px;color:var(--wa-yamabuki-7);background:var(--card-bg, var(--wa-card));padding:8px 12px;border-radius:6px;border:1px solid var(--wa-yamabuki-1)">
                          <div><strong>Q${ri + 1}:</strong> ${rq.q}</div>
                          <div style="color:var(--wa-wakatake-5);margin-top:2px"><strong>A:</strong> ${rq.ans}</div>
                        </div>
                      `).join('')}
                    </div>
                  ` : ''}
                </div>
              </div>
            ` : ''}

            <!-- 6. 步驟 0 破題思維 -->
            <div style="background:linear-gradient(135deg, var(--wa-paper) 0%, var(--wa-paper) 100%);border:1px solid var(--wa-wakatake-3);border-radius:10px;padding:12px 16px;margin-bottom:16px;font-size:14px;color:var(--wa-wakatake-7)">
              <strong style="font-size:15px">⚡ 步驟 0 破題思維（第一眼題眼判斷法）：</strong>
              <div style="margin-top:4px;line-height:1.6">${u.step0Clue}</div>
            </div>

            ${u.usefulChunks && u.usefulChunks.length > 0 ? `
              <div class="unit-useful-chunks" style="background:var(--card-bg, var(--wa-card));border:1px solid var(--line, var(--wa-line));border-left:4px solid var(--wa-asagi-5);border-radius:10px;padding:12px 16px;margin-bottom:16px;font-size:13.5px">
                <strong style="font-size:14.5px;color:var(--wa-asagi-7)">🚀 10% 實用表達與語塊擴充（${u.usefulChunks.length} 組）：</strong>
                <div style="display:grid;gap:8px;margin-top:8px">
                  ${u.usefulChunks.map(ch => `
                    <div style="background:var(--paper, var(--wa-paper));padding:8px 12px;border-radius:8px;border:1px solid var(--line, var(--wa-line))">
                      <div><strong lang="en" style="color:var(--wa-ink)">${ch.en}</strong></div>
                      <div style="color:var(--wa-ink);margin-top:2px">${ch.zh}</div>
                      <div style="color:var(--wa-asagi-7);font-size:12.5px;margin-top:2px">💡 ${ch.tip}</div>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            <!-- 7. 鷹架式形成性檢測題 (Scaffolding Formative Quiz) -->
            ${u.formativeQuiz && u.formativeQuiz.length > 0 ? `
              <div style="border:1px solid var(--line);border-radius:12px;padding:16px;margin-bottom:16px;background:var(--paper, var(--wa-paper))">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px">
                  <strong style="font-size:15px;color:var(--ink, var(--wa-ink))">🪜 鷹架式形成性評量檢測：</strong>
                  <div style="display:flex;gap:6px">
                    <button class="btn small quiet" data-reveal-hint-unit="${u.id}" data-hint-tier="1">💡 提示 1 (語法)</button>
                    <button class="btn small quiet" data-reveal-hint-unit="${u.id}" data-hint-tier="2">🔍 提示 2 (排除)</button>
                    <button class="btn small primary" data-toggle-solution-unit="${u.id}">
                      ${isSolutionOpen ? '收起詳解 ▲' : '✅ 完整詳解剖析 ▼'}
                    </button>
                  </div>
                </div>

                ${u.formativeQuiz.map((q, qi) => {
                  const qKey = `${u.id}-${qi}`;
                  const qChoice = userQuizChoices[qKey] !== undefined ? userQuizChoices[qKey] : (qi === 0 ? userChoice : undefined);
                  const hasAnswered = qChoice !== undefined;
                  const answeredRight = hasAnswered && qChoice === q.ans;
                  return `
                  <div style="background:var(--card-bg, var(--wa-card));border:1px solid var(--line-strong, var(--wa-line-strong));padding:12px 14px;border-radius:8px;margin-bottom:8px">
                    <div style="font-size:14px;font-weight:600;color:var(--text-primary, var(--wa-ink));margin-bottom:8px">
                      ${qi + 1}. <span lang="en">${q.q}</span>
                    </div>
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px">
                      ${q.options.map((opt, oi) => {
                        const isChosen = qChoice === oi;
                        const isCorrect = oi === q.ans;
                        let btnStyle = 'background:var(--paper, #f8fafc);border:1px solid var(--line, #e2e8f0);text-align:left;padding:8px 12px;color:var(--text-primary)';
                        if (isChosen) {
                          btnStyle = isCorrect ? 'background:#ecfdf5;border:2px solid #10b981;color:#047857;font-weight:700' : 'background:#fff1f2;border:2px solid #f43f5e;color:#be123c;font-weight:700';
                        } else if (hasAnswered && isCorrect) {
                          btnStyle = 'background:#f0fdf4;border:1.5px dashed #10b981;color:#047857;font-weight:600';
                        }
                        return `
                          <button class="btn small" style="${btnStyle}" data-quiz-unit="${u.id}" data-quiz-qidx="${qi}" data-quiz-choice="${oi}" data-quiz-ans="${q.ans}">
                            ${String.fromCharCode(65 + oi)}) <span lang="en">${opt}</span>
                          </button>
                        `;
                      }).join('')}
                    </div>

                    ${hasAnswered && !answeredRight ? `
                      <div class="quiz-error-diagnosis" role="alert" style="background:var(--wa-wash);border-left:4px solid var(--wa-akane-5);border:1px solid var(--wa-sakura-2);padding:10px 14px;border-radius:8px;font-size:13px;color:var(--wa-sakura-9);margin-top:8px;line-height:1.6">
                        <div><strong>❌ 答錯了！你選了 (${String.fromCharCode(65 + qChoice)}) <span lang="en">${q.options[qChoice]}</span>，正解為 (${String.fromCharCode(65 + q.ans)}) <span lang="en">${q.options[q.ans]}</span>。</strong></div>
                        <div style="margin-top:4px"><strong>🔍 錯在哪裡（排除與對比診斷）：</strong> ${q.wrong?.[qChoice] || q.hint2 || ''}</div>
                        <div style="margin-top:4px"><strong>💡 語法規律提示：</strong> ${q.hint1 || ''}</div>
                        <div style="margin-top:4px;color:var(--wa-wakatake-7);background:var(--wa-paper);padding:6px 10px;border-radius:6px"><strong>⭐ 完整解析：</strong> ${q.solution || ''}</div>
                      </div>
                    ` : ''}

                    ${hasAnswered && answeredRight ? `
                      <div class="quiz-ok-diagnosis" role="status" style="background:var(--wa-paper);border:1px solid var(--wa-wakatake-2);padding:10px 14px;border-radius:8px;font-size:13px;color:var(--wa-wakatake-7);margin-top:8px;line-height:1.6">
                        <strong>✅ 答對了！(${String.fromCharCode(65 + q.ans)}) <span lang="en">${q.options[q.ans]}</span>：</strong> ${q.solution || ''}
                      </div>
                    ` : ''}

                    <!-- 鷹架提示 1 (語法線索) -->
                    ${!hasAnswered && (hints.includes(1) || hints.includes('all')) ? `
                      <div style="background:var(--wa-yamabuki-1);border:1px solid var(--wa-yamabuki-2);padding:8px 12px;border-radius:6px;font-size:13px;color:var(--wa-akane-7);margin-top:6px">
                        <strong>💡 鷹架提示 1 (語法規律)：</strong> ${q.hint1}
                      </div>
                    ` : ''}

                    <!-- 鷹架提示 2 (排除法則) -->
                    ${!hasAnswered && (hints.includes(2) || hints.includes('all')) ? `
                      <div style="background:var(--wa-yamabuki-1);border:1px solid var(--wa-yamabuki-2);padding:8px 12px;border-radius:6px;font-size:13px;color:var(--wa-akane-7);margin-top:6px">
                        <strong>🔍 鷹架提示 2 (排除法則)：</strong> ${q.hint2}
                      </div>
                    ` : ''}

                    <!-- 完整詳解剖析 -->
                    ${!hasAnswered && (isSolutionOpen || hints.includes('all')) ? `
                      <div style="background:var(--wa-paper);border:1px solid var(--wa-wakatake-2);padding:10px 14px;border-radius:6px;font-size:13px;color:var(--wa-wakatake-7);margin-top:6px">
                        <strong>⭐ 精熟思維解析：</strong> ${q.solution}
                      </div>
                    ` : ''}
                  </div>
                `;
                }).join('')}
              </div>
            ` : ''}

            <!-- 8. 考場致命陷阱避雷指南 (Fatal Traps Radar) -->
            ${u.traps && u.traps.length > 0 ? `
              <div style="background:var(--wa-wash);border:1px solid var(--wa-sakura-2);border-radius:10px;padding:12px 16px;font-size:13px;color:var(--wa-sakura-7);margin-bottom:14px">
                <strong style="font-size:14px">⚠️ 考場致命陷阱避雷指南：</strong>
                <div style="margin-top:6px;line-height:1.6">
                  <span style="text-decoration:line-through;margin-right:8px">${u.traps[0].wrong}</span> ➔ 
                  <strong style="color:var(--wa-wakatake-7);margin-left:8px">${u.traps[0].correct}</strong>
                  <div style="font-size:12px;color:var(--wa-sakura-9);margin-top:4px">
                    📌 <strong>失分診斷：</strong> ${u.traps[0].reason}
                  </div>
                </div>
              </div>
            ` : ''}

            <!-- 9. 考前自主檢核清單 (Self-Regulated Mastery Checklist) -->
            ${u.checklist && u.checklist.length > 0 ? `
              <div style="background:var(--wa-paper);border:1px solid var(--wa-line);border-radius:8px;padding:10px 14px;font-size:13px">
                <strong style="color:var(--wa-ink)">📋 考前自主檢核清單：</strong>
                <div style="display:grid;grid-template-columns:repeat(auto-fill, minmax(min(100%, 260px), 1fr));gap:6px;margin-top:6px">
                  ${u.checklist.map(chk => `
                    <label style="display:flex;align-items:center;gap:6px;color:var(--wa-ink);cursor:pointer">
                      <input type="checkbox"> <span>${chk}</span>
                    </label>
                  `).join('')}
                </div>
              </div>
            ` : ''}
          </div>
        `;
      }).join('')}
    </div>
  `;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 2. 自學微課與鷹架學習館 (Self-Paced Micro-Lessons)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function junyiPage() {
  return microLesson(activeUnitId);
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 3. Sixth 專案完整移植 (6上 · 6下)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Sixth notes and audio keep the imported project's own shape (coreConcepts/keyFormulas/examPitfalls, readAloudPassage).
function sixthNotePoints(notes) {
  if (!notes) return [];
  if (Array.isArray(notes.keyPoints)) return notes.keyPoints;
  const NL = String.fromCharCode(10);
  return [
    ...(notes.keyFormulas || []).map(f => ({ title: '🧪 ' + cleanText(f.name), summary: cleanText(f.formula + (f.detail ? NL + f.detail : '')) })),
    ...(notes.coreConcepts || []).map((c, i) => ({ title: `🔑 核心觀念 ${i + 1}`, summary: cleanText(c) })),
    ...((notes.examPitfalls || []).length ? [{ title: '⚠️ 考試陷阱', summary: notes.examPitfalls.map(cleanText).join(NL) }] : []),
    ...((notes.selfChecklist || []).length ? [{ title: '✅ 考前自我檢核', summary: notes.selfChecklist.map(x => '□ ' + cleanText(x)).join(NL) }] : [])
  ];
}
function sixthAudioLines(audio) {
  if (!audio) return [];
  if (Array.isArray(audio.dialogue)) return audio.dialogue;
  return (audio.readAloudPassage?.paragraphs || []).map((p, i) => ({ speaker: `第 ${i + 1} 段`, en: p.text, zh: p.zh || '' }));
}

function sixthPage() {
  const lesson = sixthLessons[activeSixthUnit] || sixthLessons['eng-u1'];
  const audio = sixthAudioData[activeSixthUnit];
  const notes = sixthNotes[activeSixthUnit];
  const questions = sixthQuestions[activeSixthUnit] || [];

  return `
    <div class="header-block">
      <div class="pill">🎒 Sixth 專案完整移植</div>
      <h1 style="margin:8px 0">國小六年級 108 課綱英語旗艦庫 (6上 · 6下)</h1>
      <p style="color:var(--text-muted);margin:0;font-size:15px">
        完整移植自 Sixth 專案！包含 8 大單元高解析教材、64 大考前筆記速記心訣、情境朗讀語音庫與 128 題精選段考會考前哨戰測驗。
      </p>
    </div>

    ${renderLessonAudio('unit:' + (UNIFIED_GRADES.flatMap(g=>g.semesters.flatMap(s=>s.units)).find(u=>u.sourceRef === 'sixth:' + activeSixthUnit)?.id || ''))}
    <!-- 8 單元橫向切換列 -->
    <div style="display:flex;gap:8px;overflow-x:auto;padding-bottom:12px;margin:20px 0;border-bottom:1px solid var(--line)">
      ${Object.keys(sixthLessons).map(key => {
        const u = sixthLessons[key];
        return `
          <button class="btn ${key === activeSixthUnit ? 'primary' : 'quiet'}" data-select-sixth="${key}" style="white-space:nowrap;padding:8px 14px;border-radius:20px;font-size:13px">
            [${u.semester}] U${u.unit}: ${u.title.split('(')[0].replace('Unit ' + u.unit + ':', '').trim()}
          </button>
        `;
      }).join('')}
    </div>

    <div class="layout">
      <div>
        ${renderTeachingAid(lesson.title, lesson.concepts || [])}
        ${renderSixthBridgeTable()}
        <!-- 單元講義卡片 -->
        <div class="card" style="margin-bottom:20px">
          <div style="display:flex;justify-content:space-between;align-items:flex-start">
            <div>
              <span class="chip" style="background:var(--wa-line);color:var(--wa-ai-9);font-weight:700">${lesson.semesterZh}</span>
              <span class="chip" style="background:var(--wa-paper);color:var(--wa-wakatake-7)">${cleanText(lesson.indicator)}</span>
              <h2 style="margin:8px 0">${lesson.title}</h2>
            </div>
            <button class="btn small" style="background:var(--wa-wash);color:var(--wa-ai-7);border:1px solid var(--wa-ai-2)" data-print-handout="${lesson.semester === '6A' ? 'g6-s1' : 'g6-s2'}">
              🖨️ A4講義列印
            </button>
          </div>

          <!-- 學習目標清單 -->
          <div style="background:var(--wa-paper);padding:14px;border-radius:10px;margin:16px 0">
            <strong style="color:var(--text-primary);font-size:14px">🎯 本單元四大精熟目標：</strong>
            <ol style="margin:8px 0 0 20px;padding:0;color:var(--wa-ink);font-size:14px;line-height:1.7">
              ${lesson.objectives.map(o => `<li>${cleanText(o).replace(/^\d+\.\s*/, '')}</li>`).join('')}
            </ol>
          </div>

          <!-- 學習導引情境故事 -->
          ${lesson.contextStory ? `
            <div style="background:var(--wa-paper);border:1px solid var(--wa-yamabuki-1);padding:14px;border-radius:10px;margin-bottom:20px">
              <strong style="color:var(--wa-akane-7)">📖 生活情境導引：為什麼要學這個？</strong>
              <p style="margin:6px 0 0;font-size:14px;color:var(--wa-akane-7);line-height:1.6;white-space:pre-line">${cleanText(lesson.contextStory)}</p>
            </div>
          ` : ''}

          <!-- 核心觀念解析 -->
          <div style="display:grid;grid-template-columns:minmax(0,1fr);gap:18px;margin-top:20px">
            ${lesson.concepts.map((c, i) => `
              <div style="border:1px solid var(--line);border-radius:12px;padding:16px">
                <h3 style="margin:0 0 10px;color:var(--brand-dark);font-size:16px">
                  🔑 核心觀念 ${i + 1}：${c.title}
                </h3>
                <div style="font-size:14px;line-height:1.7;color:var(--wa-ink);">
                  ${textBlocks(c.content)}
                </div>
              </div>
            `).join('')}
          </div>

          <!-- 避雷指南 -->
          ${lesson.traps && lesson.traps.length > 0 ? `
            <div style="margin-top:20px;background:var(--wa-wash);border:1px solid var(--wa-sakura-2);border-radius:12px;padding:16px">
              <h3 style="margin:0 0 10px;color:var(--wa-sakura-7);font-size:16px">⚠️ 學生常犯三大迷思概念與避雷指南</h3>
              <div style="display:grid;gap:10px">
                ${lesson.traps.map(t => `
                  <div style="background:var(--card-bg, var(--wa-card));padding:10px 14px;border-radius:8px;border:1px solid var(--wa-line);font-size:13px;line-height:1.6;white-space:pre-line;color:var(--text-primary)">
                    ${t}
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>

        <!-- 單元測驗評量 -->
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
            <h3 style="margin:0">📝 課堂精熟測驗（共 ${questions.length} 題）</h3>
            <button class="btn small primary" data-submit-sixth-quiz="true">
              ${sixthQuizSubmitted ? '🔄 重新測驗' : '✅ 提交評分'}
            </button>
          </div>

          <div style="display:grid;grid-template-columns:minmax(0,1fr);gap:16px">
            ${questions.map((q, idx) => {
              const userAns = sixthQuizAnswers[q.id];
              const isCorrect = userAns === q.answerIndex;
              return `
                <div style="padding:14px;border:1px solid ${sixthQuizSubmitted ? (isCorrect ? 'var(--wa-wakatake-5)' : 'var(--wa-akane-5)') : 'var(--line)'};border-radius:10px;background:${sixthQuizSubmitted ? (isCorrect ? 'var(--wa-paper)' : 'var(--wa-wash)') : 'var(--card-bg, var(--wa-card))'}">
                  <div style="font-weight:600;margin-bottom:8px">
                    ${idx + 1}. <span lang="en">${q.question}</span>
                  </div>
                  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
                    ${q.options.map((opt, optIdx) => `
                      <button class="btn small ${userAns === optIdx ? 'primary' : 'quiet'}" data-sixth-answer="${q.id}" data-opt-idx="${optIdx}" style="text-align:left;padding:8px 12px">
                        ${String.fromCharCode(65 + optIdx)}) <span lang="en">${opt}</span>
                      </button>
                    `).join('')}
                  </div>
                  ${sixthQuizSubmitted ? `
                    <div style="margin-top:10px;font-size:13px;padding:8px 12px;background:rgba(255,255,255,0.8);border-radius:6px">
                      <strong>${isCorrect ? '✅ 答對了！' : '❌ 答錯了！'}</strong>
                      正解是：<strong style="color:var(--wa-wakatake-7)">${String.fromCharCode(65 + q.answerIndex)}) ${q.options[q.answerIndex]}</strong><br>
                      ${q.explanation}
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>

      <!-- 右側：速記筆記與語音朗讀 -->
      <div>
        <!-- 考前 10 分鐘速記筆記卡 -->
        <div class="card" style="margin-bottom:20px;background:var(--paper, var(--wa-paper))">
          <h3 style="margin:0 0 12px;color:var(--brand-dark)">📌 考前 10 分鐘速記筆記</h3>
          ${sixthNotePoints(notes).length ? `
            <div style="display:grid;gap:12px">
              ${sixthNotePoints(notes).map(p => `
                <div style="background:var(--card-bg, var(--wa-card));padding:10px 12px;border-radius:8px;border:1px solid var(--line, var(--wa-line));font-size:13px">
                  <strong style="color:var(--wa-ai-7);display:block;margin-bottom:4px">${p.title}</strong>
                  <div style="color:var(--text-muted, var(--wa-ink));white-space:pre-line">${p.summary}</div>
                </div>
              `).join('')}
            </div>
          ` : '<p style="color:var(--text-muted)">暫無筆記</p>'}
        </div>

        <!-- 語音情境朗讀庫 -->
        <div class="card">
          <h3 style="margin:0 0 12px;color:var(--brand-dark)">🔊 單元情境對話朗讀</h3>
          ${sixthAudioLines(audio).length ? `
            <div style="display:grid;gap:8px">
              ${sixthAudioLines(audio).map((d, di) => `
                <div style="padding:10px;border-radius:8px;background:var(--wa-wash);font-size:13px">
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
                    <strong style="color:var(--wa-text)">${d.speaker}:</strong>
                    <button class="btn small quiet" data-speak-sentence="${esc(d.en)}">🔊 朗讀</button>
                  </div>
                  <div style="color:var(--wa-ink);font-weight:500" lang="en">${d.en}</div>
                  <div style="color:var(--wa-muted);font-size:12px;margin-top:2px">${d.zh}</div>
                </div>
              `).join('')}
            </div>
          ` : '<p style="color:var(--text-muted)">暫無語音對話</p>'}
        </div>
      </div>
    </div>
  `;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 4. JH 國中會考衝刺館 (JH Project Port)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function jhPage() {
  const termList = ['all', '7上', '7下', '8上', '8下', '9上', '9下'];
  const qNorm = jhUnitSearch.trim().toLowerCase();
  const filteredJhUnits = jhUnits.filter(u => {
    const termOk = activeJhTerm === 'all' || u.termCode === activeJhTerm;
    const textOk = !qNorm || `${u.title} ${u.summary} ${u.exampleSentence} ${u.termCode} ${u.unitId}`.toLowerCase().includes(qNorm);
    return termOk && textOk;
  });

  return `
    <div class="header-block">
      <div class="pill">國中英語｜六學期</div>
      <h1 style="margin:8px 0">國中英語學習與考前練習</h1>
      <p style="color:var(--text-muted);margin:0;font-size:15px">
        從自己的起點練聽讀與表達，再用新情境檢查。十六個主題、生活案例、考點與手冊可隨時回查。
      </p>
    </div>
    ${renderGamificationHud()}

    <nav class="jhp-navigation" aria-label="國中英語導覽">
      <button type="button" class="btn ${activeJhTab === 'path' ? 'primary' : 'quiet'}" data-select-jh-tab="path" aria-pressed="${activeJhTab === 'path'}">六學期學習路線</button>
      <details ${activeJhTab === 'path' ? '' : 'open'}>
        <summary>教材、示範與考點</summary>
        <div>${[['ultralearning','學習方法與示範'],['units','16 個主題教材'],['cases','生活情境案例'],['cap','109–115 年會考考點'],['handouts','主題會考手冊']].map(([id,label]) =>
          `<button type="button" class="btn ${activeJhTab === id ? 'primary' : 'quiet'}" data-select-jh-tab="${id}" aria-pressed="${activeJhTab === id}">${label}</button>`).join('')}</div>
      </details>
    </nav>

    ${activeJhTab === 'path' ? renderJhPath() : ''}

    ${activeJhTab === 'ultralearning' ? `
      ${renderUltralearningMasteryHub({ forceStage: 'junior' })}
    ` : ''}

    ${activeJhTab === 'units' ? `
      <div class="jh-readiness-strip" role="region" aria-label="主題教材練習">
        <div class="jh-strip-info">
          <strong>先選一項要練的技能</strong>
          <span>先關起筆記試一題，答錯時回到示範，再換情境檢查。</span>
        </div>
        <div class="jh-strip-actions">
          <button class="btn small secondary" data-select-jh-tab="path">開啟六學期學習路線</button>
          <button class="btn small primary" data-start-quiz="true" data-quiz-cat="jhs" data-quiz-count="10">🚀 10 題會考直練</button>
        </div>
      </div>

      <div class="jh-filter-bar" role="region" aria-label="國中課綱學期與關鍵字篩選">
        <div class="jh-term-pills" role="group" aria-label="學期篩選">
          ${termList.map(t => `
            <button type="button" class="jh-term-pill ${activeJhTerm === t ? 'is-active' : ''}" data-jh-term="${t}" aria-pressed="${activeJhTerm === t}">
              ${t === 'all' ? `全部 (${jhUnits.length})` : t}
            </button>
          `).join('')}
        </div>
        <input id="jh-unit-search" class="jh-search-input" type="search" value="${esc(jhUnitSearch)}" placeholder="🔍 搜尋單元、文法或例句（如：完成式、被動）…" aria-label="搜尋國中英語單元">
      </div>

      ${filteredJhUnits.length ? `
        <div style="display:grid;grid-template-columns:repeat(auto-fill, minmax(min(100%, 320px), 1fr));gap:16px">
          ${filteredJhUnits.map(u => `
            <div class="card jh-unit-card">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
                  <span class="chip jh-term-chip">${u.termCode} (${u.termEn})</span>
                  <span style="font-size:12px;color:var(--text-muted)">${u.unitId}</span>
                </div>
                <h3 style="margin:0 0 8px;font-size:17px">${u.title}</h3><details><summary>觀念圖解與對照表</summary>${renderTeachingAid(u.title, [], [u.exampleSentence])}</details>
                <p class="jh-unit-summary">${u.summary}</p>
              </div>
              <div>
                <details class="jh-retrieval-box">
                  <summary>🧠 閉書提取挑戰（Ultralearning Retrieval）：遮住例句自己造一句！</summary>
                  <p><strong>示範例句核對：</strong><span lang="en">${esc(u.exampleSentence)}</span><br><small>口頭唸出後，把主詞或時間換成自己的生活情境再說一次（Variability）。</small></p>
                </details>
                <div style="display:flex;gap:8px">
                  <button class="btn small primary" style="flex:1" data-speak-sentence="${esc(u.exampleSentence)}">🔊 朗讀例句</button>
                  <button class="btn small secondary" style="flex:1" data-start-quiz="true" data-quiz-cat="jhs" data-quiz-count="10">⚡ 會考直練</button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      ` : `
        <div class="card" style="text-align:center;padding:32px 16px">
          <p style="margin:0 0 12px;color:var(--text-muted)">找不到符合「${esc(jhUnitSearch)}」的國中單元。</p>
          <button type="button" class="btn small secondary" data-jh-term="all" data-jh-reset-search="true">清除篩選條件</button>
        </div>
      `}
      ${renderJhCapMasteryTable()}
    ` : ''}

    ${activeJhTab === 'cases' ? `
      <div style="display:grid;gap:14px">
        ${Object.keys(jhCases).map(k => `
          <div class="card jh-case-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:8px">
              <strong class="jh-case-title">情境案例：${k}</strong>
              <button class="btn small quiet" data-speak-sentence="${esc(jhCases[k])}">🔊 語音朗讀</button>
            </div>
            <p class="jh-case-body">${jhCases[k]}</p>
          </div>
        `).join('')}
      </div>
    ` : ''}

    ${activeJhTab === 'cap' ? `
      <div class="card jh-cap-intro">
        <h3 style="margin:0 0 10px">📊 國中教育會考英語科命題雙向細目分析</h3>
        <p>
          根據心理與教育測驗研究發展中心 (CAP) 統計，英語科閱讀題平均 40-43 題，聽力題 21 題。近年素養題型（圖表、時刻表、多文本對照）佔比已超過 45%。
        </p>
      </div>

      <div style="display:grid;gap:16px">
        ${jhCapAnalysis.map(c => `
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:8px">
              <div style="display:flex;gap:6px;flex-wrap:wrap">
                <span class="chip jh-chip-good">${c.year}年 會考英語真題試卷</span>
                <span class="chip jh-chip-blue">${c.pages} 頁完整分析報告</span>
              </div>
              <a href="${c.sourceUrl}" target="_blank" rel="noopener" class="btn small primary">📄 線上閱覽官方 PDF</a>
            </div>
            <div class="jh-meta-line">
              <strong>檔案名稱：</strong> ${c.label} (${(c.bytes / 1024 / 1024).toFixed(2)} MB)
            </div>
          </div>
        `).join('')}
      </div>
    ` : ''}

    ${activeJhTab === 'handouts' ? `
      <div style="display:grid;grid-template-columns:repeat(auto-fill, minmax(min(100%, 280px), 1fr));gap:16px">
        ${jhHandouts.map(h => `
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
              <span class="chip jh-term-chip">${h.grade}年級第${h.term}學期</span>
              <span class="jh-meta-line" style="font-size:12px">${h.pages} 頁 A4</span>
            </div>
            <h4 style="margin:6px 0 10px">${h.title}</h4>
            <div style="font-size:12px;color:var(--text-muted);margin-bottom:12px">單元代碼: ${h.unitId}</div>
            <button class="btn small primary" style="width:100%" data-print-handout="jh-${h.term}">🖨️ 列印考前重點手冊</button>
          </div>
        `).join('')}
      </div>
    ` : ''}
  `;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 5. Arch 高中先修專題館 (Arch Project Port)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function archPage() {
  const modules = [
    { id: 'basic-tenses-passive', title: '1. 基本時態與被動語態 (Tenses & Passive)' },
    { id: 'complex-sentences', title: '2. 複合句與連接詞核心 (Complex Sentences)' },
    { id: 'parts-of-speech', title: '3. 八大詞性與詞綴轉換 (Parts of Speech)' },
    { id: 'phonetics-dictionary', title: '4. KK音標與查字典指南 (Phonetics & Dictionary)' },
    { id: 'vocab-1200', title: '5. 基礎詞彙互動庫 (Vocab 1200 Core Explorer)' },
    { id: 'semesters', title: '6. 高中/技高 4 個學期深度講義 (High School Semesters)' }
  ];

  return `
    <div class="header-block">
      <div class="pill">🏛️ Arch 專案完整移植</div>
      <h1 style="margin:8px 0">高中/技術型高中先修與學期深度講義館</h1>
      <p style="color:var(--text-muted);margin:0;font-size:15px">
        完整移植自 Arch 建築與工程大考專案！涵蓋 5 大核心英語先修主題、4 個學期 (高一上至高二下) 深度複習講義，專為銜接高中學測、統測與技職英檢打造。
      </p>
    </div>

    <!-- 專題切換 Pills -->
    <div style="display:flex;gap:8px;overflow-x:auto;padding-bottom:12px;margin:20px 0;border-bottom:1px solid var(--line)">
      ${modules.map(m => `
        <button class="btn ${m.id === activeArchModule ? 'primary' : 'quiet'}" data-select-arch-module="${m.id}" style="white-space:nowrap;padding:8px 16px;border-radius:20px;font-size:13px">
          ${m.title}
        </button>
      `).join('')}
    </div>

    ${renderTeachingAid(modules.find(m=>m.id===activeArchModule)?.title || '高中複習')}
    ${renderArchPrerequisiteTable()}
    ${activeArchModule === 'basic-tenses-passive' ? `
      <div class="card" style="margin-bottom:20px">
        <h2 style="margin:0 0 12px">五大核心時態與被動語態矩陣</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fill, minmax(min(100%, 300px), 1fr));gap:16px">
          ${(archTenseModules || []).map(m => `
            <div style="border:1px solid var(--line);border-radius:12px;padding:14px;background:var(--paper, var(--wa-paper))">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
                <strong style="font-size:16px;color:var(--wa-ai-9)">${m.nameZh} (${m.nameEn})</strong>
                <span class="chip" style="font-size:11px">${m.badge}</span>
              </div>
              <div style="background:var(--card-bg, var(--wa-card));padding:8px 10px;border-radius:6px;border:1px solid var(--line, var(--wa-line));font-family:monospace;font-weight:700;color:var(--wa-ai-7);margin-bottom:8px">
                公式：${m.formula}
              </div>
              <p style="font-size:13px;color:var(--text-muted, var(--wa-text));margin:0 0 10px">${m.description}</p>
              <div style="display:grid;gap:4px">
                ${(m.rules || []).slice(0, 2).map(r => `
                  <div style="font-size:12px;color:var(--text-primary, var(--wa-ink));background:var(--tag-bg, var(--wa-wash));padding:6px 8px;border-radius:4px">
                    • <strong>${r.title}</strong>：${r.desc ?? r.content ?? ''}
                  </div>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    ` : ''}

    ${activeArchModule === 'complex-sentences' ? `
      <div class="card" style="margin-bottom:20px">
        <h2 style="margin:0 0 12px">複合句三大核心支柱 (Complex Sentences Pillars)</h2>
        <div style="display:grid;gap:16px">
          ${(archSentencePillars || []).map(p => `
            <div style="border:1px solid var(--line);border-radius:12px;padding:16px;background:var(--paper, var(--wa-paper))">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
                <h3 style="margin:0;color:var(--wa-ai-7);font-size:17px">${p.nameZh ?? p.title} (${p.nameEn ?? p.titleEn})</h3>
                <span class="chip" style="background:var(--wa-line);color:var(--wa-ai-9)">${p.badge}</span>
              </div>
              <p style="font-size:14px;color:var(--text-primary, var(--wa-ink));margin:0 0 10px">${p.description}</p>
              <div style="background:var(--card-bg, var(--wa-card));padding:10px 14px;border-radius:8px;border:1px solid var(--line-strong, var(--wa-line-strong));font-family:monospace;margin-bottom:10px;overflow-x:auto">
                <strong>結構公式：</strong> ${p.formula}
              </div>
              <div style="display:grid;gap:4px;margin-bottom:8px">
                ${(p.rules || []).map(r => `<div style="font-size:13px;color:var(--text-primary, var(--wa-ink))">• <strong>${r.title}</strong>：${r.desc ?? ''}</div>`).join('')}
              </div>
              ${(p.examples || []).slice(0, 2).map(x => `<p style="font-size:13px;margin:4px 0"><span lang="en">${x.en}</span> <button class="btn small quiet" data-speak-sentence="${esc(x.en)}" aria-label="朗讀例句">🔊</button><br><span style="color:var(--text-muted, var(--wa-text))">${x.zh}</span></p>`).join('')}
              ${p.punctuationRule ? `<div style="font-size:13px;color:var(--text-muted, var(--wa-text))"><strong>標點規則：</strong>${p.punctuationRule}</div>` : ''}
            </div>
          `).join('')}
        </div>
      </div>
    ` : ''}

    ${activeArchModule === 'parts-of-speech' ? `
      <div class="card" style="margin-bottom:20px">
        <h2 style="margin:0 0 12px">八大詞性與字尾衍生構詞法</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fill, minmax(min(100%, 280px), 1fr));gap:14px">
          ${(archPartsOfSpeech || []).map(pos => `
            <div style="border:1px solid var(--line);border-radius:10px;padding:12px;background:var(--card-bg, var(--wa-card))">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
                <strong style="color:var(--ink, var(--wa-ink));font-size:15px">${pos.nameZh}</strong>
                <span class="chip" style="background:var(--wa-line);color:var(--wa-ai-9)">${pos.nameEn}</span>
              </div>
              <p style="font-size:13px;color:var(--text-muted, var(--wa-text));margin:0 0 8px">${pos.definition ?? pos.role ?? ''}${pos.analogy ? `<br>${pos.analogy}` : ''}</p>
              <div style="display:grid;gap:4px;font-size:12px;color:var(--text-primary, var(--wa-ink))">
                ${(pos.types || []).map(t => `<div>• <strong>${t.title}</strong>：${t.desc}</div>`).join('')}
              </div>
              ${pos.examples?.[0] ? `<p style="font-size:12px;margin:8px 0 0;color:var(--wa-ai-7)"><span lang="en">${pos.examples[0].en}</span><br>${pos.examples[0].zh}</p>` : ''}
            </div>
          `).join('')}
        </div>
      </div>
    ` : ''}

    ${activeArchModule === 'phonetics-dictionary' ? `
      <div class="card" style="margin-bottom:20px">
        <h2 style="margin:0 0 12px">KK 音標發音符號體系與查字典核心代碼</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fill, minmax(min(100%, 220px), 1fr));gap:12px">
          ${(archPhoneticItems || []).map(ph => `
            <div style="border:1px solid var(--line);border-radius:10px;padding:12px;background:var(--paper, var(--wa-paper))">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
                <span style="font-size:20px;font-family:monospace;font-weight:700;color:var(--wa-ai-7)">[${ph.ipa ?? ph.sym}]</span>
                <span class="chip" style="font-size:11px">${ph.type === 'vowel' ? '母音' : ph.type === 'consonant' ? '子音' : ph.type}・${ph.name ?? ''}</span>
              </div>
              <div style="font-size:12px;color:var(--text-muted, var(--wa-text));margin-bottom:6px">${ph.desc ?? ph.tip ?? ''}</div>
              <div style="background:var(--card-bg, var(--wa-card));padding:4px 8px;border-radius:4px;font-size:12px;color:var(--text-primary, var(--wa-ink));display:flex;justify-content:space-between;align-items:center;gap:6px">
                <span>例字：<strong lang="en">${ph.examples ? ph.examples.join(', ') : ph.word}</strong> ${ph.kk ?? ''} ${ph.zh ?? ''}</span>
                ${ph.word ? `<button class="btn small quiet" data-speak-word="${esc(ph.word)}" aria-label="朗讀 ${esc(ph.word)}">🔊</button>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
        <h3 style="margin:18px 0 8px">查字典常見代碼</h3>
        <div style="display:grid;gap:6px">
          ${(archDictCodes || []).map(c => `<div style="font-size:13px"><strong style="font-family:monospace;color:var(--wa-ai-7)">${c.code}</strong> ${c.title}：${c.desc}</div>`).join('')}
        </div>
      </div>
    ` : ''}

    ${activeArchModule === 'vocab-1200' ? `
      <div class="card" style="margin-bottom:20px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px">
          <h2 style="margin:0">本站基礎詞彙集</h2>
          <input type="text" id="vocab-search" placeholder="🔍 搜尋單字或中文..." value="${esc(vocab1200Search)}" style="padding:6px 12px;border-radius:8px;border:1px solid var(--line)">
        </div>

        <div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:10px;margin-bottom:14px">
          ${[{ id: 'all', name: '全部類別' }, ...(archVocabCategories || [])].map(cat => `
            <button class="btn small ${vocab1200Category === String(cat.id) ? 'primary' : 'quiet'}" data-vocab-cat="${cat.id}" aria-pressed="${vocab1200Category === String(cat.id)}" style="white-space:nowrap">
              ${cat.icon ? cat.icon + ' ' : ''}${cat.name}
            </button>
          `).join('')}
        </div>

        ${(() => {
          const q = vocab1200Search.trim().toLowerCase();
          const words = (archVocabCategories || [])
            .filter(c => vocab1200Category === 'all' || String(c.id) === vocab1200Category)
            .flatMap(c => c.words)
            .filter(w => !q || w.en.toLowerCase().includes(q) || w.zh.includes(q));
          return words.length ? `<div style="display:grid;grid-template-columns:repeat(auto-fill, minmax(min(100%, 220px), 1fr));gap:10px">
          ${words.map(w => `
            <div style="border:1px solid var(--line);border-radius:8px;padding:10px;background:var(--card-bg, var(--wa-card));display:flex;justify-content:space-between;align-items:center;gap:8px">
              <div>
                <strong style="color:var(--ink, var(--wa-ink))" lang="en">${w.en ?? w.word}</strong>
                <span style="font-size:11px;color:var(--text-muted, var(--wa-muted));margin-left:4px">${w.kk ?? w.pos ?? ''}</span>
                <div style="font-size:12px;color:var(--text-muted, var(--wa-text))">${w.zh}</div>
                ${w.ex ? `<div style="font-size:12px;color:var(--text-muted, var(--wa-muted))" lang="en">${w.ex}</div>` : ''}
              </div>
              <button class="btn small quiet" data-speak-word="${esc(w.en ?? w.word)}" aria-label="朗讀 ${esc(w.en ?? w.word)}">🔊</button>
            </div>
          `).join('')}
        </div>` : '<p class="muted">找不到符合的單字，換個關鍵字或類別試試。</p>';
        })()}
      </div>
    ` : ''}

    ${activeArchModule === 'semesters' ? `
      <div style="display:grid;gap:20px">
        ${archSemesters.map(sem => `
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
              <h3 style="margin:0;color:var(--wa-ai-9)">${sem.semesterTitle ?? sem.title}</h3>
              <button class="btn small primary" data-print-handout="${sem.id}">🖨️ 列印學期複習手冊</button>
            </div>
            <p style="font-size:14px;color:var(--text-primary, var(--wa-ink));margin:0 0 6px"><strong>${sem.subtitle ?? ''}</strong></p>
            <p style="font-size:13px;color:var(--text-muted, var(--wa-text));margin:0 0 12px">${sem.curriculumScope ?? sem.description ?? ''}</p>
            <div style="display:grid;grid-template-columns:repeat(auto-fill, minmax(min(100%, 280px), 1fr));gap:12px">
              ${sem.chapters.map(c => `
                <div style="background:var(--paper, var(--wa-paper));padding:12px;border-radius:8px;border:1px solid var(--line, var(--wa-line))">
                  <strong style="font-size:14px;color:var(--ink, var(--wa-ink))">第 ${c.chapterNo} 章　${c.title}</strong>
                  <div style="font-size:12px;color:var(--text-muted, var(--wa-text));margin-top:4px">${(c.coreConcepts || []).map(x => x.heading).join('、')}</div>
                </div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    ` : ''}
  `;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 6. A4 講義列印庫 (A4 Printable Handouts) - 支援全 14 學期
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function handoutsPage() {
  const terms = [
    { id: 'g6-s1', title: '國小 6年級上學期 (6上) 段考大複習講義', gradeId: 'g6', semId: 'g6-s1' },
    { id: 'g6-s2', title: '國小 6年級下學期 (6下) 畢業考與小升初銜接講義', gradeId: 'g6', semId: 'g6-s2' },
    { id: 'g7-s1', title: '國中 7年級上學期 (7上) 基礎語法與動詞考前精粹', gradeId: 'g7', semId: 'g7-s1' },
    { id: 'g7-s2', title: '國中 7年級下學期 (7下) 進行式與方位介系詞考前精粹', gradeId: 'g7', semId: 'g7-s2' },
    { id: 'g8-s1', title: '國中 8年級上學期 (8上) 過去式與條件句考前精粹', gradeId: 'g8', semId: 'g8-s1' },
    { id: 'g8-s2', title: '國中 8年級下學期 (8下) 比較級動名詞考前精粹', gradeId: 'g8', semId: 'g8-s2' },
    { id: 'g9-s1', title: '國中 9年級上學期 (9上) 完成式與被動語態考前精粹', gradeId: 'g9', semId: 'g9-s1' },
    { id: 'g9-s2', title: '國中 9年級下學期 (9下) 會考滿分衝刺總複習', gradeId: 'g9', semId: 'g9-s2' },
    { id: 'g10-s1', title: '高中 10年級上學期 (10上) 五大句型與從屬子句精粹', gradeId: 'g10', semId: 'g10-s1' },
    { id: 'g10-s2', title: '高中 10年級下學期 (10下) 篇章標記與多文本圖表精粹', gradeId: 'g10', semId: 'g10-s2' },
    { id: 'g11-s1', title: '高中 11年級上學期 (11上) 分詞構句與假設語氣巔峰', gradeId: 'g11', semId: 'g11-s1' },
    { id: 'g11-s2', title: '高中 11年級下學期 (11下) 倒裝句與科技永續專業英語', gradeId: 'g11', semId: 'g11-s2' },
    { id: 'g12-s1', title: '高三 12年級上學期 (12上) 學測統測大考實戰奪冠攻略', gradeId: 'g12', semId: 'g12-s1' },
    { id: 'g12-s2', title: '高三 12年級下學期 (12下) 國際認證與終生英語力躍升', gradeId: 'g12', semId: 'g12-s2' }
  ];

  const currentTermObj = terms.find(t => t.id === activePrintTerm) || terms[0];
  const targetGrade = UNIFIED_GRADES.find(g => g.gradeId === currentTermObj.gradeId) || UNIFIED_GRADES[0];
  const targetSem = targetGrade.semesters.find(s => s.semId === currentTermObj.semId) || targetGrade.semesters[0];

  return `
    <div class="header-block print-hide">
      <div class="pill">🖨️ A4 自學講義列印中心</div>
      <h1 style="margin:8px 0">108 課綱各學期考前 10 分鐘精華複習講義 (全 14 學期)</h1>
      <p style="color:var(--text-muted);margin:0;font-size:15px">
        依段考、教育會考、統測與學測方向整理的自學複習資料，提供概念速記、檢核清單與訂正提示，可用 A4 紙張列印。
      </p>
    </div>

    <!-- 學期切換列 -->
    <div class="print-hide" style="display:flex;gap:8px;overflow-x:auto;padding-bottom:12px;margin:20px 0;border-bottom:1px solid var(--line)">
      ${terms.map(t => `
        <button class="btn ${t.id === activePrintTerm ? 'primary' : 'quiet'}" data-select-print-term="${t.id}" style="white-space:nowrap;padding:8px 14px;border-radius:18px;font-size:13px">
          ${t.title.split(' ')[0]} ${t.title.split(' ')[1]}
        </button>
      `).join('')}
      <button class="btn primary" onclick="window.print()" style="margin-left:auto;white-space:nowrap;background:var(--wa-wakatake-solid)">
        🖨️ 列印當前講義 (Ctrl + P)
      </button>
    </div>

    <!-- A4 講義預覽區域 (Print Sheet) -->
    <div class="print-sheet" style="background:var(--wa-card);border:1px solid var(--wa-line-strong);padding:32px 36px;border-radius:12px;box-shadow:var(--shadow-md);max-width:900px;margin:0 auto">
      <!-- 官方講義專屬抬頭 -->
      <div style="border-bottom:2px solid var(--wa-ink);padding-bottom:14px;margin-bottom:20px;display:flex;justify-content:space-between;align-items:flex-end">
        <div>
          <div style="font-size:12px;font-weight:700;color:var(--wa-muted);letter-spacing:1px;text-transform:uppercase">English Quest 英語文自學複習手冊 · 原創整理</div>
          <h2 style="margin:6px 0 0;font-size:22px;color:var(--wa-ink)">${currentTermObj.title}</h2>
        </div>
        <div style="text-align:right;font-size:12px;color:var(--wa-text)">
          班級：________ 座號：____ 姓名：____________
        </div>
      </div>

      <!-- 段考重點考核範疇 -->
      <div style="background:var(--wa-wash);border:1px solid var(--wa-ai-2);border-radius:8px;padding:10px 14px;margin-bottom:16px;font-size:13px;color:var(--wa-ai-7)">
        <strong>🎯 本學期段考/大考考核主軸：</strong> ${targetSem.examFocus}
      </div>

      <!-- 考前 10 分鐘必備檢核清單 (Checklist) -->
      <div style="background:var(--wa-paper);border:1px solid var(--wa-line);border-radius:8px;padding:14px 18px;margin-bottom:20px">
        <strong style="color:var(--wa-ink);font-size:14px">✅ 考前 10 分鐘必備核心檢核清單 (Checklist)：</strong>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px;font-size:13px">
          ${targetSem.units.flatMap(u => u.checklist || []).slice(0, 8).map((chk, ci) => `
            <div><input type="checkbox"> ${ci + 1}. ${chk}</div>
          `).join('')}
        </div>
      </div>

      <!-- 名師核心公式速記表 -->
      <div style="margin-bottom:20px">
        <h3 style="margin:0 0 10px;font-size:16px;color:var(--wa-ai-9);border-left:4px solid var(--wa-ai-7);padding-left:8px">📐 本學期核心語法公式大公開</h3>
        <table style="width:100%;border-collapse:collapse;font-size:13px">
          <thead>
            <tr style="background:var(--wa-wash);color:var(--wa-ai-7);text-align:left">
              <th style="padding:8px 12px;border:1px solid var(--wa-ai-2);width:25%">單元模組</th>
              <th style="padding:8px 12px;border:1px solid var(--wa-ai-2);width:40%">核心公式 / 語法規則</th>
              <th style="padding:8px 12px;border:1px solid var(--wa-ai-2);width:35%">經典例句</th>
            </tr>
          </thead>
          <tbody>
            ${targetSem.units.flatMap(u => (u.concepts || []).map(c => `
              <tr>
                <td style="padding:8px 12px;border:1px solid var(--wa-line);font-weight:600">${u.unitNo}: ${c.title}</td>
                <td style="padding:8px 12px;border:1px solid var(--wa-line);color:var(--wa-wakatake-7);font-weight:700;font-family:monospace">${c.formula || '依規範結構展開'}</td>
                <td style="padding:8px 12px;border:1px solid var(--wa-line);color:var(--wa-ink)" lang="en">${c.example || ''}</td>
              </tr>
            `)).slice(0, 10).join('')}
          </tbody>
        </table>
      </div>

      <!-- 核心語音字彙表 (帶音標) -->
      <div style="margin-bottom:20px">
        <h3 style="margin:0 0 10px;font-size:16px;color:var(--wa-asagi-7);border-left:4px solid var(--wa-asagi-5);padding-left:8px">🔤 必背核心字彙與音標</h3>
        <div style="display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:8px;font-size:12px;overflow-wrap:anywhere">
          ${targetSem.units.flatMap(u => u.phonicsVocab || []).slice(0, 15).map(v => `
            <div style="background:var(--wa-paper);border:1px solid var(--wa-asagi-1);padding:6px 10px;border-radius:6px">
              <strong lang="en">${v.word}</strong> <span style="font-family:monospace;color:var(--wa-asagi-7)">${v.ipa}</span>
              <div style="color:var(--wa-text)">${v.pos} ${v.zh}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- 考場致命陷阱避雷指南 -->
      <div>
        <h3 style="margin:0 0 10px;font-size:16px;color:var(--wa-sakura-7);border-left:4px solid var(--wa-akane-5);padding-left:8px">⚠️ 考場致命陷阱避雷清單</h3>
        <div style="display:grid;gap:8px">
          ${targetSem.units.flatMap(u => u.traps || []).slice(0, 4).map(t => `
            <div style="background:var(--wa-wash);border:1px solid var(--wa-sakura-2);padding:10px 14px;border-radius:8px;font-size:12px">
              <span style="text-decoration:line-through;color:var(--wa-akane-5)">${t.wrong}</span> ➔ 
              <strong style="color:var(--wa-wakatake-7)">${t.correct}</strong>
              <div style="color:var(--wa-sakura-9);margin-top:2px">${t.reason}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 7. 考制核心課綱教學與單元教學
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function chapterPage() {
  return teachingChapter(openChapterId);
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 8. 單字會話語音點讀館
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function studioPage() {
  const allVocab = UNIFIED_GRADES.flatMap(g => g.semesters.flatMap(s => s.units.flatMap(u => u.phonicsVocab || [])));

  return `
    <div class="header-block">
      <div class="pill">🎙️ 通勤教學會話＆單字語音點讀館</div>
      <h1 style="margin:8px 0">全情境雙語教學會話連播與音標單字點讀館</h1>
      <p style="color:var(--text-muted);margin:0;font-size:15px">
        完整收錄 <strong>各程度通勤英語教學會話</strong>（支援教學精講、雙語快播、開口跟讀、純英盲聽與角色扮演）與全學年核心單字 IPA 點讀發音。
      </p>
    </div>

    ${renderCommuteDialogueStudio()}

    <div class="card" style="margin-top:20px">
      <h3 style="margin:0 0 12px">🔤 核心單字點讀卡庫 (${allVocab.length} 個字詞)</h3>
      <div style="display:grid;grid-template-columns:repeat(auto-fill, minmax(min(100%, 220px), 1fr));gap:10px">
        ${allVocab.slice(0, 48).map(v => `
          <div class="studio-vocab-item">
            <div>
              <strong class="studio-vocab-word" lang="en">${v.word}</strong>
              <span class="studio-vocab-ipa">${v.ipa}</span>
              <div class="studio-vocab-zh">${v.pos} ${v.zh}</div>
            </div>
            <button class="btn small quiet" data-speak-word="${esc(v.word)}">🔊</button>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 9. 全考制模考題庫 (20,000 題旗艦題庫系統)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function examPage() {
  if (quizLoading) {
    return `
      <div class="header-block">
        <div class="pill">📑 考試方向練習題庫</div>
        <h1 style="margin:8px 0">分科題庫練習中心</h1>
      </div>
      <div class="card" style="text-align:center;padding:60px 24px;margin-top:20px">
        <div style="font-size:42px;animation:spin 1s linear infinite">⏳</div>
        <h2 style="margin:16px 0 8px">正在準備本回合題目…</h2>
        <p style="color:var(--text-muted)">正在準備練習題目…</p>
      </div>
    `;
  }

  function isExamItemCorrect(item, choice) {
    if (choice === undefined) return false;
    const multi = item.selectCount === 2 || Array.isArray(item.answer) || item.questionType === 'sentence_equivalence';
    const ans = Array.isArray(item.answer) ? item.answer : [item.answer];
    return multi
      ? (Array.isArray(choice) && choice.length === ans.length && choice.every(v => ans.includes(v)))
      : choice === item.answer;
  }

  if (currentQuizQuestions.length > 0) {
    const q = currentQuizQuestions[currentQuizIdx];
    const totalQ = currentQuizQuestions.length;
    const answeredCount = Object.keys(userQuizAnswers).length;
    const correctCount = currentQuizQuestions.filter(item => isExamItemCorrect(item, userQuizAnswers[item.id])).length;
    const wrongQuestions = currentQuizQuestions.filter(item => userQuizAnswers[item.id] !== undefined && !isExamItemCorrect(item, userQuizAnswers[item.id]));
    const wrongCount = wrongQuestions.length;
    const allFinished = answeredCount === totalQ && totalQ > 0;
    const sweet = evaluateSweetSpot(correctCount, answeredCount);
    const userChoice = userQuizAnswers[q.id];
    const isAnswered = userChoice !== undefined;
    const isMultiSelect = q.selectCount === 2 || Array.isArray(q.answer) || q.questionType === 'sentence_equivalence';
    const correctAnswers = Array.isArray(q.answer) ? q.answer : [q.answer];
    const isCorrect = isExamItemCorrect(q, userChoice);
    const showHint = !!quizRevealedHints[q.id];
    const showExplain = !!quizRevealedExplains[q.id] || isAnswered;
    const pendingMulti = quizPendingMultiChoices[q.id] || [];

    return `
      ${renderGamificationHud()}
      <div class="header-block exam-arena-header">
        <div>
          <div class="pill">📑 模擬實戰測驗 (${CATEGORY_META[quizCategory]?.name || '綜合題庫'})</div>
          <h2 style="margin:6px 0">第 ${currentQuizIdx + 1} / ${totalQ} 題</h2>
        </div>
        <div class="exam-arena-stats">
          <span class="exam-stat-pill">進度 ${answeredCount}/${totalQ}</span>
          <span class="exam-stat-pill good">✓ ${correctCount}</span>
          ${wrongCount ? `<span class="exam-stat-pill bad">✕ ${wrongCount}</span>` : ''}
          <button class="btn small" data-exit-quiz="true">✕ 結束並返回題庫</button>
        </div>
      </div>
      ${quizNotice ? `<p class="quiz-notice" role="status">${esc(quizNotice)}</p>` : ''}

      <div style="width:100%;height:7px;background:var(--line);border-radius:999px;margin:12px 0 8px;overflow:hidden">
        <div style="width:${((currentQuizIdx + 1) / totalQ) * 100}%;height:100%;background:var(--green-core);transition:width 0.3s ease"></div>
      </div>

      <nav class="exam-q-nav" aria-label="題號快速導覽">
        ${currentQuizQuestions.map((item, idx) => {
          const ans = userQuizAnswers[item.id];
          const stateCls = ans === undefined ? '' : isExamItemCorrect(item, ans) ? 'is-right' : 'is-wrong';
          const curCls = idx === currentQuizIdx ? 'is-current' : '';
          return `<button type="button" class="exam-q-dot ${stateCls} ${curCls}" data-jump-quiz-q="${idx}" aria-label="跳至第 ${idx + 1} 題" aria-current="${idx === currentQuizIdx ? 'step' : 'false'}">${idx + 1}</button>`;
        }).join('')}
      </nav>

      ${allFinished ? `
        <section class="exam-summary-banner zone-${sweet.zone}" role="region" aria-label="本回合模考結算與超速學習診斷">
          <div class="exam-summary-top">
            <div>
              <span class="ul-eyebrow">ROUND COMPLETE · ULTRALEARNING FEEDBACK</span>
              <div class="exam-summary-score">本回合成績：${correctCount} / ${totalQ}（${Math.round((correctCount / totalQ) * 100)}%）</div>
            </div>
            <span class="ul-sweet-tag zone-${sweet.zone}">${esc(sweet.label)}</span>
          </div>
          <p style="margin:0;font-size:13.5px;color:var(--ul-body);line-height:1.6">${esc(sweet.advice)}</p>
          <div class="exam-summary-actions">
            ${wrongCount > 0 ? `<button type="button" class="btn primary" data-retry-quiz-mistakes="true">🔁 專攻 ${wrongCount} 道錯題（Direct → Drill）</button>` : ''}
            <button type="button" class="btn secondary" data-start-quiz="true">🚀 再抽一組新題</button>
            <button type="button" class="btn quiet" data-exit-quiz="true">返回分科題庫總覽</button>
          </div>
        </section>
      ` : ''}

      <div class="card exam-arena-card">
        <div class="exam-meta-row">
          <span class="pill" style="font-size:12px">${esc(q.categoryLabel || q.category.toUpperCase())}</span>
          <span class="exam-meta-tag">🎯 ${esc(q.subtopic || '綜合考點')}</span>
          <span class="exam-meta-diff">題庫標示難度: ⭐ ${q.difficulty}/5</span>
        </div>

        ${q.passage ? `
          <div class="exam-passage-box" lang="en">
            ${esc(q.passage)}
          </div>
        ` : ''}

        <div class="exam-prompt-text" lang="en">
          ${esc(q.prompt)}
        </div>

        ${isMultiSelect ? `
          <div class="exam-multi-banner">
            <span>🧩 【GRE 句子等價雙選題】請選出 2 個填入空格後使全句語意等價的同義詞 (Twin Synonyms)</span>
            <span class="pill" style="font-weight:700">已選取 ${isAnswered ? (Array.isArray(userChoice) ? userChoice.length : 1) : pendingMulti.length} / 2</span>
          </div>
        ` : ''}

        ${isAnswered ? `<div class="answer-toolbar"><span role="status">${isCorrect ? "✓ 答對了 (+15 XP)" : "再看一次答案，找出關鍵錯因"}</span><button class="btn primary" data-next-quiz-q="true" ${currentQuizIdx === totalQ - 1 ? "disabled" : ""}>${currentQuizIdx === totalQ - 1 ? "已是最後一題" : "下一題 →"}</button></div>` : ""}
        ${isAnswered && isMultiSelect ? `
          <div class="exam-multi-result ${isCorrect ? 'good' : 'bad'}">
            <span>${isCorrect ? '🎉 雙選完全正確！(+25 XP)' : '⚠️ 雙選未完全命中！'}</span>
            <span style="font-size:13px;font-weight:normal">
              ${isCorrect ? '精準鎖定 GRE 孿生同義詞組，句意完全等價。' : 'GRE 六選二句子等價題需同時選出 2 個使句意完全等價之詞彙（全對才計分）。請參閱下方考點剖析與搭配用法。'}
            </span>
          </div>
        ` : ''}

        <div class="exam-options-grid">
          ${q.options.map((opt, oIdx) => {
            const optLetter = String.fromCharCode(65 + oIdx);
            let cls = '';
            let icon = '';

            if (isMultiSelect) {
              const isCorrectOpt = correctAnswers.includes(oIdx);
              if (isAnswered) {
                const userSelected = Array.isArray(userChoice) && userChoice.includes(oIdx);
                if (isCorrectOpt && userSelected) {
                  cls = 'is-right';
                  icon = '✅ 正確雙選';
                } else if (isCorrectOpt && !userSelected) {
                  cls = 'is-missed';
                  icon = '💡 正確雙選 (遺漏)';
                } else if (!isCorrectOpt && userSelected) {
                  cls = 'is-wrong';
                  icon = '❌ 您的選擇 (非等價詞)';
                } else {
                  cls = 'is-dim';
                }
              } else {
                const isPending = pendingMulti.includes(oIdx);
                cls = isPending ? 'is-pending' : '';
                icon = isPending ? '🔘 已選取' : '⚪ 點擊選取';
              }

              return `
                <button type="button" class="exam-opt-btn ${cls}" ${isAnswered ? '' : `data-quiz-toggle-multi="${oIdx}"`} ${isAnswered ? 'disabled' : ''}>
                  <span class="exam-opt-lead">
                    <span class="exam-opt-key">${optLetter}</span>
                    <span lang="en">${esc(opt)}</span>
                  </span>
                  <span class="exam-opt-badge">${icon}</span>
                </button>
              `;
            } else {
              if (isAnswered) {
                if (oIdx === q.answer) {
                  cls = 'is-right';
                  icon = '✅ 正確答案';
                } else if (oIdx === userChoice) {
                  cls = 'is-wrong';
                  icon = '❌ 您的選擇';
                } else {
                  cls = 'is-dim';
                }
              }

              return `
                <button type="button" class="exam-opt-btn ${cls}" data-quiz-answer="${oIdx}" ${isAnswered ? 'disabled' : ''}>
                  <span class="exam-opt-lead">
                    <span class="exam-opt-key">${optLetter}</span>
                    <span lang="en">${esc(opt)}</span>
                  </span>
                  <span class="exam-opt-badge">${icon}</span>
                </button>
              `;
            }
          }).join('')}
        </div>

        ${isMultiSelect && !isAnswered ? `
          <div style="display:flex;justify-content:flex-end;margin-bottom:20px">
            <button class="btn primary" data-submit-multi-quiz="true" ${pendingMulti.length === 2 ? '' : 'disabled'}
              style="padding:10px 24px;font-size:15px;font-weight:700;border-radius:8px;${pendingMulti.length === 2 ? 'box-shadow:0 4px 12px rgba(37,99,235,0.3)' : 'opacity:0.5;cursor:not-allowed'}">
              ${pendingMulti.length === 2 ? '✅ 確認提交雙選答案 (2/2)' : `請選取 2 個選項 (目前 ${pendingMulti.length}/2)`}
            </button>
          </div>
        ` : ''}

        <div style="display:flex;gap:10px;margin-bottom:16px;flex-wrap:wrap">
          <button class="btn secondary small" data-toggle-quiz-hint="${esc(q.id)}">
            💡 ${showHint ? '隱藏破題線索' : '查看思考引導提示'}
          </button>
          <button class="btn secondary small" data-toggle-quiz-explain="${esc(q.id)}">
            📖 ${showExplain ? '隱藏考點解析' : '展開考點解析'}
          </button>
        </div>

        ${showHint ? `
          <div class="exam-hint-box">
            <strong>💡 解題關鍵引導：</strong>${esc(q.hint)}
          </div>
        ` : ''}

        ${showExplain ? `
          <div class="exam-explain-box">
            <strong style="display:block;margin-bottom:4px">📖 考點解析與選項檢查：</strong>
            ${esc(q.explain)}
          </div>
        ` : ''}

        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:20px;border-top:1px solid var(--line);padding-top:16px">
          <button class="btn" data-prev-quiz-q="true" ${currentQuizIdx === 0 ? 'disabled' : ''}>
            ⬅ 上一題
          </button>
          <span style="font-size:13px;color:var(--text-muted)">
            第 ${currentQuizIdx + 1} 題 / 共 ${totalQ} 題
          </span>
          <button class="btn ${currentQuizIdx === totalQ - 1 ? 'secondary' : 'primary'}" data-next-quiz-q="true" ${currentQuizIdx === totalQ - 1 ? 'disabled' : ''}>
            下一題 ➡
          </button>
        </div>
        <div class="exam-kbd-bar" aria-hidden="true">
          <span><kbd>1</kbd>–<kbd>4</kbd> / <kbd>A</kbd>–<kbd>D</kbd> 作答</span>
          <span><kbd>←</kbd> <kbd>→</kbd> 切題</span>
          <span><kbd>H</kbd> 破題提示</span>
          <span><kbd>E</kbd> 考點解析</span>
        </div>
      </div>
    `;
  }

  const tracksList = [
    { id: 'all', title: '全部考科綜合模擬', count: '482 道不同題面', icon: '🌐', desc: '跨會考、學測、統測、多益、SAT、GRE、GMAT、高考隨機抽題實戰。', color: '#2563eb' },
    { id: 'toeic', title: 'TOEIC 多益國際商務英語', count: '148 道不同題面', icon: '💼', desc: 'Part 5 詞性填空、Part 6 段落填空、Part 7 雙篇商務閱讀與行程信函。', color: '#d97706' },
    { id: 'sat', title: 'Digital SAT 數位學術測驗', count: '16 道不同題面', icon: '🎓', desc: 'Craft & Structure, Information & Ideas, Standard English, Rhetorical Synthesis。', color: '#4f46e5' },
    { 
      id: 'gre', title: 'GRE 研究所入學考試 Verbal', count: '47 道不同題面', icon: '🏛️', desc: 'Text Completion 單雙三空、Sentence Equivalence 句子等價、學術主旨閱讀。', color: '#e11d48',
      subtopics: [
        { label: '🔠 TC 單/雙/三空', filter: 'Text Completion' },
        { label: '👯 SE 雙選等價', filter: 'Sentence Equivalence' },
        { label: '📖 RC 學術閱讀', filter: 'Reading Comprehension' }
      ]
    },
    { 
      id: 'gmat', title: 'GMAT Verbal 批判推理與商業邏輯', count: '20 道不同題面', icon: '📊', desc: 'Weaken/Strengthen, Assumption 否定測試, Evaluate, Boldface, 商業經濟閱讀。', color: '#0891b2',
      subtopics: [
        { label: '🛡️ CR 削弱/加強', filter: 'the Argument' },
        { label: '🔍 CR 假設/評價', filter: 'Assumption' },
        { label: '🏷️ CR 矛盾/黑體字', filter: 'Reasoning' },
        { label: '📊 RC 商業長文', filter: 'Reading Comprehension' }
      ]
    },
    { id: 'gaokao', title: '高考方向原創練習', count: '60 道不同題面', icon: '📜', desc: '原創語法與閱讀練習；不標作官方歷屆試題。', color: '#059669' },
    { id: 'shs', title: '高中大學學測與統測英文', count: '8 道不同題面', icon: '🏫', desc: '此題庫題面少，只適合暖身。學測、統測請改用考試對標羅盤快篩，以及闖關的「學測統測衝刺」「技高職場英語」分支。', color: '#9333ea' },
    { id: 'jhs', title: '國中教育會考英語能力線', count: '183 道不同題面', icon: '🎒', desc: '1,200 基礎文法時態、生活情境對話、資訊圖表與會考衝刺精選題。', color: '#16a34a' }
  ];

  let subtopicSelectorHtml = '';
  if (quizCategory === 'gre') {
    const greSubs = [
      { id: 'all', label: '全部 GRE 題型練習' },
      { id: 'Single Blank', label: '🔠 TC 單空題 (Single Blank)' },
      { id: 'Double Blank', label: '🔀 TC 雙空題 (Double Blank)' },
      { id: 'Triple Blank', label: '🧩 TC 三空題 (Triple Blank)' },
      { id: 'Sentence Equivalence', label: '👯 SE 雙選等價六選二 (Sentence Equivalence)' },
      { id: 'Reading Comprehension', label: '📖 RC 學術閱讀 (Historiography / Epistemic)' }
    ];
    subtopicSelectorHtml = `
      <div style="display:inline-flex;align-items:center;gap:6px">
        <label><strong>題型篩選：</strong></label>
        <select id="exam-subtopic-select" class="exam-launcher-select">
          ${greSubs.map(s => `<option value="${s.id}" ${quizSubtopic === s.id ? 'selected' : ''}>${s.label}</option>`).join('')}
        </select>
      </div>
    `;
  } else if (quizCategory === 'gmat') {
    const gmatSubs = [
      { id: 'all', label: '全部 GMAT 題型練習' },
      { id: 'Weaken the Argument', label: '🛡️ CR 削弱題 (Alternative Causes)' },
      { id: 'Strengthen the Argument', label: '🎯 CR 加強題 (Ruling Out Confounders)' },
      { id: 'Find the Assumption', label: '🔍 CR 假設題 (Negation Test)' },
      { id: 'Evaluate the Argument', label: '⚖️ CR 評價題 (Two-Way Variance)' },
      { id: 'Explain the Discrepancy', label: '💡 CR 矛盾解釋 (Paradox)' },
      { id: 'Method of Reasoning', label: '🏷️ CR 黑體字角色 (Boldface Roles)' },
      { id: 'Reading Comprehension', label: '📊 RC 商業與環境長文' }
    ];
    subtopicSelectorHtml = `
      <div style="display:inline-flex;align-items:center;gap:6px">
        <label><strong>題型篩選：</strong></label>
        <select id="exam-subtopic-select" class="exam-launcher-select">
          ${gmatSubs.map(s => `<option value="${s.id}" ${quizSubtopic === s.id ? 'selected' : ''}>${s.label}</option>`).join('')}
        </select>
      </div>
    `;
  }

  return `
    <div class="header-block">
      <div class="pill">📑 國際檢定與國家大考模擬測驗庫</div>
      <h1 style="margin:8px 0">分科題庫練習中心</h1>
      <p style="color:var(--text-muted);margin:0;font-size:15px">
        提供 TOEIC、SAT、GRE、GMAT、高考、學測與會考方向的練習。資料含重複題目，筆數不等於獨立題數；每回合會排除完全重複題目；可用題數少於所選長度時會明確提示。來源未逐題核實者不視為官方真題。
      </p>
    </div>
    ${renderGamificationHud()}
    ${quizNotice ? `<p class="quiz-notice" role="status">${esc(quizNotice)}</p>` : ''}

    <aside class="card exam-bench-entry" style="margin-top:20px;border-left:5px solid var(--green-core)">
      <strong style="font-size:16px">🧭 不知道從哪裡開始？先用考試對標羅盤</strong>
      <p style="margin:6px 0 10px;color:var(--text-muted);line-height:1.6">會考、統測、學測、TOEIC、SAT、GRE、GMAT：看官方格式與分數從哪裡來，做 6 題快篩（含把握度），錯題隔天回收，再照週計畫練。</p>
      <a class="btn" href="#benchmark">打開考試對標羅盤 →</a>
    </aside>

    <div class="card" style="margin-top:20px">
      <div style="display:flex;gap:12px;align-items:center;margin-bottom:20px;flex-wrap:wrap">
        <label><strong>選擇考制進行抽題測驗：</strong></label>
        <select id="exam-cat-select" class="exam-launcher-select">
          ${tracksList.map(t => `
            <option value="${t.id}" ${quizCategory === t.id ? 'selected' : ''}>${t.icon} ${t.title} (${t.count})</option>
          `).join('')}
        </select>
        ${subtopicSelectorHtml}
        <div style="display:inline-flex;align-items:center;gap:6px">
          <label><strong>測驗長度：</strong></label>
          <select id="quiz-count-select" class="exam-launcher-select">
            <option value="10" ${quizQuestionCount === 10 ? 'selected' : ''}>⚡ 10 題極速快測 (約 8 分鐘)</option>
            <option value="20" ${quizQuestionCount === 20 ? 'selected' : ''}>🎯 20 題標準模考 (約 15 分鐘)</option>
            <option value="30" ${quizQuestionCount === 30 ? 'selected' : ''}>📐 30 題進階測驗 (約 25 分鐘)</option>
            <option value="40" ${quizQuestionCount === 40 ? 'selected' : ''}>🔬 40 題深度精練 (約 35 分鐘)</option>
          </select>
        </div>
        <button class="btn primary" data-start-quiz="true" style="padding:10px 22px;font-size:15px">🚀 開始 ${quizQuestionCount} 題隨選模考</button>
      </div>
      <p style="font-size:13px;color:var(--text-muted);margin:0">
        💡 支援 10 題零碎時間極速快測、IndexedDB 本地極速快取、Fisher-Yates 現代隨機抽題與答題即時加分 (+15 XP) 機制。
      </p>
    </div>

    ${renderUltralearningMasteryHub()}
    ${renderExamSolvingFlowchartDiagram()}
    ${renderExamTracksComparisonTable()}

    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(min(100%, 280px), 1fr));gap:16px;margin-top:20px">
      ${tracksList.map(t => `
        <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;border-top:4px solid ${t.color}">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
              <span style="font-size:28px">${t.icon}</span>
              <span class="pill" style="font-size:12px;font-weight:700;color:${t.color}">${t.count}</span>
            </div>
            <h3 style="margin:4px 0 8px;font-size:16px">${t.title}</h3>
            <p style="font-size:13px;color:var(--text-muted);line-height:1.5;margin:0 0 12px">${t.desc}</p>
            ${t.subtopics ? `
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin:0 0 14px">
                ${t.subtopics.map(sub => `
                  <button type="button" class="btn quiet small exam-subtopic-chip" data-start-quiz="true" data-quiz-cat="${t.id}" data-quiz-subtopic="${sub.filter}">
                    ${sub.label}
                  </button>
                `).join('')}
              </div>
            ` : ''}
          </div>
          <div style="display:flex;gap:8px;margin-top:8px">
            <button class="btn quiet small" data-start-quiz="true" data-quiz-cat="${t.id}" data-quiz-count="10" style="flex:1;font-size:13px;padding:8px">
              ⚡ 10 題快測
            </button>
            <button class="btn secondary small" data-start-quiz="true" data-quiz-cat="${t.id}" data-quiz-count="20" style="flex:1;font-size:13px;padding:8px">
              🎯 20 題模考
            </button>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}


function today() {
  return curriculum108Page();
}

function progress() {
  const summary = junyi.getSummary();
  return `
    <div class="header-block">
      <div class="pill">📊 我的學習進度與徽章成就</div>
      <h1 style="margin:8px 0">自主精熟學習軌跡與能力雷達</h1>
      <p style="color:var(--text-muted);margin:0;font-size:15px">
        即時檢視各年級單元精熟狀態、累計經驗值與已獲得的素養勳章。
      </p>
    </div>

    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(min(100%, 220px), 1fr));gap:16px;margin:20px 0">
      <div class="card" style="text-align:center">
        <div style="font-size:32px;font-weight:800;color:var(--green-core)">${summary.xp}</div>
        <div style="font-size:13px;color:var(--text-muted);margin-top:4px">✨ 累計經驗值 (XP)</div>
      </div>
      <div class="card" style="text-align:center">
        <div style="font-size:32px;font-weight:800;color:var(--wa-ai-7)">${summary.masteredCount}</div>
        <div style="font-size:13px;color:var(--text-muted);margin-top:4px">⭐ 已精熟單元 (共 61 單元)</div>
      </div>
      <div class="card" style="text-align:center">
        <div style="font-size:32px;font-weight:800;color:var(--wa-yamabuki-3)">${summary.streak} 天</div>
        <div style="font-size:13px;color:var(--text-muted);margin-top:4px">🔥 連續學習天數</div>
      </div>
    </div>

    ${renderGamificationDashboard()}

    ${renderAllStagesReadinessOverview()}

    <div class="card">
      <h3 style="margin:0 0 14px">🏅 12 枚核心素養徽章解鎖狀態</h3>
      <div style="display:grid;grid-template-columns:repeat(auto-fill, minmax(min(100%, 260px), 1fr));gap:12px">
        ${JUNYI_BADGES.map(b => {
          const unlocked = junyi.data.earnedBadges.includes(b.id);
          return `
            <div style="display:flex;align-items:center;gap:12px;padding:12px;border-radius:10px;background:${unlocked ? 'var(--wa-paper)' : 'var(--wa-paper)'};border:1px solid ${unlocked ? 'var(--wa-wakatake-2)' : 'var(--wa-line)'}">
              <span style="font-size:28px">${b.icon}</span>
              <div>
                <strong style="color:${unlocked ? 'var(--wa-wakatake-7)' : 'var(--wa-muted)'}">${b.title}</strong>
                <div style="font-size:12px;color:var(--wa-faint);margin-top:2px">${b.desc}</div>
                <div style="font-size:11px;color:${unlocked ? 'var(--wa-wakatake-5)' : 'var(--wa-line-strong)'};margin-top:2px">
                  ${unlocked ? '✨ 已解鎖' : `需達到 ${b.reqXp} XP`}
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function render() {
  prepareWordAudio(root);
  const pages = {
    home:renderLearningHub,
    masterclass:renderMasterclass,
    advanced:()=>renderAdvancedCourse(),
    words:()=>`<article class="learning-hub"><h1>學單字</h1><p class="hub-lead">選程度或搜尋，直接從你要的單字開始聽讀。</p>${renderWordPicker()}</article>`,
    affixes: renderAffixGuide,
    wordpractice: renderFullWordPractice,
    schoolwords: renderSchoolWords,
    knowledge: knowledgeHome, knowledgePoint: () => knowledgePage(knowledgeId),
    wordaudio: () => renderWordAudio(() => { if(page==='wordaudio') render(); }),
    listening: listeningPage,
    grammar: grammarPage,
    diagnostic: diagnosticPage,
    curriculum108: curriculum108Page,
    phonics: renderPhonicsMasteryView,
    flashcards: () => `${renderGamificationHud()}${renderFlashcardsStudioView()}`,
    matrix: renderCurriculumMatrixView,
    standards: standardsMapPage,
    junyi: junyiPage,
    sixth: sixthPage,
    jh: jhPage,
    arch: archPage,
    handouts: handoutsPage,
    chapter: chapterPage,
    studio: studioPage,
    benchmark: renderExamBenchmark,
    exams: examPage,
    today,
    progress
  };
  root.innerHTML = shell((pages[page] || knowledgeHome)());
  if (window.matchMedia('(max-width: 768px)').matches) root.querySelector('.site-menu')?.removeAttribute('open');
  bindEvents();
  bindLearningHub(root);
  bindMasterclass(root);
  bindAdvancedCourse(root,render);
  bindJhPath(root);
  bindExamBenchmark(root);
  enhanceLearningPage(root);
  syncLessonAudio();
  bindWordAudio(root,render);
  document.dispatchEvent(new Event('eq-route-change'));
}

function bindEvents() {
  const junyiSelect = document.querySelector('#junyi-unit-select');
  if (junyiSelect) {
    junyiSelect.addEventListener('change', e => {
      activeUnitId = e.target.value;
      navigate('junyi');
    });
  }

  const vocabSearch = document.querySelector('#vocab-search');
  if (vocabSearch) {
    // Re-rendering replaces the input, so restore focus and caret; skip while an IME (注音/倉頡) is composing.
    const applyVocabSearch = value => {
      vocab1200Search = value;
      render();
      const next = document.querySelector('#vocab-search');
      if (next) { next.focus(); next.setSelectionRange(next.value.length, next.value.length); }
    };
    vocabSearch.addEventListener('input', e => { if (!e.isComposing) applyVocabSearch(e.target.value); });
    vocabSearch.addEventListener('compositionend', e => applyVocabSearch(e.target.value));
  }

  const fcSearch = document.querySelector('#fc-search-input');
  if (fcSearch) {
    fcSearch.addEventListener('input', e => handleFlashcardInput(e.target, render));
  }

  const jhSearch = document.querySelector('#jh-unit-search');
  if (jhSearch) {
    const applyJhSearch = value => {
      jhUnitSearch = value;
      render();
      const next = document.querySelector('#jh-unit-search');
      if (next) { next.focus(); next.setSelectionRange(next.value.length, next.value.length); }
    };
    jhSearch.addEventListener('input', e => { if (!e.isComposing) applyJhSearch(e.target.value); });
    jhSearch.addEventListener('compositionend', e => applyJhSearch(e.target.value));
  }

  const examCatSelect = document.querySelector('#exam-cat-select');
  if (examCatSelect) {
    examCatSelect.addEventListener('change', e => {
      quizCategory = e.target.value;
      quizSubtopic = 'all';
      const stageMap = { jhs: 'junior', shs: 'senior', gaokao: 'senior', toeic: 'career', sat: 'academic', gre: 'academic', gmat: 'academic' };
      if (stageMap[quizCategory]) setUltralearningStage(stageMap[quizCategory]);
      render();
    });
  }

  const examSubtopicSelect = document.querySelector('#exam-subtopic-select');
  if (examSubtopicSelect) {
    examSubtopicSelect.addEventListener('change', e => {
      quizSubtopic = e.target.value;
    });
  }

  const quizCountSelect = document.querySelector('#quiz-count-select');
  if (quizCountSelect) {
    quizCountSelect.addEventListener('change', e => {
      const val = parseInt(e.target.value, 10);
      if ([10, 20, 30, 40].includes(val)) {
        quizQuestionCount = val;
        render();
      }
    });
  }

  const matrixSearch = document.querySelector('#matrix-search');
  if (matrixSearch) {
    matrixSearch.addEventListener('input', e => handleMatrixEvents(e.target, render));
  }

  const matrixStage = document.querySelector('#matrix-stage-filter');
  if (matrixStage) {
    matrixStage.addEventListener('change', e => handleMatrixEvents(e.target, render));
  }

  const matrixCefr = document.querySelector('#matrix-cefr-filter');
  if (matrixCefr) {
    matrixCefr.addEventListener('change', e => handleMatrixEvents(e.target, render));
  }
}

// 監聽全局點擊事件
root.addEventListener('click', e => {
  const b = e.target.closest('button, [data-close-reading-drawer], [data-toggle-reading-drawer]');
  if (!b) return;
  if (b.classList.contains('reading-drawer-overlay') && e.target !== b) return;
  const d = b.dataset;
  if (handleHomeConversationClick(b, render)) return;
  if (handleWordAudioClick(b, render)) return;
  if (handleAffixClick(b, render)) return;
  if (d.listenUnit) {
    if (UNIFIED_GRADES.some(g=>g.semesters.some(s=>s.units.some(u=>u.id===d.listenUnit)))) {
      activeUnitId=d.listenUnit; navigate('junyi');
      const playButton=root.querySelector('[data-lesson-audio-panel] [data-la="play"]');
      if (playButton) handleLessonAudioClick(playButton);
    }
    return;
  }
  if (handleLessonAudioClick(b)) return;
  if (handleListeningClick(b, render)) return;
  if (handleGrammarClick(b, render)) return;
  if (d.speakSentence || d.speakWord || d.playDialogue || d.stopAudio) pauseLessonAudio();
  if (d.commuteQuickDialogue) {
    navigate('listening');
    startCommuteDialogue(d.commuteQuickDialogue, 0, false, render);
    return;
  }
  if (d.fcQuickPlay) {
    navigate('flashcards');
    startFlashcardQuickPlay(d.fcQuickPlay, render, false);
    return;
  }
  if (d.fcPhrasePlay) {
    navigate('flashcards');
    startFlashcardQuickPlay(d.fcPhrasePlay, render, true);
    return;
  }
  if (handleFullWordClick(b, render)) return;
  if (handleSchoolWordClick(b, render)) return;
  if (answerKnowledge(b)) return;
  if (handleDisplayToolbarClick(b, render)) return;
  if (handleDiagnosticClick(b, render, navigate)) return;

  // 自然拼讀與發音大師課互動
  if (handlePhonicsEvents(b, render)) return;

  // 全階記憶閃卡館互動
  if (handleFlashcardEvents(b, render)) {
    if (d.fcRate === 'good' || d.fcRate === 'easy' || d.fcRate === 'again') {
      recordLearningAction({ correct: d.fcRate !== 'again', xp: 10, kind: 'flashcard', anchorEl: b });
      const hud = root.querySelector('.gq-hud');
      if (hud) hud.outerHTML = renderGamificationHud();
    }
    return;
  }

  if (d.scrollTo) {
    const el = document.querySelector(d.scrollTo);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    return;
  }

  // Duolingo 闖關模式入口 (限定第一章 J1)
  if (d.duoAction === 'open') {
    openChapterId = 'jhs:j1';
    resetDuolingoGame();
    duolingoState.isOpen = true;
    navigate('chapter');
    return;
  }

  if (handleLessonClick(b, render)) return;

  // 專家資訊收合開關
  if (d.toggleExpert) {
    showExpertDetails = !showExpertDetails;
    render();
    return;
  }

  // 導覽列切換
  if (d.nav) {
    navigate(d.nav);
    if (typeof window !== 'undefined' && window.innerWidth <= 768) {
      const siteMenu = document.querySelector('.site-menu');
      if (siteMenu) siteMenu.removeAttribute('open');
    }
    return;
  }

  // 快速學段切換 (國小 / 國中 / 高中)
  if (d.quickStage) {
    if (d.quickStage === 'elementary') {
      if (!/^g[3-6]$/.test(activeGradeId)) activeGradeId = 'g3';
      activeSemId = activeGradeId + '-s1';
      activeUnitId = activeGradeId + '-s1-u1';
    } else if (d.quickStage === 'junior') {
      if (!['g7', 'g8', 'g9'].includes(activeGradeId)) activeGradeId = 'g7';
      activeSemId = activeGradeId + '-s1';
      activeUnitId = activeGradeId + '-s1-u1';
    } else if (d.quickStage === 'senior') {
      if (!['g10', 'g11', 'g12'].includes(activeGradeId)) activeGradeId = 'g10';
      activeSemId = activeGradeId + '-s1';
      activeUnitId = activeGradeId + '-s1-u1';
    }
    navigate('curriculum108');
    return;
  }

  // 快速年級直達切換
  if (d.quickGrade) {
    activeGradeId = d.quickGrade;
    const g = UNIFIED_GRADES.find(item => item.gradeId === activeGradeId);
    if (g && g.semesters.length > 0) {
      activeSemId = g.semesters[0].semId;
      if (g.semesters[0].units.length > 0) {
        activeUnitId = g.semesters[0].units[0].id;
      }
    }
    navigate('curriculum108');
    return;
  }

  // 108 課綱年級切換
  if (d.selectGrade) {
    activeGradeId = d.selectGrade;
    const g = UNIFIED_GRADES.find(item => item.gradeId === activeGradeId);
    if (g && g.semesters.length > 0) {
      activeSemId = g.semesters[0].semId;
      if (g.semesters[0].units.length > 0) {
        activeUnitId = g.semesters[0].units[0].id;
      }
    }
    render();
    return;
  }

  // 108 課綱學期切換
  if (d.selectSem) {
    activeSemId = d.selectSem;
    const g = UNIFIED_GRADES.find(item => item.gradeId === activeGradeId);
    if (g) {
      const s = g.semesters.find(item => item.semId === activeSemId);
      if (s && s.units.length > 0) {
        activeUnitId = s.units[0].id;
      }
    }
    render();
    return;
  }

  // 開啟自學微課單元
  if (d.openJunyiUnit) {
    activeUnitId = d.openJunyiUnit;
    navigate('junyi');
    return;
  }

  // 形成性測驗作答
  if (d.quizUnit && d.quizChoice !== undefined) {
    const unitId = d.quizUnit;
    const choice = Number(d.quizChoice);
    const ans = Number(d.quizAns);
    if (d.quizQidx !== undefined) {
      userQuizChoices[`${unitId}-${d.quizQidx}`] = choice;
    }
    userQuizChoices[unitId] = choice;
    const isCorrect = choice === ans;
    if (isCorrect) {
      junyi.recordUnitAttempt(unitId, true);
    } else {
      junyi.recordUnitAttempt(unitId, false);
    }
    render();
    return;
  }

  // 展開提示
  if (d.revealHintUnit) {
    const unitId = d.revealHintUnit;
    const tier = d.hintTier;
    if (!revealedHints[unitId]) revealedHints[unitId] = [];
    if (tier === 'all') {
      revealedHints[unitId] = [1, 2, 'all'];
    } else {
      const numTier = Number(tier);
      if (!revealedHints[unitId].includes(numTier)) {
        revealedHints[unitId].push(numTier);
      }
    }
    render();
    return;
  }

  // 收合/展開詳解
  if (d.toggleSolutionUnit) {
    const unitId = d.toggleSolutionUnit;
    revealedSolutions[unitId] = !revealedSolutions[unitId];
    render();
    return;
  }

  // 標記精熟度
  if (d.setMastery) {
    junyi.setUnitMastery(d.setMastery, d.level);
    render();
    return;
  }

  // 單元答題檢測
  if (d.answerCheck) {
    if (d.answerCheck === 'correct') {
      alert('🎉 恭喜回答正確！獲得 +30 經驗值 (XP)！');
      junyi.recordUnitAttempt(activeUnitId, true);
    } else {
      alert('💡 答案不對喔！請點擊提示 1 或提示 2 查看解題線索！');
      junyi.recordUnitAttempt(activeUnitId, false);
    }
    render();
    return;
  }

  // Sixth 切換單元
  if (d.selectSixth || d.openSixthUnit) {
    activeSixthUnit = d.selectSixth || d.openSixthUnit;
    sixthQuizSubmitted = false;
    navigate('sixth');
    return;
  }

  // Sixth 測驗選答案
  if (d.sixthAnswer) {
    sixthQuizAnswers[d.sixthAnswer] = Number(d.optIdx);
    render();
    return;
  }

  // Sixth 提交測驗
  if (d.submitSixthQuiz) {
    sixthQuizSubmitted = !sixthQuizSubmitted;
    if (sixthQuizSubmitted) {
      junyi.addXp(40);
    }
    render();
    return;
  }

  // JH 切換 Tab
  if (d.selectJhTab) {
    activeJhTab = d.selectJhTab;
    render();
    return;
  }

  if (d.jhTerm) {
    activeJhTerm = d.jhTerm;
    if (d.jhResetSearch) jhUnitSearch = '';
    render();
    return;
  }

  // JH 開啟單元
  if (d.openJhUnit) {
    activeJhUnit = d.openJhUnit;
    activeJhTab = 'units';
    navigate('jh');
    return;
  }

  // Arch 切換專題模組
  if (d.selectArchModule || d.openArchModule) {
    activeArchModule = d.selectArchModule || d.openArchModule;
    navigate('arch');
    return;
  }

  // Arch 詞彙類別切換
  if (d.vocabCat) {
    vocab1200Category = d.vocabCat;
    render();
    return;
  }

  // 前往 A4 講義列印
  if (d.printHandout) {
    activePrintTerm = d.printHandout;
    navigate('handouts');
    return;
  }

  if (d.selectPrintTerm) {
    activePrintTerm = d.selectPrintTerm;
    render();
    return;
  }

  // 開啟指定舊章節
  if (d.openChapter) {
    openChapterId = d.openChapter;
    navigate('chapter');
    return;
  }

  // 20,000 題旗艦模考題庫測驗互動
  if (d.startQuiz) {
    // Quiz buttons also live on other pages (e.g. #jh); record the switch to #exams so refresh and Back behave.
    if (page !== 'exams') {
      page = 'exams';
      if (location.hash !== '#exams') history.pushState(null, '', location.pathname + location.search + '#exams');
    }
    if (d.quizCat) quizCategory = d.quizCat;
    quizSubtopic = d.quizSubtopic || (document.querySelector('#exam-subtopic-select')?.value) || 'all';
    const parsedCount = parseInt(d.quizCount || (document.querySelector('#quiz-count-select')?.value), 10);
    if ([10, 20, 30, 40].includes(parsedCount)) {
      quizQuestionCount = parsedCount;
    }
    const count = quizQuestionCount || 20;
    quizNotice = '';
    quizLoading = true;
    render();
    questionDB.sampleQuestions(quizCategory, count, quizSubtopic).then(qs => {
      if (!qs.length) quizNotice = '此分類目前沒有可用的獨立題目，請改選其他題型。';
      else if (qs.length < count) quizNotice = `此分類只有 ${qs.length} 道不同題面，已按實際數量組卷。`;
      currentQuizQuestions = qs;
      currentQuizIdx = 0;
      userQuizAnswers = {};
      quizPendingMultiChoices = {};
      quizRevealedHints = {};
      quizRevealedExplains = {};
      quizSubmitted = false;
      quizMistakeDrillActive = false;
      quizLoading = false;
      render();
    }).catch(err => {
      console.error(err);
      quizLoading = false;
      alert('載入題庫失敗，請確認網路連線');
      render();
    });
    return;
  }

  // 單選題快速作答
  if (d.quizAnswer !== undefined) {
    const q = currentQuizQuestions[currentQuizIdx];
    if (q && userQuizAnswers[q.id] === undefined) {
      const choice = Number(d.quizAnswer);
      userQuizAnswers[q.id] = choice;
      const isRight = choice === q.answer;
      if (isRight) {
        junyi.addXp(15);
      }
      recordLearningAction({ correct: isRight, xp: 15, kind: 'exam', anchorEl: b, mistakeHealed: quizMistakeDrillActive && isRight });
      const totalQ = currentQuizQuestions.length;
      if (Object.keys(userQuizAnswers).length === totalQ && totalQ > 0) {
        const rightTotal = currentQuizQuestions.filter(item => {
          const c = userQuizAnswers[item.id];
          const multi = item.selectCount === 2 || Array.isArray(item.answer) || item.questionType === 'sentence_equivalence';
          const ans = Array.isArray(item.answer) ? item.answer : [item.answer];
          return multi ? (Array.isArray(c) && c.length === ans.length && c.every(v => ans.includes(v))) : c === item.answer;
        }).length;
        if (rightTotal / totalQ >= 0.85) {
          celebrateMilestone({ title: `本回合達成 ${Math.round((rightTotal / totalQ) * 100)}% 精熟！`, subtitle: '已跨越 85% 心流甜蜜門檻，實力再進階！' });
        }
      }
      render();
    }
    return;
  }

  // GRE 六選二雙選等價題：切換選項選取狀態
  if (d.quizToggleMulti !== undefined) {
    const q = currentQuizQuestions[currentQuizIdx];
    if (q && userQuizAnswers[q.id] === undefined) {
      const idx = Number(d.quizToggleMulti);
      if (!quizPendingMultiChoices[q.id]) {
        quizPendingMultiChoices[q.id] = [];
      }
      const list = quizPendingMultiChoices[q.id];
      const pos = list.indexOf(idx);
      if (pos >= 0) {
        list.splice(pos, 1);
      } else {
        if (list.length < 2) {
          list.push(idx);
        } else {
          // 已選 2 個時，替換第二個
          list[1] = idx;
        }
      }
      render();
    }
    return;
  }

  // GRE 六選二雙選等價題：確認提交雙選答案
  if (d.submitMultiQuiz) {
    const q = currentQuizQuestions[currentQuizIdx];
    if (q && userQuizAnswers[q.id] === undefined) {
      const list = quizPendingMultiChoices[q.id] || [];
      if (list.length === 2) {
        list.sort((a, b) => a - b);
        userQuizAnswers[q.id] = list;
        const correctAnswers = Array.isArray(q.answer) ? q.answer : [q.answer];
        const isCor = list.length === correctAnswers.length && list.every(v => correctAnswers.includes(v));
        if (isCor) {
          junyi.addXp(25);
        }
        recordLearningAction({ correct: isCor, xp: 25, kind: 'exam_multi', anchorEl: b, mistakeHealed: quizMistakeDrillActive && isCor });
        delete quizPendingMultiChoices[q.id];
        render();
      }
    }
    return;
  }

  if (d.toggleQuizHint) {
    const qid = d.toggleQuizHint;
    quizRevealedHints[qid] = !quizRevealedHints[qid];
    render();
    return;
  }

  if (d.toggleQuizExplain) {
    const qid = d.toggleQuizExplain;
    quizRevealedExplains[qid] = !quizRevealedExplains[qid];
    render();
    return;
  }

  if (d.nextQuizQ) {
    if (currentQuizIdx < currentQuizQuestions.length - 1) {
      currentQuizIdx++;
      render();
    }
    return;
  }

  if (d.prevQuizQ) {
    if (currentQuizIdx > 0) {
      currentQuizIdx--;
      render();
    }
    return;
  }

  if (d.jumpQuizQ !== undefined) {
    const targetIdx = Number(d.jumpQuizQ);
    if (Number.isInteger(targetIdx) && targetIdx >= 0 && targetIdx < currentQuizQuestions.length) {
      currentQuizIdx = targetIdx;
      render();
    }
    return;
  }

  if (d.retryQuizMistakes) {
    const missed = currentQuizQuestions.filter(item => {
      const choice = userQuizAnswers[item.id];
      if (choice === undefined) return false;
      const multi = item.selectCount === 2 || Array.isArray(item.answer) || item.questionType === 'sentence_equivalence';
      const ans = Array.isArray(item.answer) ? item.answer : [item.answer];
      const ok = multi
        ? (Array.isArray(choice) && choice.length === ans.length && choice.every(v => ans.includes(v)))
        : choice === item.answer;
      return !ok;
    });
    if (missed.length) {
      currentQuizQuestions = missed;
      currentQuizIdx = 0;
      userQuizAnswers = {};
      quizPendingMultiChoices = {};
      quizRevealedHints = {};
      quizRevealedExplains = {};
      quizSubmitted = false;
      quizMistakeDrillActive = true;
      quizNotice = `🎯 Direct → Drill 錯題專攻模式：已鎖定本回合 ${missed.length} 道錯題，集中爆破！`;
      render();
    }
    return;
  }

  if (d.exitQuiz) {
    currentQuizQuestions = [];
    userQuizAnswers = {};
    quizPendingMultiChoices = {};
    quizMistakeDrillActive = false;
    render();
    return;
  }

  // 連續播放整組情境生活會話
  if (d.playDialogue) {
    const unitId = d.playDialogue;
    let targetUnit = null;
    for (const g of UNIFIED_GRADES) {
      for (const s of g.semesters) {
        for (const u of s.units) {
          if (u.id === unitId) {
            targetUnit = u;
            break;
          }
        }
        if (targetUnit) break;
      }
      if (targetUnit) break;
    }

    if (targetUnit && targetUnit.dialogue && targetUnit.dialogue.length > 0) {
      const speakers=[...new Set(targetUnit.dialogue.map(d=>d.speaker))];
      const items = targetUnit.dialogue.map(d => ({ text: d.en, slow: false, rate:1, requireAmerican:true, voiceRole:Math.max(0,speakers.indexOf(d.speaker))%2, chunkLimit:240 }));
      playSequence(items, (idx) => {
        activePlayingDialogueIndex = idx;
        render();
      }, () => {
        activePlayingDialogueIndex = -1;
        render();
      });
    }
    return;
  }

  // 停止所有音訊播放
  if (d.stopAudio) {
    stopAudio();
    activePlayingDialogueIndex = -1;
    render();
    return;
  }

  // 播放單字發音
  if (d.speakWord) {
    const slow = d.slow === 'true';
    playWord(d.speakWord, slow, {
      onStart: () => b.classList.add('active'),
      onEnd: () => b.classList.remove('active'),
      onError: () => b.classList.remove('active')
    });
    return;
  }

  // 播放句子發音
  if (d.speakSentence) {
    const slow = d.slow === 'true';
    playSentence(d.speakSentence, slow, {
      onStart: () => b.classList.add('active'),
      onEnd: () => b.classList.remove('active'),
      onError: () => b.classList.remove('active')
    });
    return;
  }

  // Ultralearning × See-Do-Feedback 互動事件
  if (d.ulStage) {
    setUltralearningStage(d.ulStage);
    SoundJuice.playClick();
    render();
    return;
  }
  if (d.ulAnswer && d.ulChoice !== undefined) {
    const choiceIdx = Number(d.ulChoice);
    recordUltralearningAnswer(d.ulAnswer, choiceIdx);
    const matchedDrill = STAGE_EXAM_BLUEPRINTS.flatMap(s => s.drills).find(dr => dr.id === d.ulAnswer);
    const isRight = matchedDrill ? choiceIdx === matchedDrill.answer : true;
    recordLearningAction({ correct: isRight, xp: 20, kind: 'ultralearning', anchorEl: b });
    render();
    return;
  }
  if (d.ulResetStage) {
    resetUltralearningStage(d.ulResetStage);
    SoundJuice.playClick();
    render();
    return;
  }

  // Octalysis × Game Feel 任務領取與倫理偏好切換
  if (d.gqClaim) {
    claimDailyQuest(d.gqClaim, { anchorEl: b });
    render();
    return;
  }
  if (d.gqToggle) {
    toggleGamificationPref(d.gqToggle);
    SoundJuice.playClick();
    render();
    return;
  }
});

root.addEventListener('change', e => {
  const el = e.target;
  if (el?.dataset?.ulExposure && el.dataset.ulExpIdx !== undefined) {
    toggleExposureStep(el.dataset.ulExposure, Number(el.dataset.ulExpIdx));
    if (el.checked) {
      recordLearningAction({ correct: true, xp: 15, kind: 'exposure', anchorEl: el });
    }
    render();
  }
});

root.addEventListener('input', e => handleLessonInput(e.target));
root.addEventListener('input', e => { if(e.target.id==='affix-query')handleAffixInput(e.target,render); });
root.addEventListener('change', e => { if(e.target.id==='affix-kind')handleAffixInput(e.target,render); });

// 初始化顯示縮放設定與啟動渲染
initDisplaySettings();
render();

root.addEventListener('input', e => searchKnowledge(e.target));
root.addEventListener('change', e => { if(['knowledge-stage','knowledge-domain'].includes(e.target.id)) searchKnowledge(e.target); });
function readKnowledgeRoute() {
  const parts = location.hash.slice(1).split('/');
  if (!parts[0]) { knowledgeId=''; page='home'; render(); return; }
  if (['home','words'].includes(parts[0])) { navigate(parts[0]); return; }
  if (['affix-prefixes','affix-suffixes','affix-library'].includes(parts[0])) {
    if (page !== 'affixes') { page='affixes'; render(); }
    document.getElementById(parts[0])?.scrollIntoView();
    return;
  }
  if (parts[0] === 'wordaudio') { setWordAudioGroup(parts[1],parts[2]); navigate('wordaudio'); }
  else if (parts[0] === 'grammar') { setGrammarTopic(parts[1] || ''); navigate('grammar'); }
  else if (parts[0] === 'listening') { navigate('listening'); }
  else if (parts[0] === 'unit' && UNIFIED_GRADES.some(g=>g.semesters.some(s=>s.units.some(u=>u.id===parts[1])))) { activeUnitId=parts[1]; navigate('junyi'); }
  else if (parts[0] === 'affixes') { navigate('affixes'); }
  else if (['wordpractice','flashcards'].includes(parts[0])) { navigate(parts[0]); }
  else if (parts[0] === 'schoolwords') { navigate('schoolwords'); }
  else if (parts[0] === 'matrix') { navigate('matrix'); }
  else if (parts[0] === 'standards') { navigate('standards'); }
  else if (parts[0] === 'diagnostic') { navigate('diagnostic'); }
  else if (parts[0] === 'masterclass') { navigate('masterclass'); }
  else if (parts[0] === 'jh' && parts[1] === 'path') { activeJhTab='path'; page='jh'; render(); window.scrollTo(0,0); }
  else if (parts[0] === 'advanced') { page='advanced'; render(); window.scrollTo(0,0); }
  else if (parts[0] === 'knowledge') { knowledgeId = parts[1] || ''; navigate(knowledgeId ? 'knowledgePoint' : 'knowledge'); }
  else if (parts[0] === 'chapter' && parts.length === 3) { openChapterId = parts[1] + ':' + parts[2]; navigate('chapter'); }
  // Bare #chapter / #junyi come from the side menu: open the last chapter or unit instead of ignoring the click.
  else if (parts[0] === 'chapter') { navigate('chapter'); }
  else if (parts[0] === 'junyi' || parts[0] === 'unit') { navigate('junyi'); }
  else if (['curriculum108','phonics','sixth','jh','arch','handouts','studio','benchmark','exams','today','progress'].includes(parts[0])) { navigate(parts[0]); }
}
window.addEventListener('hashchange', readKnowledgeRoute);
// When the lazily loaded card bundle arrives, redraw the page that was waiting for it.
document.addEventListener(FLASHCARDS_READY_EVENT, () => { if (['flashcards', 'wordpractice'].includes(page)) render(); });
// Start downloading the cards as soon as a learner shows intent, so playback can begin right after the tap.
const FLASHCARD_INTENT = '[data-fc-quick-play],[data-fc-phrase-play],[data-nav="flashcards"],[data-nav="wordpractice"],a[href="#flashcards"],a[href="#wordpractice"]';
root.addEventListener('pointerdown', e => { if (e.target.closest?.(FLASHCARD_INTENT)) loadFlashcards().catch(() => {}); }, { passive: true });
root.addEventListener('toggle', e => { if (e.target.matches?.('.quick-review-options') && e.target.open) loadFlashcards().catch(() => {}); }, true);
readKnowledgeRoute();

root.addEventListener('change', e => handleSchoolWordChange(e.target, render));
root.addEventListener('submit', e => { if (e.target.matches('.word-search,.word-spelling')) { e.preventDefault(); handleSchoolWordSubmit(e.target, render); } });

root.addEventListener('keydown', e => { if(e.key==='Enter' && !e.isComposing && e.keyCode!==229 && ['fc-recall-answer','fc-recall-retry'].includes(e.target.id)){e.preventDefault();handleFlashcardEvents({dataset:{fcRecall:e.target.id==='fc-recall-answer'?'check':'retry'}},render);} });
root.addEventListener('change', e => handleFullWordChange(e.target, render));
root.addEventListener('submit', e => { if(e.target.matches('.wp-spelling')) {e.preventDefault();handleFullWordSubmit(e.target,render);} });

root.addEventListener('change', e => { if (handleLessonAudioChange(e.target)) return; handleListeningChange(e.target, render); });
root.addEventListener('input', e => handleListeningInput(e.target, render));
window.addEventListener('pagehide', () => { pauseLessonAudio(); stopCommuteDialogue(false); });

if (typeof window !== 'undefined' && window.addEventListener) {
  window.addEventListener('keydown', e => {
    if (e.target && e.target.matches && e.target.matches('input, textarea, select')) return;
    const key = (e.key || '').toLowerCase();

    // 🎧 通勤會話實驗室快捷鍵 (Space 播放/暫停, 左右鍵切換會話)
    if (page === 'listening' || page === 'studio') {
      if (e.code === 'Space') {
        const playBtn = document.querySelector('[data-cd-action="toggle-play"]');
        if (playBtn) { e.preventDefault(); playBtn.click(); return; }
      } else if (e.code === 'ArrowRight') {
        const nextBtn = document.querySelector('[data-cd-action="next-dialogue"]');
        if (nextBtn && !nextBtn.disabled) { e.preventDefault(); nextBtn.click(); return; }
      } else if (e.code === 'ArrowLeft') {
        const prevBtn = document.querySelector('[data-cd-action="prev-dialogue"]');
        if (prevBtn && !prevBtn.disabled) { e.preventDefault(); prevBtn.click(); return; }
      }
    }

    // 🎴 閃卡工作室快捷鍵
    if (page === 'flashcards') {
      if (flashcardShortcut(e.code === 'Space' ? ' ' : key, render)) { e.preventDefault(); return; }
      if (e.code === 'Space' || key === 'enter') {
        e.preventDefault();
        const flipBtn = document.querySelector('[data-fc-flip="true"]');
        if (flipBtn) flipBtn.click();
        else {
          const nextBtn = document.querySelector('[data-fc-next="true"]') || document.querySelector('[data-fc-batch-next="true"]');
          if (nextBtn) nextBtn.click();
        }
      } else if (e.code === 'ArrowRight' || key === 'l') {
        const nextBtn = document.querySelector('[data-fc-next="true"]') || document.querySelector('[data-fc-batch-next="true"]');
        if (nextBtn) { e.preventDefault(); nextBtn.click(); }
      } else if (e.code === 'ArrowLeft' || key === 'h') {
        const prevBtn = document.querySelector('[data-fc-prev="true"]') || document.querySelector('[data-fc-batch-prev="true"]');
        if (prevBtn) { e.preventDefault(); prevBtn.click(); }
      } else if (key === 's') {
        const speakBtn = document.querySelector('[data-fc-speak-word]');
        if (speakBtn) { e.preventDefault(); speakBtn.click(); }
      }
    }

    // 📝 9500字卡練習快捷鍵
    if (page === 'wordpractice') {
      if (['1','2','3','4','a','b','c','d'].includes(key)) {
        const idx = ['1','a'].includes(key) ? 0 : ['2','b'].includes(key) ? 1 : ['3','c'].includes(key) ? 2 : 3;
        const opt = document.querySelector(`[data-wp-choice="${idx}"]`);
        if (opt && !opt.disabled) { e.preventDefault(); opt.click(); }
        const rateBtn = key === '1' ? document.querySelector('[data-wp-rate="no"]') : key === '2' ? document.querySelector('[data-wp-rate="yes"]') : null;
        if (rateBtn) { e.preventDefault(); rateBtn.click(); }
      } else if (e.code === 'Space' || key === 'enter' || e.code === 'ArrowRight') {
        const nextBtn = document.querySelector('[data-wp-next="true"]');
        if (nextBtn) { e.preventDefault(); nextBtn.click(); }
        else {
          const revBtn = document.querySelector('[data-wp-reveal="true"]');
          if (revBtn) { e.preventDefault(); revBtn.click(); }
        }
      }
    }

    // 🎯 程度測驗快捷鍵
    if (page === 'diagnostic') {
      if (['1','2','3','4','a','b','c','d'].includes(key)) {
        const idx = ['1','a'].includes(key) ? 0 : ['2','b'].includes(key) ? 1 : ['3','c'].includes(key) ? 2 : 3;
        const opt = document.querySelector(`[data-diag-choice="${idx}"]`);
        if (opt) { e.preventDefault(); opt.click(); }
      } else if (e.code === 'ArrowRight' || key === 'enter') {
        const nextBtn = document.querySelector('[data-diag-next="true"]');
        if (nextBtn) { e.preventDefault(); nextBtn.click(); }
      } else if (e.code === 'ArrowLeft') {
        const prevBtn = document.querySelector('[data-diag-prev="true"]');
        if (prevBtn && !prevBtn.disabled) { e.preventDefault(); prevBtn.click(); }
      }
    }

    // 🏫 國小國中單字練習快捷鍵
    if (page === 'schoolwords') {
      if (['1','2','3','4','a','b','c','d'].includes(key)) {
        const idx = ['1','a'].includes(key) ? 0 : ['2','b'].includes(key) ? 1 : ['3','c'].includes(key) ? 2 : 3;
        const opt = document.querySelector(`[data-word-choice="${idx}"]`);
        if (opt && !opt.disabled) { e.preventDefault(); opt.click(); }
      } else if (e.code === 'Space' || key === 'enter' || e.code === 'ArrowRight') {
        const nextBtn = document.querySelector('[data-word-action="next"]');
        if (nextBtn) { e.preventDefault(); nextBtn.click(); }
        else {
          const revBtn = document.querySelector('[data-word-action="reveal"]');
          if (revBtn) { e.preventDefault(); revBtn.click(); }
        }
      }
    }

    // 🏛️ 題型測驗快捷鍵
    if (page === 'exams') {
      if (['1','2','3','4','5','6','a','b','c','d','e','f'].includes(key)) {
        const keyMap = { '1':0,'a':0,'2':1,'b':1,'3':2,'c':2,'4':3,'d':3,'5':4,'e':4,'6':5,'f':5 };
        const idx = keyMap[key];
        const opt = document.querySelector(`[data-quiz-answer="${idx}"]`) || document.querySelector(`[data-quiz-toggle-multi="${idx}"]`);
        if (opt && !opt.disabled && !(key === 'e' && document.querySelector('[data-toggle-quiz-explain]') && !document.querySelector('[data-quiz-toggle-multi="4"]'))) {
          e.preventDefault();
          opt.click();
          return;
        }
      }
      if (key === 'h') {
        const hintBtn = document.querySelector('[data-toggle-quiz-hint]');
        if (hintBtn) { e.preventDefault(); hintBtn.click(); return; }
      } else if (key === 'e') {
        const expBtn = document.querySelector('[data-toggle-quiz-explain]');
        if (expBtn) { e.preventDefault(); expBtn.click(); return; }
      } else if (e.code === 'ArrowLeft') {
        const prevBtn = document.querySelector('[data-prev-quiz-q="true"]');
        if (prevBtn && !prevBtn.disabled) { e.preventDefault(); prevBtn.click(); return; }
      } else if (key === 'enter' || e.code === 'ArrowRight') {
        const submitMulti = document.querySelector('[data-submit-multi-quiz="true"]:not([disabled])');
        if (key === 'enter' && submitMulti) { e.preventDefault(); submitMulti.click(); return; }
        const nextBtn = document.querySelector('[data-next-quiz-q="true"]');
        if (nextBtn && !nextBtn.disabled) { e.preventDefault(); nextBtn.click(); }
      }
    }
  });
}

root.addEventListener('change', e => handleWordAudioChange(e.target,render));
window.addEventListener('pagehide',()=>stopWordAudio(root));

root.addEventListener('click', event => { const target=event.target.closest('[data-catalog-domain],[data-catalog-reset]'); if(target)searchKnowledge(target); });

root.addEventListener('input', e => handleHomeConversationInput(e.target));
root.addEventListener('change', e => handleHomeConversationInput(e.target));

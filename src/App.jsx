import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { NEWS_STORIES as RAW_STORIES, lookupWord } from './data/oxfordNewsData.js';
import TeleprompterStage from './components/TeleprompterStage.jsx';
import WordInspectorSidebar from './components/WordInspectorSidebar.jsx';
import { useLocalStorage } from './hooks/useLocalStorage.js';
import { useStudyStats } from './hooks/useStudyStats.js';
import { useSRS } from './hooks/useSRS.js';
import { useStudyPlan } from './hooks/useStudyPlan.js';
import { useCloudSync } from './hooks/useCloudSync.js';
import { fetchLiveWord } from './utils/dictionaryApi.js';
import { speakText } from './utils/speech.js';
import { QUESTIONS_PER_STORY, buildStoryVocab } from './utils/quiz.js';
import { buildDeepLinkSearch, parseDeepLink, replaceUrlSearch } from './utils/deepLink.js';
import { useLiff } from './hooks/useLiff.js';

// Code-split the non-default tabs so the first paint only loads the teleprompter.
const PostReadingSummary = lazy(() => import('./components/PostReadingSummary.jsx'));
const GrammarStructureLab = lazy(() => import('./components/GrammarStructureLab.jsx'));
const RootBrain3D = lazy(() => import('./components/RootBrain3D.jsx'));
const QuizTrainer = lazy(() => import('./components/QuizTrainer.jsx'));
const ReviewDashboard = lazy(() => import('./components/ReviewDashboard.jsx'));
const StudyPlanDashboard = lazy(() => import('./components/StudyPlanDashboard.jsx'));
const AuthModal = lazy(() => import('./components/AuthModal.jsx'));
const WebViewDiagnostics = lazy(() => import('./components/WebViewDiagnostics.jsx'));

const STORAGE_KEY_WORDS = 'oxford_teleprompter_saved_words_v1';
const STORAGE_KEY_SCORES = 'oxford_teleprompter_quiz_scores_v1';
const DAILY_GOAL = 7;

// Easiest -> hardest (stable sort keeps authoring order inside the same level).
const LEVEL_ORDER = { A1: 0, 'A1-A2': 1, A2: 2, B1: 3, B2: 4 };
const NEWS_STORIES = [...RAW_STORIES].sort(
  (a, b) => (LEVEL_ORDER[a.level] ?? 9) - (LEVEL_ORDER[b.level] ?? 9)
);

const DEFAULT_PREFS = {
  speed: 1.0,
  fontSize: 30,
  showInlineThai: false,
  showWordByWord: true,
  showPhonetics: true,
  showStructure: true,
};

const INITIAL_LINK =
  typeof window === 'undefined'
    ? { tab: null, storyIdx: null, word: null, debug: false }
    : parseDeepLink(window.location.search, NEWS_STORIES);

export default function App() {
  const [storyIdx, setStoryIdx] = useState(INITIAL_LINK.storyIdx ?? 0);
  const [storyMenuOpen, setStoryMenuOpen] = useState(false);
  const pickerRef = useRef(null);
  const [activeTab, setActiveTab] = useState(INITIAL_LINK.tab || 'teleprompter');
  const [showDiagnostics, setShowDiagnostics] = useState(INITIAL_LINK.debug);
  const liff = useLiff();
  const [isPlaying, setIsPlaying] = useState(false);
  const [prefs, setPrefs] = useState(DEFAULT_PREFS);
  const [inspectedWord, setInspectedWord] = useState(null);
  const [apiLoading, setApiLoading] = useState(false);
  const requestIdRef = useRef(0);

  const [savedWords, setSavedWords] = useLocalStorage(STORAGE_KEY_WORDS, []);
  const [bestScores, setBestScores] = useLocalStorage(STORAGE_KEY_SCORES, {});
  const { stats, setStats, record } = useStudyStats();
  const { srs, setSrs, dueWords, review } = useSRS(savedWords);
  const plan = useStudyPlan();
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const cloud = useCloudSync({
    planState: plan.state,
    setPlanState: plan.setState,
    savedWords,
    setSavedWords,
    srs,
    setSrs,
    stats,
    setStats,
    bestScores,
    setBestScores,
  });

  const story = NEWS_STORIES[storyIdx] || NEWS_STORIES[0];
  const questionCount = useMemo(
    () => Math.min(QUESTIONS_PER_STORY, buildStoryVocab(story).length),
    [story]
  );

  const goTab = useCallback((tab) => {
    setIsPlaying(false);
    setActiveTab(tab);
  }, []);

  const changeStory = (idx) => {
    setIsPlaying(false);
    setInspectedWord(null);
    setStoryIdx(idx);
    setStoryMenuOpen(false);
  };

  useEffect(() => {
    if (!storyMenuOpen) return undefined;
    const onPointerDown = (e) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target)) {
        setStoryMenuOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setStoryMenuOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [storyMenuOpen]);

  // Click a word -> pause teleprompter, open inspector instantly, enrich via Free API (cached + abortable).
  const handleWordClick = useCallback((rawToken, sentenceObj) => {
    setIsPlaying(false);
    const info = lookupWord(rawToken);
    const initial = {
      ...info,
      rawToken,
      contextEn: sentenceObj?.en || '',
      contextTh: sentenceObj?.th || '',
    };
    setInspectedWord(initial);
    speakText(info.word, 0.85);
    if (!info.word) return;

    const reqId = ++requestIdRef.current;
    setApiLoading(true);
    fetchLiveWord(info.word, initial).then((live) => {
      if (reqId !== requestIdRef.current) return;
      setApiLoading(false);
      if (live) {
        setInspectedWord((prev) =>
          prev && prev.word.toLowerCase() === info.word.toLowerCase() ? live : prev
        );
      }
    });
  }, []);

  const handleSearch = useCallback((word) => handleWordClick(word, null), [handleWordClick]);

  useEffect(() => {
    if (INITIAL_LINK.word) handleWordClick(INITIAL_LINK.word, null);
  }, [handleWordClick]);

  const linkWord = inspectedWord?.word ? inspectedWord.word.toLowerCase() : null;
  useEffect(() => {
    if (liff.status !== 'ready') return;
    replaceUrlSearch(
      buildDeepLinkSearch({
        tab: activeTab,
        storyId: storyIdx === 0 ? null : story.id,
        word: linkWord,
        debug: showDiagnostics,
      })
    );
  }, [liff.status, activeTab, storyIdx, story.id, linkWord, showDiagnostics]);

  const toggleSaveWord = useCallback(
    (wordObj) => {
      if (!wordObj) return;
      setSavedWords((prev) => {
        if (prev.some((w) => w.word === wordObj.word)) return prev.filter((w) => w.word !== wordObj.word);
        record('wordsSaved', 1);
        return [...prev, wordObj];
      });
    },
    [setSavedWords, record]
  );

  const selectSaved = useCallback((w) => setInspectedWord(w), []);
  const openReview = useCallback(() => goTab('review'), [goTab]);
  const openPlan = useCallback(() => goTab('plan'), [goTab]);
  const goRead = useCallback(() => goTab('teleprompter'), [goTab]);

  const handleStartPlanTask = useCallback(
    (storyId, targetTab) => {
      if (storyId) {
        const idx = NEWS_STORIES.findIndex((s) => s.id === storyId);
        if (idx >= 0) {
          setStoryIdx(idx);
          setInspectedWord(null);
        }
      }
      goTab(targetTab || 'teleprompter');
    },
    [goTab]
  );

  const submitScore = useCallback(
    (storyId, score) =>
      setBestScores((prev) => ({ ...prev, [storyId]: Math.max(prev[storyId] || 0, score) })),
    [setBestScores]
  );

  const selectedWord = inspectedWord ? inspectedWord.word.toLowerCase() : null;

  const STEPS = [
    {
      id: 'plan',
      icon: '📅',
      title: 'แผน A1→A2 (5 สัปดาห์)',
      sub: `วินัย ${plan.disciplineRate}% • ยกยอดอัตโนมัติ`,
      badge: plan.todayEntry?.status === 'today' ? 1 : 0,
    },
    { id: 'teleprompter', icon: '📺', title: 'อ่านสคริปต์ข่าว', sub: 'Teleprompter 3D' },
    { id: 'summary', icon: '📖', title: 'แปลไทยหลังอ่านจบ', sub: 'เทียบคำต่อคำ' },
    { id: 'grammar', icon: '🧩', title: 'โครงสร้าง • กริยา • คำเชื่อม', sub: 'Tense / V.1-2-3 / Suffix' },
    { id: 'brain', icon: '🧬', title: 'สมองรากศัพท์ 3D', sub: 'Three.js โยง 776+ คำ' },
    { id: 'quiz', icon: '🧠', title: 'Question อังกฤษ→ไทย', sub: `${questionCount} ข้อ + การ์ด 3D + สะกดคำ` },
    { id: 'review', icon: '🔁', title: 'ทบทวน & สถิติ', sub: 'รอบ 1-3-7 วัน', badge: dueWords.length },
  ];

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand__logo">O3</div>
          <div>
            <h1>Oxford News Teleprompter</h1>
            <p>ฝึกอ่านข่าวภาษาอังกฤษแบบ 3D • คลิกคำดูคำแปล • Grammar Lab • ทบทวนตามรอบ</p>
          </div>
        </div>

        <div className="story-picker" ref={pickerRef}>
          <span className="story-picker__label">📰 เลือกข่าวตามระดับ (ง่าย → ยาก)</span>
          <button
            type="button"
            className={`story-picker__trigger${storyMenuOpen ? ' is-open' : ''}`}
            aria-haspopup="listbox"
            aria-expanded={storyMenuOpen}
            onClick={() => setStoryMenuOpen((o) => !o)}
          >
            <span className={`story-picker__badge lvl-${story.level.toLowerCase()}`}>{story.level}</span>
            <span className="story-picker__text">
              <strong>{story.titleEn}</strong>
              <small>{story.titleTh}</small>
            </span>
            <span className="story-picker__chev" aria-hidden="true">
              ▾
            </span>
          </button>

          {storyMenuOpen && (
            <ul className="story-picker__menu" role="listbox" aria-label="รายการบทความข่าว">
              {NEWS_STORIES.map((s, idx) => {
                const isSelected = idx === storyIdx;
                return (
                  <li key={s.id} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      className={`story-picker__option${isSelected ? ' is-selected' : ''}`}
                      onClick={() => changeStory(idx)}
                    >
                      <span className={`story-picker__badge lvl-${s.level.toLowerCase()}`}>{s.level}</span>
                      <span className="story-picker__opt-body">
                        <strong>{s.titleEn}</strong>
                        <small>
                          {s.titleTh} • <em>{s.category}</em>
                        </small>
                      </span>
                      {isSelected && <span className="story-picker__check">✓</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="topbar__stats">
          <button
            type="button"
            className={`mini-stat mini-stat--auth${cloud.user ? ' is-signed-in' : ''}`}
            onClick={() => setAuthModalOpen(true)}
            title={cloud.user ? `ซิงก์ Neon (@${cloud.user.username})` : 'เข้าสู่ระบบเพื่อซิงก์ข้อมูลขึ้น Neon'}
          >
            <small>
              {cloud.user
                ? cloud.syncStatus === 'syncing'
                  ? '⟳ ซิงก์…'
                  : cloud.syncStatus === 'error'
                    ? '⚠️ ออฟไลน์'
                    : '☁️ Neon'
                : 'บัญชี'}
            </small>
            <strong>{cloud.user ? `@${cloud.user.username}` : 'เข้าสู่ระบบ'}</strong>
          </button>
          <button type="button" className="mini-stat mini-stat--plan" onClick={openPlan}>
            <small>แผน A2</small>
            <strong>
              {plan.completedCount}/{plan.totalCount}
            </strong>
          </button>
          <div className="mini-stat">
            <small>คลังคำ</small>
            <strong>{savedWords.length}</strong>
          </div>
          <button type="button" className="mini-stat mini-stat--due" onClick={openReview}>
            <small>ถึงรอบทวน</small>
            <strong>{dueWords.length}</strong>
          </button>
          <div className="mini-stat">
            <small>Best Quiz</small>
            <strong>
              {bestScores[story.id] || 0}/{questionCount}
            </strong>
          </div>
        </div>
      </header>

      <nav className="rail" aria-label="ลำดับการเรียน">
        {STEPS.map((step, i) => (
          <button
            key={step.id}
            type="button"
            className={`rail__step${activeTab === step.id ? ' is-active' : ''}`}
            onClick={() => goTab(step.id)}
          >
            <span className="rail__num">{i + 1}</span>
            <span className="rail__icon">{step.icon}</span>
            <span className="rail__text">
              <strong>{step.title}</strong>
              <small>{step.sub}</small>
            </span>
            {step.badge > 0 && <span className="rail__badge">{step.badge}</span>}
          </button>
        ))}
        <p className="rail__hint">
          ลำดับการเรียน: อ่านสคริปต์ 3D → ดูแปลไทย → โครงสร้าง/กริยา 3 ช่อง/คำเชื่อม → Question → ทบทวนตามรอบ
        </p>
      </nav>

      <main className="main">
        {activeTab === 'teleprompter' && (
          <TeleprompterStage
            key={story.id}
            story={story}
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
            prefs={prefs}
            setPrefs={setPrefs}
            selectedWord={selectedWord}
            onWordClick={handleWordClick}
            onRecord={record}
            onNavigate={goTab}
          />
        )}
        <Suspense fallback={<div className="loading">กำลังโหลด…</div>}>
          {activeTab === 'summary' && <PostReadingSummary story={story} onWordClick={handleWordClick} />}
          {activeTab === 'grammar' && <GrammarStructureLab onOpenBrain={() => goTab('brain')} />}
          {activeTab === 'brain' && (
            <RootBrain3D onSelectWord={handleWordClick} inspectedWord={inspectedWord} />
          )}
          {activeTab === 'quiz' && (
            <QuizTrainer
              key={story.id}
              story={story}
              bestScore={bestScores[story.id]}
              onSubmitScore={submitScore}
              onRecord={record}
            />
          )}
          {activeTab === 'review' && (
            <ReviewDashboard
              savedWords={savedWords}
              srs={srs}
              dueWords={dueWords}
              stats={stats}
              onReview={review}
              onRecord={record}
              onGoRead={goRead}
            />
          )}
          {activeTab === 'plan' && (
            <StudyPlanDashboard plan={plan} stories={NEWS_STORIES} onStartTask={handleStartPlanTask} />
          )}
        </Suspense>
        {showDiagnostics && (
          <Suspense fallback={<div className="loading">กำลังโหลด…</div>}>
            <WebViewDiagnostics liff={liff} onClose={() => setShowDiagnostics(false)} />
          </Suspense>
        )}
        {authModalOpen && (
          <Suspense fallback={null}>
            <AuthModal cloud={cloud} onClose={() => setAuthModalOpen(false)} />
          </Suspense>
        )}
      </main>

      <WordInspectorSidebar
        inspectedWord={inspectedWord}
        apiLoading={apiLoading}
        savedWords={savedWords}
        dailyGoal={DAILY_GOAL}
        dueCount={dueWords.length}
        onSearch={handleSearch}
        onToggleSave={toggleSaveWord}
        onSelectSaved={selectSaved}
        onOpenReview={openReview}
      />
    </div>
  );
}

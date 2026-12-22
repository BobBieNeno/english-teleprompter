import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { NEWS_STORIES as RAW_STORIES, lookupWord } from './data/oxfordNewsData.js';
import { STUDY_LESSONS } from './data/studyPlanData.js';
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
  const [activeTab, setActiveTab] = useState(INITIAL_LINK.tab || 'plan');
  const [activeMission, setActiveMission] = useState(null); // { lessonId, taskIdx }
  const [inspectorDrawerOpen, setInspectorDrawerOpen] = useState(false);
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
    (storyId, targetTab, missionInfo = null) => {
      if (storyId) {
        const idx = NEWS_STORIES.findIndex((s) => s.id === storyId);
        if (idx >= 0) {
          setStoryIdx(idx);
          setInspectedWord(null);
        }
      }
      if (missionInfo) setActiveMission(missionInfo);
      goTab(targetTab || 'teleprompter');
    },
    [goTab]
  );

  const missionLesson = useMemo(
    () => (activeMission ? STUDY_LESSONS.find((l) => l.id === activeMission.lessonId) || null : null),
    [activeMission]
  );
  const missionTask = missionLesson ? missionLesson.tasks[activeMission.taskIdx] || null : null;

  const handleCompleteMissionStep = useCallback(() => {
    if (!missionLesson || !missionTask) return;
    const checks = plan.state.taskChecks?.[missionLesson.id] || {};
    if (!checks[missionTask.id]) {
      plan.toggleTask(missionLesson.id, missionTask.id);
    }
    const nextIdx = activeMission.taskIdx + 1;
    if (nextIdx < missionLesson.tasks.length) {
      const nextTask = missionLesson.tasks[nextIdx];
      handleStartPlanTask(missionLesson.storyId, nextTask.targetTab, {
        lessonId: missionLesson.id,
        taskIdx: nextIdx,
      });
    } else {
      plan.completeLesson(missionLesson);
      setActiveMission(null);
      goTab('plan');
    }
  }, [missionLesson, missionTask, plan, activeMission, handleStartPlanTask, goTab]);

  const submitScore = useCallback(
    (storyId, score) =>
      setBestScores((prev) => ({ ...prev, [storyId]: Math.max(prev[storyId] || 0, score) })),
    [setBestScores]
  );

  const selectedWord = inspectedWord ? inspectedWord.word.toLowerCase() : null;
  const showDockedSidebar = activeTab === 'teleprompter' || activeTab === 'summary' || activeTab === 'brain';
  const showStoryPicker = activeTab === 'teleprompter' || activeTab === 'summary' || activeTab === 'quiz';

  const GUIDED_STEPS = [
    {
      id: 'plan',
      icon: '🎯',
      title: 'ภารกิจวันนี้ (A1→A2)',
      sub: `วินัย ${plan.disciplineRate}% • บทที่ ${plan.todayEntry?.lesson?.dayNum || plan.nextPendingLesson?.dayNum || 35}/35`,
      badge: plan.todayEntry?.status === 'today' ? 1 : 0,
    },
    {
      id: 'review',
      icon: '🔁',
      title: 'ทบทวน SRS & สถิติ',
      sub: dueWords.length > 0 ? `มี ${dueWords.length} คำถึงรอบทวน` : 'รอบ 1-3-7 วัน',
      badge: dueWords.length,
    },
  ];

  const TOOLBOX_STEPS = [
    { id: 'teleprompter', icon: '📺', title: 'อ่านสคริปต์ข่าว 3D', sub: 'Teleprompter + ไมค์' },
    { id: 'summary', icon: '📖', title: 'แปลไทยคำต่อคำ', sub: 'เทียบประโยคต่อประโยค' },
    { id: 'grammar', icon: '🧩', title: 'Grammar & กริยา 3 ช่อง', sub: 'Tense / คำเชื่อม / Suffix' },
    { id: 'brain', icon: '🧬', title: 'สมองรากศัพท์ 3D', sub: 'Three.js โยง 3,080 คำ' },
    { id: 'quiz', icon: '🧠', title: 'Question อังกฤษ→ไทย', sub: `${questionCount} ข้อ + การ์ด 3D` },
  ];

  return (
    <div className={`app${showDockedSidebar ? '' : ' is-wide-main'}`}>
      <header className="topbar">
        <div className="brand">
          <div className="brand__logo">O3</div>
          <div>
            <h1>Oxford News Teleprompter</h1>
            <p>
              {activeTab === 'plan'
                ? 'ทำตามภารกิจวันละขั้น • จ.–ศ. 1 ชม. • ส.–อา. 5+ ชม.'
                : 'ฝึกอ่านข่าว 3D • คลิกคำดูคำแปล • Grammar Lab • ทบทวน SRS'}
            </p>
          </div>
        </div>

        {showStoryPicker && (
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
        )}

        <div className="topbar__stats">
          <button type="button" className="mini-stat mini-stat--plan" onClick={openPlan}>
            <small>🔥 Streak {plan.currentStreak} วัน</small>
            <strong>
              {plan.completedCount}/{plan.totalCount} บท
            </strong>
          </button>
          <button type="button" className="mini-stat mini-stat--due" onClick={openReview}>
            <small>ถึงรอบทวน</small>
            <strong>{dueWords.length} คำ</strong>
          </button>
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
        </div>
      </header>

      <nav className="rail" aria-label="เมนูหลัก">
        <div className="rail__group-label">🎯 เรียนตามแผน (เริ่มตรงนี้)</div>
        {GUIDED_STEPS.map((step) => (
          <button
            key={step.id}
            type="button"
            className={`rail__step${activeTab === step.id ? ' is-active' : ''}`}
            onClick={() => goTab(step.id)}
          >
            <span className="rail__icon">{step.icon}</span>
            <span className="rail__text">
              <strong>{step.title}</strong>
              <small>{step.sub}</small>
            </span>
            {step.badge > 0 && <span className="rail__badge">{step.badge}</span>}
          </button>
        ))}

        <div className="rail__group-label rail__group-label--sub">🧰 ห้องฝึกอิสระ (Toolbox)</div>
        {TOOLBOX_STEPS.map((step) => (
          <button
            key={step.id}
            type="button"
            className={`rail__step${activeTab === step.id ? ' is-active' : ''}`}
            onClick={() => goTab(step.id)}
          >
            <span className="rail__icon">{step.icon}</span>
            <span className="rail__text">
              <strong>{step.title}</strong>
              <small>{step.sub}</small>
            </span>
          </button>
        ))}

        {!showDockedSidebar && (
          <button
            type="button"
            className="rail__drawer-btn"
            onClick={() => setInspectorDrawerOpen((o) => !o)}
          >
            📖 คลังคำ & พจนานุกรม ({savedWords.length})
          </button>
        )}
      </nav>

      <main className="main">
        {missionLesson && missionTask && activeTab !== 'plan' && (
          <div className="mission-bar" role="region" aria-label="แถบนำทางภารกิจวันนี้">
            <div className="mission-bar__info">
              <span className="mission-bar__pill">
                📍 ภารกิจ D{missionLesson.dayNum} • ขั้น {activeMission.taskIdx + 1}/{missionLesson.tasks.length}
              </span>
              <strong>{missionTask.text}</strong>
              <small>({missionTask.minutes} นาที)</small>
            </div>
            <div className="mission-bar__actions">
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => {
                  setActiveMission(null);
                  goTab('plan');
                }}
              >
                ← ภารกิจวันนี้
              </button>
              <button type="button" className="btn btn--primary btn--sm" onClick={handleCompleteMissionStep}>
                {activeMission.taskIdx + 1 < missionLesson.tasks.length
                  ? '✓ เสร็จขั้นนี้ → ขั้นถัดไป'
                  : '🎉 จบบทวันนี้!'}
              </button>
            </div>
          </div>
        )}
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

      {showDockedSidebar ? (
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
      ) : (
        inspectorDrawerOpen && (
          <div className="inspector-drawer-backdrop" onClick={() => setInspectorDrawerOpen(false)}>
            <div className="inspector-drawer" onClick={(e) => e.stopPropagation()}>
              <div className="inspector-drawer__head">
                <strong>📖 คลังคำ & พจนานุกรม</strong>
                <button
                  type="button"
                  className="auth-modal__close"
                  onClick={() => setInspectorDrawerOpen(false)}
                  aria-label="ปิด"
                >
                  ✕
                </button>
              </div>
              <WordInspectorSidebar
                inspectedWord={inspectedWord}
                apiLoading={apiLoading}
                savedWords={savedWords}
                dailyGoal={DAILY_GOAL}
                dueCount={dueWords.length}
                onSearch={handleSearch}
                onToggleSave={toggleSaveWord}
                onSelectSaved={selectSaved}
                onOpenReview={() => {
                  setInspectorDrawerOpen(false);
                  openReview();
                }}
              />
            </div>
          </div>
        )
      )}
    </div>
  );
}

import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { DICTIONARY_SIZE_LABEL, NEWS_STORIES as RAW_STORIES, lookupWord } from './data/oxfordNewsData.js';
import { STUDY_LESSONS } from './data/studyPlanData.js';
import TeleprompterStage from './components/TeleprompterStage.jsx';
import WordInspectorSidebar from './components/WordInspectorSidebar.jsx';
import ToastContainer from './components/ToastContainer.jsx';
import TabBoundary from './components/TabBoundary.jsx';
import { useLocalStorage } from './hooks/useLocalStorage.js';
import { useStudyStats } from './hooks/useStudyStats.js';
import { useSRS } from './hooks/useSRS.js';
import { useStudyPlan } from './hooks/useStudyPlan.js';
import { useCloudSync } from './hooks/useCloudSync.js';
import { useFocusTrap } from './hooks/useFocusTrap.js';
import { fetchLiveWord } from './utils/dictionaryApi.js';
import { speakText } from './utils/speech.js';
import { QUESTIONS_PER_STORY, buildStoryVocab, examScoreKey } from './utils/quiz.js';
import { buildDeepLinkSearch, parseDeepLink, replaceUrlSearch } from './utils/deepLink.js';
import { useLiff } from './hooks/useLiff.js';

// Code-split the non-default tabs so the first paint only loads the teleprompter.
const PostReadingSummary = lazy(() => import('./components/PostReadingSummary.jsx'));
const GrammarStructureLab = lazy(() => import('./components/GrammarStructureLab.jsx'));
const RootBrain3D = lazy(() => import('./components/RootBrain3D.jsx'));
const QuizTrainer = lazy(() => import('./components/QuizTrainer.jsx'));
const ReviewDashboard = lazy(() => import('./components/ReviewDashboard.jsx'));
const StudyPlanDashboard = lazy(() => import('./components/StudyPlanDashboard.jsx'));
const ShortStoriesLab = lazy(() => import('./components/ShortStoriesLab.jsx'));
const VocabTrainer = lazy(() => import('./components/VocabTrainer.jsx'));
const PracticeLab = lazy(() => import('./components/PracticeLab.jsx'));
const AuthModal = lazy(() => import('./components/AuthModal.jsx'));
const WebViewDiagnostics = lazy(() => import('./components/WebViewDiagnostics.jsx'));

const STORAGE_KEY_WORDS = 'oxford_teleprompter_saved_words_v1';
const STORAGE_KEY_SCORES = 'oxford_teleprompter_quiz_scores_v1';
const STORAGE_KEY_VOCAB_MASTERED = 'oxford_teleprompter_vocab_mastered_v1';
const DAILY_GOAL = 7;

// Easiest -> hardest (stable sort keeps authoring order inside the same level).
const LEVEL_ORDER = { A1: 0, 'A1-A2': 1, A2: 2, B1: 3, B2: 4, C1: 5 };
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
  const [activeShortStoryId, setActiveShortStoryId] = useState(null);
  const [practiceTarget, setPracticeTarget] = useState(null);
  const [focusMode, setFocusMode] = useState(false);
  const [inspectorDrawerOpen, setInspectorDrawerOpen] = useState(false);
  const drawerRef = useRef(null);
  const [showDiagnostics, setShowDiagnostics] = useState(INITIAL_LINK.debug);
  const [toasts, setToasts] = useState([]);
  const toastIdRef = useRef(0);
  const prevSyncRef = useRef('idle');

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback((message, type = 'info') => {
    const id = ++toastIdRef.current;
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2500);
  }, []);
  const liff = useLiff();
  const [isPlaying, setIsPlaying] = useState(false);
  const [prefs, setPrefs] = useState(DEFAULT_PREFS);
  const [inspectedWord, setInspectedWord] = useState(null);
  const [apiLoading, setApiLoading] = useState(false);
  const requestIdRef = useRef(0);

  const [savedWords, setSavedWords] = useLocalStorage(STORAGE_KEY_WORDS, []);
  const [bestScores, setBestScores] = useLocalStorage(STORAGE_KEY_SCORES, {});
  const [vocabMastered, setVocabMastered] = useLocalStorage(STORAGE_KEY_VOCAB_MASTERED, {});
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
    vocabMastered,
    setVocabMastered,
  });

  useEffect(() => {
    const prev = prevSyncRef.current;
    prevSyncRef.current = cloud.syncStatus;
    if (!cloud.user) return;
    if (prev === 'syncing' && cloud.syncStatus === 'synced') {
      pushToast('☁️ ซิงก์ข้อมูลขึ้น Neon เรียบร้อย', 'success');
    } else if (cloud.syncStatus === 'error' && prev !== 'error') {
      pushToast(`⚠️ ซิงก์ไม่สำเร็จ: ${cloud.syncError || 'ตรวจสอบการเชื่อมต่อ'}`, 'error');
    }
  }, [cloud.user, cloud.syncStatus, cloud.syncError, pushToast]);

  const story = NEWS_STORIES[storyIdx] || NEWS_STORIES[0];
  const questionCount = useMemo(
    () => Math.min(QUESTIONS_PER_STORY, buildStoryVocab(story).length),
    [story]
  );

  const goTab = useCallback((tab) => {
    setIsPlaying(false);
    if (tab !== 'teleprompter') setFocusMode(false);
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

  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable;
      if (e.key === 'Escape') {
        if (inspectorDrawerOpen) {
          setInspectorDrawerOpen(false);
        } else if (focusMode) {
          setFocusMode(false);
        }
        return;
      }
      if (
        !isTyping &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        (e.key === 'f' || e.key === 'F') &&
        activeTab === 'teleprompter'
      ) {
        e.preventDefault();
        setFocusMode((prev) => !prev);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [activeTab, focusMode, inspectorDrawerOpen]);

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
    setInspectorDrawerOpen(true);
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
      const alreadySaved = savedWords.some((w) => w.word === wordObj.word);
      setSavedWords((prev) => {
        if (prev.some((w) => w.word === wordObj.word)) return prev.filter((w) => w.word !== wordObj.word);
        record('wordsSaved', 1);
        return [...prev, wordObj];
      });
      if (alreadySaved) {
        pushToast(`ลบคำว่า "${wordObj.word}" ออกจากคลังแล้ว`, 'info');
      } else {
        pushToast(`★ บันทึกคำว่า "${wordObj.word}" ลงคลังแล้ว`, 'success');
        cloud.logActivity('word_saved', wordObj.word, { level: wordObj.level || '' });
      }
    },
    [savedWords, setSavedWords, record, pushToast, cloud]
  );

  const selectSaved = useCallback((w) => setInspectedWord(w), []);
  const openReview = useCallback(() => goTab('review'), [goTab]);
  const openPlan = useCallback(() => goTab('plan'), [goTab]);
  const goRead = useCallback(() => goTab('teleprompter'), [goTab]);

  const WEEK_SHORT_STORY = {
    1: 'story-a1-morning',
    2: 'story-a1-evening',
    3: 'story-a2-yesterday',
    4: 'story-a2-weekend',
    5: 'story-a2-standup',
    6: 'story-b1-habit',
    7: 'story-b1-conditionals',
    8: 'story-b1-passive',
    9: 'story-b1-reported',
    10: 'story-b1-balance',
  };

  const handleStartPlanTask = useCallback(
    (storyId, targetTab, missionInfo = null) => {
      if (storyId) {
        const idx = NEWS_STORIES.findIndex((s) => s.id === storyId);
        if (idx >= 0) {
          setStoryIdx(idx);
          setInspectedWord(null);
        }
      }
      if (missionInfo) {
        setActiveMission(missionInfo);
        const found = STUDY_LESSONS.find((l) => l.id === missionInfo.lessonId);
        setPracticeTarget(found?.tasks[missionInfo.taskIdx]?.practice || null);
        if (targetTab === 'stories') {
          if (found && WEEK_SHORT_STORY[found.week]) {
            setActiveShortStoryId(WEEK_SHORT_STORY[found.week]);
          }
        }
      }
      goTab(targetTab || 'teleprompter');
    },
    [goTab]
  );

  const openDrill = useCallback(
    (level) => {
      setPracticeTarget({ mode: 'drill', level });
      goTab('practice');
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
      cloud.logActivity('lesson_complete', missionLesson.id, { dayNum: missionLesson.dayNum });
      pushToast(`🎉 บันทึกว่าเรียนจบบทที่ ${missionLesson.dayNum} แล้ว!`, 'success');
      setActiveMission(null);
      goTab('plan');
    }
  }, [missionLesson, missionTask, plan, activeMission, handleStartPlanTask, goTab, pushToast, cloud]);

  const submitScore = useCallback(
    (storyId, score) => {
      setBestScores((prev) => ({ ...prev, [storyId]: Math.max(prev[storyId] || 0, score) }));
      cloud.logActivity('quiz_complete', storyId, { score });
    },
    [setBestScores, cloud]
  );

  const selectedWord = inspectedWord ? inspectedWord.word.toLowerCase() : null;
  const isFocusActive = focusMode && activeTab === 'teleprompter';
  const showDockedSidebar = !isFocusActive && (activeTab === 'teleprompter' || activeTab === 'summary' || activeTab === 'brain');
  const showStoryPicker = activeTab === 'teleprompter' || activeTab === 'summary' || activeTab === 'quiz';
  const closeDrawer = useCallback(() => setInspectorDrawerOpen(false), []);
  useFocusTrap(drawerRef, !showDockedSidebar && inspectorDrawerOpen, closeDrawer);

  const GUIDED_STEPS = [
    {
      id: 'plan',
      icon: '🎯',
      title: 'ภารกิจวันนี้ (A1→B1)',
      sub: `วินัย ${plan.disciplineRate}% • บทที่ ${plan.todayEntry?.lesson?.dayNum || plan.nextPendingLesson?.dayNum || plan.totalCount}/${plan.totalCount}`,
      badge: plan.todayEntry?.status === 'today' ? 1 : 0,
    },
    {
      id: 'vocab',
      icon: '🃏',
      title: 'ท่องศัพท์ Oxford (A1–C1)',
      sub: `การ์ดท่องศัพท์ + ฟังอัตโนมัติ (${DICTIONARY_SIZE_LABEL} คำ)`,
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
    { id: 'practice', icon: '✍️', title: 'ฝึกแต่งประโยค & พูด', sub: 'เรียงคำ • ฟังเขียน • แปล • พูดอิสระ' },
    { id: 'stories', icon: '📚', title: 'เรื่องสั้น & วิเคราะห์ประโยค', sub: 'A1–C1 • แยก S/V/O ทีละขั้น' },
    { id: 'teleprompter', icon: '📺', title: 'อ่านสคริปต์ข่าว 3D', sub: 'Teleprompter + ไมค์' },
    { id: 'summary', icon: '📖', title: 'แปลไทยคำต่อคำ', sub: 'เทียบประโยคต่อประโยค' },
    { id: 'grammar', icon: '🧩', title: 'Grammar & กริยา 3 ช่อง', sub: 'Tense / คำเชื่อม / ขั้นสูง B2–C1' },
    { id: 'brain', icon: '🧬', title: 'สมองรากศัพท์ 3D', sub: `Three.js โยง ${DICTIONARY_SIZE_LABEL} คำ` },
    { id: 'quiz', icon: '🧠', title: 'Question อังกฤษ→ไทย', sub: `คำศัพท์ ${questionCount} ข้อ + ข้อสอบข่าว ${story.quizQuestions?.length || 0} ข้อ` },
  ];

  return (
    <div className={`app${showDockedSidebar ? '' : ' is-wide-main'}${isFocusActive ? ' is-focus-mode' : ''}`}>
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
            onClick={() => {
              if (step.id === 'practice') setPracticeTarget(null);
              goTab(step.id);
            }}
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
            focusMode={isFocusActive}
            onToggleFocus={() => setFocusMode((f) => !f)}
            onExitFocus={() => setFocusMode(false)}
            onOpenInspector={() => setInspectorDrawerOpen(true)}
          />
        )}
        <TabBoundary resetKey={activeTab}>
          {activeTab === 'summary' && <PostReadingSummary story={story} onWordClick={handleWordClick} />}
          {activeTab === 'grammar' && (
            <GrammarStructureLab onOpenBrain={() => goTab('brain')} onOpenDrill={openDrill} />
          )}
          {activeTab === 'brain' && (
            <RootBrain3D onSelectWord={handleWordClick} inspectedWord={inspectedWord} />
          )}
          {activeTab === 'quiz' && (
            <QuizTrainer
              key={story.id}
              story={story}
              bestScore={bestScores[story.id]}
              bestExamScore={bestScores[examScoreKey(story.id)]}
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
          {activeTab === 'stories' && (
            <ShortStoriesLab onWordClick={handleWordClick} initialStoryId={activeShortStoryId} />
          )}
          {activeTab === 'practice' && (
            <PracticeLab
              key={practiceTarget ? `${practiceTarget.mode}:${practiceTarget.level}:${practiceTarget.topicId || ''}` : 'open'}
              target={practiceTarget}
              defaultLevel={story.level.split('-').pop()}
              bestScores={bestScores}
              onSubmitScore={submitScore}
              onRecord={record}
              onWordClick={handleWordClick}
            />
          )}
          {activeTab === 'vocab' && (
            <VocabTrainer
              savedWords={savedWords}
              onToggleSave={toggleSaveWord}
              onRecord={record}
              mastered={vocabMastered}
              setMastered={setVocabMastered}
              onMasterWord={(w) => cloud.logActivity('vocab_mastered', w.word, { level: w.level })}
            />
          )}
          {activeTab === 'plan' && (
            <StudyPlanDashboard
              plan={{
                ...plan,
                completeLesson: (lesson) => {
                  plan.completeLesson(lesson);
                  if (lesson) {
                    cloud.logActivity('lesson_complete', lesson.id, { dayNum: lesson.dayNum });
                    pushToast(`🎉 บันทึกว่าเรียนจบบทที่ ${lesson.dayNum} แล้ว!`, 'success');
                  }
                },
              }}
              stories={NEWS_STORIES}
              onStartTask={handleStartPlanTask}
            />
          )}
        </TabBoundary>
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
          onGoRead={goRead}
        />
      ) : (
        inspectorDrawerOpen && (
          <div className="inspector-drawer-backdrop" onClick={closeDrawer}>
            <div
              ref={drawerRef}
              className="inspector-drawer"
              role="dialog"
              aria-modal="true"
              aria-labelledby="inspector-drawer-title"
              tabIndex={-1}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="inspector-drawer__head">
                <strong id="inspector-drawer-title">📖 คลังคำ & พจนานุกรม</strong>
                <button
                  type="button"
                  className="auth-modal__close"
                  onClick={closeDrawer}
                  aria-label="ปิดหน้าต่างคลังคำและพจนานุกรม"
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
                onGoRead={() => {
                  setInspectorDrawerOpen(false);
                  goRead();
                }}
              />
            </div>
          </div>
        )
      )}

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}

import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocalStorage } from './useLocalStorage.js';
import { todayKey } from '../utils/date.js';
import {
  apiGetActivity,
  apiGetProgress,
  apiGetStudyPlan,
  apiLogActivity,
  apiLogin,
  apiMe,
  apiRegister,
  apiSaveProgress,
  apiSaveStudyPlan,
  getApiBaseUrl,
} from '../utils/apiClient.js';
import { mergePlan, mergeProgress, normalizePlan, normalizeProgress, stableStringify } from '../utils/syncMerge.js';

export const STORAGE_KEY_AUTH = 'oxford_teleprompter_auth_v1';
export const STORAGE_KEY_OWNER = 'oxford_teleprompter_data_owner_v1';
export const STORAGE_KEY_SYNC_BASE = 'oxford_teleprompter_sync_base_v1';

const DEBOUNCE_MS = 1200;

function emptyPlanState() {
  return {
    startDate: todayKey(),
    completedLessons: {},
    taskChecks: {},
    missedDates: [],
  };
}

function readOwnerId() {
  try {
    return localStorage.getItem(STORAGE_KEY_OWNER) || '';
  } catch {
    return '';
  }
}

function writeOwnerId(id) {
  try {
    if (id) localStorage.setItem(STORAGE_KEY_OWNER, String(id));
    else localStorage.removeItem(STORAGE_KEY_OWNER);
  } catch {
    // ignore storage errors
  }
}

/** Last state this browser and the cloud agreed on: { ownerId, plan, progress }, or null. */
function readSyncBase() {
  try {
    const base = JSON.parse(localStorage.getItem(STORAGE_KEY_SYNC_BASE) || 'null');
    return base?.ownerId ? base : null;
  } catch {
    return null;
  }
}

function writeSyncBase(base) {
  try {
    if (base) localStorage.setItem(STORAGE_KEY_SYNC_BASE, JSON.stringify(base));
    else localStorage.removeItem(STORAGE_KEY_SYNC_BASE);
  } catch {
    // An older base is still safe: the merge then keeps more, never less.
  }
}

export function useCloudSync({
  planState,
  setPlanState,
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
}) {
  const [auth, setAuth] = useLocalStorage(STORAGE_KEY_AUTH, null);
  const [syncStatus, setSyncStatus] = useState('idle'); // 'idle' | 'syncing' | 'synced' | 'error'
  const [syncError, setSyncError] = useState('');
  const [lastSyncedAt, setLastSyncedAt] = useState(null);
  const [recentActivity, setRecentActivity] = useState([]);

  const apiBase = getApiBaseUrl();
  const hydratedRef = useRef(false); // true once local state includes the cloud's; auto-save waits for it
  const pullFailedRef = useRef(false);
  const pullSeqRef = useRef(0); // bumped by every pull/login/logout so an outdated response is ignored
  const [pullCount, setPullCount] = useState(0); // re-runs auto-save after a pull, for edits made meanwhile
  const baseRef = useRef(undefined);
  if (baseRef.current === undefined) baseRef.current = readSyncBase();
  const tokenRef = useRef('');
  tokenRef.current = auth?.token || '';

  const localRef = useRef({ planState, savedWords, srs, stats, bestScores, vocabMastered });
  localRef.current = { planState, savedWords, srs, stats, bestScores, vocabMastered };

  const updateBase = useCallback((patch) => {
    baseRef.current = patch ? { ...baseRef.current, ...patch } : null;
    writeSyncBase(baseRef.current);
  }, []);

  const clearLocalLearningData = useCallback(() => {
    const freshPlan = emptyPlanState();
    setPlanState(freshPlan);
    setSavedWords([]);
    setSrs({});
    setStats({});
    setBestScores({});
    setVocabMastered({});
  }, [setBestScores, setPlanState, setSavedWords, setSrs, setStats, setVocabMastered]);

  // Account isolation: local data belongs to its owner. Guest data (no owner yet) is adopted by the
  // first account that signs in; another account's data is cleared, never uploaded.
  const claimLocalData = useCallback(
    (userId) => {
      const id = String(userId);
      const prevOwner = readOwnerId();
      const isOwn = !prevOwner || prevOwner === id;
      if (!isOwn) clearLocalLearningData();
      if (baseRef.current?.ownerId !== id) updateBase(null);
      writeOwnerId(id);
      return isOwn;
    },
    [clearLocalLearningData, updateBase]
  );

  const logout = useCallback(
    ({ preserveLocal = false } = {}) => {
      pullSeqRef.current += 1;
      tokenRef.current = '';
      hydratedRef.current = false;
      pullFailedRef.current = false;
      setAuth(null);
      setSyncStatus('idle');
      setSyncError('');
      setRecentActivity([]);
      // Isolate user data on shared browsers: clear previous user's state on explicit logout.
      // An expired session keeps the data AND its owner, so only the same user can upload it later.
      if (!preserveLocal) {
        writeOwnerId('');
        updateBase(null);
        clearLocalLearningData();
      }
    },
    [clearLocalLearningData, setAuth, updateBase]
  );

  const pullAndHydrate = useCallback(
    async (token) => {
      if (!token) return;
      const seq = ++pullSeqRef.current;
      const isStale = () => seq !== pullSeqRef.current;
      hydratedRef.current = false;
      pullFailedRef.current = false;
      setSyncStatus('syncing');
      setSyncError('');
      try {
        const me = await apiMe(token);
        const [cloudPlanRaw, cloudProgRaw, actRes] = await Promise.all([
          apiGetStudyPlan(token),
          apiGetProgress(token),
          apiGetActivity(token, 10).catch(() => ({ items: [] })),
        ]);
        if (isStale()) return;

        setAuth((prev) => (prev ? { ...prev, user: me } : prev));
        setRecentActivity(Array.isArray(actRes?.items) ? actRes.items : []);

        const isOwn = claimLocalData(me.id);
        const base = baseRef.current;
        const cur = localRef.current;
        const cloudPlan = normalizePlan(cloudPlanRaw);
        const cloudProg = normalizeProgress(cloudProgRaw);
        const nextPlan = mergePlan(base?.plan, isOwn ? cur.planState : emptyPlanState(), cloudPlan);
        const nextProg = mergeProgress(base?.progress, isOwn ? cur : null, cloudProg);

        setPlanState(nextPlan);
        setSavedWords(nextProg.savedWords);
        setSrs(nextProg.srs);
        setStats(nextProg.stats);
        setBestScores(nextProg.bestScores);
        setVocabMastered(nextProg.vocabMastered);
        // Local now includes everything the cloud has, even if the uploads below fail.
        updateBase({ ownerId: String(me.id), plan: cloudPlan, progress: cloudProg });

        if (stableStringify(nextPlan) !== stableStringify(cloudPlan)) {
          await apiSaveStudyPlan(token, nextPlan);
          if (isStale()) return;
          updateBase({ plan: nextPlan });
        }
        if (stableStringify(nextProg) !== stableStringify(cloudProg)) {
          await apiSaveProgress(token, nextProg);
          if (isStale()) return;
          updateBase({ progress: nextProg });
        }

        hydratedRef.current = true;
        setPullCount((n) => n + 1);
        setSyncStatus('synced');
        setLastSyncedAt(new Date());
      } catch (e) {
        if (isStale()) return;
        if (e?.code === 'UNAUTHORIZED') {
          logout({ preserveLocal: true });
          return;
        }
        pullFailedRef.current = true;
        setSyncStatus('error');
        setSyncError(e?.message || 'ซิงก์ไม่สำเร็จ');
      }
    },
    [
      claimLocalData,
      logout,
      setAuth,
      setBestScores,
      setPlanState,
      setSavedWords,
      setSrs,
      setStats,
      setVocabMastered,
      updateBase,
    ]
  );

  useEffect(() => {
    if (!auth?.token || !apiBase) return;
    pullAndHydrate(auth.token);
  }, [auth?.token, apiBase, pullAndHydrate]);

  // After a failed pull, the next edit tries again (merge first, then upload) without a page reload.
  useEffect(() => {
    if (!auth?.token || !pullFailedRef.current) return undefined;
    const timer = setTimeout(() => {
      if (pullFailedRef.current) pullAndHydrate(auth.token);
    }, DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [auth?.token, planState, savedWords, srs, stats, bestScores, vocabMastered, pullAndHydrate]);

  // Debounced auto-save for Study Plan
  useEffect(() => {
    if (!auth?.token || !hydratedRef.current) return undefined;
    if (stableStringify(planState) === stableStringify(baseRef.current?.plan)) return undefined;
    writeSyncBase(baseRef.current); // another tab may have stored its own; keep ours next to our edits

    const timer = setTimeout(async () => {
      if (!hydratedRef.current) return; // a pull is running and will upload this edit
      setSyncStatus('syncing');
      try {
        await apiSaveStudyPlan(auth.token, planState);
        if (tokenRef.current !== auth.token) return;
        updateBase({ plan: planState });
        setSyncStatus('synced');
        setSyncError('');
        setLastSyncedAt(new Date());
      } catch (e) {
        if (tokenRef.current !== auth.token) return;
        if (e?.code === 'UNAUTHORIZED') {
          logout({ preserveLocal: true });
          return;
        }
        setSyncStatus('error');
        setSyncError(e?.message || 'บันทึกแผนเรียนไม่สำเร็จ');
      }
    }, DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [auth?.token, planState, pullCount, logout, updateBase]);

  // Debounced auto-save for Progress (including vocabMastered)
  useEffect(() => {
    if (!auth?.token || !hydratedRef.current) return undefined;
    const payload = { savedWords, srs, stats, bestScores, vocabMastered };
    if (stableStringify(payload) === stableStringify(baseRef.current?.progress)) return undefined;
    writeSyncBase(baseRef.current); // another tab may have stored its own; keep ours next to our edits

    const timer = setTimeout(async () => {
      if (!hydratedRef.current) return; // a pull is running and will upload this edit
      setSyncStatus('syncing');
      try {
        await apiSaveProgress(auth.token, payload);
        if (tokenRef.current !== auth.token) return;
        updateBase({ progress: payload });
        setSyncStatus('synced');
        setSyncError('');
        setLastSyncedAt(new Date());
      } catch (e) {
        if (tokenRef.current !== auth.token) return;
        if (e?.code === 'UNAUTHORIZED') {
          logout({ preserveLocal: true });
          return;
        }
        setSyncStatus('error');
        setSyncError(e?.message || 'บันทึกความคืบหน้าไม่สำเร็จ');
      }
    }, DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [auth?.token, savedWords, srs, stats, bestScores, vocabMastered, pullCount, logout, updateBase]);

  const login = useCallback(
    async (username, password) => {
      const res = await apiLogin(username, password);
      pullSeqRef.current += 1;
      hydratedRef.current = false;
      claimLocalData(res.user.id);
      setAuth({ token: res.token, user: res.user });
      apiLogActivity(res.token, { action: 'login', refId: res.user?.username || '' }).catch(() => {});
      return res.user;
    },
    [claimLocalData, setAuth]
  );

  const register = useCallback(
    async (username, password) => {
      const res = await apiRegister(username, password);
      pullSeqRef.current += 1;
      hydratedRef.current = false;
      claimLocalData(res.user.id);
      setAuth({ token: res.token, user: res.user });
      return res.user;
    },
    [claimLocalData, setAuth]
  );

  const logActivity = useCallback(
    (action, refId = '', meta = {}) => {
      if (!auth?.token) return;
      apiLogActivity(auth.token, { action, refId: String(refId || ''), meta })
        .then((entry) => {
          if (entry?.id) setRecentActivity((prev) => [entry, ...prev].slice(0, 10));
        })
        .catch(() => {});
    },
    [auth?.token]
  );

  const syncNow = useCallback(() => {
    if (auth?.token) return pullAndHydrate(auth.token);
    return Promise.resolve();
  }, [auth?.token, pullAndHydrate]);

  const exportBackup = useCallback(() => {
    const cur = localRef.current;
    return {
      version: 1,
      exportedAt: new Date().toISOString(),
      username: auth?.user?.username || 'guest',
      studyPlan: cur.planState,
      progress: {
        savedWords: cur.savedWords,
        srs: cur.srs,
        stats: cur.stats,
        bestScores: cur.bestScores,
        vocabMastered: cur.vocabMastered,
      },
    };
  }, [auth?.user?.username]);

  const importBackup = useCallback(
    (data) => {
      if (!data || typeof data !== 'object' || (!data.studyPlan && !data.progress)) {
        throw new Error('ไฟล์สำรองไม่ถูกต้อง (ต้องเป็น JSON จาก Oxford News Teleprompter)');
      }
      if (data.studyPlan && typeof data.studyPlan === 'object') {
        setPlanState({
          startDate: data.studyPlan.startDate || todayKey(),
          completedLessons: data.studyPlan.completedLessons || {},
          taskChecks: data.studyPlan.taskChecks || {},
          missedDates: Array.isArray(data.studyPlan.missedDates) ? data.studyPlan.missedDates : [],
        });
      }
      if (data.progress && typeof data.progress === 'object') {
        if (Array.isArray(data.progress.savedWords)) setSavedWords(data.progress.savedWords);
        if (data.progress.srs && typeof data.progress.srs === 'object') setSrs(data.progress.srs);
        if (data.progress.stats && typeof data.progress.stats === 'object') setStats(data.progress.stats);
        if (data.progress.bestScores && typeof data.progress.bestScores === 'object')
          setBestScores(data.progress.bestScores);
        if (data.progress.vocabMastered && typeof data.progress.vocabMastered === 'object')
          setVocabMastered(data.progress.vocabMastered);
      }
    },
    [setBestScores, setPlanState, setSavedWords, setSrs, setStats, setVocabMastered]
  );

  return {
    user: auth?.user || null,
    token: auth?.token || null,
    apiBase,
    syncStatus,
    syncError,
    lastSyncedAt,
    recentActivity,
    login,
    register,
    logout,
    syncNow,
    logActivity,
    exportBackup,
    importBackup,
  };
}

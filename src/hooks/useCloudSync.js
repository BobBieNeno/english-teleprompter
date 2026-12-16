import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocalStorage } from './useLocalStorage.js';
import {
  apiGetProgress,
  apiGetStudyPlan,
  apiLogin,
  apiMe,
  apiRegister,
  apiSaveProgress,
  apiSaveStudyPlan,
  getApiBaseUrl,
} from '../utils/apiClient.js';

export const STORAGE_KEY_AUTH = 'oxford_teleprompter_auth_v1';

const DEBOUNCE_MS = 1200;

function hasPlanData(p) {
  if (!p) return false;
  return (
    Boolean(p.startDate) ||
    Object.keys(p.completedLessons || {}).length > 0 ||
    Object.keys(p.taskChecks || {}).length > 0 ||
    (p.missedDates || []).length > 0
  );
}

function hasProgressData(p) {
  if (!p) return false;
  return (
    (p.savedWords || []).length > 0 ||
    Object.keys(p.srs || {}).length > 0 ||
    Object.keys(p.stats || {}).length > 0 ||
    Object.keys(p.bestScores || {}).length > 0
  );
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
}) {
  const [auth, setAuth] = useLocalStorage(STORAGE_KEY_AUTH, null);
  const [syncStatus, setSyncStatus] = useState('idle'); // 'idle' | 'syncing' | 'synced' | 'error'
  const [syncError, setSyncError] = useState('');
  const [lastSyncedAt, setLastSyncedAt] = useState(null);

  const apiBase = getApiBaseUrl();
  const hydratedRef = useRef(false);
  const lastPlanJsonRef = useRef('');
  const lastProgJsonRef = useRef('');

  // Keep latest local snapshots accessible inside async pull without re-triggering pull effect.
  const localRef = useRef({ planState, savedWords, srs, stats, bestScores });
  localRef.current = { planState, savedWords, srs, stats, bestScores };

  const logout = useCallback(() => {
    hydratedRef.current = false;
    lastPlanJsonRef.current = '';
    lastProgJsonRef.current = '';
    setAuth(null);
    setSyncStatus('idle');
    setSyncError('');
  }, [setAuth]);

  const pullAndHydrate = useCallback(
    async (token) => {
      if (!token) return;
      setSyncStatus('syncing');
      setSyncError('');
      try {
        const me = await apiMe(token);
        const [cloudPlan, cloudProg] = await Promise.all([
          apiGetStudyPlan(token),
          apiGetProgress(token),
        ]);

        // Refresh username in case it changed
        setAuth((prev) => (prev ? { ...prev, user: me } : prev));

        const cur = localRef.current;

        // Study plan: hydrate from cloud if cloud has data, else push local up if non-empty
        if (hasPlanData(cloudPlan)) {
          const nextPlan = {
            startDate: cloudPlan.startDate || cur.planState.startDate,
            completedLessons: cloudPlan.completedLessons || {},
            taskChecks: cloudPlan.taskChecks || {},
            missedDates: cloudPlan.missedDates || [],
          };
          lastPlanJsonRef.current = JSON.stringify(nextPlan);
          setPlanState(nextPlan);
        } else {
          lastPlanJsonRef.current = JSON.stringify(cur.planState);
          await apiSaveStudyPlan(token, cur.planState);
        }

        // Progress: hydrate from cloud if cloud has data, else push local up if non-empty
        if (hasProgressData(cloudProg)) {
          const nextProg = {
            savedWords: cloudProg.savedWords || [],
            srs: cloudProg.srs || {},
            stats: cloudProg.stats || {},
            bestScores: cloudProg.bestScores || {},
          };
          lastProgJsonRef.current = JSON.stringify(nextProg);
          setSavedWords(nextProg.savedWords);
          setSrs(nextProg.srs);
          setStats(nextProg.stats);
          setBestScores(nextProg.bestScores);
        } else {
          const localProg = {
            savedWords: cur.savedWords,
            srs: cur.srs,
            stats: cur.stats,
            bestScores: cur.bestScores,
          };
          lastProgJsonRef.current = JSON.stringify(localProg);
          if (hasProgressData(localProg)) {
            await apiSaveProgress(token, localProg);
          }
        }

        hydratedRef.current = true;
        setSyncStatus('synced');
        setLastSyncedAt(new Date());
      } catch (e) {
        if (e?.code === 'UNAUTHORIZED') {
          logout();
          return;
        }
        setSyncStatus('error');
        setSyncError(e?.message || 'ซิงก์ไม่สำเร็จ');
      }
    },
    [logout, setAuth, setBestScores, setPlanState, setSavedWords, setSrs, setStats]
  );

  // Restore session & hydrate on initial mount when a token exists
  useEffect(() => {
    if (!auth?.token || !apiBase) return;
    pullAndHydrate(auth.token);
  }, [auth?.token, apiBase, pullAndHydrate]);

  // Debounced auto-save for Study Plan
  useEffect(() => {
    if (!auth?.token || !hydratedRef.current) return undefined;
    const serialized = JSON.stringify(planState);
    if (serialized === lastPlanJsonRef.current) return undefined;

    const timer = setTimeout(async () => {
      setSyncStatus('syncing');
      try {
        await apiSaveStudyPlan(auth.token, planState);
        lastPlanJsonRef.current = serialized;
        setSyncStatus('synced');
        setSyncError('');
        setLastSyncedAt(new Date());
      } catch (e) {
        if (e?.code === 'UNAUTHORIZED') {
          logout();
          return;
        }
        setSyncStatus('error');
        setSyncError(e?.message || 'บันทึกแผนเรียนไม่สำเร็จ');
      }
    }, DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [auth?.token, planState, logout]);

  // Debounced auto-save for Vocabulary / SRS / Stats / Best Scores
  useEffect(() => {
    if (!auth?.token || !hydratedRef.current) return undefined;
    const payload = { savedWords, srs, stats, bestScores };
    const serialized = JSON.stringify(payload);
    if (serialized === lastProgJsonRef.current) return undefined;

    const timer = setTimeout(async () => {
      setSyncStatus('syncing');
      try {
        await apiSaveProgress(auth.token, payload);
        lastProgJsonRef.current = serialized;
        setSyncStatus('synced');
        setSyncError('');
        setLastSyncedAt(new Date());
      } catch (e) {
        if (e?.code === 'UNAUTHORIZED') {
          logout();
          return;
        }
        setSyncStatus('error');
        setSyncError(e?.message || 'บันทึกความคืบหน้าไม่สำเร็จ');
      }
    }, DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [auth?.token, savedWords, srs, stats, bestScores, logout]);

  const login = useCallback(
    async (username, password) => {
      const res = await apiLogin(username, password);
      hydratedRef.current = false;
      setAuth({ token: res.token, user: res.user });
      return res.user;
    },
    [setAuth]
  );

  const register = useCallback(
    async (username, password) => {
      const res = await apiRegister(username, password);
      hydratedRef.current = false;
      setAuth({ token: res.token, user: res.user });
      return res.user;
    },
    [setAuth]
  );

  const syncNow = useCallback(() => {
    if (auth?.token) return pullAndHydrate(auth.token);
    return Promise.resolve();
  }, [auth?.token, pullAndHydrate]);

  return {
    user: auth?.user || null,
    token: auth?.token || null,
    apiBase,
    syncStatus,
    syncError,
    lastSyncedAt,
    login,
    register,
    logout,
    syncNow,
  };
}

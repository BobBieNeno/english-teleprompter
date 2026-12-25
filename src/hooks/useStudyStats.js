import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage.js';
import { todayKey } from '../utils/date.js';

export const STORAGE_KEY_STATS = 'oxford_teleprompter_stats_v1';

/**
 * Daily study counters stored per local date:
 * { 'YYYY-MM-DD': { sentencesRead, storiesCompleted, wordsSaved, reviewRemembered, reviewForgot, quizCorrect, practiceDone } }
 */
export function useStudyStats() {
  const [stats, setStats] = useLocalStorage(STORAGE_KEY_STATS, {});

  const record = useCallback(
    (field, amount = 1) => {
      if (!amount) return;
      const day = todayKey();
      setStats((prev) => {
        const current = prev[day] || {};
        return { ...prev, [day]: { ...current, [field]: (current[field] || 0) + amount } };
      });
    },
    [setStats]
  );

  return { stats, setStats, record };
}

import { useCallback, useEffect, useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage.js';
import { addDays, todayKey } from '../utils/date.js';

export const STORAGE_KEY_SRS = 'oxford_teleprompter_srs_v1';

/**
 * Spaced Repetition intervals (days): review after 1 day, then 3 days, then 7 days.
 * stage 0 -> due +1 day, stage 1 -> due +3 days, stage 2 -> due +7 days, stage 3 -> mastered.
 */
export const SRS_INTERVALS = [1, 3, 7];

function newEntry(word) {
  const today = todayKey();
  return {
    word,
    stage: 0,
    nextReviewDate: addDays(today, SRS_INTERVALS[0]),
    addedAt: today,
    lastReviewed: null,
    mastered: false,
  };
}

/** Keeps one SRS entry per saved word (savedWords stays the single source of truth). */
export function useSRS(savedWords) {
  const [srs, setSrs] = useLocalStorage(STORAGE_KEY_SRS, {});

  useEffect(() => {
    setSrs((prev) => {
      const savedSet = new Set(savedWords.map((w) => w.word));
      let changed = false;
      const next = { ...prev };
      savedWords.forEach((w) => {
        if (!next[w.word]) {
          next[w.word] = newEntry(w.word);
          changed = true;
        }
      });
      Object.keys(next).forEach((k) => {
        if (!savedSet.has(k)) {
          delete next[k];
          changed = true;
        }
      });
      return changed ? next : prev;
    });
  }, [savedWords, setSrs]);

  const today = todayKey();

  const dueWords = useMemo(
    () =>
      savedWords.filter((w) => {
        const e = srs[w.word];
        return e && !e.mastered && e.nextReviewDate && e.nextReviewDate <= today;
      }),
    [savedWords, srs, today]
  );

  const review = useCallback(
    (word, remembered) => {
      setSrs((prev) => {
        const e = prev[word];
        if (!e) return prev;
        const t = todayKey();
        if (!remembered) {
          return {
            ...prev,
            [word]: { ...e, stage: 0, mastered: false, nextReviewDate: addDays(t, SRS_INTERVALS[0]), lastReviewed: t },
          };
        }
        const stage = e.stage + 1;
        if (stage >= SRS_INTERVALS.length) {
          return { ...prev, [word]: { ...e, stage, mastered: true, nextReviewDate: null, lastReviewed: t } };
        }
        return {
          ...prev,
          [word]: { ...e, stage, nextReviewDate: addDays(t, SRS_INTERVALS[stage]), lastReviewed: t },
        };
      });
    },
    [setSrs]
  );

  return { srs, setSrs, dueWords, review };
}

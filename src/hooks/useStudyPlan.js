import { useCallback, useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage.js';
import { STUDY_LESSONS } from '../data/studyPlanData.js';
import { addDays, daysBetween, todayKey } from '../utils/date.js';

export const STORAGE_KEY_STUDY_PLAN = 'oxford_teleprompter_study_plan_v1';

function createInitialState() {
  return {
    startDate: todayKey(),
    completedLessons: {}, // { [lessonId]: { completedAt: 'YYYY-MM-DD', minutes: 60 } }
    taskChecks: {},       // { [lessonId]: { [taskId]: true } }
    missedDates: [],      // ['YYYY-MM-DD'] explicitly skipped dates (e.g., skipped today)
  };
}

export function isCalendarWeekend(dateKey) {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dow = new Date(y, m - 1, d).getDay(); // 0 = Sun, 6 = Sat
  return dow === 0 || dow === 6;
}

/**
 * Builds the 35-lesson schedule with calendar-aware automatic missed-day rollover:
 * - Weekday (Mon-Fri) slots ONLY pull 1-hour weekday lessons so 5+ hour weekend
 *   marathons NEVER shift onto a workday when a day is missed.
 * - Weekend (Sat-Sun) slots pull 5+ hour weekend lessons first, and can absorb
 *   remaining 1-hour weekday lessons once all weekend lessons are finished.
 * - Any past calendar date (< today) that had a scheduled lesson but no completion
 *   is automatically marked `missed`, rolling that lesson forward to the next
 *   matching slot (`rolledFromDate`).
 */
export function buildTimeline(state, today) {
  const startDate = state.startDate || today;
  const missedSet = new Set(state.missedDates || []);
  const completedEntries = Object.entries(state.completedLessons || {});

  const completedByDate = {};
  const completedLessonSet = new Set();
  for (const [lessonId, info] of completedEntries) {
    completedLessonSet.add(lessonId);
    const d = info?.completedAt || startDate;
    if (!completedByDate[d]) completedByDate[d] = [];
    completedByDate[d].push(lessonId);
  }

  const weekdayQueue = STUDY_LESSONS.filter((l) => !completedLessonSet.has(l.id) && !l.isWeekend);
  const weekendQueue = STUDY_LESSONS.filter((l) => !completedLessonSet.has(l.id) && l.isWeekend);
  let wdPtr = 0;
  let wePtr = 0;

  const calendarDays = [];
  const rolledDays = [];
  let cursor = startDate;
  let missedWeekdayStart = null;
  let missedWeekendStart = null;

  const maxDays = 240;
  for (let i = 0; i < maxDays; i += 1) {
    const isPast = cursor < today;
    const isToday = cursor === today;
    const isWe = isCalendarWeekend(cursor);
    const doneIds = completedByDate[cursor] || [];

    const hasWd = wdPtr < weekdayQueue.length;
    const hasWe = wePtr < weekendQueue.length;
    const queueChoice = isWe ? (hasWe ? 'we' : hasWd ? 'wd' : null) : hasWd ? 'wd' : null;

    if (doneIds.length > 0) {
      const primaryLesson = STUDY_LESSONS.find((l) => l.id === doneIds[0]) || STUDY_LESSONS[0];
      calendarDays.push({
        date: cursor,
        status: 'done',
        lesson: primaryLesson,
        doneLessonIds: doneIds,
        extraCompletedCount: doneIds.length - 1,
        rolledFromDate: null,
      });
      if (isWe) missedWeekendStart = null;
      else missedWeekdayStart = null;
    } else if (!queueChoice) {
      // No lesson fits this calendar slot (e.g., weekday after all 25 weekday lessons are done)
      if (!hasWd && !hasWe && cursor >= today) break;
      calendarDays.push({
        date: cursor,
        status: 'rest',
        lesson: null,
        doneLessonIds: [],
        extraCompletedCount: 0,
        rolledFromDate: null,
      });
    } else if (missedSet.has(cursor) || isPast) {
      const previewLesson = queueChoice === 'we' ? weekendQueue[wePtr] : weekdayQueue[wdPtr];
      if (queueChoice === 'we') {
        if (!missedWeekendStart) missedWeekendStart = cursor;
      } else if (!missedWeekdayStart) {
        missedWeekdayStart = cursor;
      }
      calendarDays.push({
        date: cursor,
        status: 'missed',
        lesson: previewLesson,
        doneLessonIds: [],
        extraCompletedCount: 0,
        rolledFromDate: null,
      });
      rolledDays.push({
        missedDate: cursor,
        lessonId: previewLesson.id,
        lessonDayNum: previewLesson.dayNum,
      });
    } else {
      const lesson = queueChoice === 'we' ? weekendQueue[wePtr++] : weekdayQueue[wdPtr++];
      const rolledFrom = queueChoice === 'we' ? missedWeekendStart : missedWeekdayStart;
      if (queueChoice === 'we') missedWeekendStart = null;
      else missedWeekdayStart = null;

      calendarDays.push({
        date: cursor,
        status: isToday ? 'today' : 'upcoming',
        lesson,
        doneLessonIds: [],
        extraCompletedCount: 0,
        rolledFromDate: rolledFrom,
      });
    }

    if (wdPtr >= weekdayQueue.length && wePtr >= weekendQueue.length && cursor >= today) break;
    cursor = addDays(cursor, 1);
  }

  const pendingQueue = STUDY_LESSONS.filter((l) => !completedLessonSet.has(l.id));
  return { calendarDays, rolledDays, pendingQueue };
}

export function useStudyPlan() {
  const [state, setState] = useLocalStorage(STORAGE_KEY_STUDY_PLAN, createInitialState);
  const today = todayKey();

  const derived = useMemo(() => {
    const { calendarDays, rolledDays, pendingQueue } = buildTimeline(state, today);

    const completedCount = Object.keys(state.completedLessons || {}).length;
    const totalCount = STUDY_LESSONS.length;
    const progressPct = Math.round((completedCount / totalCount) * 100);

    let studiedMinutes = 0;
    for (const [lessonId, info] of Object.entries(state.completedLessons || {})) {
      const lesson = STUDY_LESSONS.find((l) => l.id === lessonId);
      studiedMinutes += info?.minutes || lesson?.durationMin || 60;
    }

    const elapsedDays = calendarDays.filter((d) => d.date <= today);
    const doneElapsed = elapsedDays.filter((d) => d.status === 'done').length;
    const missedElapsed = elapsedDays.filter((d) => d.status === 'missed').length;
    const denominator = doneElapsed + missedElapsed;
    const disciplineRate = denominator > 0 ? Math.round((doneElapsed / denominator) * 100) : 100;

    const doneDateSet = new Set(
      Object.values(state.completedLessons || {})
        .map((v) => v?.completedAt)
        .filter(Boolean)
    );
    let currentStreak = 0;
    let probe = doneDateSet.has(today) ? today : addDays(today, -1);
    while (doneDateSet.has(probe)) {
      currentStreak += 1;
      probe = addDays(probe, -1);
    }

    const todayEntry = calendarDays.find((d) => d.date === today) || null;
    const nextPendingLesson = pendingQueue[0] || null;
    const projectedEndDate =
      calendarDays.length > 0 ? calendarDays[calendarDays.length - 1].date : state.startDate;
    const shiftDays = Math.max(0, daysBetween(addDays(state.startDate, totalCount - 1), projectedEndDate));

    return {
      today,
      calendarDays,
      rolledDays,
      todayEntry,
      nextPendingLesson,
      completedCount,
      totalCount,
      progressPct,
      studiedMinutes,
      disciplineRate,
      missedCount: missedElapsed,
      currentStreak,
      projectedEndDate,
      shiftDays,
    };
  }, [state, today]);

  const toggleTask = useCallback(
    (lessonId, taskId) => {
      setState((prev) => {
        const lessonChecks = { ...(prev.taskChecks?.[lessonId] || {}) };
        lessonChecks[taskId] = !lessonChecks[taskId];
        return {
          ...prev,
          taskChecks: { ...(prev.taskChecks || {}), [lessonId]: lessonChecks },
        };
      });
    },
    [setState]
  );

  const completeLesson = useCallback(
    (lesson) => {
      if (!lesson) return;
      const doneDate = todayKey();
      setState((prev) => {
        const allChecked = {};
        for (const t of lesson.tasks) allChecked[t.id] = true;
        return {
          ...prev,
          missedDates: (prev.missedDates || []).filter((d) => d !== doneDate),
          completedLessons: {
            ...(prev.completedLessons || {}),
            [lesson.id]: { completedAt: doneDate, minutes: lesson.durationMin },
          },
          taskChecks: {
            ...(prev.taskChecks || {}),
            [lesson.id]: allChecked,
          },
        };
      });
    },
    [setState]
  );

  const uncompleteLesson = useCallback(
    (lessonId) => {
      setState((prev) => {
        const nextCompleted = { ...(prev.completedLessons || {}) };
        delete nextCompleted[lessonId];
        return { ...prev, completedLessons: nextCompleted };
      });
    },
    [setState]
  );

  const skipToday = useCallback(() => {
    const t = todayKey();
    setState((prev) => {
      const list = prev.missedDates || [];
      if (list.includes(t)) return prev;
      return { ...prev, missedDates: [...list, t] };
    });
  }, [setState]);

  const undoSkipToday = useCallback(() => {
    const t = todayKey();
    setState((prev) => ({
      ...prev,
      missedDates: (prev.missedDates || []).filter((d) => d !== t),
    }));
  }, [setState]);

  const setStartDate = useCallback(
    (newDate) => {
      if (!newDate) return;
      setState((prev) => ({ ...prev, startDate: newDate }));
    },
    [setState]
  );

  const resetPlan = useCallback(() => {
    setState(createInitialState());
  }, [setState]);

  return {
    state,
    setState,
    ...derived,
    toggleTask,
    completeLesson,
    uncompleteLesson,
    skipToday,
    undoSkipToday,
    setStartDate,
    resetPlan,
  };
}

// Automated frontend data & rollover sanity check (used by CI & local verification)
import {
  AFFIX_QUIZ_QUESTIONS,
  CONNECTORS_GUIDE,
  GRAMMAR_STRUCTURES,
  NEWS_STORIES,
  OXFORD_DICTIONARY,
  SUFFIX_PREFIX_CATEGORIES,
  VERB_THREE_FORMS,
  lookupWord,
} from '../src/data/oxfordNewsData.js';
import { STUDY_LESSONS } from '../src/data/studyPlanData.js';
import { DEEP_LINK_TABS } from '../src/utils/deepLink.js';
import { buildTimeline, isCalendarWeekend } from '../src/hooks/useStudyPlan.js';

function assert(cond, msg) {
  if (!cond) {
    console.error(`FAIL: ${msg}`);
    process.exit(1);
  }
}

// 1. Verify required named exports in oxfordNewsData.js
assert(OXFORD_DICTIONARY && Object.keys(OXFORD_DICTIONARY).length > 500, 'OXFORD_DICTIONARY missing or too small');
assert(Array.isArray(NEWS_STORIES) && NEWS_STORIES.length >= 8, 'NEWS_STORIES missing');
assert(Array.isArray(GRAMMAR_STRUCTURES) && GRAMMAR_STRUCTURES.length > 0, 'GRAMMAR_STRUCTURES missing');
assert(Array.isArray(VERB_THREE_FORMS) && VERB_THREE_FORMS.length > 0, 'VERB_THREE_FORMS missing');
assert(Array.isArray(CONNECTORS_GUIDE) && CONNECTORS_GUIDE.length > 0, 'CONNECTORS_GUIDE missing');
assert(Array.isArray(SUFFIX_PREFIX_CATEGORIES) && SUFFIX_PREFIX_CATEGORIES.length > 0, 'SUFFIX_PREFIX_CATEGORIES missing');
assert(Array.isArray(AFFIX_QUIZ_QUESTIONS) && AFFIX_QUIZ_QUESTIONS.length > 0, 'AFFIX_QUIZ_QUESTIONS missing');
assert(typeof lookupWord === 'function', 'lookupWord must be a function');

// 2. Verify 35-day study plan references
const storyIds = new Set(NEWS_STORIES.map((s) => s.id));
const tabSet = new Set(DEEP_LINK_TABS);
assert(STUDY_LESSONS.length === 35, `Expected 35 lessons, got ${STUDY_LESSONS.length}`);
for (const l of STUDY_LESSONS) {
  assert(storyIds.has(l.storyId), `Invalid storyId "${l.storyId}" in lesson ${l.id}`);
  for (const t of l.tasks) {
    assert(tabSet.has(t.targetTab), `Invalid targetTab "${t.targetTab}" in task ${t.id}`);
  }
}

// 3. Verify calendar-aware rollover (no 5-hr weekend lesson shifts onto Mon-Fri)
const timeline = buildTimeline(
  {
    startDate: '2026-12-14',
    completedLessons: {
      'w1-d1': { completedAt: '2026-12-14', minutes: 60 },
      'w1-d2': { completedAt: '2026-12-15', minutes: 60 },
    },
    missedDates: [],
  },
  '2026-12-17'
);
assert(
  timeline.calendarDays.every((d) => !d.lesson || !d.lesson.isWeekend || isCalendarWeekend(d.date)),
  'Weekend 5-hr lesson landed on a weekday after missed day'
);

console.log(
  `PASS: oxfordNewsData (${Object.keys(OXFORD_DICTIONARY).length} words, ${NEWS_STORIES.length} stories) + 35-day curriculum + rollover verified`
);

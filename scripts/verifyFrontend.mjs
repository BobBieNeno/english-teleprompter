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
import { CHUNK_ROLES, SHORT_STORIES } from '../src/data/shortStoriesData.js';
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

// 2. Verify 70-day A1->A2->B1 study plan references
const storyIds = new Set(NEWS_STORIES.map((s) => s.id));
const tabSet = new Set(DEEP_LINK_TABS);
assert(STUDY_LESSONS.length === 70, `Expected 70 lessons (10 weeks A1->B1), got ${STUDY_LESSONS.length}`);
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

// 4. Verify 12 short stories (A1-B1) & sentence structure chunks
assert(Array.isArray(SHORT_STORIES) && SHORT_STORIES.length === 12, `Expected 12 short stories, got ${SHORT_STORIES.length}`);
assert(GRAMMAR_STRUCTURES.length >= 9, `Expected >= 9 grammar structures (A1-B1), got ${GRAMMAR_STRUCTURES.length}`);
const validRoles = new Set(Object.keys(CHUNK_ROLES));
for (const st of SHORT_STORIES) {
  assert(st.sentences.length >= 4, `Story ${st.id} must have at least 4 sentences`);
  for (const sen of st.sentences) {
    assert(sen.chunks.length >= 2, `Sentence ${sen.id} must have chunks`);
    for (const c of sen.chunks) {
      assert(validRoles.has(c.role), `Invalid chunk role "${c.role}" in ${sen.id}`);
    }
    assert(sen.steps?.core && sen.steps?.tenseNote && sen.steps?.modifiers, `Missing 4-step notes in ${sen.id}`);
  }
}

console.log(
  `PASS: oxfordNewsData (${Object.keys(OXFORD_DICTIONARY).length} words, ${NEWS_STORIES.length} stories, ${GRAMMAR_STRUCTURES.length} grammar) + 70-day A1->B1 plan + ${SHORT_STORIES.length} short stories verified`
);

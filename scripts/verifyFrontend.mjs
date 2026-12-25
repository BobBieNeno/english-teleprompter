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
import { mergePlan, mergeProgress, stableStringify } from '../src/utils/syncMerge.js';
import { INFLECTED_FORMS } from '../src/data/inflectedForms.js';
import { ADVANCED_GRAMMAR } from '../src/data/advancedGrammarData.js';
import { PHRASE_BANK, PHRASE_TYPES } from '../src/data/phraseBankData.js';
import { SPEAKING_CONNECTORS, SPEAKING_TOPICS } from '../src/data/speakingTopicsData.js';
import { fetchLiveWord } from '../src/utils/dictionaryApi.js';
import {
  QUESTIONS_PER_STORY,
  buildExamQuestions,
  buildStoryVocab,
  buildVocabQuestions,
  meaningsOverlap,
} from '../src/utils/quiz.js';
import {
  DRILL_LEVELS,
  PRACTICE_LEVELS,
  PRACTICE_MODES,
  ROUND_SIZE,
  advanceRound,
  analyzeFreeTalk,
  answerRound,
  buildDrillPool,
  buildSentencePool,
  buildTiles,
  compareSentences,
  createRoundState,
  joinTiles,
  pickRound,
  practiceLevelsFor,
} from '../src/utils/practice.js';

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
    assert((t.targetTab === 'practice') === Boolean(t.practice), `Task ${t.id} must set targetTab and practice together`);
    if (t.practice) {
      const { mode, level, topicId } = t.practice;
      assert(PRACTICE_MODES.includes(mode), `Invalid practice mode in ${t.id}`);
      assert(practiceLevelsFor(mode).includes(level), `Invalid practice level in ${t.id}`);
      assert(
        mode !== 'free' || SPEAKING_TOPICS.some((topic) => topic.id === topicId && topic.level === level),
        `Speaking topic "${topicId}" in ${t.id} does not exist at ${level}`
      );
    }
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
assert(Array.isArray(SHORT_STORIES) && SHORT_STORIES.length === 18, `Expected 18 short stories, got ${SHORT_STORIES.length}`);
assert(new Set(SHORT_STORIES.map((s) => s.id)).size === SHORT_STORIES.length, 'Short story ids must be unique');
for (const level of PRACTICE_LEVELS) {
  assert(SHORT_STORIES.some((s) => s.level === level), `No short story at ${level}`);
  assert(NEWS_STORIES.some((s) => s.level.split('-').pop() === level), `No news story at ${level}`);
}
assert(GRAMMAR_STRUCTURES.length >= 9, `Expected >= 9 grammar structures (A1-B1), got ${GRAMMAR_STRUCTURES.length}`);
const validRoles = new Set(Object.keys(CHUNK_ROLES));
const wordsOnly = (text) => text.replace(/[.,]/g, '').replace(/\s+/g, ' ').trim();
for (const st of SHORT_STORIES) {
  assert(st.sentences.length >= 4, `Story ${st.id} must have at least 4 sentences`);
  for (const sen of st.sentences) {
    assert(sen.chunks.length >= 2, `Sentence ${sen.id} must have chunks`);
    assert(wordsOnly(sen.chunks.map((c) => c.text).join(' ')) === wordsOnly(sen.en), `Chunks of ${sen.id} do not add up to the sentence`);
    for (const c of sen.chunks) {
      assert(validRoles.has(c.role), `Invalid chunk role "${c.role}" in ${sen.id}`);
    }
    assert(sen.steps?.core && sen.steps?.tenseNote && sen.steps?.modifiers, `Missing 4-step notes in ${sen.id}`);
  }
}

// 5. Verify cloud sync merge: unsynced work survives, deletions stick, nothing is lost without a base
const done = (completedAt) => ({ completedAt, minutes: 60 });
const syncedPlan = { startDate: '2026-12-14', completedLessons: { a: done('2026-12-14') }, taskChecks: {}, missedDates: [] };
const localPlan = { ...syncedPlan, completedLessons: { a: done('2026-12-14'), b: done('2026-12-15') } };
const cloudPlan = { ...syncedPlan, completedLessons: { a: done('2026-12-14'), c: done('2026-12-16') } };
const lessonsOf = (plan) => Object.keys(plan.completedLessons).sort().join();
assert(lessonsOf(mergePlan(syncedPlan, localPlan, syncedPlan)) === 'a,b', 'Sync merge lost an unsynced lesson');
assert(lessonsOf(mergePlan(syncedPlan, localPlan, cloudPlan)) === 'a,b,c', 'Sync merge lost a lesson from one device');
assert(lessonsOf(mergePlan(null, localPlan, cloudPlan)) === 'a,b,c', 'Sync merge without a base must keep both sides');
assert(
  lessonsOf(mergePlan(syncedPlan, { ...syncedPlan, completedLessons: {} }, syncedPlan)) === '',
  'Sync merge restored a lesson the learner un-completed'
);
const mergedProgress = mergeProgress(
  { savedWords: [{ word: 'cat' }, { word: 'dog' }], bestScores: { s1: 3 } },
  { savedWords: [{ word: 'cat' }, { word: 'sun' }], bestScores: { s1: 5 }, srs: { cat: { stage: 0, lastReviewed: null } } },
  { savedWords: [{ word: 'cat' }, { word: 'dog' }], bestScores: { s1: 4 }, srs: { cat: { stage: 2, lastReviewed: '2026-12-20' } } }
);
assert(mergedProgress.savedWords.map((w) => w.word).join() === 'cat,sun', 'Sync merge got saved words wrong');
assert(mergedProgress.bestScores.s1 === 5, 'Sync merge must keep the best quiz score');
assert(mergedProgress.srs.cat.stage === 2, 'Sync merge must keep the latest SRS review');
assert(stableStringify({ b: 1, a: 2 }) === stableStringify({ a: 2, b: 1 }), 'stableStringify must ignore key order');

const untranslated = new Set();
const learnerTexts = [
  ...[...NEWS_STORIES, ...SHORT_STORIES].flatMap((s) => s.sentences.map((sen) => sen.en)),
  ...ADVANCED_GRAMMAR.flatMap((topic) => topic.examples.map((example) => example.en)),
  ...PHRASE_BANK.map((item) => item.example),
];
for (const text of learnerTexts) {
  for (const token of text.split(/\s+/).filter((t) => /[a-z]/i.test(t))) {
    const info = lookupWord(token);
    if (info.needsThai || !info.meaning) untranslated.add(info.word);
  }
}
assert(untranslated.size === 0, `Story words without a Thai meaning: ${[...untranslated].join(', ')}`);
for (const [form, base] of Object.entries(INFLECTED_FORMS)) {
  assert(OXFORD_DICTIONARY[base], `Inflected form "${form}" points to a missing word "${base}"`);
  assert(lookupWord(form).word === base, `"${form}" must resolve to "${base}"`);
}

const realFetch = globalThis.fetch;
globalThis.fetch = async (url) => ({
  ok: true,
  json: async () => (String(url).includes('mymemory') ? { responseData: { translatedText: 'คำแปลทดสอบ' } } : []),
});
const liveUnknown = await fetchLiveWord('zzunknown', lookupWord('zzunknown'));
const liveKnown = await fetchLiveWord('garden', lookupWord('garden'));
globalThis.fetch = realFetch;
assert(liveUnknown.meaning === 'คำแปลทดสอบ', 'Unknown words must get their Thai meaning from the translation API');
assert(liveKnown.meaning === lookupWord('garden').meaning, 'Dictionary words must keep their own Thai meaning');

const answerSlots = new Set();
let examCount = 0;
const checkOptions = (q, label) => {
  assert(q.options.length === 4 && new Set(q.options).size === 4, `${label} must have 4 different options`);
  assert(q.options.includes(q.answer), `${label} is missing its answer`);
};
for (const [storyNo, story] of NEWS_STORIES.entries()) {
  const vocab = buildStoryVocab(story);
  for (const seed of [1, 2, 3]) {
    const questions = buildVocabQuestions(story, vocab, seed);
    assert(
      new Set(questions.map((q) => q.id)).size === QUESTIONS_PER_STORY,
      `${story.id} must have ${QUESTIONS_PER_STORY} different vocab questions`
    );
    for (const q of questions) {
      checkOptions(q, q.id);
      assert(
        q.options.every((opt) => opt === q.answer || !meaningsOverlap(opt, q.answer)),
        `${q.id} has a wrong option that means the same as the answer`
      );
    }
  }
  const exam = buildExamQuestions(story, storyNo + 1);
  assert(exam.length === 5 && new Set(exam.map((q) => q.id)).size === 5, `${story.id} must have 5 exam questions`);
  for (const q of exam) {
    checkOptions(q, q.id);
    if (q.type === 'spelling') {
      assert(q.answer.replace(/-/g, '').toLowerCase() === q.targetWord.toLowerCase(), `${q.id} spells the wrong word`);
    }
    answerSlots.add(q.options.indexOf(q.answer));
    examCount += 1;
  }
}
assert(answerSlots.size === 4, 'Exam answers must not sit in a predictable position');

assert(new Set(ADVANCED_GRAMMAR.map((topic) => topic.id)).size === ADVANCED_GRAMMAR.length, 'Advanced grammar ids must be unique');
for (const topic of ADVANCED_GRAMMAR) {
  assert(['B2', 'C1'].includes(topic.level), `${topic.id} must be B2 or C1`);
  assert(topic.formula && topic.whenToUse && topic.nameTh, `${topic.id} is missing its explanation`);
  assert(topic.mistake.wrong !== topic.mistake.right && topic.mistake.why, `${topic.id} is missing its common mistake`);
  assert(topic.examples.length >= 2 && topic.exercises.length >= 3, `${topic.id} needs 2 examples and 3 exercises`);
}
assert(new Set(PHRASE_BANK.map((item) => item.id)).size === PHRASE_BANK.length, 'Phrase ids must be unique');
for (const item of PHRASE_BANK) {
  assert(PHRASE_TYPES[item.type], `Phrase "${item.phrase}" has an unknown type`);
  assert(item.example.toLowerCase().includes(item.phrase), `Example of "${item.phrase}" does not contain it`);
  assert(item.type !== 'collocation' || item.distractors.length === 3, `"${item.phrase}" needs 3 look-alike options`);
}

const sentencePool = buildSentencePool(NEWS_STORIES, SHORT_STORIES);
const drillPool = buildDrillPool(ADVANCED_GRAMMAR, PHRASE_BANK, 7);
assert(new Set(sentencePool.map((s) => s.id)).size === sentencePool.length, 'Practice sentence ids must be unique');
for (const level of PRACTICE_LEVELS) {
  const atLevel = sentencePool.filter((s) => s.level === level);
  assert(atLevel.length >= ROUND_SIZE, `Not enough practice sentences at ${level}`);
  assert(
    new Set(pickRound(atLevel, 5, 1).map((s) => s.id)).size === ROUND_SIZE,
    `A practice round at ${level} repeats a sentence`
  );
  assert(SPEAKING_TOPICS.some((topic) => topic.level === level), `No speaking topic at ${level}`);
}
for (const level of DRILL_LEVELS) {
  assert(drillPool.filter((q) => q.level === level).length >= ROUND_SIZE, `Not enough drills at ${level}`);
}
const drillSlots = new Set();
for (const q of drillPool) {
  checkOptions(q, q.id);
  assert((q.question.match(/_{4,}/g) || []).length === 1, `${q.id} must have exactly one blank`);
  assert(!/_/.test(q.filled) && q.filled.toLowerCase().includes(q.answer.toLowerCase()), `${q.id} fills its blank wrong`);
  drillSlots.add(q.options.indexOf(q.answer));
}
assert(drillSlots.size === 4, 'Drill answers must not sit in a predictable position');

for (const s of sentencePool) {
  const tiles = buildTiles(s.en, 11);
  const ordered = [...tiles].sort((a, b) => a.id - b.id);
  assert(joinTiles(ordered) === s.en && joinTiles(tiles) !== s.en, `Tiles of ${s.id} are wrong or already solved`);
  assert(tiles.length <= 12, `${s.id} has too many tiles`);
  assert(compareSentences(s.en, s.en.toLowerCase().replace(/[.,]/g, '')).exact, `${s.id} rejects its own sentence`);
}
const statusOf = (target, attempt) => compareSentences(target, attempt).parts.map((p) => `${p.status}:${p.text}`).join(' ');
assert(compareSentences("I can't swim.", 'i cannot swim').exact, 'Contractions must count as the same words');
assert(compareSentences('It is a four-day trip.', 'its a 4 day trip').percent < 100, 'A wrong word must not count as exact');
assert(compareSentences('We waited five hours.', 'we waited 5 hours').exact, 'Digits must match number words');
assert(statusOf('I like green tea.', 'I like tea a lot') === 'ok:I ok:like missing:green ok:tea. extra:a extra:lot', 'Sentence diff is wrong');
assert(compareSentences('I like tea.', '').percent === 0, 'An empty answer must score 0');

let roundState = createRoundState(['x', 'y']);
roundState = answerRound(roundState, false);
assert(answerRound(roundState, true) === roundState, 'A question must accept only one answer');
assert(roundState.requeued && roundState.queue.length === 3, 'A missed question must come back at the end');
roundState = answerRound(advanceRound(roundState), true);
assert(roundState.firstTry === 1 && !roundState.requeued, 'First-try score is wrong');
roundState = answerRound(advanceRound(roundState), true);
assert(roundState.firstTry === 1, 'A retry must not raise the first-try score');
assert(!advanceRound(roundState).queue[advanceRound(roundState).index], 'The round must end after the last question');

const talk = analyzeFreeTalk('I like tea because it is warm. For example, I drink tea at night, so I sleep well.', {
  connectors: SPEAKING_CONNECTORS,
  starters: ['I like', 'I do not like'],
  seconds: 30,
});
assert(talk.words === 18 && talk.wordsPerMinute === 36, `Free talk counted ${talk.words} words`);
assert(talk.connectors.join() === 'because,so,for example', `Free talk found connectors ${talk.connectors.join()}`);
assert(talk.startersUsed.join() === 'I like', 'Free talk starters are wrong');

console.log(
  `PASS: oxfordNewsData (${Object.keys(OXFORD_DICTIONARY).length} words, ${NEWS_STORIES.length} stories, ${GRAMMAR_STRUCTURES.length} grammar) + 70-day A1->B1 plan + ${SHORT_STORIES.length} short stories + cloud sync merge + story translations + quiz (${examCount} exam questions) + practice (${sentencePool.length} sentences, ${drillPool.length} drills, ${SPEAKING_TOPICS.length} speaking topics) verified`
);

import { OXFORD_DICTIONARY, lookupWord } from '../data/oxfordNewsData.js';

/** Unique Oxford vocabulary that appears in a story, in reading order. */
export function buildStoryVocab(story) {
  const seen = new Set();
  const list = [];
  story.sentences.forEach((s) => {
    s.en.split(/\s+/).forEach((tok) => {
      const info = lookupWord(tok);
      if (info && info.word && !seen.has(info.word) && OXFORD_DICTIONARY[info.word]) {
        seen.add(info.word);
        list.push(OXFORD_DICTIONARY[info.word]);
      }
    });
  });
  return list.length > 0 ? list : Object.values(OXFORD_DICTIONARY).slice(0, 8);
}

export const QUESTIONS_PER_STORY = 6;

export const examScoreKey = (storyId) => `${storyId}:exam`;

const LEVEL_RANK = { A1: 0, A2: 1, B1: 2, B2: 3, C1: 4 };
const CONTENT_POS = new Set(['noun', 'verb', 'adjective', 'adverb']);
const GRAMMAR_WORDS = new Set(['is', 'are', 'am', 'was', 'were', 'be', 'have', 'do', 'not']);
const SHARED_CHUNK = 4;
const MAX_LENGTH_GAP = 12;

const levelRank = (level) => LEVEL_RANK[String(level).split('-').pop()] ?? 0;
const mainPos = (item) => item.pos.split(/[\s(/]/)[0].toLowerCase();

export function createRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle(list, random) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const optionLabel = (meaning) => meaning.replace(/\s*\([^)]*[A-Za-z][^)]*\)/g, '').trim();

const glossesOf = (label) =>
  label
    .replace(/[()]/g, ',')
    .split(/[,/;]/)
    .map((g) => g.trim().replace(/^(อย่าง|ความ|การ|ผู้|ที่|ซึ่ง)/, '').replace(/\s+/g, ''))
    .filter(Boolean);

function glossesOverlap(a, b) {
  if (a.includes(b) || b.includes(a)) return true;
  for (let i = 0; i + SHARED_CHUNK <= a.length; i += 1) {
    if (b.includes(a.slice(i, i + SHARED_CHUNK))) return true;
  }
  return false;
}

export function meaningsOverlap(a, b) {
  const right = glossesOf(b);
  return glossesOf(a).some((x) => right.some((y) => glossesOverlap(x, y)));
}

const isQuizWord = (item) =>
  CONTENT_POS.has(mainPos(item)) &&
  !GRAMMAR_WORDS.has(item.word) &&
  !/[A-Za-z]/.test(optionLabel(item.meaning));

const sameFamily = (a, b) => a.length >= 4 && b.length >= 4 && a.slice(0, 4) === b.slice(0, 4);

let quizPool = null;
function getQuizPool() {
  if (!quizPool) quizPool = Object.values(OXFORD_DICTIONARY).filter(isQuizWord);
  return quizPool;
}

function pickDistractors(item, random) {
  const answer = optionLabel(item.meaning);
  const rank = levelRank(item.level);
  const candidates = shuffle(
    getQuizPool().filter(
      (w) =>
        mainPos(w) === mainPos(item) &&
        Math.abs(levelRank(w.level) - rank) <= 1 &&
        !sameFamily(w.word, item.word)
    ),
    random
  ).map((w) => optionLabel(w.meaning));
  const isClose = (label) => Math.abs(label.length - answer.length) <= MAX_LENGTH_GAP;
  const ordered = [...candidates.filter(isClose), ...candidates.filter((label) => !isClose(label))];
  const chosen = [];
  for (const label of ordered) {
    if (chosen.length === 3) break;
    if (![answer, ...chosen].some((used) => meaningsOverlap(used, label))) chosen.push(label);
  }
  return chosen;
}

export function buildVocabQuestions(story, vocab, seed, round = 0) {
  const target = levelRank(story.level);
  const content = vocab.filter(isQuizWord);
  const nearLevel = content.filter((w) => Math.abs(levelRank(w.level) - target) <= 1);
  const pool = [nearLevel, content, vocab].find((list) => list.length >= QUESTIONS_PER_STORY) || vocab;
  const order = shuffle(pool, createRandom(seed));
  const count = Math.min(QUESTIONS_PER_STORY, order.length);
  const random = createRandom(seed + round + 1);
  return Array.from({ length: count }, (_, i) => order[(round * count + i) % order.length]).map((item) => {
    const answer = optionLabel(item.meaning);
    return {
      id: `en2th-${story.id}-${item.word}`,
      targetWord: item.word,
      spelling: item.spelling,
      ipa: item.ipa,
      phonetic: item.phonetic,
      level: item.level,
      verbForms: item.verbForms,
      exampleEn: item.example || '',
      options: shuffle([answer, ...pickDistractors(item, random)], random),
      answer,
      explanation: `${item.word} (${item.spelling} • อ่านว่า "${item.phonetic}") แปลว่า "${item.meaning}" — ${item.memoryTip || ''}`,
    };
  });
}

export function shuffleQuestionOptions(questions, seed) {
  const random = createRandom(seed);
  return questions.map((q) => ({ ...q, options: shuffle(q.options, random) }));
}

export function buildExamQuestions(story, seed) {
  const questions = (story.quizQuestions || []).map((q) => ({ ...q, id: `exam-${story.id}-${q.id}` }));
  return shuffleQuestionOptions(questions, seed);
}

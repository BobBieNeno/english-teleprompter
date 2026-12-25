import { createRandom, meaningsOverlap, shuffle } from './quiz.js';

export const PRACTICE_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
export const DRILL_LEVELS = ['B1', 'B2', 'C1'];
export const PRACTICE_MODES = ['build', 'dictation', 'translate', 'drill', 'free'];
export const ROUND_SIZE = 8;
export const PASS_PERCENT = 90;
export const TARGET_WORDS = { A1: 30, A2: 50, B1: 80, B2: 120, C1: 150 };

const MAX_TILES = 12;
const MAX_ATTEMPTS = 3;
const BLANK = '______';

const EXPANSIONS = {
  "can't": 'cannot',
  "won't": 'will not',
  "shan't": 'shall not',
  "let's": 'let us',
  "it's": 'it is',
  "he's": 'he is',
  "she's": 'she is',
  "that's": 'that is',
  "there's": 'there is',
  "what's": 'what is',
  "who's": 'who is',
};

const NUMBER_WORDS = [
  'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
  'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty',
];
const NUMBER_VALUES = new Map(NUMBER_WORDS.map((word, value) => [word, String(value)]));

export const cefrLevel = (level) => String(level).split('-').pop();

export const practiceScoreKey = (mode, level) => `practice:${mode}:${level}`;

export function practiceLevelsFor(mode) {
  return mode === 'drill' ? DRILL_LEVELS : PRACTICE_LEVELS;
}

export function clampLevel(mode, level) {
  const levels = practiceLevelsFor(mode);
  return levels.includes(level) ? level : levels[0];
}

export function normalizeWords(text) {
  return String(text)
    .toLowerCase()
    .replace(/[‘’]/g, "'")
    .replace(/[-–—/]/g, ' ')
    .replace(/[^a-z0-9'\s]/g, '')
    .replace(/\bcan not\b/g, 'cannot')
    .split(/\s+/)
    .map((word) => word.replace(/^'+|'+$/g, ''))
    .filter(Boolean)
    .flatMap((word) => {
      const expanded =
        EXPANSIONS[word] ||
        word
          .replace(/n't$/, ' not')
          .replace(/'m$/, ' am')
          .replace(/'re$/, ' are')
          .replace(/'ll$/, ' will')
          .replace(/'ve$/, ' have');
      return expanded.split(' ');
    })
    .map((word) => NUMBER_VALUES.get(word) || word);
}

function toTokens(text) {
  return String(text)
    .split(/\s+/)
    .filter(Boolean)
    .flatMap((display, wordIdx) => normalizeWords(display).map((norm) => ({ norm, display, wordIdx })));
}

function mergeCannot(tokens) {
  const out = [];
  tokens.forEach((token) => {
    const last = out[out.length - 1];
    if (token.norm === 'not' && last?.norm === 'can') {
      out[out.length - 1] = { ...last, norm: 'cannot', display: `${last.display} ${token.display}` };
    } else {
      out.push(token);
    }
  });
  return out;
}

export function compareSentences(target, attempt) {
  const a = mergeCannot(toTokens(target));
  const b = mergeCannot(toTokens(attempt));
  const table = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i -= 1) {
    for (let j = b.length - 1; j >= 0; j -= 1) {
      table[i][j] = a[i].norm === b[j].norm ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1]);
    }
  }

  const steps = [];
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i].norm === b[j].norm) {
      steps.push({ status: 'ok', text: a[i].display, key: `t${a[i].wordIdx}` });
      i += 1;
      j += 1;
    } else if (j >= b.length || (i < a.length && table[i + 1][j] >= table[i][j + 1])) {
      steps.push({ status: 'missing', text: a[i].display, key: `t${a[i].wordIdx}` });
      i += 1;
    } else {
      steps.push({ status: 'extra', text: b[j].display, key: `a${b[j].wordIdx}` });
      j += 1;
    }
  }

  const parts = [];
  steps.forEach((step) => {
    const same = parts.find((part) => part.key === step.key);
    if (!same) parts.push({ ...step });
    else if (step.status !== 'ok') same.status = step.status;
  });

  const matched = table[0][0];
  const longest = Math.max(a.length, b.length);
  const percent = longest === 0 ? 0 : Math.floor((matched / longest) * 100);
  return { parts, percent, exact: longest > 0 && matched === longest };
}

export function buildSentencePool(newsStories, shortStories) {
  const fromNews = newsStories.flatMap((story) =>
    story.sentences.map((s) => ({
      id: `${story.id}:${s.id}`,
      level: cefrLevel(story.level),
      source: story.titleTh,
      en: s.en,
      th: s.th,
      tense: s.structure?.tense || '',
      formula: s.structure?.formula || '',
      note: s.structure?.note || '',
    }))
  );
  const fromShort = shortStories.flatMap((story) =>
    story.sentences.map((s) => ({
      id: `${story.id}:${s.id}`,
      level: cefrLevel(story.level),
      source: story.titleTh,
      en: s.en,
      th: s.th,
      tense: s.tense,
      formula: s.formula,
      note: s.steps.tenseNote,
    }))
  );
  return [...fromShort, ...fromNews];
}

export function pickRound(pool, seed, round = 0, size = ROUND_SIZE) {
  const order = shuffle(pool, createRandom(seed));
  const count = Math.min(size, order.length);
  return Array.from({ length: count }, (_, i) => order[(round * count + i) % order.length]);
}

export function buildTiles(en, seed) {
  const words = en.split(/\s+/);
  const size = Math.ceil(words.length / MAX_TILES);
  const tiles = [];
  for (let i = 0; i < words.length; i += size) {
    tiles.push({ id: tiles.length, text: words.slice(i, i + size).join(' ') });
  }
  const random = createRandom(seed);
  let mixed = shuffle(tiles, random);
  for (let tries = 0; tries < 5 && joinTiles(mixed) === en; tries += 1) mixed = shuffle(tiles, random);
  return mixed;
}

export const joinTiles = (tiles) => tiles.map((tile) => tile.text).join(' ');

function buildGrammarItems(grammar) {
  return grammar.flatMap((topic) =>
    topic.exercises.map((exercise, idx) => ({
      id: `grammar:${topic.id}:${idx}`,
      level: topic.level,
      label: topic.nameEn,
      hint: topic.formula,
      question: exercise.question,
      answer: exercise.answer,
      options: exercise.options,
      filled: exercise.question.replace(/_{4,}/, exercise.answer),
      explanation: exercise.explanation,
    }))
  );
}

function pickPhraseDistractors(item, phrases, random) {
  if (item.distractors) return item.distractors;
  const others = shuffle(
    phrases.filter((p) => p.type === item.type && p.id !== item.id && !meaningsOverlap(p.meaning, item.meaning)),
    random
  );
  const samePattern = others.filter((p) => p.pattern === item.pattern);
  const rest = others.filter((p) => p.pattern !== item.pattern);
  return [...samePattern, ...rest].slice(0, 3).map((p) => p.phrase);
}

function buildPhraseItems(phrases, seed) {
  const random = createRandom(seed);
  return phrases.map((item) => {
    const start = item.example.toLowerCase().indexOf(item.phrase);
    return {
      id: `phrase:${item.id}`,
      level: PRACTICE_LEVELS.indexOf(item.level) < PRACTICE_LEVELS.indexOf('B1') ? 'B1' : item.level,
      label: item.type === 'phrasal' ? 'Phrasal Verb' : item.type === 'idiom' ? 'Idiom' : 'Collocation',
      hint: `ความหมาย: ${item.meaning}`,
      question: `${item.example.slice(0, start)}${BLANK}${item.example.slice(start + item.phrase.length)}`,
      questionTh: item.exampleTh,
      answer: item.phrase,
      filled: item.example,
      options: [item.phrase, ...pickPhraseDistractors(item, phrases, random)],
      explanation: `${item.phrase} แปลว่า ${item.meaning} — ${item.note}`,
    };
  });
}

export function buildDrillPool(grammar, phrases, seed) {
  const random = createRandom(seed);
  return [...buildGrammarItems(grammar), ...buildPhraseItems(phrases, seed)].map((item) => ({
    ...item,
    options: shuffle(item.options, random),
  }));
}

export function createRoundState(items) {
  return { queue: items.map((item) => ({ item, attempt: 1 })), index: 0, firstTry: 0, answered: false, requeued: false };
}

export function answerRound(state, ok) {
  if (state.answered || state.index >= state.queue.length) return state;
  const current = state.queue[state.index];
  const requeued = !ok && current.attempt < MAX_ATTEMPTS;
  const queue = requeued ? [...state.queue, { item: current.item, attempt: current.attempt + 1 }] : state.queue;
  return {
    ...state,
    queue,
    firstTry: state.firstTry + (ok && current.attempt === 1 ? 1 : 0),
    answered: true,
    requeued,
  };
}

export function advanceRound(state) {
  return { ...state, index: state.index + 1, answered: false, requeued: false };
}

const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function containsPhrase(text, phrase) {
  const clean = phrase.toLowerCase().replace(/[‘’]/g, "'").replace(/[,.]/g, '').trim();
  return new RegExp(`(^|[^a-z])${escapeRegExp(clean)}($|[^a-z])`).test(text);
}

export function analyzeFreeTalk(text, { connectors, starters, seconds = 0 }) {
  const clean = String(text).toLowerCase().replace(/[‘’]/g, "'").replace(/[,.]/g, ' ').replace(/\s+/g, ' ');
  const words = clean.match(/[a-z]+(?:'[a-z]+)?/g) || [];
  return {
    words: words.length,
    unique: new Set(words).size,
    wordsPerMinute: seconds >= 10 ? Math.round((words.length / seconds) * 60) : null,
    connectors: connectors.filter((c) => containsPhrase(clean, c)),
    startersUsed: starters.filter((s) => containsPhrase(clean, s)),
  };
}

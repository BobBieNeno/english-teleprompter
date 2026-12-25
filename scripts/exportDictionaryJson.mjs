import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = resolve(ROOT, 'shared');

const REQUIRED_EXPORTS = [
  'OXFORD_DICTIONARY',
  'NEWS_STORIES',
  'GRAMMAR_STRUCTURES',
  'VERB_THREE_FORMS',
  'CONNECTORS_GUIDE',
  'SUFFIX_PREFIX_CATEGORIES',
  'AFFIX_QUIZ_QUESTIONS',
  'lookupWord',
];

const LEVEL_ORDER = { A1: 0, 'A1-A2': 1, A2: 2, B1: 3, B2: 4, C1: 5 };

function fail(message) {
  console.error(`exportDictionaryJson: ${message}`);
  process.exit(1);
}

function countBy(items, pick) {
  return items.reduce((acc, item) => {
    const key = pick(item) || 'unknown';
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});
}

function stripFunctions(value) {
  return JSON.parse(JSON.stringify(value));
}

async function main() {
  const data = await import(pathToFileURL(resolve(ROOT, 'src/data/oxfordNewsData.js')).href);
  const missing = REQUIRED_EXPORTS.filter((name) => !(name in data));
  if (missing.length) fail(`missing exports: ${missing.join(', ')}`);

  const { ROOT_HUBS } = await import(pathToFileURL(resolve(ROOT, 'src/utils/rootBrainGraph.js')).href);
  if (!Array.isArray(ROOT_HUBS)) fail('ROOT_HUBS is not an array');

  const entries = Object.entries(data.OXFORD_DICTIONARY);
  const badEntries = entries.filter(([, e]) => !e || typeof e.word !== 'string' || typeof e.meaning !== 'string');
  if (badEntries.length) fail(`dictionary entries missing word/meaning: ${badEntries.slice(0, 10).map(([k]) => k).join(', ')}`);

  const words = Object.fromEntries(entries.map(([key, entry]) => [key.toLowerCase(), stripFunctions(entry)]));

  const stories = [...data.NEWS_STORIES].sort(
    (a, b) => (LEVEL_ORDER[a.level] ?? 9) - (LEVEL_ORDER[b.level] ?? 9)
  );
  const storyIds = stories.map((s) => s.id);
  const duplicateIds = storyIds.filter((id, i) => storyIds.indexOf(id) !== i);
  if (duplicateIds.length) fail(`duplicate story ids: ${duplicateIds.join(', ')}`);

  const dictionaryJson = {
    schemaVersion: 1,
    counts: {
      words: entries.length,
      byLevel: countBy(Object.values(words), (w) => w.level),
      rootHubs: ROOT_HUBS.length,
    },
    words,
    rootHubs: stripFunctions(ROOT_HUBS),
  };

  const newsJson = {
    schemaVersion: 1,
    storyOrder: 'sorted by CEFR level (A1 -> C1); deep-link ?story=<n> is 1-based on this order, ?story=<id> also works',
    counts: {
      stories: stories.length,
      sentences: stories.reduce((n, s) => n + (s.sentences?.length || 0), 0),
      connectors: data.CONNECTORS_GUIDE.length,
    },
    stories: stripFunctions(stories),
    grammarStructures: stripFunctions(data.GRAMMAR_STRUCTURES),
    verbThreeForms: stripFunctions(data.VERB_THREE_FORMS),
    connectors: stripFunctions(data.CONNECTORS_GUIDE),
    suffixPrefixCategories: stripFunctions(data.SUFFIX_PREFIX_CATEGORIES),
    affixQuizQuestions: stripFunctions(data.AFFIX_QUIZ_QUESTIONS),
  };

  await mkdir(OUT_DIR, { recursive: true });
  await writeFile(resolve(OUT_DIR, 'oxford_dictionary.json'), `${JSON.stringify(dictionaryJson, null, 2)}\n`, 'utf8');
  await writeFile(resolve(OUT_DIR, 'news_stories.json'), `${JSON.stringify(newsJson, null, 2)}\n`, 'utf8');

  console.log(
    `exported ${dictionaryJson.counts.words} words, ${dictionaryJson.counts.rootHubs} root hubs, ` +
      `${newsJson.counts.stories} stories, ${newsJson.counts.connectors} connectors -> shared/`
  );
}

main().catch((err) => fail(err?.stack || String(err)));

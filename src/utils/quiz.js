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

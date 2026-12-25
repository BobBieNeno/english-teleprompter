// Web Speech API (speech synthesis) helpers shared by every component.

const hasSynth = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

export const canSpeak = hasSynth;

export function speakText(text, rate = 0.9) {
  if (!hasSynth() || !text) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'en-US';
  utter.rate = rate;
  window.speechSynthesis.speak(utter);
}

/** Spell a word letter by letter, then pronounce it again. */
export function speakSpelling(wordObj) {
  if (!hasSynth() || !wordObj?.word) return;
  window.speechSynthesis.cancel();
  const letters = wordObj.word.split('').join(', ');
  const utter = new SpeechSynthesisUtterance(
    `${wordObj.word}. Spelled: ${letters}. ${wordObj.word}.`
  );
  utter.lang = 'en-US';
  utter.rate = 0.8;
  window.speechSynthesis.speak(utter);
}

/** Prefer real MP3 audio from the Free Dictionary API, fall back to speech synthesis. */
export function playWordAudio(wordObj) {
  if (!wordObj) return;
  if (wordObj.audioUrl) {
    new Audio(wordObj.audioUrl).play().catch(() => speakText(wordObj.word, 0.85));
  } else {
    speakText(wordObj.word, 0.85);
  }
}

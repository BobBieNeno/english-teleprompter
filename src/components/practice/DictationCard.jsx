import React, { useState } from 'react';
import { PASS_PERCENT, compareSentences } from '../../utils/practice.js';
import { canSpeak, speakText } from '../../utils/speech.js';
import { DiffLegend, DiffView, ModelSentence } from './SentenceResult.jsx';

export default function DictationCard({ item, onResult, onWordClick }) {
  const [text, setText] = useState('');
  const [plays, setPlays] = useState(0);
  const [result, setResult] = useState(null);
  const wordCount = item.en.split(/\s+/).length;

  const play = (rate) => {
    speakText(item.en, rate);
    setPlays((n) => n + 1);
  };

  const check = (e) => {
    e.preventDefault();
    if (result || !text.trim()) return;
    const comparison = compareSentences(item.en, text);
    const ok = comparison.percent >= PASS_PERCENT;
    setResult({ ...comparison, ok });
    onResult(ok);
  };

  if (!canSpeak()) {
    return (
      <div className="feedback is-err">
        เบราว์เซอร์นี้เล่นเสียงอ่านไม่ได้ ลองเปิดเว็บใน Chrome, Edge หรือ Safari แล้วใช้โหมดนี้อีกครั้ง
      </div>
    );
  }

  return (
    <>
      <div className="practice-prompt">
        <small>ฟังแล้วพิมพ์ให้ครบทุกคำ ({wordCount} คำ)</small>
        <div className="row-actions row-actions--center">
          <button type="button" className="btn btn--accent" onClick={() => play(0.95)}>
            🔊 ฟังปกติ
          </button>
          <button type="button" className="btn btn--ghost" onClick={() => play(0.6)}>
            🐢 ฟังช้า
          </button>
        </div>
        <small>{plays === 0 ? 'ยังไม่ได้ฟัง' : `ฟังไปแล้ว ${plays} ครั้ง`}</small>
      </div>

      {!result && (
        <form className="practice-form" onSubmit={check}>
          <input
            type="text"
            lang="en"
            value={text}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            aria-label="พิมพ์ประโยคที่ได้ยิน"
            placeholder="พิมพ์ประโยคที่ได้ยิน"
            onChange={(e) => setText(e.target.value)}
          />
          <button type="submit" className="btn btn--primary" disabled={!text.trim()}>
            ตรวจคำตอบ
          </button>
        </form>
      )}

      {result && (
        <div className="practice-result" aria-live="polite">
          <div className={`feedback ${result.ok ? 'is-ok' : 'is-err'}`}>
            <strong>
              {result.exact
                ? '✅ ถูกครบทุกคำ'
                : result.ok
                  ? `✅ ผ่าน ตรง ${result.percent}%`
                  : `💡 ตรง ${result.percent}% (ผ่านที่ ${PASS_PERCENT}%)`}
            </strong>
          </div>
          {!result.exact && (
            <>
              <DiffView parts={result.parts} />
              <DiffLegend />
            </>
          )}
          <ModelSentence sentence={item} onWordClick={onWordClick} />
        </div>
      )}
    </>
  );
}

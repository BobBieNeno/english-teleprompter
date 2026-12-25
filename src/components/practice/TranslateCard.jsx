import React, { useState } from 'react';
import { compareSentences } from '../../utils/practice.js';
import { useSpeechInput } from '../../hooks/useSpeechInput.js';
import { DiffLegend, DiffView, ModelSentence } from './SentenceResult.jsx';
import MicButton from './MicButton.jsx';

export default function TranslateCard({ item, answered, onResult, onWordClick }) {
  const [text, setText] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [result, setResult] = useState(null);
  const speech = useSpeechInput(text, setText);

  const compare = (e) => {
    e.preventDefault();
    if (result || !text.trim()) return;
    speech.stop();
    const comparison = compareSentences(item.en, text);
    setResult({ ...comparison, attempt: text.trim() });
    if (comparison.exact) onResult(true);
  };

  return (
    <>
      <div className="practice-prompt">
        <small>พูดหรือพิมพ์ประโยคนี้เป็นภาษาอังกฤษ</small>
        <p>🇹🇭 {item.th}</p>
        {showHint && item.formula && (
          <small>
            📐 {item.tense} — {item.formula}
          </small>
        )}
      </div>

      {!result && (
        <form className="practice-form practice-form--stack" onSubmit={compare}>
          <textarea
            rows={2}
            lang="en"
            value={text}
            readOnly={speech.listening}
            spellCheck={false}
            aria-label="ประโยคภาษาอังกฤษของคุณ"
            placeholder="พิมพ์ตรงนี้ หรือกดไมค์แล้วพูด"
            onChange={(e) => setText(e.target.value)}
          />
          <div className="row-actions">
            <button type="submit" className="btn btn--primary" disabled={!text.trim()}>
              เทียบกับต้นแบบ
            </button>
            <MicButton speech={speech} />
            {item.formula && (
              <button type="button" className="btn btn--ghost" onClick={() => setShowHint((v) => !v)}>
                {showHint ? 'ซ่อนสูตร' : '💡 ขอดูสูตรประโยค'}
              </button>
            )}
          </div>
        </form>
      )}

      {result && (
        <div className="practice-result" aria-live="polite">
          {result.exact ? (
            <div className="feedback is-ok">
              <strong>✅ ตรงกับต้นแบบทุกคำ</strong>
            </div>
          ) : (
            <>
              <div className="practice-attempt">
                <small>ที่คุณตอบ</small>
                <p lang="en">{result.attempt}</p>
              </div>
              <DiffView parts={result.parts} />
              <DiffLegend />
            </>
          )}
          <ModelSentence sentence={item} onWordClick={onWordClick} />
          {!answered && (
            <div className="practice-selfmark">
              <p>คำตอบที่ถูกมีได้หลายแบบ เทียบความหมายและไวยากรณ์แล้วให้คะแนนตัวเอง</p>
              <div className="row-actions">
                <button type="button" className="btn btn--success" onClick={() => onResult(true)}>
                  ✓ ความหมายตรงและถูกไวยากรณ์
                </button>
                <button type="button" className="btn btn--ghost" onClick={() => onResult(false)}>
                  ↺ ยังไม่ได้ ขอทวนอีกครั้ง
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}

import React, { useState } from 'react';
import { speakText } from '../../utils/speech.js';

export default function DrillCard({ item, onResult }) {
  const [picked, setPicked] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const reveal = picked !== null;

  const pick = (option) => {
    if (reveal) return;
    setPicked(option);
    onResult(option === item.answer);
  };

  return (
    <>
      <div className="practice-prompt">
        <small>{item.label} • เลือกคำตอบที่ถูกต้อง</small>
        <p lang="en">{reveal ? item.filled : item.question}</p>
        {item.questionTh && <small>🇹🇭 {item.questionTh}</small>}
      </div>
      <div className="option-grid">
        {item.options.map((option, idx) => {
          let status = '';
          if (reveal && option === item.answer) status = ' is-correct';
          else if (reveal && option === picked) status = ' is-wrong';
          return (
            <button
              key={option}
              type="button"
              className={`option${status}`}
              aria-disabled={reveal}
              onClick={() => pick(option)}
            >
              <span className="option__key">{String.fromCharCode(65 + idx)}</span>
              {option}
            </button>
          );
        })}
      </div>
      {!reveal && (
        <div className="row-actions">
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => setShowHint((v) => !v)}>
            {showHint ? 'ซ่อนคำใบ้' : '💡 ขอคำใบ้'}
          </button>
        </div>
      )}
      {!reveal && showHint && <div className="formula">{item.hint}</div>}
      {reveal && (
        <div className={`feedback ${picked === item.answer ? 'is-ok' : 'is-err'}`} aria-live="polite">
          <strong>{picked === item.answer ? '✅ ถูกต้อง!' : `💡 เฉลย: ${item.answer}`}</strong> — {item.explanation}{' '}
          <button type="button" className="ghost-btn" onClick={() => speakText(item.filled, 0.85)}>
            🔊 ฟังทั้งประโยค
          </button>
        </div>
      )}
    </>
  );
}

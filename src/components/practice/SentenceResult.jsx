import React from 'react';
import { speakText } from '../../utils/speech.js';

const STATUS_LABELS = { missing: 'ขาดคำนี้', extra: 'เกินมา' };

export function DiffView({ parts }) {
  return (
    <p className="practice-diff" lang="en">
      {parts.map((part, idx) => (
        <span key={idx} className={`practice-diff__word is-${part.status}`} title={STATUS_LABELS[part.status]}>
          {part.text}
        </span>
      ))}
    </p>
  );
}

export function DiffLegend() {
  return (
    <div className="practice-legend">
      <span className="practice-diff__word is-ok">ตรง</span>
      <span className="practice-diff__word is-missing">ขาดหรือสะกดผิด</span>
      <span className="practice-diff__word is-extra">เกินมา</span>
    </div>
  );
}

export function ModelSentence({ sentence, onWordClick }) {
  return (
    <div className="practice-model">
      <div className="practice-model__head">
        <small>ประโยคต้นแบบ (คลิกคำเพื่อดูคำแปล)</small>
        <button type="button" className="ghost-btn" onClick={() => speakText(sentence.en, 0.85)}>
          🔊 ฟัง
        </button>
      </div>
      <p className="practice-model__en" lang="en">
        {sentence.en.split(/\s+/).map((word, idx) => (
          <button key={idx} type="button" className="practice-word" onClick={() => onWordClick(word, sentence)}>
            {word}
          </button>
        ))}
      </p>
      <p className="practice-model__th">🇹🇭 {sentence.th}</p>
      {sentence.formula && (
        <p className="practice-model__note">
          <span>
            📐 <strong>{sentence.tense}</strong> — {sentence.formula}
          </span>
          {sentence.note && <span>{sentence.note}</span>}
        </p>
      )}
    </div>
  );
}

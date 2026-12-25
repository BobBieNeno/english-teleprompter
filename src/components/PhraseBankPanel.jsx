import React, { useState } from 'react';
import { PHRASE_BANK, PHRASE_TYPES } from '../data/phraseBankData.js';
import { speakText } from '../utils/speech.js';

const TYPES = ['ALL', ...Object.keys(PHRASE_TYPES)];

export default function PhraseBankPanel({ onOpenDrill }) {
  const [type, setType] = useState('ALL');
  const phrases = type === 'ALL' ? PHRASE_BANK : PHRASE_BANK.filter((item) => item.type === type);

  return (
    <div className="stack">
      <div className="practice-levels">
        <p>วลีที่ต้องจำเป็นชุด แปลทีละคำแล้วความหมายจะเพี้ยน</p>
        <div className="practice-levels__chips" role="group" aria-label="เลือกประเภทวลี">
          {TYPES.map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={type === id}
              className={`toggle-chip${type === id ? ' is-on' : ''}`}
              onClick={() => setType(id)}
            >
              {id === 'ALL' ? `ทั้งหมด (${PHRASE_BANK.length})` : PHRASE_TYPES[id]}
            </button>
          ))}
          <button type="button" className="btn btn--accent btn--sm" onClick={() => onOpenDrill('B2')}>
            🎯 ทำแบบฝึกเติมวลี
          </button>
        </div>
      </div>
      <div className="card-grid">
        {phrases.map((item) => (
          <article key={item.id} className="panel-card">
            <div className="panel-card__top">
              <span className="chip chip--tense">{PHRASE_TYPES[item.type]}</span>
              <span className={`story-picker__badge lvl-${item.level.toLowerCase()}`}>{item.level}</span>
            </div>
            <h3 className="phrase-title" lang="en">
              {item.phrase}{' '}
              <button
                type="button"
                className="ghost-btn"
                aria-label={`ฟัง ${item.phrase}`}
                onClick={() => speakText(`${item.phrase}. ${item.example}`, 0.85)}
              >
                🔊
              </button>
            </h3>
            <p className="panel-card__text">{item.meaning}</p>
            <div className="example">
              <div className="example__en">{item.example}</div>
              <div className="example__th">🇹🇭 {item.exampleTh}</div>
            </div>
            <p className="panel-card__keywords">💡 {item.note}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

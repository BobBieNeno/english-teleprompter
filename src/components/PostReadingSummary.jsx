import React, { memo } from 'react';
import { speakText } from '../utils/speech.js';

function PostReadingSummary({ story, onWordClick }) {
  return (
    <section className="page">
      <header className="page-hero">
        <span className="chip chip--level">{story.level}</span>
        <span className="page-hero__cat">{story.category}</span>
        <h2>📖 เฉลยคำแปลไทยหลังอ่านเสร็จ</h2>
        <h3>{story.titleEn}</h3>
        <p>{story.summaryTh}</p>
      </header>

      <ol className="summary-list">
        {story.sentences.map((s, idx) => (
          <li key={s.id} className="summary-item">
            <span className="summary-item__num">{idx + 1}</span>
            <div className="summary-item__body">
              <div className="summary-item__en">
                <span>{s.en}</span>
                <button type="button" className="ghost-btn" onClick={() => speakText(s.en, 0.9)}>
                  🔊 ฟังเสียง
                </button>
              </div>
              <div className="summary-item__ph">🎙️ {s.phonetic}</div>
              <div className="summary-item__th">🇹🇭 {s.th}</div>
              {s.structure && (
                <div className="structure-box">
                  <strong>🧩 {s.structure.tense}:</strong> <code>{s.structure.formula}</code> — {s.structure.note}
                </div>
              )}
              {s.wordPairs && (
                <div className="pair-row">
                  {s.wordPairs.map((wp, i) => (
                    <button
                      key={i}
                      type="button"
                      className="pair-chip"
                      onClick={() => onWordClick(wp.en, s)}
                    >
                      <span className="pair-chip__en">{wp.en}</span>
                      <span className="pair-chip__ph">{wp.phonetic}</span>
                      <span className="pair-chip__th">{wp.th}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default memo(PostReadingSummary);

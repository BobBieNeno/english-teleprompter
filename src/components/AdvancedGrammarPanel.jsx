import React, { useState } from 'react';
import { ADVANCED_GRAMMAR } from '../data/advancedGrammarData.js';
import { speakText } from '../utils/speech.js';

const LEVELS = ['ALL', 'B2', 'C1'];

export default function AdvancedGrammarPanel({ onOpenDrill }) {
  const [level, setLevel] = useState('ALL');
  const topics = level === 'ALL' ? ADVANCED_GRAMMAR : ADVANCED_GRAMMAR.filter((topic) => topic.level === level);

  return (
    <div className="stack">
      <div className="practice-levels">
        <p>ไวยากรณ์ที่พบในข่าวและงานเขียนระดับ B2–C1 พร้อมจุดที่คนไทยพลาดบ่อย</p>
        <div className="practice-levels__chips" role="group" aria-label="เลือกระดับไวยากรณ์">
          {LEVELS.map((lvl) => (
            <button
              key={lvl}
              type="button"
              aria-pressed={level === lvl}
              className={`toggle-chip${level === lvl ? ' is-on' : ''}`}
              onClick={() => setLevel(lvl)}
            >
              {lvl === 'ALL' ? `ทั้งหมด (${ADVANCED_GRAMMAR.length})` : lvl}
            </button>
          ))}
        </div>
      </div>
      <div className="card-grid">
        {topics.map((topic) => (
          <article key={topic.id} className="panel-card">
            <div className="panel-card__top">
              <span className={`story-picker__badge lvl-${topic.level.toLowerCase()}`}>{topic.level}</span>
              <button type="button" className="ghost-btn" onClick={() => onOpenDrill(topic.level)}>
                🎯 ทำแบบฝึก {topic.level}
              </button>
            </div>
            <h3 className="panel-card__title">
              {topic.nameEn}
              <small className="advanced-topic__th">{topic.nameTh}</small>
            </h3>
            <div className="formula">📐 {topic.formula}</div>
            <p className="panel-card__text">
              <strong>ใช้เมื่อไหร่:</strong> {topic.whenToUse}
            </p>
            {topic.examples.map((example) => (
              <div key={example.en} className="example">
                <div className="example__en">
                  {example.en}{' '}
                  <button
                    type="button"
                    className="ghost-btn"
                    aria-label={`ฟัง ${example.en}`}
                    onClick={() => speakText(example.en, 0.85)}
                  >
                    🔊
                  </button>
                </div>
                <div className="example__th">🇹🇭 {example.th}</div>
              </div>
            ))}
            <div className="mistake">
              <strong>จุดที่พลาดบ่อย</strong>
              <p className="mistake__wrong">
                <span>ผิด</span> <s>{topic.mistake.wrong}</s>
              </p>
              <p className="mistake__right">
                <span>ถูก</span> {topic.mistake.right}
              </p>
              <p>{topic.mistake.why}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

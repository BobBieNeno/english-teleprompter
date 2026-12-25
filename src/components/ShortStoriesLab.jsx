import React, { memo, useMemo, useState } from 'react';
import { CHUNK_ROLES, SHORT_STORIES } from '../data/shortStoriesData.js';
import { speakText } from '../utils/speech.js';

const LEVEL_FILTERS = ['ALL', 'A1', 'A2', 'B1', 'B2', 'C1'];

const STEP_LABELS = [
  { num: 1, title: '1. แกนหลัก (S + V)' },
  { num: 2, title: '2. Tense & สูตร' },
  { num: 3, title: '3. ส่วนขยาย & คำเชื่อม' },
  { num: 4, title: '4. แปลไทยรวม' },
];

function ShortStoriesLab({ onWordClick, initialStoryId = null }) {
  const [levelFilter, setLevelFilter] = useState('ALL');
  const [storyId, setStoryId] = useState(initialStoryId || SHORT_STORIES[0].id);
  const [sentenceIdx, setSentenceIdx] = useState(0);
  const [step, setStep] = useState(1); // 1..4

  React.useEffect(() => {
    if (initialStoryId && SHORT_STORIES.some((s) => s.id === initialStoryId)) {
      setLevelFilter('ALL');
      setStoryId(initialStoryId);
      setSentenceIdx(0);
      setStep(1);
    }
  }, [initialStoryId]);

  const filteredStories = useMemo(
    () => (levelFilter === 'ALL' ? SHORT_STORIES : SHORT_STORIES.filter((s) => s.level === levelFilter)),
    [levelFilter]
  );

  const story = useMemo(
    () => SHORT_STORIES.find((s) => s.id === storyId) || filteredStories[0] || SHORT_STORIES[0],
    [storyId, filteredStories]
  );

  const sentence = story.sentences[sentenceIdx] || story.sentences[0];
  const totalSentences = story.sentences.length;

  const selectStory = (id) => {
    setStoryId(id);
    setSentenceIdx(0);
    setStep(1);
  };

  const selectSentence = (idx) => {
    setSentenceIdx(idx);
    setStep(1);
  };

  const handleNextStepOrSentence = () => {
    if (step < 4) {
      setStep((s) => s + 1);
    } else if (sentenceIdx + 1 < totalSentences) {
      setSentenceIdx((i) => i + 1);
      setStep(1);
    } else {
      setStep(1);
    }
  };

  const speakFullStory = () => {
    const fullText = story.sentences.map((s) => s.en).join(' ');
    speakText(fullText, 0.9);
  };

  return (
    <section className="panel panel--scroll stories-page">
      <header className="stories-hero">
        <div>
          <span className="plan-pill">📚 Micro-Context Stories • A1 → C1</span>
          <h2>เรื่องสั้นบริบทเล็กๆ & วิเคราะห์โครงสร้างทีละลำดับ</h2>
          <p className="stories-hero__sub">
            เลือกเรื่องสั้นด้านล่าง แล้วกดเปิดดูการแยกโครงสร้างทีละขั้น <strong>1 → 2 → 3 → 4</strong> (คลิกคำใดก็ได้เพื่อดูคำแปล/IPA และบันทึกลงคลังคำ)
          </p>
        </div>
        <div className="stories-filters" role="tablist" aria-label="กรองตามระดับ CEFR">
          {LEVEL_FILTERS.map((lvl) => {
            const count = lvl === 'ALL' ? SHORT_STORIES.length : SHORT_STORIES.filter((s) => s.level === lvl).length;
            return (
              <button
                key={lvl}
                type="button"
                role="tab"
                aria-selected={levelFilter === lvl}
                className={levelFilter === lvl ? 'is-active' : ''}
                onClick={() => {
                  setLevelFilter(lvl);
                  const nextList = lvl === 'ALL' ? SHORT_STORIES : SHORT_STORIES.filter((s) => s.level === lvl);
                  if (nextList.length > 0 && !nextList.some((s) => s.id === storyId)) {
                    selectStory(nextList[0].id);
                  }
                }}
              >
                {lvl === 'ALL' ? `ทั้งหมด (${count})` : `${lvl} (${count})`}
              </button>
            );
          })}
        </div>
      </header>

      {/* Story Picker Strip */}
      <div className="stories-grid">
        {filteredStories.map((s) => {
          const isSelected = s.id === story.id;
          return (
            <button
              key={s.id}
              type="button"
              className={`story-card${isSelected ? ' is-selected' : ''}`}
              onClick={() => selectStory(s.id)}
            >
              <div className="story-card__top">
                <span className={`story-picker__badge lvl-${s.level.toLowerCase()}`}>{s.level}</span>
                <span className="story-card__cat">{s.category}</span>
              </div>
              <strong>{s.titleEn}</strong>
              <small>{s.titleTh}</small>
            </button>
          );
        })}
      </div>

      {/* Full Micro-Context Story Box */}
      <article className="story-context-box">
        <div className="story-context-box__head">
          <div>
            <h3>
              <span className={`story-picker__badge lvl-${story.level.toLowerCase()}`}>{story.level}</span>{' '}
              {story.titleEn} <span className="story-context-box__th">— {story.titleTh}</span>
            </h3>
            <p>{story.contextTh}</p>
          </div>
          <button type="button" className="btn btn--ghost btn--sm" onClick={speakFullStory}>
            🔊 ฟังทั้งเรื่อง
          </button>
        </div>

        <div className="story-sentence-pills">
          {story.sentences.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              className={`story-sentence-pill${idx === sentenceIdx ? ' is-active' : ''}`}
              onClick={() => selectSentence(idx)}
            >
              <span className="story-sentence-pill__num">{idx + 1}</span>
              <span>{s.en}</span>
            </button>
          ))}
        </div>
      </article>

      {/* Interactive Step-by-Step Sentence Structure Analyzer */}
      <article className="analyzer-card">
        <div className="analyzer-card__head">
          <div className="analyzer-card__meta">
            <span className="plan-badge plan-badge--day">
              ประโยคที่ {sentenceIdx + 1} / {totalSentences}
            </span>
            <button
              type="button"
              className="ghost-btn"
              onClick={() => speakText(sentence.en, 0.8)}
              aria-label="ฟังประโยคนี้แบบช้า"
            >
              🔊 ฟังช้า (0.8x)
            </button>
            <button
              type="button"
              className="ghost-btn"
              onClick={() => speakText(sentence.en, 1.0)}
              aria-label="ฟังประโยคนี้แบบปกติ"
            >
              🗣️ ฟังปกติ
            </button>
          </div>

          <div className="analyzer-card__quick">
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={() => setStep(step === 4 ? 1 : 4)}
            >
              {step === 4 ? '↺ ซ่อนเริ่มขั้น 1' : '👁️ เปิดดูครบ 4 ขั้น'}
            </button>
          </div>
        </div>

        {/* Role Legend */}
        <div className="chunk-legend" aria-label="คำอธิบายสีโครงสร้างประโยค">
          {Object.entries(CHUNK_ROLES).map(([key, meta]) => (
            <span key={key} className="chunk-legend__item">
              <i style={{ background: meta.color }} />
              {meta.label}
            </span>
          ))}
        </div>

        {/* Color-Coded Sentence Display */}
        <div className="chunk-stage">
          {sentence.chunks.map((chunk, cIdx) => {
            const isCore = chunk.role === 'S' || chunk.role === 'V';
            const isHighlighted = step >= 3 || (step >= 1 && isCore);
            const roleMeta = CHUNK_ROLES[chunk.role] || CHUNK_ROLES.M;
            const words = chunk.text.split(/\s+/);
            return (
              <div
                key={cIdx}
                className={`chunk-block${isHighlighted ? ' is-lit' : ' is-muted'}`}
                style={{ '--chunk-color': roleMeta.color }}
              >
                <span className="chunk-block__role">{isHighlighted ? chunk.role : '•'}</span>
                <div className="chunk-block__words">
                  {words.map((w, wIdx) => (
                    <button
                      key={wIdx}
                      type="button"
                      className="chunk-word"
                      onClick={() => onWordClick(w, sentence)}
                      title="คลิกดูคำแปล / IPA / บันทึกลงคลังคำ"
                    >
                      {w}
                    </button>
                  ))}
                </div>
                {step >= 3 && <small className="chunk-block__note">{chunk.note}</small>}
              </div>
            );
          })}
        </div>

        {/* 4-Step Progressive Stepper Tabs */}
        <div className="analyzer-steps" role="tablist" aria-label="ลำดับการวิเคราะห์ประโยค">
          {STEP_LABELS.map((st) => (
            <button
              key={st.num}
              type="button"
              role="tab"
              aria-selected={step === st.num}
              className={`analyzer-step-tab${step >= st.num ? ' is-unlocked' : ''}${step === st.num ? ' is-current' : ''}`}
              onClick={() => setStep(st.num)}
            >
              {st.title}
            </button>
          ))}
        </div>

        {/* Progressive Explanation Cards (1 -> 2 -> 3 -> 4) */}
        <div className="analyzer-panels">
          <div className="analyzer-panel is-step-1">
            <strong>ขั้นที่ 1 • แกนหลัก (ประธาน + กริยา):</strong>
            <p>{sentence.steps.core}</p>
          </div>

          {step >= 2 && (
            <div className="analyzer-panel is-step-2">
              <strong>
                ขั้นที่ 2 • Tense & สูตร: <span className="analyzer-tense">{sentence.tense}</span>
              </strong>
              <p>
                สูตร: <code>{sentence.formula}</code> — {sentence.steps.tenseNote}
              </p>
            </div>
          )}

          {step >= 3 && (
            <div className="analyzer-panel is-step-3">
              <strong>ขั้นที่ 3 • ส่วนขยาย & คำเชื่อม (O / M / C):</strong>
              <p>{sentence.steps.modifiers}</p>
            </div>
          )}

          {step >= 4 && (
            <div className="analyzer-panel is-step-4">
              <strong>ขั้นที่ 4 • คำแปลไทยธรรมชาติ:</strong>
              <p className="analyzer-thai">🇹🇭 {sentence.th}</p>
            </div>
          )}
        </div>

        {/* Bottom Navigation */}
        <div className="analyzer-footer">
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            disabled={sentenceIdx === 0}
            onClick={() => selectSentence(sentenceIdx - 1)}
          >
            ← ประโยคก่อนหน้า
          </button>

          <button type="button" className="btn btn--primary" onClick={handleNextStepOrSentence}>
            {step < 4
              ? `เปิดขั้นที่ ${step + 1}/4 →`
              : sentenceIdx + 1 < totalSentences
                ? `ไปประโยคที่ ${sentenceIdx + 2}/${totalSentences} →`
                : '🎉 จบเรื่องนี้แล้ว • ทวนใหม่'}
          </button>
        </div>
      </article>
    </section>
  );
}

export default memo(ShortStoriesLab);

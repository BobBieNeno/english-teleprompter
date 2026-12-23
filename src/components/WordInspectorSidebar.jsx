import React, { memo, useState } from 'react';
import { playWordAudio, speakSpelling, speakText } from '../utils/speech.js';

function WordInspectorSidebar({
  inspectedWord,
  apiLoading,
  savedWords,
  dailyGoal,
  dueCount,
  onSearch,
  onToggleSave,
  onSelectSaved,
  onOpenReview,
  onGoRead,
}) {
  const [query, setQuery] = useState('');
  const isSaved = inspectedWord ? savedWords.some((w) => w.word === inspectedWord.word) : false;
  const goalPct = Math.min(100, Math.round((savedWords.length / dailyGoal) * 100));

  return (
    <aside className="inspector">
      <div className="inspector__head">
        <h3>🔍 เจาะลึกคำศัพท์</h3>
        <p>Oxford 3000 + Free Dictionary API (ฟรี ไม่ต้องใช้ API Key)</p>
        <form
          className="search-box"
          onSubmit={(e) => {
            e.preventDefault();
            if (query.trim()) onSearch(query.trim());
          }}
        >
          <input
            type="text"
            placeholder="ค้นหาคำศัพท์ภาษาอังกฤษ..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" className="btn btn--primary btn--sm">
            ค้นหา
          </button>
        </form>
      </div>

      {inspectedWord ? (
        <div className="word-card">
          <div className="word-card__top">
            <div>
              <span className="chip chip--level">Oxford {inspectedWord.level}</span>
              {apiLoading ? (
                <span className="chip chip--ghost">⏳ กำลังดึง API...</span>
              ) : inspectedWord.fromLiveApi ? (
                <span className="chip chip--ok">🌐 Live API</span>
              ) : null}
              <h2 className="word-card__title">{inspectedWord.word}</h2>
            </div>
            <button
              type="button"
              className="round-btn"
              onClick={() => playWordAudio(inspectedWord)}
              aria-label="ฟังเสียงจริง"
              title="ฟังเสียงจริง"
            >
              🔊
            </button>
          </div>

          <div className="info-grid">
            <div className="info-tile">
              <span className="info-tile__label">🔤 สะกดยังไง</span>
              <strong className="info-tile__val info-tile__val--spell">{inspectedWord.spelling}</strong>
              <button type="button" className="ghost-btn" onClick={() => speakSpelling(inspectedWord)}>
                🔊 ฟังสะกดทีละตัวอักษร
              </button>
            </div>

            <div className="info-tile">
              <span className="info-tile__label">🗣️ อ่านว่าอะไร</span>
              <strong className="info-tile__val info-tile__val--ph">{inspectedWord.phonetic}</strong>
              <span className="info-tile__sub">{inspectedWord.ipa}</span>
            </div>

            <div className="info-tile info-tile--wide">
              <span className="info-tile__label">🇹🇭 แปลว่าอะไร</span>
              <strong className="info-tile__val info-tile__val--th">{inspectedWord.meaning}</strong>
              <span className="info-tile__sub">ชนิดคำ: {inspectedWord.pos}</span>
              {inspectedWord.definitionEn && (
                <span className="info-tile__sub">EN: {inspectedWord.definitionEn}</span>
              )}
            </div>

            {inspectedWord.verbForms && (
              <div className="info-tile info-tile--wide">
                <span className="info-tile__label">🔄 กริยา 3 ช่อง</span>
                <div className="verb-forms">
                  <div>
                    <small>V.1 ปัจจุบัน</small>
                    <strong>{inspectedWord.verbForms.v1}</strong>
                  </div>
                  <div>
                    <small>V.2 อดีต</small>
                    <strong>{inspectedWord.verbForms.v2}</strong>
                  </div>
                  <div>
                    <small>V.3 สมบูรณ์</small>
                    <strong>{inspectedWord.verbForms.v3}</strong>
                  </div>
                  <div>
                    <small>V.ing กำลังทำ</small>
                    <strong>{inspectedWord.verbForms.ving}</strong>
                  </div>
                </div>
              </div>
            )}

            {inspectedWord.memoryTip && (
              <div className="info-tile info-tile--wide info-tile--tip">
                <span className="info-tile__label">💡 เทคนิคช่วยจำ & โครงสร้าง</span>
                <p>{inspectedWord.memoryTip}</p>
              </div>
            )}
          </div>

          <button
            type="button"
            className={`btn btn--block ${isSaved ? 'btn--saved' : 'btn--ghost'}`}
            onClick={() => onToggleSave(inspectedWord)}
          >
            {isSaved ? '★ บันทึกแล้ว • ทบทวนตามรอบ 1-3-7 วัน (คลิกเพื่อลบ)' : '☆ บันทึกเข้าคลังคำศัพท์ & รอบทบทวน'}
          </button>
        </div>
      ) : (
        <div className="inspector__empty">
          <div className="inspector__empty-icon">👆</div>
          <p>
            คลิกคำภาษาอังกฤษในสคริปต์ข่าว หรือพิมพ์ค้นหาด้านบน ระบบจะดึงข้อมูล{' '}
            <strong>Oxford + Free Dictionary API</strong> ทันที
          </p>
        </div>
      )}

      <div className="goal-box">
        <div className="goal-box__head">
          <h4>🎯 เป้าหมายท่องศัพท์</h4>
          <span>
            {Math.min(savedWords.length, dailyGoal)} / {dailyGoal} คำ
          </span>
        </div>
        <div className="meter">
          <div className="meter__fill" style={{ width: `${goalPct}%` }} />
        </div>
        {dueCount > 0 && (
          <button type="button" className="due-banner" onClick={onOpenReview}>
            🔁 ถึงรอบทบทวนวันนี้ <strong>{dueCount}</strong> คำ → ไปทบทวน
          </button>
        )}
        {savedWords.length === 0 ? (
          <div className="saved-empty">
            <span className="saved-empty__icon" aria-hidden="true">📚</span>
            <p className="muted">ยังไม่มีคำที่บันทึก แนะนำเก็บวันละ 5–7 คำจากข่าวเพื่อเข้าสู่รอบทบทวน 1-3-7 วัน</p>
            {onGoRead && (
              <button type="button" className="btn btn--ghost btn--sm btn--block" onClick={onGoRead}>
                📺 ไปอ่านข่าวเพื่อเก็บคำศัพท์
              </button>
            )}
          </div>
        ) : (
          <div className="saved-list">
            {savedWords.map((w) => (
              <button
                key={w.word}
                type="button"
                className="saved-chip"
                onClick={() => {
                  onSelectSaved(w);
                  speakText(w.word, 0.85);
                }}
              >
                <strong>{w.word}</strong>
                <span>{w.meaning}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}

export default memo(WordInspectorSidebar);

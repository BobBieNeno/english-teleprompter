import React, { memo, useMemo, useState } from 'react';
import WeeklyStatsChart from './WeeklyStatsChart.jsx';
import { SRS_INTERVALS } from '../hooks/useSRS.js';
import { daysBetween, lastNDays, todayKey } from '../utils/date.js';
import { speakSpelling, speakText } from '../utils/speech.js';

function nextLabel(entry, today) {
  if (!entry) return '—';
  if (entry.mastered) return 'จำได้แล้ว ✅';
  const diff = daysBetween(today, entry.nextReviewDate);
  if (diff <= 0) return 'ถึงรอบวันนี้';
  if (diff === 1) return 'พรุ่งนี้';
  return `อีก ${diff} วัน`;
}

function ReviewDashboard({ savedWords, srs, dueWords, stats, onReview, onRecord, onGoRead }) {
  const [revealed, setRevealed] = useState(false);
  const today = todayKey();
  const current = dueWords[0];
  const currentEntry = current ? srs[current.word] : null;

  const masteredCount = useMemo(
    () => savedWords.filter((w) => srs[w.word]?.mastered).length,
    [savedWords, srs]
  );
  const weekSentences = useMemo(
    () => lastNDays(7).reduce((acc, k) => acc + (stats[k]?.sentencesRead || 0), 0),
    [stats]
  );

  const weekPractice = useMemo(
    () => lastNDays(7).reduce((acc, k) => acc + (stats[k]?.practiceDone || 0), 0),
    [stats]
  );

  const answer = (remembered) => {
    if (!current) return;
    onReview(current.word, remembered);
    onRecord(remembered ? 'reviewRemembered' : 'reviewForgot', 1);
    setRevealed(false);
  };

  const nextIntervalIfRemembered = currentEntry
    ? currentEntry.stage + 1 >= SRS_INTERVALS.length
      ? 'จำได้ถาวร'
      : `ทวนอีกครั้งใน ${SRS_INTERVALS[currentEntry.stage + 1]} วัน`
    : '';

  const sortedWords = useMemo(
    () =>
      [...savedWords].sort((a, b) => {
        const ea = srs[a.word];
        const eb = srs[b.word];
        if (ea?.mastered !== eb?.mastered) return ea?.mastered ? 1 : -1;
        return (ea?.nextReviewDate || '').localeCompare(eb?.nextReviewDate || '');
      }),
    [savedWords, srs]
  );

  return (
    <section className="page">
      <header className="page-hero">
        <span className="page-hero__cat">Spaced Repetition • 1 → 3 → 7 วัน</span>
        <h2>🔁 ทบทวนคำศัพท์ตามรอบ & สถิติรายสัปดาห์</h2>
        <p>
          คำที่บันทึกจะถูกนัดทบทวนอัตโนมัติ: หลังบันทึก 1 วัน → 3 วัน → 7 วัน ถ้าจำไม่ได้จะกลับไปเริ่มรอบ 1 วันใหม่
        </p>
      </header>

      <div className="stat-tiles">
        <div className="stat-tile stat-tile--due">
          <small>ถึงรอบทบทวนวันนี้</small>
          <strong>{dueWords.length}</strong>
          <span>คำ</span>
        </div>
        <div className="stat-tile">
          <small>คำในคลังของฉัน</small>
          <strong>{savedWords.length}</strong>
          <span>คำ</span>
        </div>
        <div className="stat-tile stat-tile--ok">
          <small>จำได้ถาวร (ครบ 3 รอบ)</small>
          <strong>{masteredCount}</strong>
          <span>คำ</span>
        </div>
        <div className="stat-tile stat-tile--read">
          <small>ประโยคที่อ่าน 7 วันล่าสุด</small>
          <strong>{weekSentences}</strong>
          <span>ประโยค</span>
        </div>
        <div className="stat-tile">
          <small>ข้อที่ฝึกแต่ง ฟัง และพูด 7 วันล่าสุด</small>
          <strong>{weekPractice}</strong>
          <span>ข้อ</span>
        </div>
      </div>

      <div className="review-layout">
        <article className="panel-card review-card">
          <h3 className="panel-card__title">🧠 รอบทบทวนวันนี้</h3>
          {current ? (
            <>
              <div className="review-card__progress">
                เหลือ {dueWords.length} คำ • รอบที่ {Math.min(currentEntry?.stage + 1 || 1, SRS_INTERVALS.length)} /{' '}
                {SRS_INTERVALS.length}
              </div>
              <div className="prompt-word">
                <div className="prompt-word__en">{current.word}</div>
                <div className="prompt-word__meta">
                  สะกด <strong>{current.spelling}</strong> • {current.ipa}
                </div>
                <div className="row-actions row-actions--center">
                  <button type="button" className="ghost-btn" onClick={() => speakText(current.word, 0.85)}>
                    🔊 ฟังเสียง
                  </button>
                  <button type="button" className="ghost-btn" onClick={() => speakSpelling(current)}>
                    🔤 ฟังสะกด
                  </button>
                </div>
              </div>

              {revealed ? (
                <>
                  <div className="review-answer">
                    <strong>{current.meaning}</strong>
                    <span>อ่านว่า: {current.phonetic}</span>
                    {current.memoryTip && <p>💡 {current.memoryTip}</p>}
                  </div>
                  <div className="review-actions">
                    <button type="button" className="btn btn--danger" onClick={() => answer(false)}>
                      😕 ยังจำไม่ได้ • ทวนใหม่พรุ่งนี้
                    </button>
                    <button type="button" className="btn btn--success" onClick={() => answer(true)}>
                      😊 จำได้ • {nextIntervalIfRemembered}
                    </button>
                  </div>
                </>
              ) : (
                <button type="button" className="btn btn--primary btn--block" onClick={() => setRevealed(true)}>
                  อ่านออกเสียงเองก่อน แล้วกดดูคำแปลไทย
                </button>
              )}
            </>
          ) : (
            <div className="empty-state">
              <div className="empty-state__icon">{savedWords.length === 0 ? '📚' : '🎉'}</div>
              <p>
                {savedWords.length === 0
                  ? 'ยังไม่มีคำในคลัง คลิกคำศัพท์ในสคริปต์ข่าวแล้วกด “บันทึก” เพื่อเริ่มระบบทบทวน 1-3-7 วัน'
                  : 'ทบทวนครบแล้วสำหรับวันนี้! กลับมาตามรอบที่นัดไว้'}
              </p>
              <button
                type="button"
                className={savedWords.length === 0 ? 'btn btn--primary' : 'btn btn--ghost'}
                onClick={onGoRead}
              >
                {savedWords.length === 0 ? '📺 ไปอ่านข่าวเพื่อเก็บคำศัพท์' : '📺 ไปอ่านข่าวต่อ'}
              </button>
            </div>
          )}
        </article>

        <article className="panel-card">
          <h3 className="panel-card__title">📊 สถิติการอ่าน & การจำคำศัพท์ 7 วันล่าสุด</h3>
          <WeeklyStatsChart stats={stats} />
        </article>
      </div>

      {sortedWords.length > 0 && (
        <article className="panel-card">
          <h3 className="panel-card__title">📅 ตารางนัดทบทวน</h3>
          <div className="schedule-list">
            {sortedWords.map((w) => {
              const e = srs[w.word];
              const stage = e ? Math.min(e.stage, SRS_INTERVALS.length) : 0;
              return (
                <div key={w.word} className={`schedule-row${e?.mastered ? ' is-mastered' : ''}`}>
                  <div className="schedule-row__word">
                    <strong>{w.word}</strong>
                    <span>{w.meaning}</span>
                  </div>
                  <div className="stage-dots" title="รอบทบทวน 1 → 3 → 7 วัน">
                    {SRS_INTERVALS.map((d, i) => (
                      <span key={d} className={`stage-dot${i < stage ? ' is-done' : ''}`}>
                        {d}ว
                      </span>
                    ))}
                  </div>
                  <span className="schedule-row__next">{nextLabel(e, today)}</span>
                </div>
              );
            })}
          </div>
        </article>
      )}
    </section>
  );
}

export default memo(ReviewDashboard);

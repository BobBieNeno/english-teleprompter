import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { DICTIONARY_SIZE_LABEL, OXFORD_DICTIONARY } from '../data/oxfordNewsData.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { speakSpelling, speakText } from '../utils/speech.js';

export const STORAGE_KEY_VOCAB_MASTERED = 'oxford_teleprompter_vocab_mastered_v1';

const CEFR_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const LEVELS = [...CEFR_LEVELS, 'SAVED'];
const PACK_SIZES = [10, 20, 30];

function shuffle(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function VocabTrainer({
  savedWords,
  onToggleSave,
  onRecord,
  mastered: externalMastered,
  setMastered: setExternalMastered,
  onMasterWord,
}) {
  const [internalMastered, setInternalMastered] = useLocalStorage(STORAGE_KEY_VOCAB_MASTERED, {});
  const mastered = externalMastered !== undefined ? externalMastered : internalMastered;
  const setMastered = setExternalMastered || setInternalMastered;
  const [level, setLevel] = useState('A1');
  const [packSize, setPackSize] = useState(10);
  const [viewMode, setViewMode] = useState('flashcard'); // 'flashcard' | 'list'
  const [seed, setSeed] = useState(0);

  const [queue, setQueue] = useState([]);
  const [doneInSession, setDoneInSession] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const autoTimerRef = useRef(null);

  const allWords = useMemo(() => Object.values(OXFORD_DICTIONARY), []);
  const savedSet = useMemo(() => new Set((savedWords || []).map((w) => w.word)), [savedWords]);

  const levelStats = useMemo(() => {
    const counts = Object.fromEntries(CEFR_LEVELS.map((lvl) => [lvl, { total: 0, done: 0 }]));
    for (const w of allWords) {
      if (counts[w.level]) {
        counts[w.level].total += 1;
        if (mastered[w.word]) counts[w.level].done += 1;
      }
    }
    return counts;
  }, [allWords, mastered]);

  const pool = useMemo(() => {
    if (level === 'SAVED') return savedWords || [];
    return allWords.filter((w) => w.level === level);
  }, [allWords, level, savedWords]);

  // Build a fresh study pack prioritizing unmastered words first
  const buildPack = useCallback(() => {
    const unmastered = shuffle(pool.filter((w) => !mastered[w.word]));
    const alreadyMastered = shuffle(pool.filter((w) => mastered[w.word]));
    const picked = [...unmastered, ...alreadyMastered].slice(0, packSize);
    setQueue(picked);
    setDoneInSession(0);
    setRevealed(false);
    setAutoPlay(false);
  }, [pool, mastered, packSize]);

  useEffect(() => {
    buildPack();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [level, packSize, seed]);

  const current = queue[0] || null;
  const totalInPack = doneInSession + queue.length;

  const markForgot = useCallback(() => {
    if (!current) return;
    onRecord?.('reviewForgot', 1);
    setRevealed(false);
    // Push current word to the back of the queue for immediate re-drilling
    setQueue((prev) => (prev.length <= 1 ? prev : [...prev.slice(1), prev[0]]));
  }, [current, onRecord]);

  const markRemembered = useCallback(() => {
    if (!current) return;
    onRecord?.('reviewRemembered', 1);
    const wasNew = !mastered[current.word];
    setMastered((prev) => (prev[current.word] ? prev : { ...prev, [current.word]: true }));
    if (wasNew) onMasterWord?.(current);
    setDoneInSession((n) => n + 1);
    setRevealed(false);
    setQueue((prev) => prev.slice(1));
  }, [current, mastered, onRecord, onMasterWord, setMastered]);

  // Keyboard shortcuts: Space = flip, 1 = forgot, 2 = remembered
  useEffect(() => {
    if (viewMode !== 'flashcard' || !current) return undefined;
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.code === 'Space') {
        e.preventDefault();
        setRevealed((r) => !r);
      } else if (e.key === '1' && revealed) {
        markForgot();
      } else if (e.key === '2' && revealed) {
        markRemembered();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [viewMode, current, revealed, markForgot, markRemembered]);

  // Auto-Play Hands-Free Audio Loop
  useEffect(() => {
    if (autoTimerRef.current) {
      clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }
    if (!autoPlay || !current || viewMode !== 'flashcard') return undefined;

    if (!revealed) {
      speakText(current.word, 0.85);
      autoTimerRef.current = setTimeout(() => {
        setRevealed(true);
      }, 2200);
    } else {
      if (current.example) speakText(current.example, 0.9);
      autoTimerRef.current = setTimeout(() => {
        setRevealed(false);
        setQueue((prev) => (prev.length <= 1 ? prev : [...prev.slice(1), prev[0]]));
      }, 3600);
    }

    return () => {
      if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
    };
  }, [autoPlay, current, revealed, viewMode]);

  const isSaved = current ? savedSet.has(current.word) : false;

  return (
    <section className="panel panel--scroll vocab-page">
      <header className="vocab-hero">
        <div>
          <span className="plan-pill">🃏 Oxford 3000 Vocabulary Trainer • {DICTIONARY_SIZE_LABEL} คำ</span>
          <h2>ห้องท่องศัพท์ Oxford (A1 → C1)</h2>
          <p className="vocab-hero__sub">
            เลือกเลเวลแล้วท่องทีละชุด 10–30 คำ — คำที่กด <strong>ยังจำไม่ได้</strong> จะวนกลับมาท้ายชุดจนกว่าจะจำได้ครบ พร้อมโหมดฟังเสียงอัตโนมัติ
          </p>
        </div>
        <div className="vocab-mode-switch">
          <button
            type="button"
            className={viewMode === 'flashcard' ? 'is-active' : ''}
            onClick={() => setViewMode('flashcard')}
          >
            🃏 การ์ดท่องศัพท์
          </button>
          <button
            type="button"
            className={viewMode === 'list' ? 'is-active' : ''}
            onClick={() => {
              setAutoPlay(false);
              setViewMode('list');
            }}
          >
            📋 ลิสต์คำในชุด ({queue.length})
          </button>
        </div>
      </header>

      {/* Progress per CEFR Level */}
      <div className="vocab-levels" role="tablist" aria-label="เลือกระดับคำศัพท์">
        {LEVELS.map((lvl) => {
          const stat = levelStats[lvl];
          const pct = stat ? Math.round((stat.done / Math.max(1, stat.total)) * 100) : 0;
          return (
            <button
              key={lvl}
              type="button"
              role="tab"
              aria-selected={level === lvl}
              className={`vocab-lvl-card${level === lvl ? ' is-active' : ''}`}
              onClick={() => setLevel(lvl)}
            >
              <div className="vocab-lvl-card__top">
                <span className={`story-picker__badge lvl-${lvl.toLowerCase()}`}>
                  {lvl === 'SAVED' ? '★ คลังคำ' : lvl}
                </span>
                <small>
                  {lvl === 'SAVED' ? `${savedWords.length} คำ` : `${stat.done}/${stat.total}`}
                </small>
              </div>
              {stat && (
                <div className="plan-bar">
                  <div className="plan-bar__fill" style={{ width: `${pct}%` }} />
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Controls Row */}
      <div className="vocab-controls">
        <div className="vocab-pack-sizes">
          <span>จำนวนต่อรอบ:</span>
          {PACK_SIZES.map((sz) => (
            <button
              key={sz}
              type="button"
              className={packSize === sz ? 'is-active' : ''}
              onClick={() => setPackSize(sz)}
            >
              {sz} คำ
            </button>
          ))}
        </div>

        <div className="vocab-control-actions">
          {viewMode === 'flashcard' && current && (
            <button
              type="button"
              className={`btn btn--sm ${autoPlay ? 'btn--warn' : 'btn--ghost'}`}
              onClick={() => setAutoPlay((a) => !a)}
            >
              {autoPlay ? '⏹ หยุดท่องอัตโนมัติ' : '🎧 โหมดฟัง-ท่องอัตโนมัติ'}
            </button>
          )}
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() => setSeed((s) => s + 1)}
          >
            🔀 สุ่มชุดใหม่
          </button>
        </div>
      </div>

      {/* Main Drill Area */}
      {viewMode === 'flashcard' ? (
        current ? (
          <article className="vocab-card">
            <div className="vocab-card__head">
              <span className="plan-badge plan-badge--day">
                จำได้แล้ว {doneInSession} / {totalInPack} คำ • เหลือในชุด {queue.length} คำ
              </span>
              <span className={`story-picker__badge lvl-${(current.level || 'a1').toLowerCase()}`}>
                {current.level}
              </span>
            </div>

            <div className="vocab-card__front">
              <div className="vocab-card__word">{current.word}</div>
              {current.pos && <div className="vocab-card__pos">{current.pos}</div>}
              <div className="vocab-card__meta">
                {current.spelling && <span>สะกด: <strong>{current.spelling}</strong></span>}
                {current.ipa && <span>{current.ipa}</span>}
              </div>
              <div className="vocab-card__audio">
                <button
                  type="button"
                  className="ghost-btn"
                  onClick={() => speakText(current.word, 0.85)}
                >
                  🔊 ฟังเสียง (ช้า)
                </button>
                <button
                  type="button"
                  className="ghost-btn"
                  onClick={() => speakText(current.word, 1.0)}
                >
                  🗣️ ฟังปกติ
                </button>
                <button
                  type="button"
                  className="ghost-btn"
                  onClick={() => speakSpelling(current)}
                >
                  🔤 ฟังสะกด
                </button>
              </div>
            </div>

            {revealed ? (
              <div className="vocab-card__back">
                <div className="vocab-card__meaning">{current.meaning}</div>
                {current.phonetic && (
                  <div className="vocab-card__phonetic">🎙️ คำอ่านไทย: {current.phonetic}</div>
                )}
                {current.example && (
                  <div className="vocab-card__example">
                    <div>
                      <small>ตัวอย่างประโยค:</small>
                      <p>{current.example}</p>
                    </div>
                    <button
                      type="button"
                      className="ghost-btn"
                      onClick={() => speakText(current.example, 0.9)}
                      aria-label="ฟังตัวอย่างประโยค"
                    >
                      🔊 ฟังประโยค
                    </button>
                  </div>
                )}
                {current.memoryTip && (
                  <div className="vocab-card__tip">💡 {current.memoryTip}</div>
                )}

                <div className="vocab-card__actions">
                  <button type="button" className="btn btn--danger" onClick={markForgot}>
                    😕 ยังจำไม่ได้ • วนมาทวนซ้ำ (1)
                  </button>
                  <button type="button" className="btn btn--success" onClick={markRemembered}>
                    😊 จำได้แล้ว • คำถัดไป (2)
                  </button>
                </div>

                <button
                  type="button"
                  className={`btn btn--sm btn--block ${isSaved ? 'btn--saved' : 'btn--ghost'}`}
                  onClick={() => onToggleSave(current)}
                >
                  {isSaved
                    ? '★ อยู่ในคลัง SRS (1-3-7 วัน) แล้ว — คลิกเพื่อนำออก'
                    : '☆ บันทึกเข้าคลัง SRS เพื่อทบทวนรอบ 1-3-7 วัน'}
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="btn btn--primary btn--block vocab-flip-btn"
                onClick={() => setRevealed(true)}
              >
                นึกความหมายในใจก่อน แล้วกดดูคำแปลไทย (Space)
              </button>
            )}
          </article>
        ) : (
          <div className="vocab-done">
            <div className="empty-state__icon">{level === 'SAVED' && savedWords.length === 0 ? '📚' : '🎉'}</div>
            <h3>
              {level === 'SAVED' && savedWords.length === 0
                ? 'ยังไม่มีคำในคลังที่บันทึกไว้'
                : `ท่องจบครบทั้ง ${doneInSession} คำในชุดนี้แล้ว!`}
            </h3>
            <p>
              {level === 'SAVED' && savedWords.length === 0
                ? 'เลือกแท็บ A1–C1 ด้านบนเพื่อเริ่มท่องศัพท์แล้วกดบันทึกคำที่อยากทวนซ้ำ'
                : 'ยอดเยี่ยมมาก กดสุ่มชุดใหม่เพื่อท่องคำถัดไปในระดับนี้ได้เลย'}
            </p>
            <button type="button" className="btn btn--primary" onClick={() => setSeed((s) => s + 1)}>
              🔀 ท่องชุดใหม่ ({packSize} คำ)
            </button>
          </div>
        )
      ) : (
        <div className="vocab-list">
          {queue.length === 0 ? (
            <p className="muted">ไม่มีคำศัพท์ในชุดนี้ กดสุ่มชุดใหม่ด้านบน</p>
          ) : (
            queue.map((w, idx) => (
              <div key={w.word} className="vocab-list-row">
                <span className="vocab-list-row__num">{idx + 1}</span>
                <div className="vocab-list-row__body">
                  <div className="vocab-list-row__top">
                    <strong>{w.word}</strong>
                    {w.ipa && <span>{w.ipa}</span>}
                    {w.phonetic && <em>({w.phonetic})</em>}
                  </div>
                  <p>{w.meaning}</p>
                </div>
                <div className="vocab-list-row__btns">
                  <button
                    type="button"
                    className="ghost-btn"
                    onClick={() => speakText(w.word, 0.85)}
                    aria-label={`ฟังเสียงคำว่า ${w.word}`}
                  >
                    🔊
                  </button>
                  <button
                    type="button"
                    className="ghost-btn"
                    onClick={() => onToggleSave(w)}
                    aria-label={savedSet.has(w.word) ? `ลบคำว่า ${w.word}` : `บันทึกคำว่า ${w.word}`}
                  >
                    {savedSet.has(w.word) ? '★' : '☆'}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </section>
  );
}

export default memo(VocabTrainer);

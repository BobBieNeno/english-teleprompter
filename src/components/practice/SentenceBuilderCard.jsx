import React, { useMemo, useState } from 'react';
import { buildTiles, compareSentences, joinTiles } from '../../utils/practice.js';
import { speakText } from '../../utils/speech.js';
import { DiffView, ModelSentence } from './SentenceResult.jsx';

export default function SentenceBuilderCard({ item, seed, onResult, onWordClick }) {
  const tiles = useMemo(() => buildTiles(item.en, seed), [item.en, seed]);
  const [picked, setPicked] = useState([]);
  const [showHint, setShowHint] = useState(false);
  const [result, setResult] = useState(null);
  const pickedIds = new Set(picked.map((tile) => tile.id));
  const complete = picked.length === tiles.length;

  const check = () => {
    const attempt = joinTiles(picked);
    const ok = attempt === item.en;
    setResult({ ok, parts: compareSentences(item.en, attempt).parts });
    speakText(item.en, 0.9);
    onResult(ok);
  };

  return (
    <>
      <div className="practice-prompt">
        <small>เรียงคำให้เป็นประโยคภาษาอังกฤษ</small>
        <p>🇹🇭 {item.th}</p>
      </div>

      <div className="practice-line" aria-label="ประโยคที่เรียงแล้ว" lang="en">
        {picked.length === 0 && <span className="practice-line__empty">แตะคำด้านล่างตามลำดับ</span>}
        {picked.map((tile) => (
          <button
            key={tile.id}
            type="button"
            className="practice-tile is-placed"
            disabled={Boolean(result)}
            onClick={() => setPicked((prev) => prev.filter((t) => t.id !== tile.id))}
          >
            {tile.text}
          </button>
        ))}
      </div>

      {!result && (
        <>
          <div className="practice-bank" aria-label="คำที่ยังไม่ได้ใช้" lang="en">
            {tiles
              .filter((tile) => !pickedIds.has(tile.id))
              .map((tile) => (
                <button
                  key={tile.id}
                  type="button"
                  className="practice-tile"
                  onClick={() => setPicked((prev) => [...prev, tile])}
                >
                  {tile.text}
                </button>
              ))}
          </div>
          {showHint && item.formula && (
            <div className="formula">
              📐 {item.tense} — {item.formula}
            </div>
          )}
          <div className="row-actions">
            <button type="button" className="btn btn--primary" disabled={!complete} onClick={check}>
              ตรวจประโยค
            </button>
            <button type="button" className="btn btn--ghost" disabled={picked.length === 0} onClick={() => setPicked([])}>
              เริ่มเรียงใหม่
            </button>
            {item.formula && (
              <button type="button" className="btn btn--ghost" onClick={() => setShowHint((v) => !v)}>
                {showHint ? 'ซ่อนสูตร' : '💡 ขอดูสูตรประโยค'}
              </button>
            )}
          </div>
        </>
      )}

      {result && (
        <div className="practice-result" aria-live="polite">
          <div className={`feedback ${result.ok ? 'is-ok' : 'is-err'}`}>
            <strong>{result.ok ? '✅ เรียงถูกทั้งประโยค' : '💡 ลำดับยังไม่ตรง ดูประโยคต้นแบบด้านล่าง'}</strong>
          </div>
          {!result.ok && <DiffView parts={result.parts} />}
          <ModelSentence sentence={item} onWordClick={onWordClick} />
        </div>
      )}
    </>
  );
}

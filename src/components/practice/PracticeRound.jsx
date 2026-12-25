import React, { useEffect, useRef, useState } from 'react';
import { advanceRound, answerRound, createRoundState } from '../../utils/practice.js';

export default function PracticeRound({ items, best, onRecord, onFinish, onRestart, renderCard }) {
  const [state, setState] = useState(() => createRoundState(items));
  const nextRef = useRef(null);
  const total = items.length;
  const current = state.queue[state.index];
  const isLast = state.index + 1 >= state.queue.length;

  useEffect(() => {
    if (state.answered) nextRef.current?.focus();
  }, [state.answered]);

  const handleResult = (ok) => {
    if (state.answered) return;
    if (current.attempt === 1) onRecord('practiceDone', 1);
    setState((prev) => answerRound(prev, ok));
  };

  const handleNext = () => {
    if (isLast) onFinish(state.firstTry);
    setState(advanceRound);
  };

  if (!current) {
    const retried = total - state.firstTry;
    return (
      <div className="panel-card practice-finish">
        <div className="empty-state__icon">{state.firstTry === total ? '🏆' : '🎉'}</div>
        <h3>
          ถูกตั้งแต่ครั้งแรก {state.firstTry} / {total} ข้อ
        </h3>
        <p>
          {retried > 0
            ? `มี ${retried} ข้อที่ต้องวนกลับมาทำซ้ำ ลองชุดใหม่แล้วดูว่าคะแนนดีขึ้นไหม`
            : 'ถูกทุกข้อตั้งแต่ครั้งแรก ลองขยับไประดับถัดไปได้เลย'}
        </p>
        <button type="button" className="btn btn--primary" onClick={onRestart}>
          🔀 ทำชุดใหม่
        </button>
      </div>
    );
  }

  return (
    <article className="panel-card practice-card">
      <div className="panel-card__top">
        <span className="chip chip--ghost">
          {current.attempt > 1 ? 'ทวนข้อที่พลาด' : `ข้อ ${state.index + 1} / ${total}`} • Oxford {current.item.level}
        </span>
        <span className="practice-card__score">
          ถูกครั้งแรก <strong>{state.firstTry}</strong> • สูงสุด {best || 0}/{total}
        </span>
      </div>
      <div
        className="practice-progress"
        role="progressbar"
        aria-label="ความคืบหน้าของรอบนี้"
        aria-valuemin={0}
        aria-valuemax={state.queue.length}
        aria-valuenow={state.index}
      >
        <i style={{ width: `${(state.index / state.queue.length) * 100}%` }} />
      </div>
      {renderCard({ key: state.index, item: current.item, answered: state.answered, onResult: handleResult })}
      {state.answered && (
        <div className="practice-next">
          {state.requeued && <span>ข้อนี้จะวนกลับมาท้ายรอบ</span>}
          <button ref={nextRef} type="button" className="btn btn--primary" onClick={handleNext}>
            {isLast ? 'ดูผลรอบนี้ →' : 'ข้อถัดไป →'}
          </button>
        </div>
      )}
    </article>
  );
}

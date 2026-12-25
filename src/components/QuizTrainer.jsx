import React, { memo, useMemo, useState } from 'react';
import { AFFIX_QUIZ_QUESTIONS } from '../data/oxfordNewsData.js';
import { speakSpelling, speakText } from '../utils/speech.js';
import {
  buildExamQuestions,
  buildStoryVocab,
  buildVocabQuestions,
  examScoreKey,
  shuffleQuestionOptions,
} from '../utils/quiz.js';

function OptionList({ q, picked, reveal, onPick }) {
  return (
    <div className="option-grid">
      {q.options.map((opt, oIdx) => {
        const isPicked = picked === opt;
        let status = '';
        if (reveal) {
          if (opt === q.answer) status = ' is-correct';
          else if (isPicked) status = ' is-wrong';
        }
        return (
          <button
            key={oIdx}
            type="button"
            className={`option${isPicked ? ' is-picked' : ''}${status}`}
            aria-disabled={reveal}
            onClick={() => {
              if (!reveal) onPick(q, opt);
            }}
          >
            <span className="option__key">{String.fromCharCode(65 + oIdx)}</span>
            {opt}
          </button>
        );
      })}
    </div>
  );
}

function ScoreBar({ score, total, submitted, resetLabel, onSubmit, onReset }) {
  return (
    <div className="score-bar">
      <div>
        คะแนนรอบนี้ <strong>{score}</strong> / {total} ข้อ
      </div>
      <div className="row-actions">
        {onSubmit && (
          <button type="button" className="btn btn--primary" disabled={submitted} onClick={onSubmit}>
            บันทึกคะแนนและตรวจคำตอบ
          </button>
        )}
        <button type="button" className="btn btn--ghost" onClick={onReset}>
          {resetLabel}
        </button>
      </div>
    </div>
  );
}

const EXAM_TYPE_LABELS = {
  meaning: 'ความหมาย',
  spelling: 'สะกดคำ',
  'fill-in-the-blank': 'เติมคำในช่องว่าง',
  context: 'ความหมายในบริบท',
};
const HIDDEN_TARGET_TYPES = new Set(['spelling', 'fill-in-the-blank']);

function QuizTrainer({ story, bestScore, bestExamScore, onSubmitScore, onRecord }) {
  const [seed] = useState(() => Math.floor(Math.random() * 2 ** 31));
  const [rounds, setRounds] = useState({ vocab: 0, exam: 0, affix: 0 });
  const vocab = useMemo(() => buildStoryVocab(story), [story]);
  const questions = useMemo(
    () => buildVocabQuestions(story, vocab, seed, rounds.vocab),
    [story, vocab, seed, rounds.vocab]
  );
  const examQuestions = useMemo(() => buildExamQuestions(story, seed + rounds.exam), [story, seed, rounds.exam]);
  const affixQuestions = useMemo(
    () => shuffleQuestionOptions(AFFIX_QUIZ_QUESTIONS, seed + rounds.affix),
    [seed, rounds.affix]
  );

  const [mode, setMode] = useState('en-to-th');
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState({});
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [spellingInput, setSpellingInput] = useState('');
  const [spellingFeedback, setSpellingFeedback] = useState(null);

  const countCorrect = (list) => list.reduce((acc, q) => acc + (answers[q.id] === q.answer ? 1 : 0), 0);
  const score = countCorrect(questions);
  const examScore = countCorrect(examQuestions);

  const pick = (q, opt) => {
    if (answers[q.id]) return;
    if (opt === q.answer) onRecord('quizCorrect', 1);
    setAnswers((prev) => ({ ...prev, [q.id]: opt }));
  };

  const submit = (section, scoreKey, value) => {
    setSubmitted((prev) => ({ ...prev, [section]: true }));
    onSubmitScore(scoreKey, value);
  };

  const restart = (section, list) => {
    const ids = new Set(list.map((q) => q.id));
    setAnswers((prev) => Object.fromEntries(Object.entries(prev).filter(([id]) => !ids.has(id))));
    setSubmitted((prev) => ({ ...prev, [section]: false }));
    setRounds((prev) => ({ ...prev, [section]: prev[section] + 1 }));
  };

  const card = vocab[cardIdx] || vocab[0];
  const goCard = (dir) => {
    setFlipped(false);
    setSpellingInput('');
    setSpellingFeedback(null);
    setCardIdx((i) => (i + dir + vocab.length) % vocab.length);
  };

  const checkSpelling = (e) => {
    e.preventDefault();
    if (!card) return;
    if (spellingInput.trim().toLowerCase() === card.word.toLowerCase()) {
      setSpellingFeedback({ ok: true, msg: `ถูกต้อง! ${card.spelling} (${card.phonetic}) = ${card.meaning}` });
      speakText(card.word, 0.9);
    } else {
      setSpellingFeedback({ ok: false, msg: `ยังไม่ถูก คำที่ถูกคือ "${card.word}" (${card.spelling})` });
    }
  };

  const MODES = [
    { id: 'en-to-th', label: `🇬🇧→🇹🇭 คำศัพท์ในข่าว (${questions.length} ข้อ)` },
    { id: 'story-exam', label: `📝 ข้อสอบจากเนื้อข่าว (${examQuestions.length} ข้อ)` },
    { id: 'affix-quiz', label: `🧬 รากศัพท์ Suffix/Prefix (${AFFIX_QUIZ_QUESTIONS.length} ข้อ)` },
    { id: '3d-card', label: '🧊 การ์ด 3D พลิกดูคำแปล' },
    { id: 'spelling', label: '🔤 ทดสอบสะกดคำ' },
  ];

  return (
    <section className="page">
      <header className="page-hero page-hero--row">
        <div>
          <span className="page-hero__cat">Oxford 3000 Question</span>
          <h2>🧠 อ่านภาษาอังกฤษก่อน แล้วเลือกคำแปลไทย</h2>
          <p>แสดงคำศัพท์ภาษาอังกฤษตรงๆ ให้ฝึกอ่านออกเสียงเองก่อน แล้วเลือกความหมายไทยที่ถูกต้อง</p>
        </div>
        <div className="score-badge">
          <small>{mode === 'story-exam' ? 'สูงสุด (ข้อสอบ)' : 'สูงสุด (คำศัพท์)'}</small>
          <strong>
            {mode === 'story-exam'
              ? `${bestExamScore || 0}/${examQuestions.length}`
              : `${bestScore || 0}/${questions.length}`}
          </strong>
        </div>
      </header>

      <div className="segmented" role="tablist">
        {MODES.map((m, i) => (
          <button
            key={m.id}
            type="button"
            role="tab"
            aria-selected={mode === m.id}
            className={`segmented__btn${mode === m.id ? ' is-active' : ''}`}
            onClick={() => setMode(m.id)}
          >
            <span className="segmented__num">{i + 1}</span>
            {m.label}
          </button>
        ))}
      </div>

      {mode === 'en-to-th' && (
        <div className="stack">
          {questions.map((q, qIdx) => {
            const picked = answers[q.id];
            const reveal = Boolean(picked) || Boolean(submitted.vocab);
            return (
              <article key={q.id} className="panel-card quiz-card">
                <div className="panel-card__top">
                  <span className="chip chip--ghost">
                    Question {qIdx + 1} • Oxford {q.level}
                  </span>
                  <div className="row-actions">
                    <button type="button" className="ghost-btn" onClick={() => speakText(q.targetWord, 0.85)}>
                      🔊 ฟังเสียงอ่าน
                    </button>
                    <button
                      type="button"
                      className="ghost-btn"
                      onClick={() => speakSpelling({ word: q.targetWord })}
                    >
                      🔤 ฟังสะกดคำ
                    </button>
                  </div>
                </div>
                <div className="prompt-word">
                  <div className="prompt-word__en">{q.targetWord}</div>
                  <div className="prompt-word__meta">
                    สะกด <strong>{q.spelling}</strong> • อ่านว่า <span>{q.phonetic}</span> ({q.ipa})
                  </div>
                  {q.verbForms && (
                    <div className="prompt-word__verbs">
                      กริยา 3 ช่อง: {q.verbForms.v1} → {q.verbForms.v2} → {q.verbForms.v3}
                    </div>
                  )}
                  {q.exampleEn && <div className="prompt-word__ex">“{q.exampleEn}”</div>}
                </div>
                <OptionList q={q} picked={picked} reveal={reveal} onPick={pick} />
                {reveal && (
                  <div className={`feedback ${picked === q.answer ? 'is-ok' : 'is-err'}`}>
                    <strong>{picked === q.answer ? '✅ ถูกต้อง!' : `💡 คำแปลที่ถูกคือ: ${q.answer}`}</strong> —{' '}
                    {q.explanation}
                  </div>
                )}
              </article>
            );
          })}

          <ScoreBar
            score={score}
            total={questions.length}
            submitted={Boolean(submitted.vocab)}
            resetLabel="ทำใหม่ (สุ่มคำชุดใหม่)"
            onSubmit={() => submit('vocab', story.id, score)}
            onReset={() => restart('vocab', questions)}
          />
        </div>
      )}

      {mode === 'story-exam' && (
        <div className="stack">
          {examQuestions.map((q, qIdx) => {
            const picked = answers[q.id];
            const reveal = Boolean(picked) || Boolean(submitted.exam);
            const showTarget = reveal || !HIDDEN_TARGET_TYPES.has(q.type);
            return (
              <article key={q.id} className="panel-card quiz-card">
                <div className="panel-card__top">
                  <span className="chip chip--ghost">
                    ข้อ {qIdx + 1} / {examQuestions.length} • {EXAM_TYPE_LABELS[q.type] || q.type}
                  </span>
                  {showTarget && (
                    <button type="button" className="ghost-btn" onClick={() => speakText(q.targetWord, 0.85)}>
                      🔊 ฟังเสียง "{q.targetWord}"
                    </button>
                  )}
                </div>
                <div className="prompt-word">
                  {showTarget && (
                    <>
                      <div className="prompt-word__en">{q.targetWord}</div>
                      <div className="prompt-word__meta">
                        อ่านว่า <span>{q.phonetic}</span>
                      </div>
                    </>
                  )}
                  <div className="prompt-word__question">{q.question}</div>
                </div>
                <OptionList q={q} picked={picked} reveal={reveal} onPick={pick} />
                {reveal && (
                  <div className={`feedback ${picked === q.answer ? 'is-ok' : 'is-err'}`}>
                    <strong>{picked === q.answer ? '✅ ถูกต้อง!' : `💡 เฉลย: ${q.answer}`}</strong> — {q.explanation}
                  </div>
                )}
              </article>
            );
          })}

          <ScoreBar
            score={examScore}
            total={examQuestions.length}
            submitted={Boolean(submitted.exam)}
            resetLabel="ทำใหม่ (สลับตัวเลือก)"
            onSubmit={() => submit('exam', examScoreKey(story.id), examScore)}
            onReset={() => restart('exam', examQuestions)}
          />
        </div>
      )}

      {mode === 'affix-quiz' && (
        <div className="stack">
          {affixQuestions.map((q, qIdx) => {
            const picked = answers[q.id];
            return (
              <article key={q.id} className="panel-card quiz-card">
                <div className="panel-card__top">
                  <span className="chip chip--ghost">
                    Suffix/Prefix Question {qIdx + 1} / {AFFIX_QUIZ_QUESTIONS.length}
                  </span>
                  <button type="button" className="ghost-btn" onClick={() => speakText(q.word, 0.85)}>
                    🔊 ฟังเสียง "{q.word}"
                  </button>
                </div>
                <div className="prompt-word">
                  <div className="prompt-word__en">{q.word}</div>
                  <div className="prompt-word__meta">
                    อ่านว่า <strong>{q.phonetic}</strong> • แยกรากศัพท์{' '}
                    <span className="prompt-word__break">{q.breakdown}</span>
                  </div>
                </div>
                <OptionList q={q} picked={picked} reveal={Boolean(picked)} onPick={pick} />
                {picked && (
                  <div className={`feedback ${picked === q.answer ? 'is-ok' : 'is-err'}`}>
                    <strong>{picked === q.answer ? '✅ ถูกต้อง!' : `💡 เฉลย: ${q.answer}`}</strong> — {q.explanation}
                  </div>
                )}
              </article>
            );
          })}

          <ScoreBar
            score={countCorrect(affixQuestions)}
            total={affixQuestions.length}
            resetLabel="ทำใหม่ (สลับตัวเลือก)"
            onReset={() => restart('affix', affixQuestions)}
          />
        </div>
      )}

      {mode === '3d-card' && card && (
        <div className="trainer">
          <div className="trainer__progress">
            การ์ด 3D คำที่ {cardIdx + 1} / {vocab.length} • คลิกการ์ดเพื่อพลิกดูคำแปลไทย
          </div>
          <div className="flip-scene" onClick={() => setFlipped((f) => !f)}>
            <div className={`flip-card${flipped ? ' is-flipped' : ''}`}>
              <div className="flip-face flip-face--front">
                <span className="chip chip--level">Oxford {card.level}</span>
                <h2>{card.word}</h2>
                <p className="flip-face__spell">
                  สะกด: {card.spelling} ({card.ipa})
                </p>
                <p className="flip-face__hint">👆 ลองอ่านออกเสียงเองก่อน แล้วคลิกเพื่อพลิกการ์ด</p>
              </div>
              <div className="flip-face flip-face--back">
                <span className="chip chip--ok">คำอ่าน & คำแปลไทย</span>
                <h2>{card.meaning}</h2>
                <p className="flip-face__spell">อ่านว่า: {card.phonetic}</p>
                <p className="flip-face__hint">💡 {card.memoryTip}</p>
              </div>
            </div>
          </div>
          <div className="trainer__nav">
            <button type="button" className="btn btn--ghost" onClick={() => goCard(-1)}>
              ← คำก่อนหน้า
            </button>
            <button type="button" className="btn btn--ghost" onClick={() => speakText(card.word, 0.85)}>
              🔊 ฟังเสียงคำนี้
            </button>
            <button type="button" className="btn btn--primary" onClick={() => goCard(1)}>
              คำถัดไป →
            </button>
          </div>
        </div>
      )}

      {mode === 'spelling' && card && (
        <div className="trainer">
          <div className="trainer__progress">
            คำที่ {cardIdx + 1} จาก {vocab.length} (Oxford {card.level})
          </div>
          <h3 className="trainer__prompt">
            คำที่แปลว่า <span className="hl-th">“{card.meaning}”</span> และอ่านว่า{' '}
            <span className="hl-ph">“{card.phonetic}”</span> สะกดอย่างไร?
          </h3>
          <div className="trainer__hint">
            ชนิดคำ: {card.pos} • ตัวใบ้:{' '}
            <code>
              {card.word[0].toUpperCase()} {'_ '.repeat(Math.max(0, card.word.length - 1))}
            </code>{' '}
            ({card.word.length} ตัวอักษร)
          </div>
          <div className="row-actions row-actions--center">
            <button type="button" className="btn btn--ghost" onClick={() => speakText(card.word, 0.8)}>
              🔊 ฟังเสียงอ่าน
            </button>
            <button type="button" className="btn btn--ghost" onClick={() => speakSpelling(card)}>
              🔤 ฟังสะกดทีละตัว
            </button>
          </div>
          <form className="search-box search-box--lg" onSubmit={checkSpelling}>
            <input
              type="text"
              placeholder="พิมพ์คำศัพท์ภาษาอังกฤษที่นี่..."
              value={spellingInput}
              onChange={(e) => setSpellingInput(e.target.value)}
            />
            <button type="submit" className="btn btn--primary">
              ตรวจตัวสะกด
            </button>
          </form>
          {spellingFeedback && (
            <div className={`feedback ${spellingFeedback.ok ? 'is-ok' : 'is-err'}`}>
              {spellingFeedback.msg}
              <div>
                💡 <strong>เทคนิคช่วยจำ:</strong> {card.memoryTip}
              </div>
            </div>
          )}
          <div className="trainer__nav">
            <button type="button" className="btn btn--ghost" onClick={() => goCard(-1)}>
              ← คำก่อนหน้า
            </button>
            <button type="button" className="btn btn--primary" onClick={() => goCard(1)}>
              คำถัดไป →
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default memo(QuizTrainer);

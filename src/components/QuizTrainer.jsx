import React, { memo, useMemo, useState } from 'react';
import { AFFIX_QUIZ_QUESTIONS, OXFORD_DICTIONARY } from '../data/oxfordNewsData.js';
import { speakSpelling, speakText } from '../utils/speech.js';
import { QUESTIONS_PER_STORY, buildStoryVocab } from '../utils/quiz.js';

/** English-first questions: show the English word, learner picks the Thai meaning. */
function buildEnglishToThai(story, vocab) {
  const allMeanings = Object.values(OXFORD_DICTIONARY).map((d) => d.meaning);
  return vocab.slice(0, QUESTIONS_PER_STORY).map((item, idx) => {
    const distractors = allMeanings
      .filter((m) => m !== item.meaning)
      .sort((_, b) => ((idx * 7 + b.length) % 3) - 1)
      .slice(0, 3);
    const options = [item.meaning, ...distractors].sort((a, b) => a.localeCompare(b, 'th'));
    return {
      id: `en2th-${story.id}-${item.word}`,
      targetWord: item.word,
      spelling: item.spelling,
      ipa: item.ipa,
      phonetic: item.phonetic,
      level: item.level,
      verbForms: item.verbForms,
      exampleEn: item.example || '',
      options,
      answer: item.meaning,
      explanation: `${item.word} (${item.spelling} • อ่านว่า "${item.phonetic}") แปลว่า "${item.meaning}" — ${item.memoryTip || ''}`,
    };
  });
}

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
            onClick={() => onPick(q, opt)}
          >
            <span className="option__key">{String.fromCharCode(65 + oIdx)}</span>
            {opt}
          </button>
        );
      })}
    </div>
  );
}

function QuizTrainer({ story, bestScore, onSubmitScore, onRecord }) {
  const vocab = useMemo(() => buildStoryVocab(story), [story]);
  const questions = useMemo(() => buildEnglishToThai(story, vocab), [story, vocab]);

  const [mode, setMode] = useState('en-to-th');
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [spellingInput, setSpellingInput] = useState('');
  const [spellingFeedback, setSpellingFeedback] = useState(null);

  const score = useMemo(
    () => questions.reduce((acc, q) => acc + (answers[q.id] === q.answer ? 1 : 0), 0),
    [questions, answers]
  );

  const pick = (q, opt) => {
    if (!answers[q.id] && opt === q.answer) onRecord('quizCorrect', 1);
    setAnswers((prev) => ({ ...prev, [q.id]: opt }));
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
          <small>สถิติสูงสุด</small>
          <strong>
            {bestScore || 0}/{questions.length}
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
            const reveal = Boolean(picked) || submitted;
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

          <div className="score-bar">
            <div>
              คะแนนรอบนี้ <strong>{score}</strong> / {questions.length} ข้อ
            </div>
            <div className="row-actions">
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => {
                  setSubmitted(true);
                  onSubmitScore(story.id, score);
                }}
              >
                บันทึกคะแนนและตรวจคำตอบ
              </button>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => {
                  setAnswers({});
                  setSubmitted(false);
                }}
              >
                รีเซ็ตทำใหม่
              </button>
            </div>
          </div>
        </div>
      )}

      {mode === 'affix-quiz' && (
        <div className="stack">
          {AFFIX_QUIZ_QUESTIONS.map((q, qIdx) => {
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

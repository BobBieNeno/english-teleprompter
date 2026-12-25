import React, { memo, useMemo, useState } from 'react';
import { ADVANCED_GRAMMAR } from '../data/advancedGrammarData.js';
import { NEWS_STORIES } from '../data/oxfordNewsData.js';
import { PHRASE_BANK } from '../data/phraseBankData.js';
import { SHORT_STORIES } from '../data/shortStoriesData.js';
import { SPEAKING_TOPICS } from '../data/speakingTopicsData.js';
import {
  buildDrillPool,
  buildSentencePool,
  clampLevel,
  pickRound,
  practiceLevelsFor,
  practiceScoreKey,
} from '../utils/practice.js';
import PracticeRound from './practice/PracticeRound.jsx';
import SentenceBuilderCard from './practice/SentenceBuilderCard.jsx';
import DictationCard from './practice/DictationCard.jsx';
import TranslateCard from './practice/TranslateCard.jsx';
import DrillCard from './practice/DrillCard.jsx';
import FreeTalkCard from './practice/FreeTalkCard.jsx';

const MODES = [
  { id: 'build', label: '🧱 เรียงประโยค', desc: 'อ่านคำแปลไทย แล้วเรียงคำอังกฤษให้ถูกลำดับ' },
  { id: 'dictation', label: '🎧 ฟังแล้วเขียน', desc: 'ฟังประโยค แล้วพิมพ์ให้ครบทุกคำ' },
  { id: 'translate', label: '✍️ แปลไทยเป็นอังกฤษ', desc: 'พูดหรือพิมพ์เอง แล้วเทียบกับประโยคต้นแบบ' },
  { id: 'drill', label: '🎯 ไวยากรณ์และวลี', desc: 'เติมช่องว่างด้วยไวยากรณ์ขั้นสูง phrasal verb และ idiom' },
  { id: 'free', label: '🎙️ พูดอิสระ', desc: 'พูดหรือเขียนตามหัวข้อ แล้วดูจำนวนคำและคำเชื่อมที่ใช้' },
];

function PracticeLab({ target, defaultLevel, bestScores, onSubmitScore, onRecord, onWordClick }) {
  const [seed] = useState(() => Math.floor(Math.random() * 2 ** 31));
  const [mode, setMode] = useState(target?.mode || 'build');
  const [chosenLevel, setChosenLevel] = useState(target?.level || defaultLevel);
  const [round, setRound] = useState(0);
  const [topicId, setTopicId] = useState(target?.topicId || null);

  const level = clampLevel(mode, chosenLevel);
  const scoreKey = practiceScoreKey(mode, level);
  const best = bestScores[scoreKey];
  const activeMode = MODES.find((m) => m.id === mode) || MODES[0];

  const sentencePool = useMemo(() => buildSentencePool(NEWS_STORIES, SHORT_STORIES), []);
  const drillPool = useMemo(() => buildDrillPool(ADVANCED_GRAMMAR, PHRASE_BANK, seed), [seed]);
  const items = useMemo(() => {
    const pool = mode === 'drill' ? drillPool : sentencePool;
    return pickRound(
      pool.filter((entry) => entry.level === level),
      seed,
      round
    );
  }, [mode, level, seed, round, drillPool, sentencePool]);

  const topics = SPEAKING_TOPICS.filter((t) => t.level === level);
  const topic = topics.find((t) => t.id === topicId) || topics[0];

  const renderCard = ({ key, item, answered, onResult }) => {
    if (mode === 'dictation') return <DictationCard key={key} item={item} onResult={onResult} onWordClick={onWordClick} />;
    if (mode === 'translate') {
      return <TranslateCard key={key} item={item} answered={answered} onResult={onResult} onWordClick={onWordClick} />;
    }
    if (mode === 'drill') return <DrillCard key={key} item={item} onResult={onResult} />;
    return (
      <SentenceBuilderCard key={key} item={item} seed={seed + key} onResult={onResult} onWordClick={onWordClick} />
    );
  };

  return (
    <section className="page">
      <header className="page-hero">
        <span className="page-hero__cat">Writing • Listening • Speaking</span>
        <h2>✍️ ฝึกแต่งประโยค ฟังเขียน และพูด</h2>
        <p>อ่านออกอย่างเดียวยังไม่พอ หน้านี้ให้สร้างประโยคเอง ข้อที่พลาดจะวนกลับมาท้ายรอบ</p>
      </header>

      <div className="segmented" role="tablist" aria-label="เลือกแบบฝึก">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            role="tab"
            aria-selected={mode === m.id}
            className={`segmented__btn${mode === m.id ? ' is-active' : ''}`}
            onClick={() => setMode(m.id)}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="practice-levels">
        <p>{activeMode.desc}</p>
        <div className="practice-levels__chips" role="group" aria-label="เลือกระดับ">
          {practiceLevelsFor(mode).map((lvl) => (
            <button
              key={lvl}
              type="button"
              aria-pressed={level === lvl}
              className={`toggle-chip${level === lvl ? ' is-on' : ''}`}
              onClick={() => setChosenLevel(lvl)}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {mode === 'free' ? (
        <>
          <div className="practice-levels__chips" role="group" aria-label="เลือกหัวข้อ">
            {topics.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={topic.id === t.id}
                className={`toggle-chip${topic.id === t.id ? ' is-on' : ''}`}
                onClick={() => setTopicId(t.id)}
              >
                {t.titleTh}
              </button>
            ))}
          </div>
          <FreeTalkCard
            key={topic.id}
            topic={topic}
            best={best}
            onRecord={onRecord}
            onFinish={(words) => onSubmitScore(scoreKey, words)}
          />
        </>
      ) : (
        <PracticeRound
          key={`${mode}:${level}:${round}`}
          items={items}
          best={best}
          onRecord={onRecord}
          onFinish={(score) => onSubmitScore(scoreKey, score)}
          onRestart={() => setRound((r) => r + 1)}
          renderCard={renderCard}
        />
      )}
    </section>
  );
}

export default memo(PracticeLab);

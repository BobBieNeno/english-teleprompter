import React, { useEffect, useState } from 'react';
import { SPEAKING_CONNECTORS } from '../../data/speakingTopicsData.js';
import { useSpeechInput } from '../../hooks/useSpeechInput.js';
import { TARGET_WORDS, analyzeFreeTalk } from '../../utils/practice.js';
import { speakText } from '../../utils/speech.js';
import MicButton from './MicButton.jsx';

const formatClock = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

export default function FreeTalkCard({ topic, best, onRecord, onFinish }) {
  const [text, setText] = useState('');
  const [typed, setTyped] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [report, setReport] = useState(null);
  const speech = useSpeechInput(text, setText);
  const target = TARGET_WORDS[topic.level];

  useEffect(() => {
    if (!speech.listening) return undefined;
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [speech.listening]);

  const finish = () => {
    speech.stop();
    const analysis = analyzeFreeTalk(text, {
      connectors: SPEAKING_CONNECTORS,
      starters: topic.starters,
      seconds: typed ? 0 : seconds,
    });
    setReport(analysis);
    onRecord('practiceDone', 1);
    onFinish(analysis.words);
  };

  const restart = () => {
    setText('');
    setTyped(false);
    setSeconds(0);
    setReport(null);
  };

  const unusedStarters = report ? topic.starters.filter((s) => !report.startersUsed.includes(s)) : [];

  return (
    <article className="panel-card practice-card">
      <div className="panel-card__top">
        <span className="chip chip--level">Oxford {topic.level}</span>
        <span className="practice-card__score">
          เป้าหมาย {target} คำ • มากที่สุดที่เคยทำ {best || 0} คำ
        </span>
      </div>
      <div className="practice-topic">
        <h3 lang="en">{topic.titleEn}</h3>
        <p>{topic.titleTh}</p>
        <ul>
          {topic.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <div className="practice-starters" lang="en">
          {topic.starters.map((starter) => (
            <span key={starter} className="chip chip--tense">
              {starter} …
            </span>
          ))}
        </div>
      </div>

      <div className="practice-form practice-form--stack">
        <textarea
          rows={6}
          lang="en"
          value={text}
          readOnly={speech.listening || Boolean(report)}
          aria-label="สิ่งที่คุณพูดหรือเขียน"
          placeholder="กดไมค์แล้วพูดต่อเนื่อง หรือพิมพ์ตรงนี้"
          onChange={(e) => {
            setTyped(true);
            setText(e.target.value);
          }}
        />
        {!report && (
          <div className="row-actions">
            <button type="button" className="btn btn--primary" disabled={!text.trim()} onClick={finish}>
              จบแล้ว ดูสรุป
            </button>
            <MicButton speech={speech} />
            <span className="practice-clock" aria-label="เวลาที่พูด">
              ⏱ {formatClock(seconds)}
            </span>
          </div>
        )}
      </div>

      {report && (
        <div className="practice-result" aria-live="polite">
          <div className="stat-tiles">
            <div className="stat-tile stat-tile--read">
              <small>จำนวนคำ</small>
              <strong>{report.words}</strong>
              <span>เป้าหมาย {target} คำ</span>
            </div>
            <div className="stat-tile">
              <small>คำที่ไม่ซ้ำกัน</small>
              <strong>{report.unique}</strong>
              <span>คำ</span>
            </div>
            {report.wordsPerMinute !== null && (
              <div className="stat-tile">
                <small>ความเร็วพูด</small>
                <strong>{report.wordsPerMinute}</strong>
                <span>คำต่อนาที</span>
              </div>
            )}
            <div className="stat-tile stat-tile--ok">
              <small>คำเชื่อมที่ใช้</small>
              <strong>{report.connectors.length}</strong>
              <span>{report.connectors.join(', ') || 'ยังไม่มี'}</span>
            </div>
          </div>
          <ul className="practice-tips">
            {report.words < target && <li>อีก {target - report.words} คำจะถึงเป้า ลองเพิ่มเหตุผลหรือตัวอย่างอีก 1–2 ประโยค</li>}
            {report.connectors.length < 2 && <li>ลองต่อประโยคด้วย because, so, although หรือ for example</li>}
            {unusedStarters.length > 0 && <li>ยังไม่ได้ใช้: {unusedStarters.map((s) => `“${s} …”`).join(' ')}</li>}
            <li>ระบบนับสถิติให้เท่านั้น ยังไม่ได้ตรวจไวยากรณ์ อ่านทวนเองอีกครั้งก่อนไปต่อ</li>
          </ul>
          <div className="row-actions">
            <button type="button" className="btn btn--ghost" onClick={() => speakText(text, 0.9)}>
              🔊 ฟังสิ่งที่เขียน
            </button>
            <button type="button" className="btn btn--primary" onClick={restart}>
              ↺ ลองหัวข้อนี้อีกครั้ง
            </button>
          </div>
        </div>
      )}
    </article>
  );
}

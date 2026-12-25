import React, { memo, useState } from 'react';
import {
  CONNECTORS_GUIDE,
  DICTIONARY_SIZE_LABEL,
  GRAMMAR_STRUCTURES,
  SUFFIX_PREFIX_CATEGORIES,
  VERB_THREE_FORMS,
} from '../data/oxfordNewsData.js';
import { speakText } from '../utils/speech.js';
import AdvancedGrammarPanel from './AdvancedGrammarPanel.jsx';
import PhraseBankPanel from './PhraseBankPanel.jsx';

const SUB_TABS = [
  { id: 'tenses', label: '⏳ Present / Past Continuous & Tenses' },
  { id: 'verbs', label: '🔤 กริยา 3 ช่อง (V.1 - V.2 - V.3)' },
  { id: 'connectors', label: '🔗 คำเชื่อมต่อประโยค (Connectors)' },
  { id: 'affixes', label: '🧬 รากศัพท์ Suffix / Prefix' },
  { id: 'advanced', label: '🚀 ไวยากรณ์ขั้นสูง (B2–C1)' },
  { id: 'phrases', label: '💬 Phrasal Verbs / Collocations / Idioms' },
];

function GrammarStructureLab({ onOpenBrain, onOpenDrill }) {
  const [subTab, setSubTab] = useState('tenses');

  return (
    <section className="page">
      <header className="page-hero page-hero--row">
        <div>
          <span className="page-hero__cat">Structure & Grammar Booster</span>
          <h2>🧩 โครงสร้างประโยค • กริยา 3 ช่อง • คำเชื่อม • รากศัพท์</h2>
          <p>สรุปเข้าใจง่ายสำหรับผู้ที่ลืมพื้นฐาน พร้อมเสียงอ่านและตัวอย่างจากในข่าว</p>
        </div>
        {onOpenBrain && (
          <button type="button" className="btn btn--accent" onClick={onOpenBrain}>
            🧠 เปิดสมองรากศัพท์ 3D ({DICTIONARY_SIZE_LABEL} คำ)
          </button>
        )}
      </header>

      <div className="segmented" role="tablist">
        {SUB_TABS.map((t, i) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={subTab === t.id}
            className={`segmented__btn${subTab === t.id ? ' is-active' : ''}`}
            onClick={() => setSubTab(t.id)}
          >
            <span className="segmented__num">{i + 1}</span>
            {t.label}
          </button>
        ))}
      </div>

      {subTab === 'tenses' && (
        <div className="card-grid">
          {GRAMMAR_STRUCTURES.map((g) => (
            <article key={g.id} className="panel-card">
              <div className="panel-card__top">
                <span className="chip chip--tense">{g.nameEn}</span>
                <button type="button" className="ghost-btn" onClick={() => speakText(g.exampleEn, 0.85)}>
                  🔊 ฟังตัวอย่าง
                </button>
              </div>
              <div className="formula">📐 {g.formula}</div>
              <p className="panel-card__text">
                <strong>ใช้เมื่อไหร่:</strong> {g.whenToUse}
              </p>
              <p className="panel-card__keywords">
                <strong>คำบอกเวลาที่พบบ่อย:</strong> {g.keywords}
              </p>
              <div className="example">
                <div className="example__en">{g.exampleEn}</div>
                <div className="example__ph">🎙️ {g.examplePhonetic}</div>
                <div className="example__th">🇹🇭 {g.exampleTh}</div>
              </div>
            </article>
          ))}
        </div>
      )}

      {subTab === 'verbs' && (
        <article className="panel-card">
          <h3 className="panel-card__title">🔤 ตารางกริยา 3 ช่อง (จัดกลุ่มตามเสียงเพื่อให้จำง่าย)</h3>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>กลุ่มช่วยจำ</th>
                  <th>V.1 ปัจจุบัน</th>
                  <th>V.2 อดีต</th>
                  <th>V.3 สมบูรณ์</th>
                  <th>V.ing กำลังทำ</th>
                  <th>ความหมายไทย</th>
                  <th>ฟังเสียง</th>
                </tr>
              </thead>
              <tbody>
                {VERB_THREE_FORMS.map((v, i) => (
                  <tr key={i}>
                    <td>
                      <span className="chip chip--ghost">{v.group}</span>
                    </td>
                    <td className="t-v1">{v.v1}</td>
                    <td className="t-v2">{v.v2}</td>
                    <td className="t-v3">{v.v3}</td>
                    <td>{v.ving}</td>
                    <td className="t-th">{v.th}</td>
                    <td>
                      <button
                        type="button"
                        className="ghost-btn"
                        onClick={() =>
                          speakText(
                            `${v.v1.split(' ')[0]}, ${v.v2.split(' ')[0]}, ${v.v3.split(' ')[0]}`,
                            0.8
                          )
                        }
                      >
                        🔊 ฟัง 3 ช่อง
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
      )}

      {subTab === 'connectors' && (
        <div className="card-grid">
          {CONNECTORS_GUIDE.map((c, idx) => (
            <article key={idx} className="panel-card">
              <div className="panel-card__top">
                <span className="chip chip--level">Oxford {c.level}</span>
                <button type="button" className="ghost-btn" onClick={() => speakText(c.exampleEn, 0.85)}>
                  🔊 ฟังตัวอย่าง
                </button>
              </div>
              <h3 className="connector-title">
                {c.word} <small>({c.phonetic})</small>
              </h3>
              <p className="panel-card__text">{c.meaning}</p>
              <div className="formula">🔗 {c.pattern}</div>
              <div className="example">
                <div className="example__en">{c.exampleEn}</div>
                <div className="example__th">🇹🇭 {c.exampleTh}</div>
              </div>
            </article>
          ))}
        </div>
      )}

      {subTab === 'advanced' && <AdvancedGrammarPanel onOpenDrill={onOpenDrill} />}
      {subTab === 'phrases' && <PhraseBankPanel onOpenDrill={onOpenDrill} />}

      {subTab === 'affixes' && (
        <div className="stack">
          {SUFFIX_PREFIX_CATEGORIES.map((cat) => (
            <article key={cat.categoryId} className="panel-card">
              <h3 className="panel-card__title">🧬 {cat.categoryTitle}</h3>
              <div className="affix-grid">
                {cat.items.map((item, idx) => (
                  <div key={idx} className="affix-tile">
                    <strong className="affix-tile__name">
                      {item.affix} <small>({item.phonetic})</small>
                    </strong>
                    <div className="affix-tile__meaning">ความหมาย: {item.meaning}</div>
                    <ul>
                      {item.examples.map((ex, i) => (
                        <li key={i}>{ex}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default memo(GrammarStructureLab);

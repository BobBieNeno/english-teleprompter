import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { lookupWord } from '../data/oxfordNewsData.js';
import { speakText } from '../utils/speech.js';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition.js';

const FOCUS_RATIO = 0.4; // focus zone = 40% from the top of the viewport
const BASE_SCROLL_PX_PER_SEC = 36;
const SHADOW_LOOKAHEAD = 4; // tolerate up to 3 skipped / misrecognised words

const normalizeToken = (t) => t.toLowerCase().replace(/[^a-z']/g, '').replace(/^'+|'+$/g, '');

/** Sequentially match spoken words against sentence tokens, starting from the first unmatched token. */
function matchSpokenWords(baseSet, targetTokens, spokenWords) {
  const result = new Set(baseSet);
  let ptr = 0;
  const advance = () => {
    while (ptr < targetTokens.length && result.has(ptr)) ptr += 1;
  };
  advance();
  spokenWords.forEach((w) => {
    const end = Math.min(targetTokens.length, ptr + SHADOW_LOOKAHEAD);
    for (let j = ptr; j < end; j += 1) {
      if (!result.has(j) && targetTokens[j] && targetTokens[j] === w) {
        result.add(j);
        ptr = j + 1;
        advance();
        break;
      }
    }
  });
  return result;
}

const PromptCard = memo(function PromptCard({
  sentence,
  idx,
  total,
  status,
  selectedWord,
  prefs,
  matched,
  shadowing,
  registerCard,
  onWordClick,
  onCardClick,
}) {
  const tokens = useMemo(
    () => sentence.en.split(/\s+/).map((tok) => ({ tok, info: lookupWord(tok) })),
    [sentence]
  );

  return (
    <article
      ref={(el) => registerCard(idx, el)}
      className={`prompt-card is-${status}`}
      onClick={() => onCardClick(idx)}
    >
      <header className="prompt-card__meta">
        <span className="chip chip--ghost">
          ประโยค {idx + 1} / {total}
        </span>
        {prefs.showStructure && sentence.structure && (
          <span className="chip chip--tense">🧩 {sentence.structure.tense}</span>
        )}
        {shadowing && matched && matched.size > 0 && (
          <span className="chip chip--ok">
            🎤 ออกเสียงถูก {matched.size}/{tokens.length}
          </span>
        )}
        <div className="prompt-card__actions">
          <button
            type="button"
            className="ghost-btn"
            onClick={(e) => {
              e.stopPropagation();
              speakText(sentence.en, 0.82);
            }}
          >
            🔊 ฟังช้าๆ
          </button>
          <button
            type="button"
            className="ghost-btn"
            onClick={(e) => {
              e.stopPropagation();
              speakText(sentence.en, 1.0);
            }}
          >
            🗣️ ฟังปกติ
          </button>
        </div>
      </header>

      <p className="english-line">
        {tokens.map(({ tok, info }, wIdx) => {
          const isSelected = selectedWord && info.word.toLowerCase() === selectedWord;
          const isSpoken = matched?.has(wIdx);
          return (
            <span
              key={wIdx}
              className={`word${info.isConnector ? ' word--connector' : ''}${
                isSelected ? ' is-selected' : ''
              }${isSpoken ? ' is-spoken' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                onWordClick(tok, sentence);
              }}
              title="คลิกเพื่อหยุดดูคำแปล คำอ่าน และการสะกด"
            >
              {tok}
              <sup className="word__lvl">{info.level}</sup>
            </span>
          );
        })}
      </p>

      {prefs.showPhonetics && <div className="phonetic-line">🎙️ {sentence.phonetic}</div>}

      {prefs.showStructure && sentence.structure && (
        <div className="structure-box">
          <div>
            <strong>โครงสร้าง:</strong> <code>{sentence.structure.formula}</code>
          </div>
          <div className="structure-box__note">💡 {sentence.structure.note}</div>
        </div>
      )}

      {prefs.showWordByWord && sentence.wordPairs && (
        <div className="pair-row">
          {sentence.wordPairs.map((pair, pIdx) => (
            <button
              key={pIdx}
              type="button"
              className="pair-chip"
              onClick={(e) => {
                e.stopPropagation();
                onWordClick(pair.en, sentence);
              }}
            >
              <span className="pair-chip__en">{pair.en}</span>
              <span className="pair-chip__ph">{pair.phonetic}</span>
              <span className="pair-chip__th">{pair.th}</span>
            </button>
          ))}
        </div>
      )}

      {prefs.showInlineThai && <div className="thai-line">🇹🇭 {sentence.th}</div>}
    </article>
  );
});

function TeleprompterStage({
  story,
  isPlaying,
  setIsPlaying,
  prefs,
  setPrefs,
  selectedWord,
  onWordClick,
  onRecord,
  onNavigate,
  focusMode = false,
  onToggleFocus,
  onExitFocus,
  onOpenInspector,
}) {
  const total = story.sentences.length;
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const progressFillRef = useRef(null);
  const progressTextRef = useRef(null);
  const cardEls = useRef([]);
  const centersRef = useRef([]);
  const tickingRef = useRef(false);
  const rafRef = useRef(null);
  const lastTimeRef = useRef(null);
  const scrollAccumRef = useRef(0);
  const speedRef = useRef(prefs.speed);
  speedRef.current = prefs.speed;
  const onRecordRef = useRef(onRecord);
  onRecordRef.current = onRecord;

  const [activeIdx, setActiveIdx] = useState(0);
  const activeIdxRef = useRef(0);
  const readMaxRef = useRef(0);
  const completedRef = useRef(false);

  // ---------- Layout measurement (only on resize, never per frame) ----------
  const measureLayout = useCallback(() => {
    const vp = viewportRef.current;
    if (!vp) return;
    const vpTop = vp.getBoundingClientRect().top;
    centersRef.current = cardEls.current.map((el) => {
      if (!el) return Infinity;
      const r = el.getBoundingClientRect();
      return r.top - vpTop + vp.scrollTop + r.height / 2;
    });
  }, []);

  const registerCard = useCallback((idx, el) => {
    cardEls.current[idx] = el;
  }, []);

  useEffect(() => {
    measureLayout();
    if (typeof ResizeObserver === 'undefined' || !trackRef.current) return undefined;
    const ro = new ResizeObserver(() => measureLayout());
    ro.observe(trackRef.current);
    return () => ro.disconnect();
  }, [measureLayout]);

  // ---------- Scroll tracking: rAF-throttled, setState only when values change ----------
  const updateFromScroll = useCallback(() => {
    tickingRef.current = false;
    const vp = viewportRef.current;
    if (!vp) return;
    const max = Math.max(1, vp.scrollHeight - vp.clientHeight);
    const pct = Math.min(100, Math.max(0, Math.round((vp.scrollTop / max) * 100)));
    if (progressFillRef.current) progressFillRef.current.style.transform = `scaleX(${pct / 100})`;
    if (progressTextRef.current) progressTextRef.current.textContent = `${pct}%`;

    const focusY = vp.scrollTop + vp.clientHeight * FOCUS_RATIO;
    let best = 0;
    let minDist = Infinity;
    centersRef.current.forEach((c, i) => {
      const d = Math.abs(c - focusY);
      if (d < minDist) {
        minDist = d;
        best = i;
      }
    });
    if (best !== activeIdxRef.current) {
      activeIdxRef.current = best;
      setActiveIdx(best);
    }
    if (best > readMaxRef.current) {
      onRecordRef.current?.('sentencesRead', best - readMaxRef.current);
      readMaxRef.current = best;
    }
    if (pct >= 98 && !completedRef.current) {
      completedRef.current = true;
      onRecordRef.current?.('sentencesRead', total - readMaxRef.current);
      readMaxRef.current = total;
      onRecordRef.current?.('storiesCompleted', 1);
    }
  }, [total]);

  const handleScroll = useCallback(() => {
    if (!tickingRef.current) {
      tickingRef.current = true;
      requestAnimationFrame(updateFromScroll);
    }
  }, [updateFromScroll]);

  // ---------- Auto-scroll loop (bottom to top). Speed read from a ref: no loop restarts ----------
  useEffect(() => {
    if (!isPlaying) {
      lastTimeRef.current = null;
      return undefined;
    }
    const step = (timestamp) => {
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const deltaSec = (timestamp - lastTimeRef.current) / 1000;
      lastTimeRef.current = timestamp;
      const vp = viewportRef.current;
      if (vp) {
        scrollAccumRef.current += deltaSec * BASE_SCROLL_PX_PER_SEC * speedRef.current;
        if (scrollAccumRef.current >= 1) {
          const px = Math.floor(scrollAccumRef.current);
          vp.scrollTop += px;
          scrollAccumRef.current -= px;
        }
        if (vp.scrollTop >= vp.scrollHeight - vp.clientHeight - 2) {
          setIsPlaying(false);
          return;
        }
      }
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      lastTimeRef.current = null;
    };
  }, [isPlaying, setIsPlaying]);

  const scrollToSentence = useCallback((idx) => {
    const vp = viewportRef.current;
    const c = centersRef.current[idx];
    if (!vp || !Number.isFinite(c)) return;
    vp.scrollTo({ top: c - vp.clientHeight * FOCUS_RATIO, behavior: 'smooth' });
  }, []);

  const handleRestart = () => {
    setIsPlaying(false);
    viewportRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWordClick = useCallback(
    (tok, sentence) => onWordClick(tok, sentence),
    [onWordClick]
  );

  // ---------- Phase 3: Speech Recognition Shadowing ----------
  const targetTokens = useMemo(
    () => story.sentences.map((s) => s.en.split(/\s+/).map(normalizeToken)),
    [story]
  );
  const [matchedMap, setMatchedMap] = useState({});
  const matchedRef = useRef({});
  matchedRef.current = matchedMap;
  const shadowStateRef = useRef({ sessionId: 0, idx: -1, offset: 0, lastCount: 0, base: new Set() });

  const handleSpeechResult = useCallback(
    ({ sessionId, text }) => {
      const st = shadowStateRef.current;
      const idx = activeIdxRef.current;
      const words = text.trim().split(/\s+/).map(normalizeToken).filter(Boolean);
      if (sessionId !== st.sessionId) {
        st.sessionId = sessionId;
        st.offset = 0;
        st.lastCount = 0;
        st.idx = idx;
        st.base = new Set(matchedRef.current[idx] || []);
      }
      if (idx !== st.idx) {
        st.idx = idx;
        st.offset = st.lastCount;
        st.base = new Set(matchedRef.current[idx] || []);
      }
      st.lastCount = words.length;
      const result = matchSpokenWords(st.base, targetTokens[idx] || [], words.slice(st.offset));
      setMatchedMap((prev) => {
        if ((prev[idx]?.size || 0) === result.size) return prev;
        return { ...prev, [idx]: result };
      });
    },
    [targetTokens]
  );

  const speech = useSpeechRecognition({ lang: 'en-US', onResult: handleSpeechResult });

  const toggleShadowing = () => {
    if (speech.listening) {
      speech.stop();
    } else {
      shadowStateRef.current = { sessionId: 0, idx: -1, offset: 0, lastCount: 0, base: new Set() };
      speech.start();
    }
  };

  const shadowTotals = useMemo(() => {
    const totalTokens = targetTokens.reduce((acc, t) => acc + t.filter(Boolean).length, 0);
    const matchedCount = Object.values(matchedMap).reduce((acc, s) => acc + s.size, 0);
    return { totalTokens, matchedCount };
  }, [targetTokens, matchedMap]);

  const hasShadowData = shadowTotals.matchedCount > 0;

  // Cards only depend on display toggles (not speed / font size) -> slider drags never re-render cards.
  const { showStructure, showWordByWord, showPhonetics, showInlineThai } = prefs;
  const displayPrefs = useMemo(
    () => ({ showStructure, showWordByWord, showPhonetics, showInlineThai }),
    [showStructure, showWordByWord, showPhonetics, showInlineThai]
  );
  const togglePref = (key) => setPrefs((p) => ({ ...p, [key]: !p[key] }));

  return (
    <section className="stage-panel">
      <div className="stage-toolbar">
        <div className="stage-toolbar__primary">
          <button
            type="button"
            className={`play-btn${isPlaying ? ' is-playing' : ''}`}
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? 'หยุดสไลด์' : 'เริ่มสไลด์ข่าว'}
          >
            {isPlaying ? '❚❚' : '▶'}
          </button>
          <div className="play-label">
            <strong>{isPlaying ? 'กำลังสไลด์ข่าว' : 'พร้อมอ่านข่าว'}</strong>
            <span>{isPlaying ? 'คลิกคำใดก็ได้เพื่อหยุด' : 'กด ▶ เพื่อเริ่มสไลด์จากล่างขึ้นบน'}</span>
          </div>
          <button type="button" className="ghost-btn" onClick={handleRestart}>
            ↺ เริ่มใหม่
          </button>
        </div>

        <div className="stage-toolbar__sliders">
          <label className="slider">
            <span>
              สปีด <strong>{prefs.speed.toFixed(1)}x</strong>
            </span>
            <input
              type="range"
              min="0.3"
              max="2.5"
              step="0.1"
              value={prefs.speed}
              onChange={(e) => setPrefs((p) => ({ ...p, speed: parseFloat(e.target.value) }))}
            />
          </label>
          <label className="slider">
            <span>
              ตัวอักษร <strong>{prefs.fontSize}px</strong>
            </span>
            <input
              type="range"
              min="22"
              max="42"
              step="2"
              value={prefs.fontSize}
              onChange={(e) => setPrefs((p) => ({ ...p, fontSize: Number(e.target.value) }))}
            />
          </label>
        </div>

        <div className="stage-toolbar__toggles">
          <button
            type="button"
            className={`toggle-chip${prefs.showStructure ? ' is-on' : ''}`}
            onClick={() => togglePref('showStructure')}
          >
            🧩 โครงสร้างประโยค
          </button>
          <button
            type="button"
            className={`toggle-chip${prefs.showWordByWord ? ' is-on' : ''}`}
            onClick={() => togglePref('showWordByWord')}
          >
            🔤 คำไทยเทียบ
          </button>
          <button
            type="button"
            className={`toggle-chip${prefs.showPhonetics ? ' is-on' : ''}`}
            onClick={() => togglePref('showPhonetics')}
          >
            🎙️ คำอ่าน
          </button>
          <button
            type="button"
            className={`toggle-chip${prefs.showInlineThai ? ' is-on' : ''}`}
            onClick={() => togglePref('showInlineThai')}
          >
            🇹🇭 {prefs.showInlineThai ? 'แปลทั้งประโยค: แสดงทันที' : 'แปลทั้งประโยค: ดูหลังอ่านจบ'}
          </button>
          <button
            type="button"
            className={`toggle-chip toggle-chip--mic${speech.listening ? ' is-live' : ''}`}
            onClick={toggleShadowing}
            disabled={!speech.supported}
            title={
              speech.supported
                ? 'อ่านออกเสียงประโยคในโซนโฟกัส คำที่ออกเสียงถูกจะเป็นสีเขียว'
                : 'เบราว์เซอร์นี้ไม่รองรับ Speech Recognition (แนะนำ Chrome หรือ Edge)'
            }
          >
            {speech.listening ? '⏹ หยุดฝึกพูด' : '🎤 ฝึกพูดตามสคริปต์'}
          </button>
          {onToggleFocus && (
            <button
              type="button"
              className={`toggle-chip${focusMode ? ' is-on' : ''}`}
              onClick={onToggleFocus}
              title="ซ่อนเมนูรอบข้างเพื่อโฟกัสอ่านข่าว (คีย์ลัด F)"
            >
              🎯 Focus Mode (F)
            </button>
          )}
        </div>
      </div>

      {(speech.listening || hasShadowData || speech.error || !speech.supported) && (
        <div className={`shadow-bar${speech.listening ? ' is-live' : ''}`}>
          {!speech.supported ? (
            <span>⚠️ เบราว์เซอร์นี้ไม่รองรับการฝึกพูด (Speech Recognition) แนะนำให้ใช้ Chrome หรือ Edge</span>
          ) : speech.error ? (
            <span>
              ⚠️{' '}
              {speech.error === 'not-allowed' || speech.error === 'service-not-allowed'
                ? 'ไม่ได้รับสิทธิ์ใช้ไมโครโฟน กรุณาอนุญาตไมโครโฟนในเบราว์เซอร์แล้วลองใหม่'
                : `ระบบรับเสียงขัดข้อง (${speech.error})`}
            </span>
          ) : (
            <>
              <span className="shadow-bar__status">
                {speech.listening && <i className="live-dot" />}
                {speech.listening
                  ? 'กำลังฟัง… อ่านออกเสียงประโยคในโซนโฟกัส คำที่ถูกจะเป็นสีเขียว'
                  : 'หยุดฝึกพูดแล้ว'}
              </span>
              <span className="shadow-bar__score">
                ออกเสียงถูกทั้งข่าว <strong>{shadowTotals.matchedCount}</strong> / {shadowTotals.totalTokens} คำ
              </span>
              {hasShadowData && !speech.listening && (
                <button type="button" className="ghost-btn" onClick={() => setMatchedMap({})}>
                  ล้างผล
                </button>
              )}
            </>
          )}
        </div>
      )}

      <div className="stage-progress" aria-hidden="true">
        <div className="stage-progress__fill" ref={progressFillRef} />
      </div>

      <div className="stage-frame">
        <div className="focus-band" aria-hidden="true">
          <span className="focus-band__tag">🎯 โซนอ่านหลัก</span>
          <span className="focus-band__pct" ref={progressTextRef}>
            0%
          </span>
        </div>

        <div
          className="tp-viewport"
          ref={viewportRef}
          onScroll={handleScroll}
          style={{ '--font-en': `${prefs.fontSize}px` }}
        >
          <div className="tp-track" ref={trackRef}>
            <div className="tp-spacer-top" />

            <div className="story-banner">
              <span className="chip chip--level">{story.level}</span>
              <span className="story-banner__cat">{story.category}</span>
              <h2>{story.titleEn}</h2>
              <p>{story.titleTh}</p>
            </div>

            {story.sentences.map((sentence, idx) => (
              <PromptCard
                key={sentence.id}
                sentence={sentence}
                idx={idx}
                total={total}
                status={idx === activeIdx ? 'active' : idx < activeIdx ? 'passed' : 'upcoming'}
                selectedWord={selectedWord}
                prefs={displayPrefs}
                matched={matchedMap[idx]}
                shadowing={speech.listening || hasShadowData}
                registerCard={registerCard}
                onWordClick={handleWordClick}
                onCardClick={scrollToSentence}
              />
            ))}

            <div className="end-card">
              <h3>🎉 อ่านสคริปต์ภาษาอังกฤษจบแล้ว!</h3>
              <p>ไปต่อตามลำดับ: ดูคำแปลไทย → ทบทวนโครงสร้างประโยค → ทำ Question</p>
              <div className="end-card__actions">
                <button type="button" className="btn btn--primary" onClick={() => onNavigate('summary')}>
                  📖 ขั้นที่ 2: ดูคำแปลไทย
                </button>
                <button type="button" className="btn btn--ghost" onClick={() => onNavigate('grammar')}>
                  🧩 ขั้นที่ 3: โครงสร้าง • กริยา 3 ช่อง • คำเชื่อม
                </button>
                <button type="button" className="btn btn--accent" onClick={() => onNavigate('quiz')}>
                  🧠 ขั้นที่ 4: ทำ Question
                </button>
              </div>
            </div>

            <div className="tp-spacer-bottom" />
          </div>
        </div>
      </div>

      {focusMode && (
        <div className="focus-mini-bar" role="toolbar" aria-label="แถบควบคุม Focus Mode">
          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? 'หยุดเลื่อนสคริปต์' : 'เริ่มเลื่อนสคริปต์'}
          >
            {isPlaying ? '⏸ หยุด' : '▶ เล่น'}
          </button>
          <div className="focus-mini-bar__speed">
            <button
              type="button"
              className="ghost-btn"
              onClick={() =>
                setPrefs((p) => ({ ...p, speed: Math.max(0.3, Number((p.speed - 0.1).toFixed(1))) }))
              }
              aria-label="ลดความเร็ว"
            >
              −
            </button>
            <span>{prefs.speed.toFixed(1)}x</span>
            <button
              type="button"
              className="ghost-btn"
              onClick={() =>
                setPrefs((p) => ({ ...p, speed: Math.min(2.5, Number((p.speed + 0.1).toFixed(1))) }))
              }
              aria-label="เพิ่มความเร็ว"
            >
              +
            </button>
          </div>
          {onOpenInspector && (
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={onOpenInspector}
              aria-label="เปิดพจนานุกรมและคลังคำ"
            >
              📖 คำศัพท์
            </button>
          )}
          {onExitFocus && (
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={onExitFocus}
              aria-label="ออกจาก Focus Mode"
            >
              ✕ ออก (Esc)
            </button>
          )}
        </div>
      )}
    </section>
  );
}

export default memo(TeleprompterStage);

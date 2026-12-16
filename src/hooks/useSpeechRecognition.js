import { useCallback, useEffect, useRef, useState } from 'react';

const getRecognitionCtor = () =>
  typeof window !== 'undefined'
    ? window.SpeechRecognition || window.webkitSpeechRecognition || null
    : null;

/**
 * Continuous English speech recognition (webkitSpeechRecognition).
 * onResult({ sessionId, text }) receives the full transcript (final + interim) of the
 * current recognition session. Chrome ends sessions after silence; the hook restarts
 * automatically and bumps sessionId so callers can reset their word offsets.
 */
export function useSpeechRecognition({ lang = 'en-US', onResult } = {}) {
  const Ctor = getRecognitionCtor();
  const supported = Boolean(Ctor);
  const [listening, setListening] = useState(false);
  const [error, setError] = useState(null);

  const recRef = useRef(null);
  const wantRef = useRef(false);
  const sessionRef = useRef(0);
  const onResultRef = useRef(onResult);
  onResultRef.current = onResult;

  const startSession = useCallback(() => {
    if (!Ctor || recRef.current) return;
    const rec = new Ctor();
    rec.lang = lang;
    rec.continuous = true;
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    sessionRef.current += 1;
    const sessionId = sessionRef.current;

    rec.onresult = (event) => {
      let text = '';
      for (let i = 0; i < event.results.length; i += 1) {
        text += `${event.results[i][0].transcript} `;
      }
      onResultRef.current?.({ sessionId, text });
    };
    rec.onerror = (event) => {
      if (event.error === 'no-speech' || event.error === 'aborted') return;
      setError(event.error);
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        wantRef.current = false;
      }
    };
    rec.onend = () => {
      recRef.current = null;
      if (wantRef.current) {
        startSession();
      } else {
        setListening(false);
      }
    };

    recRef.current = rec;
    try {
      rec.start();
      setListening(true);
    } catch {
      recRef.current = null;
    }
  }, [Ctor, lang]);

  const start = useCallback(() => {
    setError(null);
    wantRef.current = true;
    startSession();
  }, [startSession]);

  const stop = useCallback(() => {
    wantRef.current = false;
    recRef.current?.stop();
    setListening(false);
  }, []);

  useEffect(
    () => () => {
      wantRef.current = false;
      recRef.current?.abort();
    },
    []
  );

  return { supported, listening, error, start, stop };
}

import { useCallback, useRef } from 'react';
import { useSpeechRecognition } from './useSpeechRecognition.js';

export function useSpeechInput(value, setValue) {
  const baseRef = useRef('');
  const sessionsRef = useRef({});

  const onResult = useCallback(
    ({ sessionId, text }) => {
      sessionsRef.current[sessionId] = text.replace(/\s+/g, ' ').trim();
      setValue([baseRef.current, ...Object.values(sessionsRef.current)].filter(Boolean).join(' '));
    },
    [setValue]
  );

  const { supported, listening, error, start, stop } = useSpeechRecognition({ onResult });

  const toggle = () => {
    if (listening) {
      stop();
      return;
    }
    baseRef.current = value.trim();
    sessionsRef.current = {};
    start();
  };

  return { supported, listening, error, toggle, stop };
}

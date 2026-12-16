import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { isLineUserAgent } from '../utils/liffClient.js';

function detectWebGL() {
  try {
    const canvas = document.createElement('canvas');
    const gl2 = canvas.getContext('webgl2');
    const gl = gl2 || canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return { supported: false, version: null, renderer: null, maxTextureSize: null };
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
    return {
      supported: true,
      version: gl2 ? 'webgl2' : 'webgl1',
      renderer: String(renderer),
      maxTextureSize: gl.getParameter(gl.MAX_TEXTURE_SIZE),
    };
  } catch (err) {
    return { supported: false, version: null, renderer: null, maxTextureSize: null, error: String(err) };
  }
}

function detectStorage() {
  try {
    const key = '__oxford_diag__';
    window.localStorage.setItem(key, '1');
    window.localStorage.removeItem(key);
    return true;
  } catch (err) {
    return false;
  }
}

function measureFps(durationMs = 3000) {
  return new Promise((resolve) => {
    let frames = 0;
    let worst = 0;
    let last = performance.now();
    const start = last;
    const tick = (now) => {
      frames += 1;
      worst = Math.max(worst, now - last);
      last = now;
      if (now - start < durationMs) requestAnimationFrame(tick);
      else resolve({ fps: Math.round((frames * 1000) / (now - start)), worstFrameMs: Math.round(worst) });
    };
    requestAnimationFrame(tick);
  });
}

function collectStatic(liff) {
  const ua = navigator.userAgent;
  return {
    collectedAt: new Date().toISOString(),
    userAgent: ua,
    isLineApp: isLineUserAgent(ua),
    viewport: { width: window.innerWidth, height: window.innerHeight, dpr: window.devicePixelRatio },
    hardwareConcurrency: navigator.hardwareConcurrency || null,
    deviceMemoryGb: navigator.deviceMemory || null,
    webgl: detectWebGL(),
    speechRecognition: Boolean(window.SpeechRecognition || window.webkitSpeechRecognition),
    speechSynthesis: Boolean(window.speechSynthesis),
    speechVoicesEn: window.speechSynthesis
      ? window.speechSynthesis.getVoices().filter((v) => v.lang?.toLowerCase().startsWith('en')).length
      : 0,
    getUserMedia: Boolean(navigator.mediaDevices?.getUserMedia),
    secureContext: window.isSecureContext,
    localStorage: detectStorage(),
    liff: {
      status: liff?.status || 'unknown',
      mode: liff?.mode || 'local',
      reason: liff?.reason || null,
      inClient: Boolean(liff?.inClient),
      loggedIn: Boolean(liff?.loggedIn),
      os: liff?.os || null,
      liffVersion: liff?.liffVersion || null,
      error: liff?.error || null,
    },
  };
}

function Row({ label, value, ok }) {
  const mark = ok === undefined ? '•' : ok ? '✅' : '❌';
  return (
    <tr>
      <th scope="row">{label}</th>
      <td>
        {mark} {value}
      </td>
    </tr>
  );
}

export default function WebViewDiagnostics({ liff, onClose }) {
  const [info, setInfo] = useState(() => collectStatic(liff));
  const [fps, setFps] = useState(null);
  const [mic, setMic] = useState({ state: 'idle', detail: null });
  const [recog, setRecog] = useState({ state: 'idle', detail: null });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setInfo(collectStatic(liff));
  }, [liff]);

  useEffect(() => {
    let alive = true;
    measureFps().then((r) => alive && setFps(r));
    return () => {
      alive = false;
    };
  }, []);

  const testMic = useCallback(async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      setMic({ state: 'fail', detail: 'getUserMedia ไม่รองรับ' });
      return;
    }
    setMic({ state: 'testing', detail: null });
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((t) => t.stop());
      setMic({ state: 'ok', detail: 'ได้สิทธิ์ไมค์' });
    } catch (err) {
      setMic({ state: 'fail', detail: `${err?.name || 'Error'}: ${err?.message || ''}`.trim() });
    }
  }, []);

  const testRecognition = useCallback(() => {
    const Ctor = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Ctor) {
      setRecog({ state: 'fail', detail: 'SpeechRecognition ไม่รองรับ' });
      return;
    }
    setRecog({ state: 'testing', detail: 'พูดคำว่า "hello" ภายใน 6 วินาที' });
    let done = false;
    const r = new Ctor();
    r.lang = 'en-US';
    r.interimResults = false;
    r.maxAlternatives = 1;
    const finish = (next) => {
      if (done) return;
      done = true;
      setRecog(next);
      try {
        r.abort();
      } catch (err) {
        return;
      }
    };
    r.onresult = (e) => finish({ state: 'ok', detail: `ได้ยิน: "${e.results?.[0]?.[0]?.transcript || ''}"` });
    r.onerror = (e) => finish({ state: 'fail', detail: `error: ${e.error}` });
    r.onend = () => finish({ state: 'fail', detail: 'จบโดยไม่ได้ผลลัพธ์ (no-speech)' });
    setTimeout(() => finish({ state: 'fail', detail: 'timeout 6 วินาที' }), 6000);
    try {
      r.start();
    } catch (err) {
      finish({ state: 'fail', detail: String(err) });
    }
  }, []);

  const report = useMemo(() => ({ ...info, fps, micTest: mic, recognitionTest: recog }), [info, fps, mic, recog]);

  const copyReport = useCallback(async () => {
    const text = JSON.stringify(report, null, 2);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch (err) {
      window.prompt('คัดลอกผลทดสอบ', text);
    }
  }, [report]);

  const verdict3d = info.webgl.supported && fps && fps.fps >= 30;
  const verdictVoice = mic.state === 'ok' && recog.state === 'ok';

  return (
    <section className="webview-diag" aria-label="WebView Diagnostics">
      <header className="webview-diag__head">
        <h2>🔧 WebView Diagnostics</h2>
        <button type="button" className="btn btn--ghost btn--sm" onClick={onClose}>
          ปิด
        </button>
      </header>
      <p className="webview-diag__hint">
        เปิดหน้านี้ใน LINE ด้วย <code>?debug=webview</code> แล้วกดทดสอบไมค์ + Speech จากนั้นกดคัดลอกผลไปบันทึกใน docs/PHASE0_WEBVIEW_TEST.md
      </p>
      <table className="webview-diag__table">
        <tbody>
          <Row label="เปิดใน LINE app" value={info.isLineApp ? 'ใช่' : 'ไม่ใช่'} ok={info.isLineApp} />
          <Row
            label="LIFF"
            value={`${info.liff.status} / ${info.liff.mode}${info.liff.reason ? ` (${info.liff.reason})` : ''}`}
            ok={info.liff.mode === 'liff'}
          />
          <Row
            label="WebGL"
            value={info.webgl.supported ? `${info.webgl.version} • ${info.webgl.renderer}` : 'ไม่รองรับ'}
            ok={info.webgl.supported}
          />
          <Row
            label="FPS (3 วินาที)"
            value={fps ? `${fps.fps} fps • เฟรมช้าสุด ${fps.worstFrameMs} ms` : 'กำลังวัด…'}
            ok={fps ? fps.fps >= 30 : undefined}
          />
          <Row
            label="Viewport"
            value={`${info.viewport.width}×${info.viewport.height} @${info.viewport.dpr}x`}
          />
          <Row label="localStorage" value={info.localStorage ? 'เขียนได้' : 'เขียนไม่ได้'} ok={info.localStorage} />
          <Row label="Secure context (HTTPS)" value={String(info.secureContext)} ok={info.secureContext} />
          <Row label="speechSynthesis" value={`${info.speechSynthesis} • เสียง EN ${info.speechVoicesEn}`} ok={info.speechSynthesis} />
          <Row label="SpeechRecognition" value={String(info.speechRecognition)} ok={info.speechRecognition} />
          <Row label="getUserMedia" value={String(info.getUserMedia)} ok={info.getUserMedia} />
          <Row
            label="ทดสอบไมค์"
            value={`${mic.state}${mic.detail ? ` — ${mic.detail}` : ''}`}
            ok={mic.state === 'ok' ? true : mic.state === 'fail' ? false : undefined}
          />
          <Row
            label="ทดสอบ Speech Recognition"
            value={`${recog.state}${recog.detail ? ` — ${recog.detail}` : ''}`}
            ok={recog.state === 'ok' ? true : recog.state === 'fail' ? false : undefined}
          />
        </tbody>
      </table>
      <div className="webview-diag__actions">
        <button type="button" className="btn btn--primary btn--sm" onClick={testMic}>
          🎙️ ทดสอบไมค์
        </button>
        <button type="button" className="btn btn--accent btn--sm" onClick={testRecognition}>
          🗣️ ทดสอบ Speech Recognition
        </button>
        <button type="button" className="btn btn--ghost btn--sm" onClick={copyReport}>
          {copied ? '✓ คัดลอกแล้ว' : '📋 คัดลอกผล (JSON)'}
        </button>
      </div>
      <ul className="webview-diag__verdict">
        <li>3D (Teleprompter / Brain): {fps ? (verdict3d ? '✅ ใช้ได้' : '⚠️ ต้องลดคุณภาพหรือมีโหมด 2D') : 'กำลังวัด…'}</li>
        <li>
          Speech Shadowing ใน LIFF:{' '}
          {mic.state === 'idle' || recog.state === 'idle'
            ? 'ยังไม่ได้ทดสอบ'
            : verdictVoice
              ? '✅ ใช้ได้ ไม่จำเป็นต้องทำ Voice ผ่านแชท'
              : '❌ ใช้ไม่ได้ ต้องใช้ Voice Shadowing ผ่าน LINE Audio Message (Phase 3)'}
        </li>
      </ul>
    </section>
  );
}

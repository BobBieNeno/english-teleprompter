import React from 'react';

const ERROR_TEXT = {
  'not-allowed': 'ยังไม่ได้อนุญาตให้ใช้ไมค์ เปิดสิทธิ์ในเบราว์เซอร์แล้วลองใหม่',
  'service-not-allowed': 'เบราว์เซอร์นี้ไม่ให้ใช้ระบบฟังเสียง',
  'audio-capture': 'หาไมค์ไม่เจอ ตรวจสอบว่าเสียบไมค์แล้ว',
  network: 'ระบบฟังเสียงต้องใช้อินเทอร์เน็ต ตรวจการเชื่อมต่อแล้วลองใหม่',
};

export default function MicButton({ speech }) {
  if (!speech.supported) {
    return <span className="practice-mic-note">เบราว์เซอร์นี้ยังใช้ไมค์ไม่ได้ พิมพ์แทนได้</span>;
  }
  return (
    <>
      <button
        type="button"
        className={`btn ${speech.listening ? 'btn--danger' : 'btn--accent'}`}
        aria-pressed={speech.listening}
        onClick={speech.toggle}
      >
        {speech.listening ? '⏹ หยุดไมค์' : '🎙️ พูดใส่ไมค์'}
      </button>
      {speech.error && (
        <span className="practice-mic-note" role="alert">
          {ERROR_TEXT[speech.error] || `ไมค์มีปัญหา (${speech.error}) ลองใหม่อีกครั้ง`}
        </span>
      )}
    </>
  );
}

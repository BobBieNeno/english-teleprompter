import React, { useRef, useState } from 'react';
import { useFocusTrap } from '../hooks/useFocusTrap.js';

export default function AuthModal({ cloud, onClose }) {
  const modalRef = useRef(null);
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useFocusTrap(modalRef, true, onClose);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const u = username.trim();
    if (u.length < 3) {
      setError('ชื่อผู้ใช้ต้องมีอย่างน้อย 3 ตัวอักษร (a-z, 0-9, _, ., -)');
      return;
    }
    if (password.length < 6) {
      setError('รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร');
      return;
    }

    setBusy(true);
    try {
      if (mode === 'register') {
        await cloud.register(u, password);
      } else {
        await cloud.login(u, password);
      }
      onClose();
    } catch (err) {
      setError(err?.message || 'ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth-backdrop" onClick={onClose}>
      <div
        ref={modalRef}
        className="auth-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="auth-modal__head">
          <h3 id="auth-modal-title">
            {cloud.user ? '☁️ บัญชี & ซิงก์ข้อมูล Neon' : '🔐 เข้าสู่ระบบ / สมัครสมาชิก'}
          </h3>
          <button
            type="button"
            className="auth-modal__close"
            onClick={onClose}
            aria-label="ปิดหน้าต่างบัญชี"
          >
            ✕
          </button>
        </div>

        {cloud.user ? (
          <div className="auth-account">
            <div className="auth-account__card">
              <span className="auth-account__avatar">{cloud.user.username.slice(0, 2).toUpperCase()}</span>
              <div>
                <strong>@{cloud.user.username}</strong>
                <small>
                  สถานะ:{' '}
                  {cloud.syncStatus === 'syncing' && '⟳ กำลังซิงก์…'}
                  {cloud.syncStatus === 'synced' && '✓ ซิงก์ขึ้น Neon แล้ว'}
                  {cloud.syncStatus === 'error' && `⚠️ ${cloud.syncError || 'ซิงก์ไม่สำเร็จ'}`}
                  {cloud.syncStatus === 'idle' && 'พร้อมซิงก์'}
                </small>
                {cloud.lastSyncedAt && (
                  <small>อัปเดตล่าสุด: {cloud.lastSyncedAt.toLocaleTimeString('th-TH')}</small>
                )}
              </div>
            </div>
            <p className="auth-hint">
              แผนเรียน 5 สัปดาห์, คลังคำศัพท์, SRS และคะแนน Quiz จะถูกซิงก์ขึ้น PostgreSQL (Neon) อัตโนมัติเมื่อมีการเปลี่ยนแปลง
            </p>
            <div className="auth-account__actions">
              <button
                type="button"
                className="btn btn--primary"
                disabled={cloud.syncStatus === 'syncing'}
                onClick={() => cloud.syncNow()}
              >
                🔄 ซิงก์ตอนนี้
              </button>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => {
                  cloud.logout();
                  onClose();
                }}
              >
                ออกจากระบบ
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="auth-tabs">
              <button
                type="button"
                className={mode === 'login' ? 'is-active' : ''}
                onClick={() => {
                  setMode('login');
                  setError('');
                }}
              >
                เข้าสู่ระบบ
              </button>
              <button
                type="button"
                className={mode === 'register' ? 'is-active' : ''}
                onClick={() => {
                  setMode('register');
                  setError('');
                }}
              >
                สมัครสมาชิกใหม่
              </button>
            </div>

            {!cloud.apiBase && (
              <div className="auth-warn">
                ⚠️ เว็บเวอร์ชันนี้ยังไม่ได้ตั้งค่า <code>VITE_API_URL</code> — หากใช้งานบนเครื่องตัวเองให้เปิดผ่าน{' '}
                <code>http://localhost:5173</code> คู่กับ <code>backend-go</code> พอร์ต 8080
              </div>
            )}

            <form className="auth-form" onSubmit={handleSubmit}>
              <label>
                <span>ชื่อผู้ใช้ (Username)</span>
                <input
                  type="text"
                  autoComplete="username"
                  placeholder="เช่น bank_dev"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  disabled={busy}
                  autoFocus
                />
              </label>
              <label>
                <span>รหัสผ่าน (Password)</span>
                <input
                  type="password"
                  autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                  placeholder="อย่างน้อย 6 ตัวอักษร"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={busy}
                />
              </label>

              {error && <p className="auth-error">{error}</p>}

              <button type="submit" className="btn btn--primary btn--block" disabled={busy || !cloud.apiBase}>
                {busy
                  ? 'กำลังเชื่อมต่อ… (ครั้งแรกอาจรอ 20–40 วิ)'
                  : mode === 'register'
                    ? 'สมัครและซิงก์ข้อมูลทันที'
                    : 'เข้าสู่ระบบ'}
              </button>
            </form>
            <p className="auth-hint">
              ใช้แค่ชื่อผู้ใช้และรหัสผ่าน (ไม่ต้องใช้อีเมล) • ข้อมูลที่ฝึกไว้ในเครื่องจะถูกซิงก์ขึ้น Neon ให้อัตโนมัติหลังล็อกอิน
            </p>
          </>
        )}
      </div>
    </div>
  );
}

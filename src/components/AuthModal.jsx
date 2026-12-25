import React, { useRef, useState } from 'react';
import { useFocusTrap } from '../hooks/useFocusTrap.js';
import { DICTIONARY_SIZE_LABEL } from '../data/oxfordNewsData.js';

const ACTION_LABELS = {
  lesson_complete: '✅ จบบทเรียน',
  vocab_mastered: '🃏 ท่องจำศัพท์',
  word_saved: '★ บันทึกคำศัพท์',
  quiz_complete: '🧠 ทำ Quiz',
  story_complete: '📖 อ่านข่าวจบ',
  login: '🔐 เข้าสู่ระบบ',
};

export default function AuthModal({ cloud, onClose }) {
  const modalRef = useRef(null);
  const fileInputRef = useRef(null);
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [backupMsg, setBackupMsg] = useState('');

  useFocusTrap(modalRef, true, onClose);

  const handleExport = () => {
    setBackupMsg('');
    const data = cloud.exportBackup();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `oxford-teleprompter-backup-${data.username}-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupMsg('💾 ดาวน์โหลดไฟล์สำรองข้อมูลเรียบร้อยแล้ว');
  };

  const handleImportFile = async (e) => {
    setBackupMsg('');
    setError('');
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      cloud.importBackup(parsed);
      setBackupMsg('✅ กู้คืนข้อมูลสำเร็จแล้ว (หากล็อกอินอยู่ ระบบจะซิงก์ขึ้น Neon อัตโนมัติ)');
    } catch (err) {
      setError(err?.message || 'อ่านไฟล์สำรองไม่สำเร็จ');
    } finally {
      e.target.value = '';
    }
  };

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
              แผนเรียน 10 สัปดาห์, คลังคำศัพท์, ท่องศัพท์ Oxford {DICTIONARY_SIZE_LABEL} คำ, SRS และคะแนน Quiz จะถูกซิงก์ขึ้น PostgreSQL (Neon) อัตโนมัติ (ออกจากระบบจะล้างข้อมูลเครื่องนี้เพื่อความปลอดภัยบนเครื่องสาธารณะ)
            </p>

            {cloud.recentActivity?.length > 0 && (
              <div className="auth-activity">
                <strong>📜 ประวัติการเรียนล่าสุด (Neon)</strong>
                <ul>
                  {cloud.recentActivity.slice(0, 5).map((item) => (
                    <li key={item.id}>
                      <span>
                        {ACTION_LABELS[item.action] || item.action}
                        {item.refId ? ` • ${item.refId}` : ''}
                      </span>
                      <small>{new Date(item.createdAt).toLocaleString('th-TH', { dateStyle: 'short', timeStyle: 'short' })}</small>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="auth-backup">
              <button type="button" className="btn btn--ghost btn--sm" onClick={handleExport}>
                💾 สำรองไฟล์ JSON
              </button>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => fileInputRef.current?.click()}
              >
                📂 กู้คืนจากไฟล์
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                style={{ display: 'none' }}
                onChange={handleImportFile}
              />
            </div>
            {backupMsg && <p className="auth-ok">{backupMsg}</p>}
            {error && <p className="auth-error">{error}</p>}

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

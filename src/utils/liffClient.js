const LIFF_ID = (import.meta.env.VITE_LIFF_ID || '').trim();

const LOCAL_RESULT = Object.freeze({
  mode: 'local',
  reason: 'no-liff-id',
  inClient: false,
  loggedIn: false,
  profile: null,
  os: null,
  liffVersion: null,
  error: null,
});

let initPromise = null;
let liffInstance = null;

export function isLineUserAgent(ua = typeof navigator !== 'undefined' ? navigator.userAgent : '') {
  return /\bLine\//i.test(ua);
}

export function hasLiffId() {
  return LIFF_ID.length > 0;
}

async function doInit() {
  if (!hasLiffId()) return LOCAL_RESULT;
  try {
    const { default: liff } = await import('@line/liff');
    await liff.init({ liffId: LIFF_ID });
    liffInstance = liff;
    const inClient = liff.isInClient();
    const loggedIn = liff.isLoggedIn();
    let profile = null;
    if (loggedIn) {
      try {
        const p = await liff.getProfile();
        profile = { userId: p.userId, displayName: p.displayName, pictureUrl: p.pictureUrl || null };
      } catch (err) {
        profile = null;
      }
    }
    return {
      mode: inClient || loggedIn ? 'liff' : 'local',
      reason: inClient || loggedIn ? null : 'external-browser-not-logged-in',
      inClient,
      loggedIn,
      profile,
      os: liff.getOS ? liff.getOS() : null,
      liffVersion: liff.getVersion ? liff.getVersion() : null,
      error: null,
    };
  } catch (err) {
    liffInstance = null;
    return { ...LOCAL_RESULT, reason: 'init-failed', error: err?.message || String(err) };
  }
}

export function initLiff() {
  if (!initPromise) initPromise = doInit();
  return initPromise;
}

export function getLiff() {
  return liffInstance;
}

export async function getIdToken() {
  const result = await initLiff();
  if (result.mode !== 'liff' || !liffInstance) return null;
  return liffInstance.getIDToken() || null;
}

export async function sendMessagesToChat(messages) {
  const result = await initLiff();
  if (result.mode !== 'liff' || !liffInstance) return { ok: false, reason: 'not-in-liff' };
  if (!result.inClient) return { ok: false, reason: 'not-in-line-client' };
  try {
    await liffInstance.sendMessages(Array.isArray(messages) ? messages : [messages]);
    return { ok: true, reason: null };
  } catch (err) {
    return { ok: false, reason: err?.message || String(err) };
  }
}

export async function shareWithTargetPicker(messages) {
  const result = await initLiff();
  if (result.mode !== 'liff' || !liffInstance) return { ok: false, reason: 'not-in-liff' };
  if (!liffInstance.isApiAvailable('shareTargetPicker')) return { ok: false, reason: 'share-target-picker-unavailable' };
  try {
    const res = await liffInstance.shareTargetPicker(Array.isArray(messages) ? messages : [messages]);
    return res ? { ok: true, reason: null } : { ok: false, reason: 'cancelled' };
  } catch (err) {
    return { ok: false, reason: err?.message || String(err) };
  }
}

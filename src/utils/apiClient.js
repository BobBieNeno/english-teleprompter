// REST client for backend-go (Golang + GORM + Neon PostgreSQL)

const REQUEST_TIMEOUT_MS = 45000; // Render free tier cold-start can take 20-40s
const DEFAULT_PROD_API_URL = 'https://english-teleprompter.onrender.com';

export function getApiBaseUrl() {
  const configured = (import.meta.env?.VITE_API_URL || '').trim().replace(/\/+$/, '');
  if (configured) return configured;
  if (typeof window !== 'undefined') {
    const host = window.location.hostname;
    if (host === 'localhost' || host === '127.0.0.1') {
      return 'http://localhost:8080';
    }
  }
  return DEFAULT_PROD_API_URL;
}

async function apiRequest(path, { method = 'GET', token = '', body = null } = {}) {
  const base = getApiBaseUrl();
  if (!base) {
    const err = new Error('ยังไม่ได้ตั้งค่า VITE_API_URL สำหรับเซิร์ฟเวอร์ภายนอก (กำลังใช้โหมดบันทึกในเครื่อง)');
    err.code = 'NO_API_URL';
    throw err;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const headers = {};
    if (body !== null) headers['Content-Type'] = 'application/json';
    if (token) headers.Authorization = `Bearer ${token}`;

    const res = await fetch(`${base}${path}`, {
      method,
      headers,
      body: body !== null ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });

    const text = await res.text();
    let data = null;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = null;
    }

    if (!res.ok) {
      const err = new Error(data?.error || `Server error (${res.status})`);
      err.status = res.status;
      err.code = res.status === 401 ? 'UNAUTHORIZED' : 'HTTP_ERROR';
      throw err;
    }
    return data;
  } catch (e) {
    if (e?.name === 'AbortError') {
      const err = new Error('เชื่อมต่อเซิร์ฟเวอร์นานเกินกำหนด (timeout)');
      err.code = 'TIMEOUT';
      throw err;
    }
    throw e;
  } finally {
    clearTimeout(timer);
  }
}

export function apiRegister(username, password) {
  return apiRequest('/api/auth/register', { method: 'POST', body: { username, password } });
}

export function apiLogin(username, password) {
  return apiRequest('/api/auth/login', { method: 'POST', body: { username, password } });
}

export function apiMe(token) {
  return apiRequest('/api/me', { token });
}

export function apiGetStudyPlan(token) {
  return apiRequest('/api/study-plan', { token });
}

export function apiSaveStudyPlan(token, payload) {
  return apiRequest('/api/study-plan', { method: 'PUT', token, body: payload });
}

export function apiGetProgress(token) {
  return apiRequest('/api/progress', { token });
}

export function apiSaveProgress(token, payload) {
  return apiRequest('/api/progress', { method: 'PUT', token, body: payload });
}

export function apiGetActivity(token, limit = 15) {
  return apiRequest(`/api/activity?limit=${limit}`, { token });
}

export function apiLogActivity(token, payload) {
  return apiRequest('/api/activity', { method: 'POST', token, body: payload });
}

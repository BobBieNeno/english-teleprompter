// Local-date helpers (YYYY-MM-DD in the user's own timezone) for SRS & weekly stats.

const pad = (n) => String(n).padStart(2, '0');

export function toDateKey(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function todayKey() {
  return toDateKey(new Date());
}

export function addDays(dateKey, days) {
  const [y, m, d] = dateKey.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  date.setDate(date.getDate() + days);
  return toDateKey(date);
}

/** Returns the last `n` date keys, oldest first, ending today. */
export function lastNDays(n) {
  const today = todayKey();
  const keys = [];
  for (let i = n - 1; i >= 0; i -= 1) keys.push(addDays(today, -i));
  return keys;
}

const TH_WEEKDAYS = ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'];

export function thaiWeekday(dateKey) {
  const [y, m, d] = dateKey.split('-').map(Number);
  return TH_WEEKDAYS[new Date(y, m - 1, d).getDay()];
}

export function daysBetween(fromKey, toKey) {
  const [y1, m1, d1] = fromKey.split('-').map(Number);
  const [y2, m2, d2] = toKey.split('-').map(Number);
  const ms = new Date(y2, m2 - 1, d2) - new Date(y1, m1 - 1, d1);
  return Math.round(ms / 86400000);
}

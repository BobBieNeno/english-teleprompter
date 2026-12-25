export const DEEP_LINK_TABS = ['teleprompter', 'summary', 'grammar', 'brain', 'quiz', 'review', 'plan', 'stories', 'vocab', 'practice'];

function readParams(search) {
  const params = new URLSearchParams(search || '');
  const liffState = params.get('liff.state');
  if (liffState) {
    const inner = liffState.includes('?') ? liffState.slice(liffState.indexOf('?')) : liffState;
    new URLSearchParams(inner).forEach((value, key) => {
      if (!params.has(key)) params.set(key, value);
    });
  }
  return params;
}

export function resolveStoryIndex(rawStory, stories) {
  if (rawStory == null || rawStory === '') return null;
  const value = String(rawStory).trim();
  if (/^\d+$/.test(value)) {
    const idx = Number(value) - 1;
    return idx >= 0 && idx < stories.length ? idx : null;
  }
  const idx = stories.findIndex((s) => s.id === value);
  return idx >= 0 ? idx : null;
}

export function sanitizeWord(rawWord) {
  if (!rawWord) return null;
  const cleaned = String(rawWord).toLowerCase().replace(/[^a-z'-]/g, '').slice(0, 40);
  return cleaned || null;
}

export function parseDeepLink(search, stories) {
  const params = readParams(search);
  const rawTab = (params.get('tab') || '').toLowerCase();
  const tab = DEEP_LINK_TABS.includes(rawTab) ? rawTab : null;
  const storyIdx = resolveStoryIndex(params.get('story'), stories);
  const word = sanitizeWord(params.get('word'));
  const debug = params.get('debug') === 'webview';
  return { tab, storyIdx, word, debug };
}

export function buildDeepLinkSearch({ tab, storyId, word, debug }) {
  const params = new URLSearchParams();
  if (tab && tab !== 'teleprompter') params.set('tab', tab);
  if (storyId) params.set('story', storyId);
  if (word) params.set('word', word);
  if (debug) params.set('debug', 'webview');
  const query = params.toString();
  return query ? `?${query}` : '';
}

export function replaceUrlSearch(search) {
  if (typeof window === 'undefined' || !window.history?.replaceState) return;
  const { pathname, hash } = window.location;
  const next = `${pathname}${search}${hash}`;
  const current = `${pathname}${window.location.search}${hash}`;
  if (next !== current) window.history.replaceState(window.history.state, '', next);
}

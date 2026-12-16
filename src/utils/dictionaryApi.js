// Free Dictionary API + MyMemory Thai translation with in-memory cache and request cancellation.

const FALLBACK_MEANING_PREFIX = 'คำศัพท์ในบริบท';
const cache = new Map();
let activeController = null;

function mergeLive(baseInfo, raw) {
  const needsThai = (baseInfo.meaning || '').startsWith(FALLBACK_MEANING_PREFIX);
  return {
    ...baseInfo,
    ipa: raw.ipa || baseInfo.ipa,
    pos: raw.posEn ? `${raw.posEn} (${baseInfo.pos})` : baseInfo.pos,
    meaning: needsThai && raw.thai ? raw.thai : baseInfo.meaning,
    example: raw.example || baseInfo.example || '',
    definitionEn: raw.definitionEn || '',
    audioUrl: raw.audioUrl || '',
    fromLiveApi: true,
  };
}

/**
 * Fetch live data for a word. Returns the merged word object, or null when the
 * request was superseded by a newer click (aborted) or failed completely.
 */
export async function fetchLiveWord(cleanWord, baseInfo) {
  if (!cleanWord) return null;
  const key = cleanWord.toLowerCase();
  const needsThai = (baseInfo.meaning || '').startsWith(FALLBACK_MEANING_PREFIX);

  const cached = cache.get(key);
  if (cached && (!needsThai || cached.thai)) return mergeLive(baseInfo, cached);

  if (activeController) activeController.abort();
  const controller = new AbortController();
  activeController = controller;
  const { signal } = controller;

  const requests = [
    fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(key)}`, { signal }),
  ];
  // Only call the translation API when the offline dictionary has no Thai meaning.
  if (needsThai) {
    requests.push(
      fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(key)}&langpair=en|th`,
        { signal }
      )
    );
  }

  try {
    const [dictRes, thRes] = await Promise.allSettled(requests);
    if (signal.aborted) return null;

    const raw = { ipa: '', posEn: '', definitionEn: '', example: '', audioUrl: '', thai: '' };

    if (dictRes.status === 'fulfilled' && dictRes.value.ok) {
      const data = await dictRes.value.json();
      const entry = Array.isArray(data) ? data[0] : null;
      if (entry) {
        raw.ipa = entry.phonetic || entry.phonetics?.find((p) => p.text)?.text || '';
        raw.audioUrl = entry.phonetics?.find((p) => p.audio)?.audio || '';
        const firstMeaning = entry.meanings?.[0];
        if (firstMeaning) {
          raw.posEn = firstMeaning.partOfSpeech || '';
          const firstDef = firstMeaning.definitions?.[0];
          if (firstDef) {
            raw.definitionEn = firstDef.definition || '';
            raw.example = firstDef.example || '';
          }
        }
      }
    }

    if (thRes && thRes.status === 'fulfilled' && thRes.value.ok) {
      const thJson = await thRes.value.json();
      raw.thai = thJson?.responseData?.translatedText || '';
    }

    if (signal.aborted) return null;
    cache.set(key, cached ? { ...cached, ...raw } : raw);
    return mergeLive(baseInfo, cache.get(key));
  } catch {
    return null; // keep offline dictionary data
  } finally {
    if (activeController === controller) activeController = null;
  }
}

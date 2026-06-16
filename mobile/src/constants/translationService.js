/**
 * TranslationService — Full-text translation for BJCC Mobile
 * ─────────────────────────────────────────────────────────────
 * Uses Google Translate's free endpoint (no API key required).
 * Results are cached in-memory so each text is only fetched once.
 *
 * Falls back to offline word-substitution (offlineTranslator) on error.
 */

import { translateOffline } from './offlineTranslator';

// ── Google Translate language code mapping ───────────────────
// Some BJCC language codes differ from Google's codes
const GT_LANG_MAP = {
  en:  'en',
  hi:  'hi',
  bn:  'bn',
  te:  'te',
  mr:  'mr',
  ta:  'ta',
  gu:  'gu',
  kn:  'kn',
  ml:  'ml',
  pa:  'pa',
  or:  'or',
  as:  'as',
  mai: 'mai',
  sa:  'sa',
  sd:  'sd',
  ne:  'ne',
  doi: 'doi',   // Dogri — supported by Google Translate
  kok: 'gom',   // Konkani (Goan) — Google uses 'gom'
  bo:  'hi',    // Bodo — not supported by Google, fall back to Hindi
  mni: 'mni-Mtei', // Manipuri in Meitei script
  ur:  'ur',
  ks:  'ks',
};

// ── In-memory cache: key = `${lang}:${text}` ─────────────────
const cache = new Map();

/**
 * Translate a text string from English to the target language.
 * Returns the translated string. Uses cache if available.
 *
 * @param {string} text - Source text (English)
 * @param {string} lang - BJCC language code (e.g., 'ta', 'bn')
 * @returns {Promise<string>}
 */
export async function translateText(text, lang) {
  if (!text || !lang || lang === 'en') return text;

  // Chunk long texts — Google Translate URL has a length limit (~5000 chars)
  if (text.length > 4000) {
    const chunks = splitIntoChunks(text, 3500);
    const parts = await Promise.all(chunks.map(c => translateText(c, lang)));
    const result = parts.join(' ');
    const cacheKey = `${lang}:${text.slice(0, 200)}`;
    cache.set(cacheKey, result);
    return result;
  }

  const cacheKey = `${lang}:${text.slice(0, 200)}`;
  if (cache.has(cacheKey)) return cache.get(cacheKey);

  const gtLang = GT_LANG_MAP[lang];
  if (!gtLang) {
    // No Google mapping — return original text (don't use offline translator on long text)
    return text;
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000); // 10 s timeout

    const url =
      `https://translate.googleapis.com/translate_a/single` +
      `?client=gtx&sl=en&tl=${encodeURIComponent(gtLang)}&dt=t` +
      `&q=${encodeURIComponent(text)}`;

    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const json = await res.json();
    // Google returns: [ [[translated, original, ...], ...], ... ]
    const translated = (json[0] || [])
      .map(chunk => (chunk && chunk[0]) || '')
      .join('');

    if (translated) {
      cache.set(cacheKey, translated);
      return translated;
    }
    throw new Error('Empty response');
  } catch (_err) {
    // On failure, return original text — do NOT use offline word-substitutor
    // on long legal texts (it creates garbled repetitive output)
    return text;
  }
}

/**
 * Split text into chunks at sentence boundaries.
 */
function splitIntoChunks(text, maxLen) {
  const chunks = [];
  let current = '';
  const sentences = text.split(/(?<=[.!?])\s+/);
  for (const sentence of sentences) {
    if ((current + ' ' + sentence).length > maxLen && current.length > 0) {
      chunks.push(current.trim());
      current = sentence;
    } else {
      current += (current ? ' ' : '') + sentence;
    }
  }
  if (current.trim()) chunks.push(current.trim());
  return chunks.length > 0 ? chunks : [text];
}

/**
 * Translate multiple texts in parallel.
 * @param {string[]} texts
 * @param {string} lang
 * @returns {Promise<string[]>}
 */
export async function translateBatch(texts, lang) {
  return Promise.all(texts.map(t => translateText(t, lang)));
}

/**
 * Clear all cached translations (call on language reset if needed).
 */
export function clearTranslationCache() {
  cache.clear();
}

import { locales, type SupportedLocale } from './config';
import sk from '../messages/sk.json';
import rue from '../messages/rue.json';

/**
 * Locales that may be advertised to crawlers (hreflang alternates, sitemap,
 * indexable) — I18N-RUE. A locale whose UI chrome is still the Slovak
 * fallback must NOT be listed as a translation: search engines would index
 * /rue as a duplicate of /sk. It stays reachable by direct URL only until
 * section 1 of docs/RUE_TRANSLATION_WORKLIST.md (the chrome namespaces) is
 * fully filled — then it becomes public automatically, no code change.
 */
const CHROME_NAMESPACES = ['brand', 'nav', 'navGroups', 'footer', 'a11y', 'login', 'more', 'backHome'] as const;

/**
 * Every string leaf of the Slovak source has a non-empty counterpart. Walks
 * `source`, not the translation: a key later added to sk.json but absent from
 * rue.json counts as untranslated instead of being silently skipped.
 */
function allFilled(source: unknown, translation: unknown): boolean {
  if (source && typeof source === 'object') {
    const t = (translation && typeof translation === 'object' ? translation : {}) as Record<string, unknown>;
    return Object.entries(source).every(([k, v]) => allFilled(v, t[k]));
  }
  return typeof translation === 'string' && translation.trim() !== '';
}

const RUE_CHROME_COMPLETE = CHROME_NAMESPACES.every((ns) => allFilled(sk[ns], (rue as Record<string, unknown>)[ns]));

export const publicLocales: readonly SupportedLocale[] = locales.filter((l) => l !== 'rue' || RUE_CHROME_COMPLETE);

export function isPublicLocale(locale: string): boolean {
  return (publicLocales as readonly string[]).includes(locale);
}

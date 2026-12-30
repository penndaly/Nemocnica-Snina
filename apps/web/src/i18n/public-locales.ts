import { locales, type SupportedLocale } from './config';
import { RUE_REVIEWED_BY } from './rue-review';

/**
 * Locales that may be advertised (language switcher, hreflang alternates,
 * sitemap, indexable) — I18N-RUE. `rue` joins only when named humans have
 * signed off the assistant-drafted wording (./rue-review.ts). Until then a
 * production build renders Slovak on /rue (i18n/request.ts) with noindex, so
 * the draft never reaches a patient. Key parity with sk.json is asserted in
 * e2e/i18n.spec.ts (I11), not here: this module is in the client bundle and
 * must not pull message files into it.
 */
const RUE_LIVE = RUE_REVIEWED_BY.chrome.trim() !== '' && RUE_REVIEWED_BY.clinical.trim() !== '';

export const publicLocales: readonly SupportedLocale[] = locales.filter((l) => l !== 'rue' || RUE_LIVE);

export function isPublicLocale(locale: string): boolean {
  return (publicLocales as readonly string[]).includes(locale);
}

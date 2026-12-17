/**
 * Cookie consent state, kept in localStorage.
 * Only "necessary" storage (this record) is used today. Analytics and marketing are opt-in
 * categories: any future script in those categories must check `hasConsent()` before loading.
 */

export type ConsentCategory = 'analytics' | 'marketing';

export interface ConsentRecord {
  version: number;
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}

const STORAGE_KEY = 'acas-cookie-consent';
const CONSENT_VERSION = 1;
/** Ask again after 12 months. */
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

export const CONSENT_CHANGE_EVENT = 'acas:consent-change';
export const OPEN_COOKIE_SETTINGS_EVENT = 'acas:open-cookie-settings';

export function getConsent(): ConsentRecord | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ConsentRecord;
    if (parsed.version !== CONSENT_VERSION) return null;
    if (Date.now() - new Date(parsed.updatedAt).getTime() > MAX_AGE_MS) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveConsent(choice: Pick<ConsentRecord, 'analytics' | 'marketing'>): ConsentRecord {
  const record: ConsentRecord = {
    version: CONSENT_VERSION,
    necessary: true,
    analytics: choice.analytics,
    marketing: choice.marketing,
    updatedAt: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Storage unavailable (private mode etc.) — the choice still applies for this visit.
  }
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGE_EVENT, { detail: record }));
  return record;
}

export function hasConsent(category: ConsentCategory): boolean {
  return getConsent()?.[category] === true;
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT));
}

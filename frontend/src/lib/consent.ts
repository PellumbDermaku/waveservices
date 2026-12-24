export const CONSENT_KEY = 'wave-services-consent'
export const CONSENT_EVENT = 'wave-services-consent-change'

export type ConsentValue = 'accepted' | 'declined'

export function readConsent(): ConsentValue | null {
  try {
    const stored = localStorage.getItem(CONSENT_KEY)
    if (stored === 'accepted' || stored === 'declined') return stored
  } catch {
    return null
  }
  return null
}

export function writeConsent(value: ConsentValue) {
  try {
    localStorage.setItem(CONSENT_KEY, value)
  } catch {
    // The banner can still close for this visit if storage is unavailable.
  }
  window.dispatchEvent(new Event(CONSENT_EVENT))
}

export function clearConsent() {
  try {
    localStorage.removeItem(CONSENT_KEY)
  } catch {
    // Ignore storage errors and still reopen the banner.
  }
  window.dispatchEvent(new Event(CONSENT_EVENT))
}

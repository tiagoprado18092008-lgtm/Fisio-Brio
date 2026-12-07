/** Cookie consent state, stored in localStorage (guarded: storage may be unavailable). */
export type Consent = "accepted" | "rejected";

const KEY = "fisiobrio-consent";
export const CONSENT_EVENT = "fisiobrio:consent";
/** Fired by "Cookie settings" to show the banner again so the choice can be changed. */
export const REOPEN_EVENT = "fisiobrio:consent-reopen";

export function readConsent(): Consent | null {
  try {
    const v = window.localStorage.getItem(KEY);
    return v === "accepted" || v === "rejected" ? v : null;
  } catch {
    return null;
  }
}

export function writeConsent(value: Consent) {
  try {
    window.localStorage.setItem(KEY, value);
  } catch {
    // Storage blocked (private mode, disabled cookies): keep the choice for this page view only.
  }
  window.dispatchEvent(new CustomEvent<Consent>(CONSENT_EVENT, { detail: value }));
}

/** Show the cookie banner again (withdrawing consent must be as easy as giving it). */
export function reopenConsent() {
  window.dispatchEvent(new CustomEvent(REOPEN_EVENT));
}

import type { L, Locale } from "@/content/types";
import { defaultLocale, locales } from "@/content/types";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Pick a localised value; empty EN values fall back to PT until Phase 4. */
export function tr<T>(value: L<T>, locale: Locale): T {
  const v = value[locale];
  return isEmpty(v) ? value[defaultLocale] : v;
}

/** "", [] and objects whose every value is empty count as untranslated. */
function isEmpty(v: unknown): boolean {
  if (v === "" || v == null) return true;
  if (Array.isArray(v)) return v.length === 0;
  if (typeof v === "object") return Object.values(v as Record<string, unknown>).every(isEmpty);
  return false;
}

/** Lower-case only the first letter, for a note set in brackets mid-sentence ("Call to a Portuguese landline" → "call to a Portuguese landline"). */
export function lcFirst(text: string): string {
  return text.charAt(0).toLocaleLowerCase() + text.slice(1);
}

/** Split a multi-paragraph string (blank-line separated) into paragraphs. */
export function paragraphs(text: string): string[] {
  return text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
}

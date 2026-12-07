export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "pt";

/** Localised value. PT is always filled; EN may be "" until Phase 4 (falls back to PT). */
export type L<T> = Record<Locale, T>;

/**
 * Image slot. While `ready` is false the UI renders a branded placeholder
 * with the right aspect ratio; flip to true once the file exists in /public.
 */
export interface ImageSlot {
  src: string;
  alt: L<string>;
  ready: boolean;
}

export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "pt";

/** Localised value. PT is always filled; EN may be "" until Phase 4 (falls back to PT). */
export type L<T> = Record<Locale, T>;

/**
 * Search and share text of a page.
 * - Google: `title` (the layout adds " | Fisio Brio", so keep it ≤ 47
 *   characters) and `description` (≈ 120–155 characters).
 * - WhatsApp / Facebook / LinkedIn (og:title, og:description, under the share
 *   image from `content/share.ts`): `shareTitle` (≤ ~45) and `shareDescription`
 *   (≤ ~100, the message in the first 60 — WhatsApp cuts the rest). Without
 *   them the share uses the Google text.
 */
export interface SeoText {
  title: string;
  description: string;
  shareTitle?: string;
  shareDescription?: string;
}
export type Seo = L<SeoText>;

/**
 * Image slot. While `ready` is false the UI renders a branded placeholder
 * with the right aspect ratio; flip to true once the file exists in /public.
 */
export interface ImageSlot {
  src: string;
  alt: L<string>;
  ready: boolean;
}

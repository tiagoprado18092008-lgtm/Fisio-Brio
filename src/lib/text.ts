/**
 * Length of the longest word. A title with one long word (EN "Physiotherapy",
 * 13 letters) cannot wrap, so at a large size it runs past its box on phones:
 * callers step it down a size below `sm` when this is over 12.
 */
export const longestWord = (text: string) => Math.max(0, ...text.split(/\s+/).map((w) => w.length));

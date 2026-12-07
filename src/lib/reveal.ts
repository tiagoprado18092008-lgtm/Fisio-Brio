import type { CSSProperties } from "react";

/**
 * Spread on an element to make it rise once when it enters the viewport.
 * `d` is the stagger step (×80ms). Content stays visible without JS.
 */
export function rv(d = 0): { "data-reveal": ""; style: CSSProperties } {
  return { "data-reveal": "", style: { ["--d" as string]: d } as CSSProperties };
}

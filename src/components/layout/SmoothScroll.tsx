"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Inertia scroll (client 2026-12-07: "ao dar scroll vai parando lentamente"),
 * tuned like alphascaleai.com: the wheel or trackpad sets the page gliding and
 * it slows down gently until it stops. Lenis drives the real window scroll, so
 * the CSS scroll timelines, sticky elements and IntersectionObservers keep
 * working as before.
 * - Touch keeps the phone's native scroll (no `syncTouch`).
 * - Reduced motion: Lenis follows the input 1:1 and jumps instantly
 *   (`respectReducedMotion`, on by default).
 * - Same-page anchors (#conteudo, the clinic page's SectionNav) glide too and
 *   honour `scroll-padding-top`, so the floating header never covers a section.
 * - A click on a link to another page stops the glide (`stopInertiaOnNavigate`),
 *   so the new page doesn't open half-way down; back/forward do the same.
 * - Boxes with their own scroll scroll natively (`allowNestedScroll`); the open
 *   mobile menu is left alone so the wheel never moves the page behind it.
 */
export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.9,
      autoRaf: true,
      stopInertiaOnNavigate: true,
      allowNestedScroll: true,
      prevent: (node) => node.id === "mobile-menu",
    });
    // Same-page anchors. Lenis's own `anchors` option lets the browser's
    // instant jump win, so the jump is cancelled here and Lenis glides instead
    // (it honours scroll-padding-top and the target's scroll-margin-top); the
    // hash and the focus (skip link → <main tabIndex=-1>) are set by hand.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!(a instanceof HTMLAnchorElement) || (a.target && a.target !== "_self")) return;
      const url = new URL(a.href);
      if (!url.hash || url.origin !== location.origin || url.pathname !== location.pathname) return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target);
      if (location.hash !== url.hash) history.pushState(history.state, "", url.hash);
      if (target.hasAttribute("tabindex")) target.focus({ preventScroll: true });
    };
    const onPopState = () => lenis.reset();
    document.addEventListener("click", onClick);
    window.addEventListener("popstate", onPopState);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onPopState);
      lenis.destroy();
    };
  }, []);

  return null;
}

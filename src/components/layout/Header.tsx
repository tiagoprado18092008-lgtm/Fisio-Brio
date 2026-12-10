"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { Logo } from "@/components/ui/Logo";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { cn } from "@/lib/cn";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";
import type { HeaderActions, HeaderLabels, ResolvedNavItem } from "./nav-types";

const ease = [0.16, 1, 0.3, 1] as const;

export function Header({
  nav,
  labels,
  actions,
}: {
  nav: ResolvedNavItem[];
  labels: HeaderLabels;
  actions: HeaderActions;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);

  // Close menus on navigation (state reset during render, no effect needed).
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpenId(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenId(null), 140);
  };

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="pointer-events-none sticky top-0 z-40 pt-4 lg:pt-6">
      <div className="frame">
        {/* Liquid glass (glass-nav, globals.css): a thin white tint so the page
            shows through the blur, a brightness lift that keeps ink text
            readable over the hero photo; light rim and a specular line on top.
            No progress line (client 2026-12-04). */}
        <div
          className={cn(
            "header-float pointer-events-auto relative flex h-16 items-center gap-4 glass-nav rounded-card pr-2.5 pl-5 ring-1 ring-ink/5 transition-shadow duration-300 lg:h-[4.25rem] lg:pl-6",
            scrolled
              ? "shadow-glass-raised"
              : "shadow-glass",
          )}
        >
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-10 -top-px h-px bg-gradient-to-r from-transparent via-white to-transparent"
          />
          {/* Always lands on the home hero: from another page Next opens "/" at
              the top; on the home itself the click scrolls back up (client 2026-12-10). */}
          <Link
            href="/"
            aria-label={labels.home}
            onClick={(e) => {
              if (pathname !== "/") return;
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
              if (location.hash) history.replaceState(history.state, "", location.pathname);
            }}
            className="shrink-0 transition-[scale] duration-300 active:scale-[0.97]">
            <Logo priority />
          </Link>

          <nav aria-label={labels.mainNav} className="mx-auto hidden xl:block">
            <ul className="flex items-center">
              {nav.map((item) =>
                item.kind === "link" ? (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className="inline-flex min-h-11 items-center rounded-full px-3.5 text-ui font-semibold whitespace-nowrap transition-[background-color,color,scale] duration-300 hover:bg-paper/70 active:scale-[0.96] aria-[current=page]:text-cyan-deep 2xl:px-4"
                    >
                      {item.label}
                    </Link>
                  </li>
                ) : (
                  <li
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => {
                      cancelClose();
                      setOpenId(item.id);
                    }}
                    onMouseLeave={scheduleClose}
                    onKeyDown={(e) => {
                      if (e.key === "Escape") {
                        setOpenId(null);
                        triggerRefs.current[item.id]?.focus();
                      }
                    }}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node))
                        setOpenId(null);
                    }}
                  >
                    <button
                      ref={(el) => {
                        triggerRefs.current[item.id] = el;
                      }}
                      type="button"
                      aria-expanded={openId === item.id}
                      aria-controls={`menu-${item.id}`}
                      onClick={() =>
                        setOpenId((v) => (v === item.id ? null : item.id))
                      }
                      onFocus={(e) => {
                        if (e.currentTarget.matches(":focus-visible"))
                          setOpenId(item.id);
                      }}
                      className={cn(
                        "inline-flex min-h-11 items-center gap-1 rounded-full px-3.5 text-ui font-semibold whitespace-nowrap transition-[background-color,color,scale] duration-300 active:scale-[0.96] 2xl:px-4",
                        openId === item.id ? "bg-paper/70" : "hover:bg-paper/70",
                      )}
                    >
                      {item.label}
                      <ChevronDown
                        aria-hidden
                        className={cn(
                          "size-3.5 text-soft transition-transform duration-200",
                          openId === item.id && "rotate-180 text-cyan-deep",
                        )}
                      />
                    </button>
                    <AnimatePresence>
                      {openId === item.id && (
                        <motion.div
                          id={`menu-${item.id}`}
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{
                            opacity: 0,
                            y: -4,
                            transition: { duration: 0.12 },
                          }}
                          transition={{ duration: 0.28, ease }}
                          className={cn(
                            "absolute top-full z-50 pt-4",
                            item.wide
                              ? "left-1/2 w-[40rem] -translate-x-1/2"
                              : "left-0 w-[24rem]",
                          )}
                        >
                          <ul
                            className={cn(
                              "grid gap-1 glass-light rounded-card p-3 shadow-lift",
                              item.wide && "grid-cols-2",
                            )}
                          >
                            {item.links.map((link) => (
                              <li key={link.href}>
                                <Link
                                  href={link.href}
                                  className="group flex gap-3 rounded-inset p-3 transition-colors hover:bg-paper/80 focus-visible:bg-paper/80"
                                >
                                  {link.icon && (
                                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-mist text-cyan-deep transition-[background-color,color,rotate,scale] duration-300 group-hover:-rotate-8 group-hover:scale-110 group-hover:bg-cyan group-hover:text-ink group-focus-visible:bg-cyan group-focus-visible:text-ink">
                                      <ServiceIcon
                                        name={link.icon}
                                        className="size-[18px]"
                                      />
                                    </span>
                                  )}
                                  <span className="flex flex-col">
                                    <span className="font-semibold leading-snug">
                                      {link.label}
                                    </span>
                                    {link.description && (
                                      <span className="text-small leading-snug text-soft group-hover:text-ink">
                                        {link.description}
                                      </span>
                                    )}
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2 xl:ml-0">
            <LanguageSwitcher
              label={labels.language}
              variant="circle"
              className="hidden sm:inline-flex"
            />
            <a
              href={actions.booking.href}
              target="_blank"
              rel="noopener noreferrer"
              data-track={actions.booking.track}
              className="fx-lift fx-shine hidden min-h-11 items-center rounded-full bg-cyan px-5 text-ui font-semibold whitespace-nowrap text-ink hover:bg-cyan-press hover:shadow-cyan md:inline-flex"
            >
              {labels.book}
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className="fx-lift fx-shine inline-flex min-h-11 items-center rounded-full bg-cyan px-5 text-ui font-semibold text-ink hover:bg-cyan-press xl:hidden"
            >
              {labels.openMenu}
            </button>
          </div>
        </div>
      </div>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        nav={nav}
        labels={labels}
        actions={actions}
      />
    </header>
  );
}

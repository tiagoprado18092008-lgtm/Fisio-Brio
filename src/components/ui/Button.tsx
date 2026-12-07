import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

/*
 * One button shape on the whole site: a pill, 44px+ tall.
 *  cyan  — the primary action (petrol text on the logo's cyan)
 *  white — primary action on cyan grounds and over photographs
 *  line  — secondary action on light grounds (outlined; fills cyan on hover)
 *  line-cyan  — secondary action on cyan grounds (outlined; fills white on hover)
 *  line-light — secondary action over shaded photographs
 * No petrol pills: petrol is a text colour only (client, 2026-12-04).
 * Motion (globals.css): every pill lifts on hover and presses in on click
 * (fx-lift); a band of light sweeps across it on hover (fx-shine, tinted cyan
 * where the pill is white or turns white); the icon tilts, the arrow moves on.
 */
type Variant = "cyan" | "white" | "line" | "line-cyan" | "line-light";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  cyan: "bg-cyan text-ink hover:bg-cyan-press shadow-cyan",
  white: "bg-paper text-ink hover:bg-mist [--shine:color-mix(in_oklab,var(--color-cyan)_30%,transparent)]",
  line: "border-[1.5px] border-ink/25 text-ink hover:border-cyan hover:bg-cyan",
  "line-cyan":
    "border-[1.5px] border-ink/35 text-ink hover:border-paper hover:bg-paper [--shine:color-mix(in_oklab,var(--color-cyan)_30%,transparent)]",
  "line-light":
    "border-[1.5px] border-on-ink/40 text-on-ink hover:bg-on-ink hover:text-ink [--shine:color-mix(in_oklab,var(--color-cyan)_30%,transparent)]",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 gap-2 text-ui",
  lg: "min-h-13 px-7 gap-2.5 text-ui-lg",
};

export interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  /** Icon after the label (arrows). */
  trailing?: ReactNode;
  /** External links open in a new tab (Zappy, WhatsApp, maps). tel:/mailto: stay in place. */
  external?: boolean;
  /** Tracking event name for Google Ads (data-track). */
  track?: string;
  className?: string;
  ariaLabel?: string;
}

export function Button({
  href,
  children,
  variant = "cyan",
  size = "md",
  icon,
  trailing,
  external,
  track,
  className,
  ariaLabel,
}: ButtonProps) {
  const classes = cn(
    "group/btn fx-lift fx-shine inline-flex items-center justify-center rounded-full font-semibold whitespace-nowrap",
    variants[variant],
    sizes[size],
    className,
  );
  const content = (
    <>
      {icon && (
        <span className="shrink-0 transition-[rotate,scale] duration-300 ease-[var(--ease-soft)] group-hover/btn:-rotate-8 group-hover/btn:scale-110 [&_svg]:size-[1.15em]">
          {icon}
        </span>
      )}
      <span>{children}</span>
      {trailing && (
        <span className="shrink-0 transition-[translate] duration-300 ease-[var(--ease-soft)] group-hover/btn:translate-x-1 [&_svg]:size-[1.05em]">
          {trailing}
        </span>
      )}
    </>
  );
  if (/^(https?:|tel:|mailto:)/.test(href)) {
    return (
      <a
        href={href}
        className={classes}
        data-track={track}
        aria-label={ariaLabel}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} data-track={track} aria-label={ariaLabel}>
      {content}
    </Link>
  );
}

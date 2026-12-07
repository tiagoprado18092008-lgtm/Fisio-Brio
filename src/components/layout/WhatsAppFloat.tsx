import { WhatsAppIcon } from "@/components/ui/BrandIcons";

/**
 * Always-visible WhatsApp button, bottom-right, clear of the iOS home bar.
 * Floats, so it may cast a shadow. Sends out a soft cyan ring every few seconds
 * (.pulse-ring, off under reduced motion); grows a little on hover.
 */
export function WhatsAppFloat({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-track="click_whatsapp"
      aria-label={label}
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 inline-flex size-14 items-center justify-center pulse-ring rounded-full bg-cyan text-ink ring-4 ring-cyan/20 shadow-float transition-[translate,scale] duration-300 ease-[var(--ease-soft)] hover:-translate-y-0.5 hover:scale-105 active:translate-y-0 active:scale-95 sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon size={28} />
    </a>
  );
}

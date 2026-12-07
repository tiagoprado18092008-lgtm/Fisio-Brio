import Image from "next/image";
import { HeartPulse } from "lucide-react";
import { home } from "@/content/home";
import type { Locale } from "@/content/types";
import { tr } from "@/lib/i18n";
import { cn } from "@/lib/cn";
import { rv } from "@/lib/reveal";
import { Actions } from "@/components/ui/Actions";

/**
 * Closing booking card: a cyan card, centred title and sentence, a divider
 * carrying the brand mark, then the booking actions. With `seam` (the default,
 * for when it is the last block before the footer) the section's lower half is
 * the footer's shell, so the card straddles the page and the light footer.
 * The card grows to full size as it scrolls in (.grow-in, globals.css).
 */
export function CtaBand({
  locale,
  title,
  text,
  whatsappText,
  seam = true,
}: {
  locale: Locale;
  title?: string;
  text?: string;
  whatsappText?: string;
  seam?: boolean;
}) {
  return (
    <section
      aria-labelledby="cta-title"
      className={cn(
        "pt-16 lg:pt-24",
        seam ? "bg-[linear-gradient(to_bottom,transparent_50%,var(--color-shell)_50%)]" : "pb-16 lg:pb-24",
      )}
    >
      <div className="frame">
        <div
          data-tone="cyan"
          className="grow-in relative isolate overflow-hidden rounded-frame bg-cyan px-6 py-14 text-center text-ink shadow-lift sm:px-10 lg:py-16"
        >
          <Image
            src="/brand/mark.png"
            alt=""
            aria-hidden
            width={600}
            height={600}
            className="pointer-events-none absolute -right-16 -bottom-24 -z-10 w-[26rem] max-w-none opacity-10 brightness-0 invert select-none"
          />
          <h2 id="cta-title" {...rv(0)} className="split-title text-head text-balance">
            {title ?? tr(home.contact.title, locale)}
          </h2>
          <p {...rv(1)} className="mx-auto mt-4 max-w-[52ch] text-lead">
            {text ?? tr(home.contact.sentence, locale)}
          </p>
          <div aria-hidden className="mx-auto mt-8 flex max-w-sm items-center gap-4">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-ink/30" />
            <HeartPulse className="size-6 text-ink" strokeWidth={1.75} />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-ink/30" />
          </div>
          <div {...rv(2)}>
            <Actions locale={locale} tone="cyan" whatsappText={whatsappText} className="mt-8 items-center" />
          </div>
        </div>
      </div>
    </section>
  );
}

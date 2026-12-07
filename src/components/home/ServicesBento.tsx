import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { whatsappUrl } from "@/content/contact";
import { home } from "@/content/home";
import { visual } from "@/content/images";
import { serviceHref, services } from "@/content/services";
import type { Locale } from "@/content/types";
import { tr } from "@/lib/i18n";
import { rv } from "@/lib/reveal";
import { cn } from "@/lib/cn";
import { longestWord } from "@/lib/text";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

/**
 * All seven services as a mosaic of photo cards: the first one large, the
 * rest small, and a closing card for people who do not know where to start.
 * Photo-free services (home physiotherapy) show their icon on a cyan tint.
 */
export async function ServicesBento({ locale }: { locale: Locale }) {
  const title = tr(home.services.title, locale);
  const help = tr(home.services.help, locale);

  return (
    <section aria-labelledby="services-title" className="bg-paper py-20 lg:py-28">
      <div className="frame">
        <div className="mb-12 grid gap-5 lg:grid-cols-2 lg:items-end">
          <h2 id="services-title" {...rv(0)} className="split-title text-head">
            {title.light} <strong>{title.strong}</strong>
          </h2>
          <p {...rv(1)} className="max-w-[46ch] text-lead text-soft lg:justify-self-end">
            {tr(home.services.intro, locale)}
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[repeat(3,minmax(15rem,auto))]">
          {services.map((s, i) => {
            const pic = visual(s.visual);
            const big = i === 0;
            return (
              <li key={s.slug} {...rv(i % 4)} className={cn(big && "sm:col-span-2 lg:row-span-2")}>
                <Link
                  href={serviceHref(s.slug)}
                  className="group relative flex h-full min-h-60 flex-col justify-end overflow-hidden rounded-pic bg-mist p-2.5 text-ink sm:p-3"
                >
                  {s.photoFree ? (
                    <span aria-hidden className="absolute top-5 left-5 inline-flex size-16 items-center justify-center rounded-full bg-paper text-cyan-deep shadow-chip transition-[rotate,scale] duration-500 ease-[var(--ease-soft)] group-hover:-rotate-8 group-hover:scale-110">
                      <ServiceIcon name={s.icon} className="size-7" />
                    </span>
                  ) : (
                    <Image
                      src={s.image.ready ? s.image.src : pic.src}
                      alt=""
                      fill
                      // Landscape photos fill tall cards (object-cover), so the image is drawn
                      // wider than the card: ask for that width, not the column's, or it
                      // upscales and looks soft (client 2026-12-05, the Psicologia card).
                      sizes={big ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 1024px) 45vw, (min-width: 640px) 60vw, 100vw"}
                      className="-z-0 object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                  )}
                  {/* Caption on a light glass panel, as in the first-visit cards. */}
                  <span className="relative flex items-end justify-between gap-3 glass-light rounded-panel p-4 shadow-glass sm:p-5">
                    <span>
                      {/* A one-word name too long for the phone card (EN "Physiotherapy")
                          steps down a size below sm, or it pushes the grid past the screen. */}
                      <span
                        className={cn(
                          "block font-display leading-tight font-semibold",
                          !big ? "text-title" : longestWord(tr(s.title, locale)) > 12 ? "text-title sm:text-head" : "text-head",
                        )}
                      >
                        {big ? tr(s.title, locale) : tr(s.title, locale).split(" — ")[0]}
                      </span>
                      {big ? (
                        <span className="mt-2 block max-w-[40ch] text-soft">{tr(s.short, locale)}</span>
                      ) : (
                        // Small cards on desktop: the glass label holds the name only and
                        // opens on hover or keyboard focus, so the photo stays visible.
                        <span className="grid transition-[grid-template-rows] duration-500 ease-out lg:grid-rows-[0fr] lg:group-hover:grid-rows-[1fr] lg:group-focus-visible:grid-rows-[1fr]">
                          <span className="min-h-0 overflow-hidden">
                            <span className="block pt-2 text-small text-soft">{tr(s.short, locale)}</span>
                          </span>
                        </span>
                      )}
                    </span>
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-cyan text-ink transition-[background-color,rotate] duration-500 ease-[var(--ease-soft)] group-hover:rotate-45 group-hover:bg-cyan-press group-focus-visible:rotate-45 group-focus-visible:bg-cyan-press">
                      <ArrowUpRight className="size-4" aria-hidden />
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
          <li {...rv(3)} className="sm:col-span-2">
            <a
              href={whatsappUrl(tr(home.services.helpWhatsapp, locale))}
              target="_blank"
              rel="noopener noreferrer"
              data-track="click_whatsapp"
              className="group flex h-full min-h-60 flex-col justify-between gap-6 rounded-card bg-cyan p-6 text-ink sm:p-8"
            >
              <span className="inline-flex size-12 items-center justify-center rounded-full bg-paper transition-[rotate,scale] duration-500 ease-[var(--ease-soft)] group-hover:-rotate-12 group-hover:scale-110">
                <WhatsAppIcon size={22} />
              </span>
              <span>
                <span className="block font-display text-head leading-tight font-semibold">{help.title}</span>
                <span className="mt-3 block max-w-[44ch] text-lead">{help.text}</span>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold underline-offset-4 group-hover:underline">
                  {help.action}
                  <ArrowUpRight className="size-4 transition-[translate] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                </span>
              </span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

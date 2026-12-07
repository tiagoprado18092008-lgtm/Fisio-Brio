import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { visual } from "@/content/images";
import { serviceHref, type Service } from "@/content/services";
import type { Locale } from "@/content/types";
import { tr } from "@/lib/i18n";
import { rv } from "@/lib/reveal";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

/** Photo cards for a list of services (services page). Photo-free services show their icon on a cyan tint. */
export function ServiceCards({ items, locale }: { items: Service[]; locale: Locale }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((s, i) => {
        const pic = visual(s.visual);
        return (
          <li key={s.slug} {...rv(i % 3)}>
            <Link
              href={serviceHref(s.slug)}
              className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-paper p-3 transition-[translate,box-shadow] duration-500 ease-[var(--ease-soft)] hover:-translate-y-1 hover:shadow-lift"
            >
              <span className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-inset bg-mist">
                {s.photoFree ? (
                  <span aria-hidden className="inline-flex size-20 items-center justify-center rounded-full bg-paper text-cyan-deep shadow-chip transition-[rotate,scale] duration-500 ease-[var(--ease-soft)] group-hover:-rotate-8 group-hover:scale-110">
                    <ServiceIcon name={s.icon} className="size-9" />
                  </span>
                ) : (
                  <Image
                    src={s.image.ready ? s.image.src : pic.src}
                    alt={s.image.ready ? tr(s.image.alt, locale) : tr(pic.alt, locale)}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                )}
              </span>
              <span className="flex flex-1 items-start justify-between gap-3 px-3 pt-5 pb-3">
                <span>
                  <span className="block font-display text-title leading-tight font-semibold tracking-[-0.02em]">{tr(s.title, locale)}</span>
                  <span className="mt-2 block text-ui leading-relaxed text-soft">{tr(s.short, locale)}</span>
                </span>
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-mist text-cyan-deep transition-[background-color,color,rotate] duration-500 ease-[var(--ease-soft)] group-hover:rotate-45 group-hover:bg-cyan group-hover:text-ink group-focus-visible:rotate-45">
                  <ArrowUpRight className="size-4" aria-hidden />
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

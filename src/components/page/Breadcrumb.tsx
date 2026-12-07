import { ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SITE_URL } from "@/config/site";
import type { Locale } from "@/content/types";
import { localePath } from "@/lib/metadata";

export function Breadcrumb({
  locale,
  label,
  items,
}: {
  locale: Locale;
  label: string;
  items: { label: string; href: string }[];
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      item: `${SITE_URL}${localePath(locale, item.href)}`,
    })),
  };

  return (
    <nav aria-label={label}>
      <ol className="flex flex-wrap items-center gap-1 text-small text-soft">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-1">
              {last ? (
                <span aria-current="page" className="font-bold text-ink">
                  {item.label}
                </span>
              ) : (
                <>
                  <Link href={item.href} className="inline-flex min-h-11 items-center hover:text-ink hover:underline">
                    {item.label}
                  </Link>
                  <ChevronRight className="size-3.5" aria-hidden />
                </>
              )}
            </li>
          );
        })}
      </ol>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </nav>
  );
}

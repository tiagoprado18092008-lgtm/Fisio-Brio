import { mainNav } from "@/content/navigation";
import { serviceHref, servicesByCategory } from "@/content/services";
import type { Locale } from "@/content/types";
import type { ResolvedNavItem } from "@/components/layout/nav-types";
import { tr } from "./i18n";

/** Resolve the content-driven navigation into plain strings for one locale. */
export function resolveNav(locale: Locale): ResolvedNavItem[] {
  return mainNav.map((item) => {
    if (item.kind === "link") {
      return { kind: "link", label: tr(item.label, locale), href: item.href };
    }
    if (item.kind === "group") {
      return {
        kind: "menu",
        id: item.id,
        label: tr(item.label, locale),
        links: item.links.map((l) => ({
          label: tr(l.label, locale),
          href: l.href,
          description: tr(l.description, locale),
          icon: l.icon,
        })),
      };
    }
    const list = servicesByCategory(item.id);
    return {
      kind: "menu",
      id: item.id,
      label: tr(item.label, locale),
      wide: list.length > 3,
      links: list.map((s) => ({
        label: tr(s.title, locale),
        href: serviceHref(s.slug),
        description: tr(s.short, locale),
        icon: s.icon,
      })),
    };
  });
}

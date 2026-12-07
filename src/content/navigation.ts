import type { L } from "./types";
import type { ServiceCategory } from "./services";

/**
 * Primary navigation (client order, 2026-12-04): Tratamentos, Movimento & Mente,
 * Equipa, A Clínica, Contactos. Service groups are filled from services.ts.
 * "A Clínica" is a plain link: about, gallery, Google rating and careers all
 * live on that one page (no dropdown, no separate pages). No FAQ entry.
 */
export type NavItem =
  | { kind: "link"; label: L<string>; href: string }
  | {
      kind: "group";
      id: string;
      label: L<string>;
      links: { label: L<string>; href: string; description: L<string>; icon: string }[];
    }
  | { kind: "services"; id: ServiceCategory; label: L<string> };

export const mainNav: NavItem[] = [
  { kind: "services", id: "tratamentos", label: { pt: "Tratamentos", en: "Treatments" } },
  { kind: "services", id: "movimento-mente", label: { pt: "Movimento & Mente", en: "Movement & Mind" } },
  { kind: "link", label: { pt: "Equipa", en: "Team" }, href: "/equipa" },
  { kind: "link", label: { pt: "A Clínica", en: "The Clinic" }, href: "/sobre" },
  { kind: "link", label: { pt: "Contactos", en: "Contact" }, href: "/contactos" },
];

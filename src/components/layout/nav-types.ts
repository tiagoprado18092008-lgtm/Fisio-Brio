export type ResolvedNavLink = { label: string; href: string; description?: string; icon?: string };

export type ResolvedNavItem =
  | { kind: "link"; label: string; href: string }
  | { kind: "menu"; id: string; label: string; links: ResolvedNavLink[]; wide?: boolean };

export interface HeaderLabels {
  book: string;
  bookOnline: string;
  whatsapp: string;
  call: string;
  openMenu: string;
  closeMenu: string;
  mainNav: string;
  home: string;
  language: string;
  callNote: string;
}

export interface HeaderActions {
  booking: { href: string; track: string };
  whatsappHref: string;
  phoneHref: string;
  phoneDisplay: string;
}

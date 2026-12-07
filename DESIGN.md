---
name: Fisio Brio
description: Physiotherapy clinic in Oldrões, Penafiel. Warm, photographic, in the logo's cyan (petrol only as text), with liquid glass only where something sits over a photograph or the scrolling page.
version: "v3 (2026-11-17) · glass, booking card and light footer (2026-12-04) · no petrol surfaces (2026-12-04) · contrast fixes, status colours, round-3 components (2026-12-04)"
colors:
  paper: "#ffffff"
  shell: "#f4f9f9"
  mist: "#e3f4f5"
  line: "#d5e7e9"
  cyan: "#00b4c2"
  cyan-press: "#00a9b6"
  cyan-deep: "#007781"
  ink: "#063540"
  soft: "#3c5259"
  shade: "#0b0f10"
  on-ink: "#f2fafb"
  success: "= cyan-deep"
  warning: "#8a5a00"
  warning-tint: "#fdf3dc"
  error: "#b42318"
  error-tint: "#fdecea"
typography:
  display: { fontFamily: "Plus Jakarta Sans", fontSize: "clamp(2.75rem, 1.9rem + 4vw, 5rem)", fontWeight: 700, lineHeight: 1.02, letterSpacing: "-0.035em" }
  head: { fontFamily: "Plus Jakarta Sans", fontSize: "clamp(2.125rem, 1.6rem + 2.4vw, 3.5rem)", fontWeight: "300 + 700", lineHeight: 1.08, letterSpacing: "-0.03em" }
  title: { fontFamily: "Plus Jakarta Sans", fontSize: "clamp(1.375rem, 1.2rem + 0.8vw, 1.875rem)", fontWeight: 600, lineHeight: 1.08 }
  lead: { fontFamily: "Inter", fontSize: "clamp(1.125rem, 1.04rem + 0.4vw, 1.3125rem)", fontWeight: 400, lineHeight: 1.625 }
  body: { fontFamily: "Inter", fontSize: "clamp(1rem, 0.96rem + 0.18vw, 1.0625rem)", fontWeight: 400, lineHeight: 1.6 }
  ui: { fontFamily: "Inter", fontSize: "0.9375rem", fontWeight: 600 }
  small: { fontFamily: "Inter", fontSize: "0.875rem", fontWeight: 400 }
  figures: { fontFamily: "Plus Jakarta Sans", fontWeight: 300, sizes: "stat clamp(2rem…2.75rem) · numeral clamp(2.75rem…3.5rem) · score clamp(4.5rem…7rem)" }
  special: { ui-lg: "1rem (large buttons, cookie banner)", nav: "1.75rem (mobile menu, level 1)", nav-sub: "1.125rem (mobile menu, level 2)", quote: "clamp(1.2rem…1.45rem)" }
rounded:
  inset: "0.75rem"
  panel: "1rem"
  card: "1.25rem"
  pic: "1.5rem"
  frame: "2rem"
  full: "9999px"
shadows:
  chip: "0 8px 20px -16px rgb(6 53 64 / 0.5)"
  float: "0 18px 40px -18px rgb(6 53 64 / 0.4)"
  lift: "0 24px 48px -28px rgb(6 53 64 / 0.45)"
  cyan: "0 12px 28px -14px rgb(0 119 129 / 0.8)"
  glass: "inset highlights + 0 10px 30px -16px rgb(6 53 64 / 0.22)"
  glass-raised: "inset highlights + 0 18px 40px -18px rgb(6 53 64 / 0.35)"
spacing:
  base: "Tailwind 4px scale"
  frame-max: "82rem"
  frame-inline: "1.25rem; 2rem from 48rem"
  section: "5rem; 7rem from lg (py-20 lg:py-28)"
  band: "6rem; 8rem from lg (py-24 lg:py-32), cyan bands"
  text-measure: "44–52ch (standfirsts 52ch, card text 40–48ch)"
---

# Fisio Brio design system

Tokens live in `src/app/globals.css`: `@theme` plus two `@utility` glass recipes. Pages use the token names (`bg-cyan`, `text-head`, `rounded-frame`, `shadow-lift`, `glass-nav`), never raw values.

History: v1 (teal and coral, generic cards) and v2 (a square, two-colour "anatomical atlas") were both rejected as generic. v3 follows the client's references: clinicaritaguerreiro.pt, alphascaleai.com (the hero) and screenshots of medical-clinic templates (2026-12-03/04).

## Direction

A close, modern clinic, not a hospital brand (and never called a "clínica de bairro"). The clinic's own photographs carry the page; type is light and confident; colour comes only from the logo. Depth comes from rounded photo frames, soft shadows on things that lift, and liquid glass where text has to sit on a picture.

**Compared with the client's references** (2026-12-04, measured on the live sites):
- clinicaritaguerreiro.pt uses one brand teal plus one lighter tint, near-black text on white and warm off-white, DM Sans and Open Sans, a 17px body, pills, and 18–24px card radii. It is led by team photography.
- alphascaleai.com uses one blue, a navy text colour, light blue tints and a single family (Geist), a 500-weight 66px h1, a 17px body, pills, and 12–32px radii. Its hero is a rounded photo frame with a floating white header bar.

Fisio Brio keeps the same economy: one brand colour (the logo cyan) and its tints, one dark text colour, two families (Plus Jakarta Sans + Inter), a 16–17px body, pills, and a 4-step radius scale. It differs in two ways: a light-weight split title, and cyan bands in place of dark sections. UXKIN was not connected, so the comparison covers these two sites only.

## Colour

| Token | Value | Role |
|---|---|---|
| `cyan` | #00B4C2 | The logo face. Fills primary actions, accents and number chips, and every coloured band or card (home visit, reviews, "Como funciona", booking card, help cards) via `data-tone="cyan"`. Text on it is always `ink` (5.2:1); white fails (2.5:1). |
| `cyan-press` | #00A9B6 | Hover and pressed state of any cyan fill (`ink` on it: 4.6:1). Never a ground. |
| `cyan-deep` | #007781 | Cyan as text or icon on light grounds: links, the strong half of split titles, small labels, the focus ring. 5.3:1 on paper, 5.0:1 on shell, 4.7:1 on mist. |
| `ink` | #063540 | Petrol from the logo tagline. **Text only, never a surface**: no petrol bands, cards, pills or glass. 13.2:1 on paper. |
| `soft` | #3C5259 | Secondary text: 8.3:1 on paper, 7.3:1 on mist. |
| `shade` | #0B0F10 | Neutral scrim that darkens photographs under white text (hero, page heroes, photo panels). Never tinted petrol. |
| `on-ink` | #F2FAFB | White text over shaded photographs (secondary text at /85–/90). |
| `paper` | #FFFFFF | Main ground; cards on shell. |
| `shell` | #F4F9F9 | Body ground around the floating header; alternating sections; the footer ground. |
| `mist` | #E3F4F5 | Tinted panels, open accordion rows, hover fills, picture underlay. |
| `line` | #D5E7E9 | Dividers and card borders. |
| `success` · `warning` · `error` | cyan-deep · #8A5A00 · #B42318 | Reserved for the first form; none ships yet. `warning` and `error` have `-tint` grounds (#FDF3DC, #FDECEA), and text on its tint passes 5.3:1. Success stays cyan because the client rejected greens. |

There is no dark mode. Small text is never faded with opacity (`text-cyan-deep/70` measured 3.0:1). A faded colour is allowed only on large text that still passes 3:1, such as the closed rows of the Situations list (`ink/55`, 3.3:1).

## Typography

Plus Jakarta Sans for titles and figures (weights 300–700) and Inter for reading and UI (client request 2026-12-04; they replaced Archivo + DM Sans). Body text is 16–17px at a line height of 1.6, with a reading measure of 44–52ch.

The scale:
- `display`: hero h1, weight 700.
- `head`: section titles.
- `title`: card and step titles, weight 600.
- `lead`: standfirsts.
- `body`.
- `ui`: buttons, nav and labels, weight 600.
- `small`.

Figures use Plus Jakarta Sans 300: `numeral` (fact cards) and `score` (the Google rating). `ui-lg` is for large buttons and the cookie banner, `nav` / `nav-sub` for the two levels of the mobile menu, and `quote` for quotations. No raw `text-[…]` sizes and no Tailwind defaults (`text-sm`, `text-lg`…).

**Tracking lives in the token.** A size that always takes the same letter-spacing or line height carries it in `globals.css` (`--text-display--letter-spacing`, `--text-display--line-height`, and the same for `numeral`, `stat`, `score` and `nav`). Pages write `text-display font-bold`, never `tracking-[…]` next to it. A different tracking on one of these sizes is a design decision, so record it here first.

**Split titles.** Section titles use `.split-title`: a light (300) first part and a `<strong>` (700) second part in `cyan-deep`, or in `ink` on a cyan field. Any element other than h1–h3 that carries a split title also needs `leading-[1.08]`.

## Spacing and layout

Tailwind's 4px scale. `.frame` holds every section: max 82rem, with 1.25rem side padding (2rem from md). Light sections use `py-20 lg:py-28`; cyan bands use `py-24 lg:py-32`. Section heads are two-sided on desktop (title left, intro right) rather than centred stacks. Lists that carry content (indications, situations) are numbered rows on `line` dividers, not rows of identical icon cards. Grids collapse to one column below `sm`/`lg`.

## Shape and depth

**Radius.** It steps down when shapes nest:
- `inset` 0.75rem: rows and pictures nested inside a card (dropdown and mobile-menu items, the hours box, card thumbnails).
- `panel` 1rem: glass labels inside photo cards.
- `card` 1.25rem: cards, the header bar, menus, glass panels inside frames, gallery tiles.
- `pic` 1.5rem: photo cards.
- `frame` 2rem: the hero frame, step cards, the booking card, contact cards, the footer frame.
- `full`: buttons, chips and icon circles.

**Shadows, by role:**
- `chip`: pills resting on a band.
- `float`: the WhatsApp button and chips on photos.
- `lift`: photos, frames, menus and banners.
- `cyan`: the primary cyan button.
- `glass` / `glass-raised`: glass at rest and after the page scrolls.

Nothing else casts a shadow.

**Liquid glass: two recipes and nothing else.**
- `glass-nav` is the header bar and the clinic page's section menu. It has a thinner white tint (60%→42%), a 22px blur, saturate 1.9, brightness 1.12 and a white rim. Client 2026-12-04: "mais transparência".
- `glass-light` is for dropdown panels and for captions over photographs, with ink text. It has a white tint (88%→74%), a 24px blur, saturate 1.8 and a white rim.

Glass is never a section background, and glass is never stacked on glass.

## Components

**Actions**
- **Buttons** (`Button`): pill shape, `ui` text, at least 44px tall. Variants:
  - `cyan`: primary on light grounds, with `shadow-cyan`.
  - `white`: primary on cyan and over photos.
  - `line`: secondary on light grounds; fills cyan on hover.
  - `line-cyan`: secondary on cyan; fills white on hover.
  - `line-light`: secondary over shaded photos.

  There is no petrol pill. On hover a cyan fill steps to `cyan-press`, lifts 2px (`fx-lift`) and a band of light sweeps across (`fx-shine`). On click it presses in. Focus is a 3px `cyan-deep` outline (`ink` on cyan). There is no disabled state yet, because no form ships.
- **Links**: `cyan-deep`, underlined on hover with a 4px offset. Arrow links (↗) turn 45° on hover.
- **Booking actions** (`Actions`): "Marcar consulta", WhatsApp, and the landline with its legal "rede fixa" note. The tone follows the ground (paper, cyan or photo). One booking group per screen.

**Navigation and framing**
- **Header**: a floating `glass-nav` bar (`rounded-card`). Logo on the left; menu centred (Tratamentos ▾ · Movimento & Mente ▾ · Equipa · A Clínica · Contactos); a round PT/EN button and the cyan "Marcar consulta" on the right. No progress line and no FAQ. On the home page the hero frame slides up behind it.
- **Section menu** (`SectionNav`, used on the clinic page): a sticky `glass-nav` pill bar under the header. The section in view gets a cyan pill.
- **Footer**: a `rounded-frame` paper box on the shell ground with faint cyan glows. It holds:
  - the statement ("Cuidamos de si **com brio.**"), the tagline, social circles and a live open/closed chip;
  - a "Páginas" column and one column per service category;
  - the legal line;
  - the full-width logo (`/brand/logo-xl.png`), which rises into place as the page ends.

  No contact column and no newsletter.

**Photo blocks**
- **Home hero**: a `rounded-frame` photo frame, almost full-bleed and as tall as the screen, with a `shade` scrim. A white `display` headline with one word on a cyan highlight box, the standfirst, then `Actions`. Nothing else sits on the photo. Nothing sits under the frame (the facts row was removed on 2026-12-07).
- **PageHero** (inner pages): a breadcrumb, then a wide photo frame under a `shade` scrim with a white title and standfirst, then the actions. With no photo, the text-only variant takes an optional `aside` card.
- **Photo card with glass caption** (ServicesBento): a cover photo with a `glass-light` panel inset 0.625–1rem.
- **Situations list**: numbered rows beside one large photo that cross-fades (the photo appears inline on phones). It autoplays while in view; a cyan line fills under the open row.
- **Gallery**: a closed bento grid (4×5 on desktop, 2×10 on phones) with `object-cover` tiles and a glass caption on hover.

**Content blocks**
- **FAQ** (`FaqText`): an exclusive `<details name>` accordion. The `feature` variant numbers the questions and gives the open row a `mist` fill, a cyan rail and a "+" that turns into "×". Only the home page has a general FAQ; there is no FAQ page.
- **Service page**:
  1. Intro beside a figure with a glass chip.
  2. 3 pillar cards.
  3. "Para quem é indicado": numbered rows beside a sticky cyan help card.
  4. A cyan "Como funciona" band with connected steps and pills.
  5. Who treats you, beside the FAQ.
  6. Compact "Outros serviços".
  7. The booking card.
- **Contact cards**: four tall `rounded-frame` cards (WhatsApp on cyan first), with the icon at the top and the action pushed to the foot. The email address may break only after the @.
- **Booking card** (`CtaBand`): a centred cyan `rounded-frame` card with the mark as a faint watermark and a heart-pulse divider, then `Actions`.

## Imagery and icons

Only the clinic's own shoot (web JPGs up to 1800px, registered in `src/content/images.ts`), always `object-cover` inside a rounded frame and positioned so faces stay in. **No photo appears twice on one page.** Fisioterapia ao Domicílio has no photos at all (`photoFree`); icons stand in for them. Never present stock as the clinic, and avoid third-party branding and seasonal props.

Icons come from `lucide-react` only (a lighter 1.5–1.75 stroke on large decorative icons); brand logos come from `BrandIcons.tsx`. No emoji and no illustrations.

## Motion

One easing everywhere (`--ease-soft`, expo-out). The one exception is the light sweep, which uses ease-in-out so it reads as a glide.

- **On load**: masked hero lines, the hero frame settling and its photo pulling back, and the header dropping in.
- **On scroll** (CSS view timelines; where they're unsupported the page simply stays still):
  - The home hero recedes as it leaves.
  - Sections rise once they come into view (`[data-reveal]` + `rv(d)`).
  - Figures get a curtain reveal and a slow parallax.
  - Step connectors draw themselves (`.draw-x`) and the booking card grows in (`.grow-in`).
  - The footer logo rises and sharpens, landing as the page ends (`.footer-logo`).
- **On interaction**:
  - Pills lift and press in (`fx-lift`) and get the light sweep (`fx-shine`).
  - Accordions open by animating `::details-content` height, and the answer fades up.
  - Rating stars pop in one after another (`.star-pop`).
  - The home-visit card's path flows (`.dash-flow`) and its house icon bobs (`.bob`).
  - Round arrows turn and "+" turns into "×". The WhatsApp float sends out a cyan ring every few seconds.

Everything is visible without JS. Under `prefers-reduced-motion` all of it stops, and the scroll-driven animations are switched off by name, because scroll timelines ignore durations.

## Don'ts

- No new hues; every colour above has a role. No gradient text, no purple, and no decorative gradients (only photo scrims, the glass tint and the faint footer glows).
- No white text on cyan, and no petrol surfaces.
- No glass outside the two recipes and no glass section backgrounds.
- No identical icon-card rows, no centred-everything sections, no eyebrow pills over headings.
- No repeated photo within a page, and no age-profile sections (there are no senior photos).
- No invented reviews, figures or credentials. The 5★ is the client's confirmed Google rating; no written reviews are shown.

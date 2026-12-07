---
version: 1
slug: "src-app-locale-page-tsx"
primary_target: "src/app/[locale]/page.tsx"
related_targets: []
---

> **Superseded on 2026-11-17 by v3 ("clínica de bairro, em ciano").** The client rejected the two-colour atlas below as still generic and pointed to clinicaritaguerreiro.pt as the reference. The current system is described in `CLAUDE.md` → "Design system" and in `src/app/globals.css`. Keep this file only as history until it is regenerated.

# Home (/) — surface brief

Mode: Persuade. Visitor: someone from Penafiel and nearby, usually on a phone, often in pain or booking for a family member. Job: understand in seconds that Fisio Brio treats their situation, and book (Zappy, WhatsApp, phone). Proof available: real services, team names/roles, hours, address, clinic + home modality. No reviews, numbers or clinic photos yet; nothing may be invented. Section content pinned by the agency brief; the first build (turquoise + coral kinesiology tape) was rejected by the client as generic and not true to the logo's cyan, and was replaced.

## Direction contract

THESIS: The logo is a two-colour print — cyan letters, ink outline, an engraved heart, brain and spine — so the site is a two-colour anatomical atlas: whole fields of the logo's cyan and ink, engraved plates as the pictures, titles hanging from one printed axis. Refuses the category default (calm teal, soft cards, stock smiling therapist) and the previous tape-and-coral world.

OWN-WORLD: Paper #FFFFFF, mist #E6F6F8, cyan #00B4C2 (logo face; text on it is ink), ink #06131B (logo outline). Archivo only: 800 at font-stretch 112–125% for titles, normal width for reading. Square corners, flat fills, no gradients, shadows only on floating things, no hairlines, no eyebrows, no icon tiles. Engravings recoloured ink-on-cyan / ink-on-paper; Penafiel photographs in greyscale; all credited.

STORY: "This is my neighbourhood clinic in Oldrões, they treat people like me (or my baby, my mother), here or at home, and I can book right now." Then: services, who it is for, why them, home visits, the team, the place, reviews on Google, answers, contact and map.

FIRST VIEWPORT: Gutterless band of three engraved plates (the featured services, labelled, linked) across ~35% of the screen; below it the h1 "Cuidamos de si / com brio." in two masked lines starting on the 42% axis; the standfirst and live open/closed status bottom-aligned to its left; one real button (Marcar consulta, cyan) plus WhatsApp and phone as links under the title.

FORM: taste-skill direction "editorial-report" (The printed annual), seed 1735722433; type redrawn twice (dealt serifs fight the logo's squared sans) then fixed to Archivo as a brand constraint; dealt fog photographs replaced by open-collection anatomy plates and Penafiel photographs. Impeccable seed reference: seed:dc740ec0c5701859

Signature interaction: "Para quem é a Fisio Brio" on a whole page of cyan — choose a profile and the plate answers with one sentence, the matching service and its engraving. Motion grammar: masked headline lines on load, slow drift on the masthead plates, staggered rise-once reveals per section part, flex-grow on hovered panels; reduced motion respected; content visible without JS.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

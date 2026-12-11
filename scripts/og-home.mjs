/**
 * Home link preview (client 2026-12-11: "o logo a dizer fisio brio", readable).
 * WhatsApp shows a ~90 px centre-square crop, where the wide logo is unreadable, so the
 * logo's own lettering is cut from logo-xl.png and stacked — FISIO over BRIO — to fill
 * that square. FISIO's "O" touches the brain drawing, so it borrows BRIO's identical "O".
 * White ground, thin cyan bar.
 * Run: node scripts/og-home.mjs → public/og/inicio-fisiobrio.jpg (rename when it changes).
 */
import sharp from "sharp";

const SRC = "public/brand/logo-xl.png";
const W = 1200, H = 630, BAR = 10, WORD_W = 540, GAP = 40, TOP = 140, HT = 345;
const cut = (left, width) => sharp(SRC).extract({ left, top: TOP, width, height: HT }).png().toBuffer();

const [fisi, o, brio] = await Promise.all([cut(0, 606), cut(1836, 274), cut(1258, 852)]);
// FISIO = "FISI" + the clean "O" with the logo's own letter spacing (~23 px).
const fisioRaw = await sharp({ create: { width: 606 + 17 + 274, height: HT, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
  .composite([{ input: fisi, left: 0, top: 0 }, { input: o, left: 606 + 17, top: 0 }]).png().toBuffer();
const fit = (buf) => sharp(buf).trim().resize({ width: WORD_W, kernel: "lanczos3" }).png().toBuffer();
const [fisio, brioW] = await Promise.all([fit(fisioRaw), fit(brio)]);
const [f, b] = await Promise.all([sharp(fisio).metadata(), sharp(brioW).metadata()]);
const top = Math.round((H - BAR - (f.height + GAP + b.height)) / 2);

await sharp({ create: { width: W, height: H, channels: 3, background: "#FFFFFF" } })
  .composite([
    { input: fisio, left: Math.round((W - f.width) / 2), top },
    { input: brioW, left: Math.round((W - b.width) / 2), top: top + f.height + GAP },
    { input: { create: { width: W, height: BAR, channels: 3, background: "#00B4C2" } }, left: 0, top: H - BAR },
  ])
  .jpeg({ quality: 95, chromaSubsampling: "4:4:4", mozjpeg: true })
  .toFile("public/og/inicio-fisiobrio.jpg");
console.log("ok");

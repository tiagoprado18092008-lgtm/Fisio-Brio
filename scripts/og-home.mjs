/**
 * Home link preview (client 2026-12-11). WhatsApp shows only a ~85 px square cut from the
 * centre of og:image, so a wide logo turns into a blurry "SIO…BR". The lettering of the
 * client's banner (public/brand/logo-banner.png, 4072×1202) is cut out and stacked —
 * FISIO over BRIO — to fill that centre square. FISIO's "O" touches the brain drawing,
 * so it reuses BRIO's identical "O". White ground, thin cyan bar.
 * Run: node scripts/og-home.mjs → public/og/inicio-fisiobrio-v2.jpg (rename when it changes).
 */
import sharp from "sharp";

const SRC = "public/brand/logo-banner.png";
const W = 1200, H = 630, BAR = 10, WORD_W = 560, GAP = 36;
const TOP = 280, HT = 640; // letter band (F spans rows 291–909)
const cut = (left, width) => sharp(SRC).extract({ left, top: TOP, width, height: HT }).png().toBuffer();
const transparent = { r: 0, g: 0, b: 0, alpha: 0 };

const [fisi, o, brio] = await Promise.all([cut(20, 1170), cut(3520, 552), cut(2440, 1632)]);
const fisioRaw = await sharp({ create: { width: 1170 + 30 + 552, height: HT, channels: 4, background: transparent } })
  .composite([{ input: fisi, left: 0, top: 0 }, { input: o, left: 1170 + 30, top: 0 }]).png().toBuffer();
const fit = (buf) => sharp(buf).trim({ threshold: 20 }).resize({ width: WORD_W, kernel: "lanczos3" }).png().toBuffer();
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
  .toFile("public/og/inicio-fisiobrio-v2.jpg");
console.log("ok", f.width, f.height, b.width, b.height);

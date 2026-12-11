/**
 * Home link preview (client 2026-12-11). WhatsApp shows a ~90 px centre-square crop,
 * where a wide logo is unreadable; so the clinic's mark fills that square, large and
 * sharp (WhatsApp puts "Fisio Brio" beside it). White ground (mark.png has a white box), thin cyan bar.
 * Run: node scripts/og-home.mjs → public/og/inicio-simbolo.jpg (rename when it changes).
 */
import sharp from "sharp";

const W = 1200, H = 630, BAR = 10, SIZE = 540;
const mark = await sharp("public/brand/mark.png").trim().resize({ height: SIZE, width: SIZE, fit: "inside", kernel: "lanczos3" }).toBuffer();
const m = await sharp(mark).metadata();

await sharp({ create: { width: W, height: H, channels: 3, background: "#FFFFFF" } })
  .composite([
    { input: mark, left: Math.round((W - m.width) / 2), top: Math.round((H - BAR - m.height) / 2) },
    { input: { create: { width: W, height: BAR, channels: 3, background: "#00B4C2" } }, left: 0, top: H - BAR },
  ])
  .jpeg({ quality: 95, chromaSubsampling: "4:4:4", mozjpeg: true })
  .toFile("public/og/inicio-simbolo.jpg");
console.log("ok");

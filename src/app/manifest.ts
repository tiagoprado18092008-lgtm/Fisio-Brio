import type { MetadataRoute } from "next";

/** Web app manifest: name, colours and icons when the site is saved to a phone's home screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Fisio Brio — Fisioterapia em Penafiel",
    short_name: "Fisio Brio",
    description: "Fisioterapia, osteopatia, pilates clínico e psicologia em Oldrões, Penafiel.",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#00b4c2",
    lang: "pt-PT",
    icons: [
      { src: "/icon.png", sizes: "any", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}

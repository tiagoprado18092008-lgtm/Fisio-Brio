import { defineRouting } from "next-intl/routing";
import { defaultLocale, locales } from "@/content/types";

export const routing = defineRouting({
  locales,
  defaultLocale,
  // PT without prefix (/), EN under /en
  localePrefix: "as-needed",
  // Visitors always land on PT unless they choose EN.
  localeDetection: false,
});

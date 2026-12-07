import { openingHours } from "@/content/contact";

export type OpenStatus =
  | { open: true; closesAt: string }
  | { open: false; nextDayOffset: number; nextDay: number; opensAt: string };

/** Current time in Lisbon as { day, minutes }. */
function lisbonNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Lisbon",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

export function getOpenStatus(date = new Date()): OpenStatus {
  const { day, minutes } = lisbonNow(date);
  const today = openingHours.find((h) => h.day === day);
  if (today && minutes >= toMinutes(today.open) && minutes < toMinutes(today.close)) {
    return { open: true, closesAt: today.close };
  }
  for (let offset = 0; offset <= 7; offset++) {
    const d = (day + offset) % 7;
    const slot = openingHours.find((h) => h.day === d);
    if (!slot) continue;
    if (offset === 0 && minutes >= toMinutes(slot.open)) continue;
    return { open: false, nextDayOffset: offset, nextDay: d, opensAt: slot.open };
  }
  return { open: false, nextDayOffset: 1, nextDay: 1, opensAt: "09:00" };
}

/** "09:00" → "9h00" (PT) or "9am"-ish formatting stays simple: "9:00". */
export function formatTime(hhmm: string, locale: string) {
  const [h, m] = hhmm.split(":");
  if (locale === "pt") return `${Number(h)}h${m}`;
  const hour = Number(h);
  const suffix = hour >= 12 ? "pm" : "am";
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  return m === "00" ? `${h12}${suffix}` : `${h12}:${m}${suffix}`;
}

/** Today's weekday in Lisbon (0 = Sunday … 6 = Saturday). */
export function lisbonDay(date = new Date()) {
  return lisbonNow(date).day;
}

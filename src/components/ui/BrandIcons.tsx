import type { SVGProps } from "react";

/* Social icons drawn in the same 24px / 2px-stroke grid as lucide. */
type P = SVGProps<SVGSVGElement> & { size?: number };

/** Google's own star colour, used only for the stars next to the Google mark. */
export const GOOGLE_STAR = "#FBBC04";

/** The Google "G" in its own four colours (never recoloured, per Google's brand rules). */
export function GoogleIcon({ size = 24, ...props }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden {...props}>
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

const base = (size = 24): SVGProps<SVGSVGElement> => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
});

export function InstagramIcon({ size, ...props }: P) {
  return (
    <svg {...base(size)} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function FacebookIcon({ size, ...props }: P) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M15.5 3H13a4 4 0 0 0-4 4v14" />
      <path d="M6 11h8.5" />
    </svg>
  );
}

export function WhatsAppIcon({ size, ...props }: P) {
  return (
    <svg {...base(size)} {...props}>
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2.5 21.5Z" />
      <path d="M9 8.6c0 3.4 3 6.4 6.4 6.4l.9-1.4-1.9-1-.9.8a4.6 4.6 0 0 1-2.9-2.9l.8-.9-1-1.9Z" strokeWidth={1.4} />
    </svg>
  );
}

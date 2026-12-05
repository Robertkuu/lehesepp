import localFont from "next/font/local";
import { Onest } from "next/font/google";

// Self-hosted, subset to Latin-1 plus the Estonian extras (Š š Ž ž), € and typographic
// punctuation. One small file per family instead of four Google subsets.
// Bricolage Grotesque is pinned to opsz 96 and wdth 88 (weights 700-800 stay variable).
// Sources and the exact subsetting steps: docs/fonts.md
export const bricolage = localFont({
  src: "./fonts-files/bricolage.woff2",
  weight: "700 800",
  variable: "--font-bricolage",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
  adjustFontFallback: "Arial",
});


// Onest carries all text and UI. next/font downloads it at build time and serves it from this site.
export const onest = Onest({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-text",
  display: "swap",
});

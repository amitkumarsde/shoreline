import { Cormorant_Garamond, Figtree, Pinyon_Script } from "next/font/google";

// Self-hosted at build time.

/** Couple names and a rare word: elegant calligraphy. */
export const pinyon = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-pinyon",
});

/** Headings and short lines: classic serif, capitals and italics. */
export const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-cormorant",
});

/** Small info (dates, buttons, labels): straight and clear. */
export const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  preload: false,
  variable: "--font-figtree",
});

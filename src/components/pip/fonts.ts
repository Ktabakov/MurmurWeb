import { PT_Serif, Roboto_Slab } from "next/font/google";

/**
 * The app's own letters: Superclarendon for signs (part of Apple's systems) and PT Serif for reading.
 * Where Superclarendon is missing, Roboto Slab stands in. Both web fonts have Cyrillic.
 */
export const slab = Roboto_Slab({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["700"],
  variable: "--font-pip-slab",
  display: "swap",
});

export const serif = PT_Serif({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "700"],
  variable: "--font-pip-serif",
  display: "swap",
});

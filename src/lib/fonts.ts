import { Cormorant_Garamond, Mulish, Cinzel } from "next/font/google";

/** Elegant high-contrast serif for headlines. */
export const fontSerif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

/** Warm, highly readable humanist sans for body copy. */
export const fontSans = Mulish({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-mulish",
  display: "swap",
});

/** Classical roman caps — matches the logo wordmark, used for the brand + eyebrows. */
export const fontDisplay = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

export const fontVariables = `${fontSerif.variable} ${fontSans.variable} ${fontDisplay.variable}`;

import { Bowlby_One, Caveat, Figtree, Pixelify_Sans } from "next/font/google";

const display = Bowlby_One({ weight: "400", subsets: ["latin"], variable: "--font-display" });
const body = Figtree({ subsets: ["latin"], variable: "--font-body" });
const hand = Caveat({ subsets: ["latin"], variable: "--font-hand" });
const pixel = Pixelify_Sans({ subsets: ["latin"], variable: "--font-pixel" });

export const fontVars = `${display.variable} ${body.variable} ${hand.variable} ${pixel.variable}`;

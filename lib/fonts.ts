import { Instrument_Sans } from "next/font/google";

const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-sans" });

export const fontVars = sans.variable;

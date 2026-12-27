import type { Metadata } from "next";
import {
  Caveat,
  Fraunces,
  Instrument_Serif,
  Pacifico,
  Plus_Jakarta_Sans,
  Shrikhand,
} from "next/font/google";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const script = Caveat({
  subsets: ["latin"],
  variable: "--font-script",
});

const playful = Pacifico({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-playful",
});

const editorial = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-editorial",
});

const retro = Shrikhand({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-retro",
});

export const metadata: Metadata = {
  title: "Enku Gifts — Your trusted gifting partner",
  description:
    "Ready-made gift packages, build-your-own boxes, and printed keepsakes from Enku Gifts in Addis Ababa.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${script.variable} ${playful.variable} ${editorial.variable} ${retro.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}

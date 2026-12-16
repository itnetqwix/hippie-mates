import type { Metadata } from "next";
import {
  Bowlby_One_SC,
  DM_Sans,
  Fraunces,
  Lilita_One,
  Oswald,
} from "next/font/google";
import "./globals.css";

const bowlby = Bowlby_One_SC({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-hm-bowlby",
  display: "swap",
});

const lilita = Lilita_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-hm-lilita",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hm-dm",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-hm-oswald",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-hm-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hippie Mates | Find Your Groovy Partner — Live on RIPSKIS",
  description:
    "The online dating platform for hippie hearts and cannabis souls. Find your kindred spirit, share good vibes, and live on RIPSKIS.",
  keywords: [
    "Hippie Mates",
    "hippie community",
    "kindred spirits",
    "cannabis friendly community",
    "retro lifestyle",
    "nature lovers",
    "music festival community",
  ],
  openGraph: {
    title: "Hippie Mates | Find Your Groovy Partner — Live on RIPSKIS",
    description:
      "The online dating platform for hippie hearts and cannabis souls. Find your kindred spirit, share good vibes, and live on RIPSKIS.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bowlby.variable} ${lilita.variable} ${dmSans.variable} ${oswald.variable} ${fraunces.variable}`}
    >
      <body className="min-h-screen bg-[#082a19] text-[#fff4da] antialiased selection:bg-[#f01879] selection:text-white">
        {children}
      </body>
    </html>
  );
}

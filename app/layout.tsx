import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans, Shrikhand } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-tiempos-fallback",
  display: "swap",
  weight: ["600", "700", "800"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-modern-era-fallback",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const shrikhand = Shrikhand({
  subsets: ["latin"],
  variable: "--font-shrikhand",
  display: "swap",
  weight: "400",
});

export const metadata: Metadata = {
  title: "Hippie Mates — Find Your Kindred Spirit | Retro Community & Culture",
  description:
    "Share good vibes. Meet like-minded souls. Celebrate freedom, nature, music, and cannabis-friendly connection with the Hippie Mates collective.",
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
    title: "Hippie Mates — Find Your Kindred Spirit",
    description:
      "Share good vibes. Meet like-minded souls. Celebrate freedom, connection and good energy.",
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
      className={`${newsreader.variable} ${jakarta.variable} ${shrikhand.variable}`}
    >
      <body className="min-h-screen bg-[#0c2615] font-sans text-[#fbf6eb] antialiased selection:bg-[#ff3d8b] selection:text-white">
        {children}
      </body>
    </html>
  );
}

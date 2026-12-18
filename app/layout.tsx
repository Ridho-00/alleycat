import type { Metadata, Viewport } from "next";
import { Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import { ScrollAnimeProvider } from "@/components/ScrollAnimeProvider";
import { GrainyBackground } from "@/components/ui/GrainyBackground";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#E9FA00",
};

export const metadata: Metadata = {
  title: "KHATULISTIWA ALLEYCAT // STREET CULTURE FESTIVAL & FIXED-GEAR RACE",
  description:
    "Festival budaya jalanan tahunan dan balapan sepeda fixed-gear terliar. Registrasi rider, papan skor live, katalog merchandise, dan galeri jalanan.",
  keywords: [
    "alleycat",
    "fixed gear",
    "track bike",
    "street race",
    "khatulistiwa",
    "sepeda",
  ],
  openGraph: {
    title: "KHATULISTIWA ALLEYCAT 2026",
    description: "Balapan liar di jalanan kota. Tanpa rem, tanpa kompromi.",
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
      lang="id"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${ibmPlexMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col font-mono selection:bg-[#E9FA00] selection:text-[#0A0A0A]">
        <ScrollAnimeProvider>
          <GrainyBackground variant="alleycat" intensity="heavy" fixedNoise className="min-h-screen flex flex-col">
            {children}
          </GrainyBackground>
        </ScrollAnimeProvider>
      </body>
    </html>
  );
}

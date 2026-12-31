import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { personal } from "@/data/personal";
import { Inter_Tight, Instrument_Serif, Geist_Mono } from "next/font/google";
import "../globals.css";
import { AnimationProvider } from "@/components/animations/AnimationProvider";
import { Cursor } from "@/components/ui/Cursor";

const sans = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument-serif", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

const LANGS = ["en", "uz"] as const;

export const dynamicParams = false;

export const metadata: Metadata = { metadataBase: new URL(personal.siteUrl) };
export const viewport: Viewport = { themeColor: "#ece7dc", colorScheme: "light" };
export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export default async function RootLayout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!LANGS.includes(lang as (typeof LANGS)[number])) notFound();
  return (
    <html lang={lang} className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body>
        <AnimationProvider>
          <Cursor />
          {children}
        </AnimationProvider>
      </body>
    </html>
  );
}

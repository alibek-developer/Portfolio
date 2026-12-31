import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Archivo } from "next/font/google";
import { personal } from "@/data/personal";
import { LANGS, isLang } from "@/lib/i18n";
import "../globals.css";

const archivo = Archivo({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });

export const dynamicParams = false;

export const metadata: Metadata = { metadataBase: new URL(personal.siteUrl) };
export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };
export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export default async function RootLayout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} className={archivo.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}

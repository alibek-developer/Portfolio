import type { ReactNode } from "react";
import { Bodoni_Moda, Hanken_Grotesk } from "next/font/google";
import "./vitrina.css";

const display = Bodoni_Moda({ subsets: ["latin", "latin-ext"], variable: "--v-display", display: "swap" });
const text = Hanken_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--v-text", display: "swap" });

export default function VitrinaLayout({ children }: { children: ReactNode }) {
  return <div className={`vitrina ${display.variable} ${text.variable}`}>{children}</div>;
}

import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Itqan al-I'rab — Laboratorium Analisis Nahwu",
  description: "Platform latihan i'rab bahasa Arab dari dasar hingga tingkat mahir.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}

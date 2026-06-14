import type { Metadata } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({ variable: "--font-display", subsets: ["latin"], weight: ["400","500","600","700"], display: "swap" });
const body = Inter({ variable: "--font-body", subsets: ["latin"], weight: ["300","400","500","600"], display: "swap" });
const mono = IBM_Plex_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400","500","600"], display: "swap" });

export const metadata: Metadata = {
  title: "MEDline — Distribuidora de Ortobiológicos e Medicina Regenerativa",
  description:
    "Distribuição de produtos para medicina regenerativa ortopédica: kits de PRP, BMAC, centrífugas e ortobiológicos. Suporte técnico e procedência para clínicas e ortopedistas.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable} ${mono.variable} antialiased`}>
      <body className="bg-[var(--paper)] text-[var(--ink)]">{children}</body>
    </html>
  );
}

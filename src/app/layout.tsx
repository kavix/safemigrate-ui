import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Noto_Sans, Noto_Sans_Sinhala, Noto_Sans_Tamil } from "next/font/google";
import { AppProviders } from "@/components/AppProviders";
import "./globals.css";

const noto = Noto_Sans({ subsets: ["latin"], variable: "--font-noto" });
const sinhala = Noto_Sans_Sinhala({ subsets: ["sinhala"], variable: "--font-sinhala" });
const tamil = Noto_Sans_Tamil({ subsets: ["tamil"], variable: "--font-tamil" });

export const metadata: Metadata = {
  title: "SafeMigrate — Sri Lanka Migrant Worker Recruitment Checker",
  description:
    "Check a recruitment agency, fee, or job offer before you pay or sign. Call SLBFE 1989 for official help.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${noto.variable} ${sinhala.variable} ${tamil.variable} antialiased`}
        suppressHydrationWarning
      >
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}

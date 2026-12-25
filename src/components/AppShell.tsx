"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { SafetyBanner } from "./SafetyBanner";
import { WebMcpResultBridge } from "./WebMcpResultBridge";

export function AppShell({ children }: { children: ReactNode }) {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen">
      <SafetyBanner />
      <header className="bg-[var(--navy)] text-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4">
          <Link href="/" className="text-lg font-semibold tracking-tight">
            {t.appName}
          </Link>
          <nav className="flex items-center gap-3 text-sm">
            <Link href="/">{t.home}</Link>
            <Link href="/help">{t.urgentHelp}</Link>
            <LanguageSwitcher />
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-6">
        <WebMcpResultBridge />
        {children}
      </main>
      <footer className="mx-auto max-w-5xl px-4 pb-10 text-sm text-[var(--muted)]">
        <p>{t.disclaimer}</p>
        <p className="mt-2">{t.neverSafe}</p>
      </footer>
    </div>
  );
}

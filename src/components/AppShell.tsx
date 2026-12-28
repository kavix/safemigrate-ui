"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { SafetyBanner } from "./SafetyBanner";
import { WebMcpResultBridge } from "./WebMcpResultBridge";

export function AppShell({ children }: { children: ReactNode }) {
  const { t } = useLanguage();
  const pathname = usePathname();
  const links = [
    { href: "/", label: t.home },
    { href: "/check/agency", label: t.agencyTitle },
    { href: "/check/fee", label: t.feeTitle },
    { href: "/check/flight", label: t.flightTitle },
    { href: "/check/full", label: t.fullTitle },
    { href: "/agent/chat", label: t.chatTitle },
    { href: "/help", label: t.urgentHelp },
  ];

  return (
    <div className="min-h-screen">
      <a className="skip-link" href="#main">
        {t.skipToContent}
      </a>
      <div className="sticky top-0 z-40 shadow-sm">
        <SafetyBanner />
        <header className="bg-[var(--navy)] text-white">
          <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
            <Link href="/" className="text-lg font-semibold tracking-tight">
              {t.appName}
            </Link>
            <nav className="flex flex-wrap items-center gap-2 text-sm" aria-label={t.appName}>
              {links.map((link) => {
                const current = pathname === link.href || pathname === `${link.href}/`;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={current ? "page" : undefined}
                    className={`inline-flex min-h-11 items-center rounded-full px-3 py-2 ${current ? "bg-white text-[var(--navy)]" : "hover:bg-white/10"}`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <LanguageSwitcher />
            </nav>
          </div>
        </header>
      </div>
      <main id="main" className="mx-auto max-w-5xl px-4 py-6 pb-20">
        <WebMcpResultBridge />
        {children}
      </main>
      <footer className="mx-auto max-w-5xl px-4 pb-10 text-sm text-[var(--muted)]">
        <p>{t.disclaimer}</p>
        <p className="mt-2">{t.neverSafe}</p>
        <a className="mt-3 inline-flex font-semibold text-[var(--navy)] underline" href="tel:1989">
          {t.call1989}
        </a>
      </footer>
    </div>
  );
}

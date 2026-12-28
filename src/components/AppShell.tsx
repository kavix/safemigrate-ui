"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { SafetyBanner } from "./SafetyBanner";
import { useSession } from "./SessionProvider";
import { WebMcpResultBridge } from "./WebMcpResultBridge";

export function AppShell({ children }: { children: ReactNode }) {
  const { t } = useLanguage();
  const session = useSession();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    { href: "/", label: t.home },
    { href: "/check/full", label: t.fullTitle },
    { href: "/check/wording", label: t.wordingTitle },
    { href: "/check/agency", label: t.agencyTitle },
    { href: "/check/fee", label: t.feeTitle },
    { href: "/check/flight", label: t.flightTitle },
    { href: "/book/flight", label: t.bookTitle },
    { href: "/agent/chat", label: t.chatTitle },
    { href: "/identity", label: t.identityNav },
    { href: "/help", label: t.urgentHelp },
  ];

  function navLink(link: { href: string; label: string }) {
    const current =
      pathname === link.href ||
      pathname === `${link.href}/` ||
      (link.href === "/identity" && pathname.startsWith("/identity/"));
    return (
      <Link
        key={link.href}
        href={link.href}
        aria-current={current ? "page" : undefined}
        className={`inline-flex min-h-11 items-center rounded-full px-3 py-2 ${current ? "bg-white text-[var(--navy)]" : "hover:bg-white/10"}`}
        onClick={() => setMenuOpen(false)}
      >
        {link.label}
      </Link>
    );
  }

  return (
    <div className="min-h-screen">
      <a className="skip-link" href="#main">
        {t.skipToContent}
      </a>
      <div className="sticky top-0 z-40 shadow-sm">
        <SafetyBanner />
        <header className="bg-[var(--navy)] text-white">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
            <Link href="/" className="text-lg font-semibold tracking-tight">
              {t.appName}
            </Link>
            <div className="flex items-center gap-2">
              {session.signedIn ? (
                <>
                  <span className="hidden text-sm sm:inline">{t.signedIn}</span>
                  <a className="inline-flex min-h-11 items-center rounded-full border border-white/40 px-3 py-2 text-sm" href="/identity/logout">
                    {t.signOut}
                  </a>
                </>
              ) : (
                <a className="inline-flex min-h-11 items-center rounded-full border border-white/40 px-3 py-2 text-sm" href="/identity/login">
                  {t.signIn}
                </a>
              )}
              <LanguageSwitcher />
              <button
                className="inline-flex min-h-11 items-center rounded-full border border-white/40 px-3 py-2 text-sm md:hidden"
                type="button"
                aria-expanded={menuOpen}
                aria-controls="site-menu"
                onClick={() => setMenuOpen((open) => !open)}
              >
                {menuOpen ? t.closeMenu : t.menu}
              </button>
            </div>
          </div>
          <nav
            id="site-menu"
            className={`mx-auto max-w-5xl px-4 pb-3 text-sm md:block ${menuOpen ? "block" : "hidden"}`}
            aria-label={t.appName}
          >
            <div className="flex flex-wrap items-center gap-2">{links.map(navLink)}</div>
          </nav>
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

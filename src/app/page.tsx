"use client";

import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageProvider";

export default function HomePage() {
  const { t } = useLanguage();
  const cards = [
    { href: "/check/agency", title: t.startAgency },
    { href: "/check/fee", title: t.startFee },
    { href: "/check/full", title: t.startFull },
    { href: "/agent/chat", title: t.startChat },
  ];

  return (
    <div className="space-y-8">
      <section className="rounded-3xl bg-[var(--navy)] px-6 py-10 text-white">
        <p className="text-sm uppercase tracking-[0.2em] text-teal-200">SLBFE 1989</p>
        <h1 className="mt-3 max-w-3xl text-3xl font-semibold sm:text-4xl">{t.tagline}</h1>
        <p className="mt-4 max-w-2xl text-sm text-white/80">{t.disclaimer}</p>
        <p className="mt-2 max-w-2xl text-sm text-white/80">{t.neverSafe}</p>
      </section>
      <section className="grid gap-4 sm:grid-cols-2">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="rounded-2xl border border-black/10 bg-[var(--card)] p-5 text-lg font-semibold shadow-sm"
          >
            {card.title}
          </Link>
        ))}
      </section>
      <section className="rounded-2xl border border-black/10 bg-[var(--card)] p-5">
        <h2 className="text-lg font-semibold">{t.privacyTitle}</h2>
        <p className="mt-2 text-sm text-[var(--muted)]">{t.privacyBody}</p>
      </section>
    </div>
  );
}

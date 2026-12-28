"use client";

import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageProvider";

export default function HomePage() {
  const { t } = useLanguage();
  const cards = [
    { href: "/check/agency", title: t.startAgency, hint: t.agencyHint },
    { href: "/check/fee", title: t.startFee, hint: t.feeHint },
    { href: "/check/flight", title: t.startFlight, hint: t.flightHint },
    { href: "/check/full", title: t.startFull, hint: t.fullHint },
    { href: "/agent/chat", title: t.startChat, hint: t.chatHint },
  ];
  const steps = [t.howStep1, t.howStep2, t.howStep3];

  return (
    <div className="space-y-8">
      <section className="rounded-3xl bg-[var(--navy)] px-6 py-10 text-white">
        <p className="text-sm uppercase tracking-[0.2em] text-teal-200">SLBFE 1989</p>
        <h1 className="mt-3 max-w-3xl text-3xl font-semibold sm:text-4xl">{t.tagline}</h1>
        <p className="mt-4 max-w-2xl text-sm text-white/80">{t.disclaimer}</p>
        <p className="mt-2 max-w-2xl text-sm text-white/80">{t.neverSafe}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link className="btn-primary" href="/check/agency">
            {t.startAgency}
          </Link>
          <Link className="inline-flex min-h-11 items-center rounded-xl border border-white px-4 py-3 font-semibold" href="/help">
            {t.urgentHelp}
          </Link>
        </div>
      </section>
      <section className="grid gap-4 sm:grid-cols-2">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="rounded-2xl border border-black/10 bg-[var(--card)] p-5 shadow-sm"
          >
            <span className="block text-lg font-semibold">{card.title}</span>
            <span className="mt-2 block text-sm text-[var(--muted)]">{card.hint}</span>
          </Link>
        ))}
      </section>
      <section className="panel">
        <h2 className="text-lg font-semibold">{t.howTitle}</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-[var(--muted)]">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>
      <section className="panel">
        <h2 className="text-lg font-semibold">{t.privacyTitle}</h2>
        <p className="mt-2 text-sm text-[var(--muted)]">{t.privacyBody}</p>
      </section>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageProvider";

export function PageIntro({ title, hint }: { title: string; hint: string }) {
  const { t } = useLanguage();
  return (
    <div className="space-y-2">
      <Link className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--teal)]" href="/">
        {t.backHome}
      </Link>
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="text-sm text-[var(--muted)]">{hint}</p>
    </div>
  );
}

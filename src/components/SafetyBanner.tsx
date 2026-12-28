"use client";

import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageProvider";

export function SafetyBanner() {
  const { t } = useLanguage();
  return (
    <div className="bg-[var(--amber)] text-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-2 sm:flex-row sm:items-center sm:justify-between sm:py-3">
        <p className="text-sm font-medium sm:text-base">{t.hotlineBanner}</p>
        <div className="flex flex-wrap gap-2">
          <a
            className="inline-flex min-h-11 items-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-[var(--navy)]"
            href="tel:1989"
          >
            {t.call1989}
          </a>
          <Link
            className="inline-flex min-h-11 items-center rounded-full border border-white px-4 py-2 text-sm font-semibold"
            href="/help"
          >
            {t.urgentHelp}
          </Link>
        </div>
      </div>
    </div>
  );
}

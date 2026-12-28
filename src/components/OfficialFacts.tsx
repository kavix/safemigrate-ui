"use client";

import { Citation } from "@/components/Citation";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { GuidanceHit } from "@/lib/api/types";

export function OfficialFacts({ hits }: { hits: GuidanceHit[] }) {
  const { t } = useLanguage();
  if (!hits.length) return null;
  return (
    <section className="panel space-y-3">
      <h2 className="text-lg font-semibold">{t.officialFacts}</h2>
      <p className="text-sm text-[var(--muted)]">{t.officialFactsHint}</p>
      {hits.map((hit) => (
        <article key={hit.id} className="rounded-2xl bg-white p-4">
          <h3 className="font-semibold">{hit.title}</h3>
          <p className="mt-2 text-sm">{hit.text}</p>
          <Citation url={hit.source_url} label={t.source} />
        </article>
      ))}
    </section>
  );
}

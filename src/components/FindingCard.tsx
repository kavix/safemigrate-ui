"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import type { Finding } from "@/lib/api/types";
import { findingTitle, severityText, workerEvidence } from "@/lib/labels";
import { Citation } from "./Citation";

export function FindingCard({ finding }: { finding: Finding }) {
  const { language, t } = useLanguage();
  return (
    <article className="rounded-xl border border-black/10 bg-[var(--card)] p-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-[var(--navy)] px-2 py-1 text-xs font-semibold text-white">
          {severityText(finding.severity, language)}
        </span>
        <h3 className="font-semibold">{findingTitle(finding.label, language)}</h3>
      </div>
      <p className="mt-2 whitespace-pre-wrap text-sm">{workerEvidence(finding.evidence_text)}</p>
      <div className="mt-3 flex flex-wrap gap-3 text-sm text-[var(--muted)]">
        {finding.source_date ? <span>{finding.source_date}</span> : null}
        <Citation url={finding.source_url} label={t.source} />
      </div>
    </article>
  );
}

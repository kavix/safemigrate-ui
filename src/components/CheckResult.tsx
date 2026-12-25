"use client";

import type { ReactNode } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { HandoffSummary, RiskVerdict } from "@/lib/api/types";
import { FeedbackForm } from "./FeedbackForm";
import { FindingCard } from "./FindingCard";
import { VerdictBanner } from "./VerdictBanner";

export function CheckResult({
  checkId,
  verdict,
  handoff,
  extra,
  onReset,
}: {
  checkId: number;
  verdict: RiskVerdict;
  handoff?: HandoffSummary;
  extra?: ReactNode;
  onReset: () => void;
}) {
  const { t } = useLanguage();
  return (
    <div className="space-y-4">
      <VerdictBanner verdict={verdict} />
      {extra}
      <section>
        <h2 className="mb-3 text-lg font-semibold">{t.findings}</h2>
        {verdict.findings.length ? (
          <div className="space-y-3">
            {verdict.findings.map((finding, index) => (
              <FindingCard key={`${finding.checker}-${index}`} finding={finding} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-[var(--muted)]">{t.noFindings}</p>
        )}
      </section>
      {handoff ? (
        <section className="panel">
          <h2 className="font-semibold">{t.nextSteps}</h2>
          <pre className="mt-2 whitespace-pre-wrap font-sans text-sm">{handoff.summary_text}</pre>
        </section>
      ) : null}
      <FeedbackForm checkId={checkId} />
      <button className="btn-secondary" onClick={onReset} type="button">
        {t.newCheck}
      </button>
    </div>
  );
}

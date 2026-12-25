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
        <div className="space-y-3">
          {verdict.findings.map((finding, index) => (
            <FindingCard key={`${finding.checker}-${index}`} finding={finding} />
          ))}
        </div>
      </section>
      {handoff ? (
        <section className="rounded-xl border border-black/10 bg-[var(--card)] p-4">
          <h2 className="font-semibold">{t.nextSteps}</h2>
          <pre className="mt-2 whitespace-pre-wrap font-sans text-sm">{handoff.summary_text}</pre>
        </section>
      ) : null}
      <FeedbackForm checkId={checkId} />
      <button className="rounded-md border border-black/15 px-4 py-2" onClick={onReset} type="button">
        {t.newCheck}
      </button>
    </div>
  );
}

"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import type { RiskVerdict, VerdictLabel } from "@/lib/api/types";
import { isVerdictLabel } from "@/lib/api/types";

const TONE: Record<VerdictLabel, string> = {
  "No red flags found": "border-[var(--ok)] bg-green-50",
  "Check these points": "border-[var(--amber)] bg-amber-50",
  "High risk, do not pay or sign": "border-[var(--danger)] bg-red-50",
  "Could not verify": "border-slate-400 bg-slate-50",
};

export function VerdictBanner({ verdict }: { verdict: RiskVerdict }) {
  const { t } = useLanguage();
  const label = isVerdictLabel(verdict.verdict) ? verdict.verdict : "Could not verify";
  return (
    <section className={`rounded-2xl border-2 p-5 ${TONE[label]}`} aria-live="polite">
      <p className="text-xs uppercase tracking-wide text-[var(--muted)]">SafeMigrate</p>
      <h2 className="mt-1 text-2xl font-semibold">{t.verdicts[label]}</h2>
      <p className="mt-3 text-sm font-medium">
        {label === "No red flags found"
          ? t.verdictNextNoFlags
          : label === "Check these points"
            ? t.verdictNextCheck
            : label === "High risk, do not pay or sign"
              ? t.verdictNextHigh
              : t.verdictNextUnknown}
      </p>
      {verdict.missing_key_data ? <p className="mt-2 text-sm">{t.couldNotVerifyHint}</p> : null}
    </section>
  );
}

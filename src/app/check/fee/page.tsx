"use client";

import { FormEvent, useState } from "react";
import { CheckResult } from "@/components/CheckResult";
import { Citation } from "@/components/Citation";
import { errorText, StatusMessage } from "@/components/StatusMessage";
import { useLanguage } from "@/i18n/LanguageProvider";
import { api } from "@/lib/api/client";
import type { FeeCheckResponse } from "@/lib/api/types";

const COUNTRIES = ["UAE", "Saudi Arabia", "Kuwait", "Qatar"];
const JOBS = ["Hospitality", "Domestic Work", "Construction", "Cleaning"];

export default function FeeCheckPage() {
  const { language, t } = useLanguage();
  const [country, setCountry] = useState("UAE");
  const [jobCategory, setJobCategory] = useState("Hospitality");
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState<FeeCheckResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function runCheck() {
    const amountLkr = Number(amount);
    if (!Number.isFinite(amountLkr) || amountLkr < 0) {
      setError(t.invalidAmount);
      return;
    }
    setBusy(true);
    setError(null);
    try {
      setResult(
        await api.checkFee({
          country,
          job_category: jobCategory,
          amount_lkr: amountLkr,
          channel: "web",
          language,
        }),
      );
    } catch (err) {
      setError(errorText(err, t));
    } finally {
      setBusy(false);
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const native = event.nativeEvent as SubmitEvent & {
      agentInvoked?: boolean;
      respondWith?: (value: Promise<unknown>) => void;
    };
    const promise = runCheck();
    if (native.agentInvoked && native.respondWith) native.respondWith(promise);
  }

  if (result) {
    return (
      <CheckResult
        checkId={result.check_id}
        verdict={result.verdict}
        onReset={() => setResult(null)}
        extra={
          <section className="rounded-xl border border-black/10 bg-[var(--card)] p-4 text-sm">
            <p>
              <strong>{t.maxFee}:</strong> {result.fee.max_fee_lkr ?? "—"} LKR
            </p>
            <p>
              <strong>{t.difference}:</strong> {result.fee.difference_lkr ?? "—"}
            </p>
            {result.fee.outdated_warning ? <p className="mt-2">{t.outdatedFee}</p> : null}
            <div className="mt-2">
              <Citation url={result.fee.source_url} label={t.source} />
            </div>
          </section>
        }
      />
    );
  }

  return (
    <form
      className="space-y-4 rounded-2xl border border-black/10 bg-[var(--card)] p-5"
      onSubmit={onSubmit}
      toolname="safemigrate_form_check_fee"
      tooldescription="Check if a demanded recruitment fee in LKR exceeds official SLBFE limits"
    >
      <h1 className="text-2xl font-semibold">{t.feeTitle}</h1>
      <label className="block text-sm">
        {t.country}
        <select
          className="mt-1 w-full rounded-md border border-black/15 p-2"
          name="country"
          toolparamdescription="Destination country"
          value={country}
          onChange={(event) => setCountry(event.target.value)}
        >
          {COUNTRIES.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>
      <label className="block text-sm">
        {t.jobCategory}
        <select
          className="mt-1 w-full rounded-md border border-black/15 p-2"
          name="job_category"
          toolparamdescription="Job category such as Hospitality or Domestic Work"
          value={jobCategory}
          onChange={(event) => setJobCategory(event.target.value)}
        >
          {JOBS.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>
      <label className="block text-sm">
        {t.amountLkr}
        <input
          className="mt-1 w-full rounded-md border border-black/15 p-2"
          inputMode="decimal"
          name="amount_lkr"
          toolparamdescription="Fee demanded from the worker in Sri Lankan rupees"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
        />
      </label>
      {error ? <StatusMessage tone="error">{error}</StatusMessage> : null}
      <button className="rounded-md bg-[var(--teal)] px-4 py-2 text-white" disabled={busy} type="submit">
        {busy ? t.loading : t.submit}
      </button>
    </form>
  );
}

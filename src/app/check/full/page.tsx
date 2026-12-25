"use client";

import { FormEvent, useState } from "react";
import { CheckResult } from "@/components/CheckResult";
import { EmergencyHelp } from "@/components/EmergencyHelp";
import { errorText, StatusMessage } from "@/components/StatusMessage";
import { useLanguage } from "@/i18n/LanguageProvider";
import { api } from "@/lib/api/client";
import type { ContractExtractionResult, FullCheckResponse } from "@/lib/api/types";
import { isEmergencyHelp } from "@/lib/api/types";
import { containsSensitiveId } from "@/lib/privacy";

export default function FullCheckPage() {
  const { language, t } = useLanguage();
  const [step, setStep] = useState<"form" | "review">("form");
  const [messageText, setMessageText] = useState("");
  const [agencyName, setAgencyName] = useState("");
  const [agencyPhone, setAgencyPhone] = useState("");
  const [country, setCountry] = useState("UAE");
  const [jobTitle, setJobTitle] = useState("");
  const [employer, setEmployer] = useState("");
  const [fee, setFee] = useState("");
  const [salary, setSalary] = useState("");
  const [hours, setHours] = useState("");
  const [passportClause, setPassportClause] = useState(false);
  const [result, setResult] = useState<FullCheckResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  function validate(): string | null {
    if (![messageText, agencyName, agencyPhone, jobTitle].some((value) => value.trim())) {
      return t.needOneField;
    }
    if ([messageText, agencyName, agencyPhone, employer].some(containsSensitiveId)) {
      return t.noPassport;
    }
    if (fee && (!Number.isFinite(Number(fee)) || Number(fee) < 0)) return t.invalidAmount;
    return null;
  }

  async function runCheck() {
    const problem = validate();
    if (problem) {
      setError(problem);
      return;
    }
    setBusy(true);
    setError(null);
    const contract: ContractExtractionResult | undefined =
      salary || hours || passportClause
        ? {
            monthly_salary: salary ? Number(salary) : undefined,
            working_hours_per_day: hours ? Number(hours) : undefined,
            passport_retention_clause: passportClause,
            unreadable_pages: [],
            confidence: {},
          }
        : undefined;
    try {
      setResult(
        await api.checkFull({
          message_text: messageText,
          agency_name: agencyName || undefined,
          agency_phone: agencyPhone || undefined,
          country: country || undefined,
          job_title: jobTitle || undefined,
          employer: employer || undefined,
          fee_lkr: fee ? Number(fee) : undefined,
          contract,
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
    if (step === "form") {
      const problem = validate();
      if (problem) {
        setError(problem);
        return;
      }
      setError(null);
      setStep("review");
      return;
    }
    const promise = runCheck();
    if (native.agentInvoked && native.respondWith) native.respondWith(promise);
  }

  if (result && isEmergencyHelp(result)) {
    return <EmergencyHelp contacts={result.contacts} />;
  }

  if (result && result.mode === "verification") {
    return (
      <CheckResult
        checkId={result.check_id}
        verdict={result.verdict}
        handoff={result.handoff}
        onReset={() => {
          setResult(null);
          setStep("form");
        }}
      />
    );
  }

  return (
    <form
      className="space-y-4 rounded-2xl border border-black/10 bg-[var(--card)] p-5"
      onSubmit={onSubmit}
      toolname="safemigrate_form_full_check"
      tooldescription="Run a full recruitment ad, agency, fee, and contract risk check"
    >
      <h1 className="text-2xl font-semibold">{t.fullTitle}</h1>
      <p className="text-sm text-[var(--muted)]">{t.noPassport}</p>
      {step === "form" ? (
        <>
          <label className="block text-sm">
            {t.messageText}
            <textarea
              className="mt-1 min-h-28 w-full rounded-md border border-black/15 p-2"
              name="message_text"
              toolparamdescription="Job advertisement or WhatsApp message text"
              value={messageText}
              onChange={(event) => setMessageText(event.target.value)}
            />
          </label>
          <label className="block text-sm">
            {t.name}
            <input className="mt-1 w-full rounded-md border border-black/15 p-2" name="agency_name" toolparamdescription="Recruitment agency name" value={agencyName} onChange={(event) => setAgencyName(event.target.value)} />
          </label>
          <label className="block text-sm">
            {t.phone}
            <input className="mt-1 w-full rounded-md border border-black/15 p-2" name="agency_phone" toolparamdescription="Recruitment agency phone" value={agencyPhone} onChange={(event) => setAgencyPhone(event.target.value)} />
          </label>
          <label className="block text-sm">
            {t.country}
            <input className="mt-1 w-full rounded-md border border-black/15 p-2" name="country" toolparamdescription="Destination country" value={country} onChange={(event) => setCountry(event.target.value)} />
          </label>
          <label className="block text-sm">
            {t.jobTitle}
            <input className="mt-1 w-full rounded-md border border-black/15 p-2" name="job_title" toolparamdescription="Job title or category" value={jobTitle} onChange={(event) => setJobTitle(event.target.value)} />
          </label>
          <label className="block text-sm">
            {t.employer}
            <input className="mt-1 w-full rounded-md border border-black/15 p-2" name="employer" toolparamdescription="Foreign employer name" value={employer} onChange={(event) => setEmployer(event.target.value)} />
          </label>
          <label className="block text-sm">
            {t.feeOptional}
            <input className="mt-1 w-full rounded-md border border-black/15 p-2" name="fee_lkr" toolparamdescription="Optional fee demanded in LKR" value={fee} onChange={(event) => setFee(event.target.value)} />
          </label>
          <fieldset className="rounded-lg border border-black/10 p-3">
            <legend className="px-1 text-sm font-medium">{t.contractOptional}</legend>
            <label className="mt-2 block text-sm">
              {t.salary}
              <input className="mt-1 w-full rounded-md border border-black/15 p-2" value={salary} onChange={(event) => setSalary(event.target.value)} />
            </label>
            <label className="mt-2 block text-sm">
              {t.hours}
              <input className="mt-1 w-full rounded-md border border-black/15 p-2" value={hours} onChange={(event) => setHours(event.target.value)} />
            </label>
            <label className="mt-2 flex items-center gap-2 text-sm">
              <input type="checkbox" checked={passportClause} onChange={(event) => setPassportClause(event.target.checked)} />
              {t.passportClause}
            </label>
          </fieldset>
        </>
      ) : (
        <div className="space-y-2 text-sm">
          <p>{t.review}</p>
          <p>{messageText || "—"}</p>
          <p>
            {agencyName} {agencyPhone}
          </p>
          <p>
            {country} · {jobTitle} · {employer}
          </p>
          <p>{fee ? `${fee} LKR` : "—"}</p>
        </div>
      )}
      {error ? <StatusMessage tone="error">{error}</StatusMessage> : null}
      <div className="flex gap-2">
        {step === "review" ? (
          <button className="rounded-md border border-black/15 px-4 py-2" type="button" onClick={() => setStep("form")}>
            {t.back}
          </button>
        ) : null}
        <button className="rounded-md bg-[var(--teal)] px-4 py-2 text-white" disabled={busy} type="submit">
          {busy ? t.loading : step === "form" ? t.review : t.submit}
        </button>
      </div>
    </form>
  );
}

"use client";

import { FormEvent, useState } from "react";
import { CheckResult } from "@/components/CheckResult";
import { EmergencyHelp } from "@/components/EmergencyHelp";
import { Field } from "@/components/Field";
import { PageIntro } from "@/components/PageIntro";
import { RequireSignIn } from "@/components/RequireSignIn";
import { errorText, StatusMessage } from "@/components/StatusMessage";
import { useLanguage } from "@/i18n/LanguageProvider";
import { api } from "@/lib/api/client";
import type { ContractExtractionResult, FullCheckResponse } from "@/lib/api/types";
import { isEmergencyHelp } from "@/lib/api/types";
import { containsSensitiveId } from "@/lib/privacy";

const COUNTRIES = [
  "UAE",
  "Saudi Arabia",
  "Kuwait",
  "Qatar",
  "Oman",
  "Malaysia",
  "Singapore",
  "South Korea",
  "Japan",
];

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-b border-black/10 py-2 last:border-b-0">
      <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">{label}</dt>
      <dd className="mt-1 whitespace-pre-wrap">{value}</dd>
    </div>
  );
}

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
  const [ticketText, setTicketText] = useState("");
  const [returnPromised, setReturnPromised] = useState(false);
  const [ticketFee, setTicketFee] = useState("");
  const [salary, setSalary] = useState("");
  const [hours, setHours] = useState("");
  const [passportClause, setPassportClause] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [result, setResult] = useState<FullCheckResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  function validate(): string | null {
    if (![messageText, agencyName, agencyPhone, jobTitle, ticketText].some((value) => value.trim())) {
      return t.atLeastOne;
    }
    if ([messageText, agencyName, agencyPhone, employer, ticketText].some(containsSensitiveId)) {
      return t.noPassport;
    }
    if (fee && (!Number.isFinite(Number(fee)) || Number(fee) < 0)) return t.invalidAmount;
    if (ticketFee && (!Number.isFinite(Number(ticketFee)) || Number(ticketFee) < 0)) return t.invalidAmount;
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
          ticket_text: ticketText.trim() || undefined,
          return_ticket_promised: ticketText.trim() ? returnPromised : undefined,
          ticket_fee_lkr: ticketFee ? Number(ticketFee) : undefined,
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
      <RequireSignIn permission="checks">
        <CheckResult
          checkId={result.check_id}
          verdict={result.verdict}
          handoff={result.handoff}
          onReset={() => {
            setResult(null);
            setStep("form");
          }}
        />
      </RequireSignIn>
    );
  }

  const shown = (value: string) => value.trim() || t.notProvided;

  return (
    <RequireSignIn permission="checks">
    <form
      className="panel space-y-4"
      onSubmit={onSubmit}
      toolname="safemigrate_form_full_check"
      tooldescription="Run a full recruitment ad, agency, fee, ticket, and contract risk check"
    >
      <PageIntro title={t.startFull} hint={t.fullHint} />
      <p className="text-sm text-[var(--muted)]">{t.noPassport}</p>
      <p className="text-sm text-[var(--muted)]">{t.atLeastOne}</p>
      {step === "form" ? (
        <>
          <Field label={t.messageText} hint={t.messageHint}>
            <textarea
              className="control min-h-32"
              name="message_text"
              toolparamdescription="Job advertisement or WhatsApp message text"
              value={messageText}
              onChange={(event) => setMessageText(event.target.value)}
            />
          </Field>
          <Field label={t.name}>
            <input
              className="control"
              name="agency_name"
              autoComplete="organization"
              toolparamdescription="Recruitment agency name"
              value={agencyName}
              onChange={(event) => setAgencyName(event.target.value)}
            />
          </Field>
          <Field label={t.country}>
            <select
              className="control"
              name="country"
              toolparamdescription="Destination country"
              value={country}
              onChange={(event) => setCountry(event.target.value)}
            >
              {COUNTRIES.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </Field>
          <Field label={t.feeOptional}>
            <input
              className="control"
              name="fee_lkr"
              inputMode="decimal"
              toolparamdescription="Optional fee demanded in LKR"
              value={fee}
              onChange={(event) => setFee(event.target.value)}
            />
          </Field>
          <button className="btn-secondary" type="button" onClick={() => setShowMore((open) => !open)}>
            {showMore ? t.hideDetails : t.moreDetails}
          </button>
          {showMore ? (
            <>
              <Field label={`${t.phone} (${t.optionalLabel})`}>
                <input
                  className="control"
                  name="agency_phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  toolparamdescription="Recruitment agency phone"
                  value={agencyPhone}
                  onChange={(event) => setAgencyPhone(event.target.value)}
                />
              </Field>
              <Field label={`${t.jobTitle} (${t.optionalLabel})`}>
                <input
                  className="control"
                  name="job_title"
                  toolparamdescription="Job title or category"
                  value={jobTitle}
                  onChange={(event) => setJobTitle(event.target.value)}
                />
              </Field>
              <Field label={`${t.employer} (${t.optionalLabel})`}>
                <input
                  className="control"
                  name="employer"
                  toolparamdescription="Foreign employer name"
                  value={employer}
                  onChange={(event) => setEmployer(event.target.value)}
                />
              </Field>
              <Field label={t.ticketOptional} hint={t.ticketHint}>
                <textarea
                  className="control min-h-24"
                  name="ticket_text"
                  toolparamdescription="Optional promised ticket or itinerary text without passport, NIC, PNR, or passenger names"
                  value={ticketText}
                  onChange={(event) => setTicketText(event.target.value)}
                />
              </Field>
              <label className="flex min-h-11 items-center gap-3 text-sm font-medium">
                <input
                  className="h-5 w-5"
                  type="checkbox"
                  checked={returnPromised}
                  onChange={(event) => setReturnPromised(event.target.checked)}
                />
                {t.returnPromised}
              </label>
              <Field label={t.ticketFeeOptional}>
                <input
                  className="control"
                  name="ticket_fee_lkr"
                  inputMode="decimal"
                  toolparamdescription="Optional extra ticket fee demanded in LKR"
                  value={ticketFee}
                  onChange={(event) => setTicketFee(event.target.value)}
                />
              </Field>
              <fieldset className="rounded-xl border border-black/10 p-4">
                <legend className="px-1 text-sm font-semibold">{t.contractOptional}</legend>
                <div className="mt-2 space-y-4">
                  <Field label={t.salary}>
                    <input
                      className="control"
                      inputMode="decimal"
                      value={salary}
                      onChange={(event) => setSalary(event.target.value)}
                    />
                  </Field>
                  <Field label={t.hours}>
                    <input
                      className="control"
                      inputMode="decimal"
                      value={hours}
                      onChange={(event) => setHours(event.target.value)}
                    />
                  </Field>
                  <label className="flex min-h-11 items-center gap-3 text-sm font-medium">
                    <input
                      className="h-5 w-5"
                      type="checkbox"
                      checked={passportClause}
                      onChange={(event) => setPassportClause(event.target.checked)}
                    />
                    {t.passportClause}
                  </label>
                </div>
              </fieldset>
            </>
          ) : null}
        </>
      ) : (
        <div className="space-y-3">
          <p className="text-sm text-[var(--muted)]">{t.reviewHint}</p>
          <dl className="rounded-xl border border-black/10 bg-white px-4">
            {messageText.trim() ? <ReviewRow label={t.messageText} value={messageText} /> : null}
            {agencyName.trim() ? <ReviewRow label={t.name} value={agencyName} /> : null}
            {agencyPhone.trim() ? <ReviewRow label={t.phone} value={agencyPhone} /> : null}
            <ReviewRow label={t.country} value={shown(country)} />
            {jobTitle.trim() ? <ReviewRow label={t.jobTitle} value={jobTitle} /> : null}
            {employer.trim() ? <ReviewRow label={t.employer} value={employer} /> : null}
            {fee.trim() ? <ReviewRow label={t.feeOptional} value={`${fee} LKR`} /> : null}
            {ticketText.trim() ? <ReviewRow label={t.ticketOptional} value={ticketText} /> : null}
            {ticketText.trim() ? (
              <ReviewRow label={t.returnPromised} value={returnPromised ? t.yes : t.no} />
            ) : null}
            {ticketFee.trim() ? <ReviewRow label={t.ticketFeeOptional} value={`${ticketFee} LKR`} /> : null}
            {salary.trim() ? <ReviewRow label={t.salary} value={salary} /> : null}
            {hours.trim() ? <ReviewRow label={t.hours} value={hours} /> : null}
            {passportClause ? <ReviewRow label={t.passportClause} value={t.yes} /> : null}
          </dl>
        </div>
      )}
      {error ? <StatusMessage tone="error">{error}</StatusMessage> : null}
      <div className="form-actions">
        {step === "review" ? (
          <button className="btn-secondary" type="button" onClick={() => setStep("form")}>
            {t.back}
          </button>
        ) : null}
        <button className="btn-primary" disabled={busy} type="submit" aria-busy={busy}>
          {busy ? t.loading : step === "form" ? t.review : t.submit}
        </button>
      </div>
    </form>
    </RequireSignIn>
  );
}

"use client";

import { FormEvent, useState } from "react";
import { CheckResult } from "@/components/CheckResult";
import { Citation } from "@/components/Citation";
import { Field } from "@/components/Field";
import { PageIntro } from "@/components/PageIntro";
import { RequireSignIn } from "@/components/RequireSignIn";
import { errorText, StatusMessage } from "@/components/StatusMessage";
import { useLanguage } from "@/i18n/LanguageProvider";
import { api } from "@/lib/api/client";
import type { AgencyCheckResponse } from "@/lib/api/types";
import { agencyMatchText, licenseStatusText } from "@/lib/labels";
import { containsSensitiveId } from "@/lib/privacy";

export default function AgencyCheckPage() {
  const { language, t } = useLanguage();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [result, setResult] = useState<AgencyCheckResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function runCheck() {
    if (![name, phone, address].some((value) => value.trim())) {
      setError(t.needOneField);
      return;
    }
    if ([name, phone, address].some(containsSensitiveId)) {
      setError(t.noPassport);
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const payload = await api.checkAgency({
        name: name.trim() || undefined,
        phone: phone.trim() || undefined,
        address: address.trim() || undefined,
        channel: "web",
        language,
      });
      setResult(payload);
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
          <section className="panel space-y-2 text-sm">
            <p>{agencyMatchText(result.agency.match_status, t)}</p>
            {result.agency.match_status === "not_found" ? <p>{t.notFound}</p> : null}
            {result.agency.match_status === "clone_suspected" || result.agency.phone_mismatch ? (
              <p className="text-[var(--danger)]">{t.cloneWarning}</p>
            ) : null}
            {result.agency.official_name ? (
              <p>
                <strong>{t.officialName}:</strong> {result.agency.official_name}
              </p>
            ) : null}
            {result.agency.status ? <p>{licenseStatusText(result.agency.status, language)}</p> : null}
            {result.agency.official_phones.length ? (
              <p>
                <strong>{t.officialPhones}:</strong> {result.agency.official_phones.join(", ")}
              </p>
            ) : null}
            {result.agency.last_updated ? (
              <p>
                <strong>{t.lastUpdated}:</strong> {result.agency.last_updated}
              </p>
            ) : null}
            {result.agency.owner_overlap_warning ? <p className="mt-2">{result.agency.owner_overlap_warning}</p> : null}
            <div className="mt-2">
              <Citation url={result.agency.source_url} label={t.source} />
            </div>
          </section>
        }
      />
    );
  }

  return (
    <RequireSignIn permission="checks">
    <form
      className="panel space-y-4"
      onSubmit={onSubmit}
      toolname="safemigrate_form_check_agency"
      tooldescription="Verify a Sri Lankan foreign employment agency by name or phone against SLBFE records"
    >
      <PageIntro title={t.startAgency} hint={t.agencyHint} />
      <p className="text-sm text-[var(--muted)]">{t.noPassport}</p>
      <p className="text-sm text-[var(--muted)]">{t.atLeastOne}</p>
      <Field label={t.name}>
        <input
          className="control"
          name="name"
          autoComplete="organization"
          toolparamdescription="Agency name as written on the advertisement or receipt"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </Field>
      <Field label={t.phone}>
        <input
          className="control"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          toolparamdescription="Agency phone number, for example 0112345678"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
        />
      </Field>
      <Field label={t.address}>
        <input
          className="control"
          name="address"
          autoComplete="street-address"
          toolparamdescription="Agency street address if known"
          value={address}
          onChange={(event) => setAddress(event.target.value)}
        />
      </Field>
      {error ? <StatusMessage tone="error">{error}</StatusMessage> : null}
      <div className="form-actions">
        <button className="btn-primary" disabled={busy} type="submit" aria-busy={busy}>
          {busy ? t.loading : t.submit}
        </button>
      </div>
    </form>
    </RequireSignIn>
  );
}

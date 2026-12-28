"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { Field } from "@/components/Field";
import { OfficialFacts } from "@/components/OfficialFacts";
import { PageIntro } from "@/components/PageIntro";
import { RequireSignIn } from "@/components/RequireSignIn";
import { errorText, StatusMessage } from "@/components/StatusMessage";
import { useLanguage } from "@/i18n/LanguageProvider";
import { api } from "@/lib/api/client";
import type { GuidanceHit, MlClassifyResponse } from "@/lib/api/types";
import { containsSensitiveId } from "@/lib/privacy";

function percent(value: number): string {
  return `${Math.round(value * 100)}%`;
}

export default function WordingCheckPage() {
  const { t } = useLanguage();
  const [text, setText] = useState("");
  const [result, setResult] = useState<MlClassifyResponse | null>(null);
  const [hits, setHits] = useState<GuidanceHit[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function runCheck() {
    if (!text.trim()) {
      setError(t.wordingNeedText);
      return;
    }
    if (containsSensitiveId(text)) {
      setError(t.noPassport);
      return;
    }
    setBusy(true);
    setError(null);
    setHits([]);
    try {
      const classified = await api.classifyWording({ text });
      setResult(classified);
      try {
        const guidance = await api.searchGuidance({ query: text, limit: 3 });
        setHits(guidance.hits);
      } catch {
        setHits([]);
      }
    } catch (err) {
      setResult(null);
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

  const emergency = result?.emergency.label === "positive";
  const scam = result?.scam.label === "positive";

  return (
    <RequireSignIn permission="checks" returnTo="/check/wording">
      <form
        className="panel space-y-4"
        onSubmit={onSubmit}
        toolname="safemigrate_form_wording_check"
        tooldescription="Check a job ad or WhatsApp message for urgent or scam-like wording"
      >
        <PageIntro title={t.wordingTitle} hint={t.wordingHint} />
        <p className="text-sm text-[var(--muted)]">{t.noPassport}</p>
        <Field label={t.messageText} hint={t.messageHint}>
          <textarea
            className="control min-h-32"
            name="text"
            toolparamdescription="Job advertisement or WhatsApp message text without passport or NIC numbers"
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
        </Field>
        {error ? <StatusMessage tone="error">{error}</StatusMessage> : null}
        <div className="form-actions">
          <button className="btn-primary" disabled={busy} type="submit" aria-busy={busy}>
            {busy ? t.loading : t.submit}
          </button>
        </div>
      </form>

      {result ? (
        <section className="panel mt-4 space-y-3">
          <StatusMessage tone={emergency ? "error" : "info"}>
            {`${emergency ? t.wordingEmergency : t.wordingEmergencyClear} ${t.wordingConfidence}: ${percent(result.emergency.probability)}`}
          </StatusMessage>
          <StatusMessage tone={scam ? "error" : "info"}>
            {`${scam ? t.wordingScam : t.wordingScamClear} ${t.wordingConfidence}: ${percent(result.scam.probability)}`}
          </StatusMessage>
          <p className="text-sm text-[var(--muted)]">
            {emergency ? t.wordingNextEmergency : scam ? t.wordingNextScam : t.wordingNextClear}
          </p>
          <p className="text-sm">{t.wordingDisclaimer}</p>
          <div className="flex flex-wrap gap-3">
            {emergency ? (
              <Link className="btn-primary" href="/help">
                {t.urgentHelp}
              </Link>
            ) : (
              <Link className="btn-primary" href="/check/full">
                {t.startFull}
              </Link>
            )}
            <a className="inline-flex min-h-11 items-center font-semibold text-[var(--navy)] underline" href="tel:1989">
              {t.call1989}
            </a>
          </div>
        </section>
      ) : null}

      {hits.length ? (
        <div className="mt-4">
          <OfficialFacts hits={hits} />
        </div>
      ) : null}
    </RequireSignIn>
  );
}

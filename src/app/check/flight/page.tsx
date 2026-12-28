"use client";

import { FormEvent, useState } from "react";
import { CheckResult } from "@/components/CheckResult";
import { Citation } from "@/components/Citation";
import { Field } from "@/components/Field";
import { errorText, StatusMessage } from "@/components/StatusMessage";
import { useLanguage } from "@/i18n/LanguageProvider";
import { api } from "@/lib/api/client";
import type { FlightCheckResponse } from "@/lib/api/types";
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

export default function FlightCheckPage() {
  const { language, t } = useLanguage();
  const [ticketText, setTicketText] = useState("");
  const [country, setCountry] = useState("UAE");
  const [returnPromised, setReturnPromised] = useState(false);
  const [ticketFee, setTicketFee] = useState("");
  const [result, setResult] = useState<FlightCheckResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function runCheck() {
    if (!ticketText.trim()) {
      setError(t.needTicketText);
      return;
    }
    if (containsSensitiveId(ticketText)) {
      setError(t.noPassport);
      return;
    }
    if (ticketFee && (!Number.isFinite(Number(ticketFee)) || Number(ticketFee) < 0)) {
      setError(t.invalidAmount);
      return;
    }
    setBusy(true);
    setError(null);
    try {
      setResult(
        await api.checkFlight({
          ticket_text: ticketText,
          country,
          return_ticket_promised: returnPromised,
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
    const promise = runCheck();
    if (native.agentInvoked && native.respondWith) native.respondWith(promise);
  }

  if (result) {
    const facts = result.flight.facts;
    return (
      <CheckResult
        checkId={result.check_id}
        verdict={result.verdict}
        onReset={() => setResult(null)}
        extra={
          <section className="panel text-sm">
            <p>
              <strong>{t.flightStatus}:</strong> {result.flight.status}
            </p>
            <p>
              <strong>{t.matchedRoute}:</strong> {result.flight.matched_route_id ?? "—"}
            </p>
            <p>
              <strong>{t.originAirport}:</strong> {facts.origin_airport ?? "—"}
            </p>
            <p>
              <strong>{t.destinationAirport}:</strong> {facts.destination_airport ?? "—"}
            </p>
            <p>
              <strong>{t.tripType}:</strong> {facts.trip_type ?? "—"}
            </p>
            <div className="mt-2">
              <Citation url={result.flight.source_url} label={t.source} />
            </div>
          </section>
        }
      />
    );
  }

  return (
    <form
      className="panel space-y-4"
      onSubmit={onSubmit}
      toolname="safemigrate_form_check_flight"
      tooldescription="Check a promised flight ticket route, return ticket, and extra ticket fee"
    >
      <h1 className="text-2xl font-semibold">{t.flightTitle}</h1>
      <p className="text-sm text-[var(--muted)]">{t.flightHint}</p>
      <p className="text-sm text-[var(--muted)]">{t.noPassport}</p>
      <Field label={t.ticketText} hint={t.ticketHint}>
        <textarea
          className="control min-h-32"
          name="ticket_text"
          toolparamdescription="Ticket, itinerary, or job-offer text with airport codes. Leave out passport, NIC, PNR, and passenger names."
          value={ticketText}
          onChange={(event) => setTicketText(event.target.value)}
        />
      </Field>
      <Field label={t.country}>
        <select
          className="control"
          name="country"
          toolparamdescription="Destination country from the job offer"
          value={country}
          onChange={(event) => setCountry(event.target.value)}
        >
          {COUNTRIES.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </Field>
      <label className="flex min-h-11 items-center gap-3 text-sm font-medium">
        <input
          className="h-5 w-5"
          type="checkbox"
          name="return_ticket_promised"
          checked={returnPromised}
          onChange={(event) => setReturnPromised(event.target.checked)}
        />
        {t.returnPromised}
      </label>
      <Field label={t.ticketFeeOptional}>
        <input
          className="control"
          inputMode="decimal"
          name="ticket_fee_lkr"
          toolparamdescription="Optional extra ticket fee demanded in LKR"
          value={ticketFee}
          onChange={(event) => setTicketFee(event.target.value)}
        />
      </Field>
      {error ? <StatusMessage tone="error">{error}</StatusMessage> : null}
      <button className="btn-primary" disabled={busy} type="submit" aria-busy={busy}>
        {busy ? t.loading : t.submit}
      </button>
    </form>
  );
}

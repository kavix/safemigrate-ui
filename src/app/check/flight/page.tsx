"use client";

import { FormEvent, useMemo, useState } from "react";
import { CheckResult } from "@/components/CheckResult";
import { Citation } from "@/components/Citation";
import { Field } from "@/components/Field";
import { PageIntro } from "@/components/PageIntro";
import { RequireSignIn } from "@/components/RequireSignIn";
import { errorText, StatusMessage } from "@/components/StatusMessage";
import { useLanguage } from "@/i18n/LanguageProvider";
import { api } from "@/lib/api/client";
import type { FlightCheckResponse } from "@/lib/api/types";
import { buildItineraryText, CMB_ROUTE_OPTIONS, routeForAirport } from "@/lib/flightItinerary";
import { airportPlace, flightStatusText, tripTypeText } from "@/lib/labels";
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

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export default function FlightCheckPage() {
  const { language, t } = useLanguage();
  const [mode, setMode] = useState<"plan" | "paste">("plan");
  const [destinationAirport, setDestinationAirport] = useState("DXB");
  const [departureDate, setDepartureDate] = useState(todayIso);
  const [returnDate, setReturnDate] = useState("");
  const [ticketText, setTicketText] = useState("");
  const [country, setCountry] = useState("UAE");
  const [returnPromised, setReturnPromised] = useState(true);
  const [ticketFee, setTicketFee] = useState("");
  const [result, setResult] = useState<FlightCheckResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const selectedRoute = useMemo(() => routeForAirport(destinationAirport), [destinationAirport]);

  async function runCheck(nextTicketText: string, nextCountry: string) {
    if (!nextTicketText.trim()) {
      setError(mode === "plan" ? t.needItinerary : t.needTicketText);
      return;
    }
    if (containsSensitiveId(nextTicketText)) {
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
          ticket_text: nextTicketText,
          country: nextCountry,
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

  function plannedTicketText(): string {
    return buildItineraryText({
      destinationAirport,
      departureDate,
      returnDate,
      returnPromised,
    });
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const native = event.nativeEvent as SubmitEvent & {
      agentInvoked?: boolean;
      respondWith?: (value: Promise<unknown>) => void;
    };
    const promise =
      mode === "plan"
        ? runCheck(plannedTicketText(), selectedRoute?.country || country)
        : runCheck(ticketText, country);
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
          <section className="panel space-y-2 text-sm">
            <p>{flightStatusText(result.flight.status, language)}</p>
            <p>
              {t.fromLabel} {airportPlace(facts.origin_airport) ?? t.notProvided}
              {" · "}
              {t.toLabel} {airportPlace(facts.destination_airport) ?? t.notProvided}
            </p>
            {facts.departure_date ? (
              <p>
                {t.departureDate}: {facts.departure_date}
              </p>
            ) : null}
            {tripTypeText(facts.trip_type, language) ? (
              <p>
                {t.tripType}: {tripTypeText(facts.trip_type, language)}
              </p>
            ) : null}
            <div className="mt-2">
              <Citation url={result.flight.source_url} label={t.source} />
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
      toolname="safemigrate_form_check_flight"
      tooldescription="Plan or paste a promised flight itinerary and check the CMB route, return ticket, and extra ticket fee"
    >
      <PageIntro title={t.startFlight} hint={t.flightHint} />
      <p className="text-sm text-[var(--muted)]">{t.noPassport}</p>
      <div className="flex flex-wrap gap-2">
        <button
          className={mode === "plan" ? "btn-primary" : "btn-secondary"}
          type="button"
          onClick={() => setMode("plan")}
        >
          {t.planFlight}
        </button>
        <button
          className={mode === "paste" ? "btn-primary" : "btn-secondary"}
          type="button"
          onClick={() => setMode("paste")}
        >
          {t.pasteTicket}
        </button>
      </div>
      {mode === "plan" ? (
        <>
          <p className="text-sm text-[var(--muted)]">{t.itineraryHint}</p>
          <Field label={t.originAirportLabel}>
            <input className="control" name="origin_airport" value={t.colomboOrigin} readOnly />
          </Field>
          <Field label={t.destinationAirportLabel}>
            <select
              className="control"
              name="destination_airport"
              toolparamdescription="Destination airport for the promised CMB itinerary"
              value={destinationAirport}
              onChange={(event) => {
                const next = event.target.value;
                setDestinationAirport(next);
                const route = routeForAirport(next);
                if (route) setCountry(route.country);
              }}
            >
              {CMB_ROUTE_OPTIONS.map((route) => (
                <option key={route.airport} value={route.airport}>
                  {route.city} · {route.country}
                </option>
              ))}
            </select>
          </Field>
          <Field label={t.departureDate}>
            <input
              className="control"
              type="date"
              name="departure_date"
              value={departureDate}
              onChange={(event) => setDepartureDate(event.target.value)}
            />
          </Field>
          <Field label={t.returnDate}>
            <input
              className="control"
              type="date"
              name="return_date"
              value={returnDate}
              onChange={(event) => setReturnDate(event.target.value)}
            />
          </Field>
        </>
      ) : (
        <>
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
        </>
      )}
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
      <div className="form-actions">
        <button className="btn-primary" disabled={busy} type="submit" aria-busy={busy}>
          {busy ? t.loading : mode === "plan" ? t.checkItinerary : t.submit}
        </button>
      </div>
    </form>
    </RequireSignIn>
  );
}

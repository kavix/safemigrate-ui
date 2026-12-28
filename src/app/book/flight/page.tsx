"use client";

import { FormEvent, useState } from "react";
import { Field } from "@/components/Field";
import { IdentityBanner } from "@/components/IdentityBanner";
import { OfficialFacts } from "@/components/OfficialFacts";
import { PageIntro } from "@/components/PageIntro";
import { RequireSignIn } from "@/components/RequireSignIn";
import { errorText, StatusMessage } from "@/components/StatusMessage";
import { useLanguage } from "@/i18n/LanguageProvider";
import { api } from "@/lib/api/client";
import type { FlightBooking, FlightOffer, GuidanceHit } from "@/lib/api/types";
import { CMB_ROUTE_OPTIONS } from "@/lib/flightItinerary";

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export default function BookFlightPage() {
  const { t } = useLanguage();
  const [destinationAirport, setDestinationAirport] = useState("DXB");
  const [departureDate, setDepartureDate] = useState(todayIso);
  const [passengers, setPassengers] = useState(1);
  const [offers, setOffers] = useState<FlightOffer[]>([]);
  const [guidance, setGuidance] = useState<GuidanceHit[]>([]);
  const [booking, setBooking] = useState<FlightBooking | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSearch(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    setBooking(null);
    try {
      const result = await api.searchFlights({
        destination_airport: destinationAirport,
        departure_date: departureDate,
        passengers,
      });
      setOffers(result.offers);
      setGuidance(result.guidance);
    } catch (err) {
      setError(errorText(err, t));
    } finally {
      setBusy(false);
    }
  }

  async function hold(offer: FlightOffer) {
    setBusy(true);
    setError(null);
    try {
      setBooking(await api.holdFlight({ offer_id: offer.offer_id, passengers }));
    } catch (err) {
      setError(errorText(err, t));
    } finally {
      setBusy(false);
    }
  }

  async function pay(method: "agency_counter" | "bank_transfer") {
    if (!booking) return;
    setBusy(true);
    setError(null);
    try {
      setBooking(await api.payFlight({ booking_id: booking.booking_id, payment_method: method }));
    } catch (err) {
      setError(errorText(err, t));
    } finally {
      setBusy(false);
    }
  }

  return (
    <RequireSignIn permission="booking">
    <div className="space-y-4">
      <PageIntro title={t.bookTitle} hint={t.bookHint} />
      <IdentityBanner />
      <p className="text-sm text-[var(--muted)]">{t.noPassport}</p>
      <form className="panel space-y-4" onSubmit={onSearch}>
        <Field label={t.destinationAirportLabel}>
          <select
            className="control"
            value={destinationAirport}
            onChange={(event) => setDestinationAirport(event.target.value)}
          >
            {CMB_ROUTE_OPTIONS.map((route) => (
              <option key={route.airport} value={route.airport}>
                {route.city} ({route.airport})
              </option>
            ))}
          </select>
        </Field>
        <Field label={t.departureDate}>
          <input
            className="control"
            type="date"
            value={departureDate}
            onChange={(event) => setDepartureDate(event.target.value)}
          />
        </Field>
        <Field label={t.passengers}>
          <input
            className="control"
            type="number"
            min={1}
            max={9}
            value={passengers}
            onChange={(event) => setPassengers(Number(event.target.value) || 1)}
          />
        </Field>
        <button className="btn-primary" disabled={busy} type="submit">
          {t.searchFlights}
        </button>
      </form>
      {error ? <StatusMessage tone="error">{error}</StatusMessage> : null}
      {offers.length === 0 && !busy ? null : (
        <section className="space-y-3">
          {offers.map((offer) => (
            <article key={offer.offer_id} className="panel space-y-2">
              <h2 className="text-lg font-semibold">
                {offer.airline} {offer.flight_number}
              </h2>
              <p className="text-sm">
                {t.colomboOrigin} → {offer.destination_city} · {offer.departure_date} {offer.departure_time}
              </p>
              <p className="text-sm">
                {t.fareLkr}: {offer.fare_lkr.toLocaleString()} · {t.seatsLeft}: {offer.seats_left}
              </p>
              <button className="btn-secondary" disabled={busy} type="button" onClick={() => void hold(offer)}>
                {t.holdSeat}
              </button>
            </article>
          ))}
        </section>
      )}
      {booking ? (
        <section className="panel space-y-3">
          <h2 className="text-lg font-semibold">{booking.status === "paid" ? t.bookingPaid : t.bookingHeld}</h2>
          <p className="text-sm">
            {t.bookingRef}: {booking.booking_id}
          </p>
          <p className="text-sm">
            {booking.airline} {booking.flight_number} · {t.fareLkr}: {booking.amount_lkr.toLocaleString()}
          </p>
          {booking.status === "held" ? (
            <div className="flex flex-wrap gap-2">
              <button className="btn-primary" disabled={busy} type="button" onClick={() => void pay("agency_counter")}>
                {t.payAgency}
              </button>
              <button className="btn-secondary" disabled={busy} type="button" onClick={() => void pay("bank_transfer")}>
                {t.payBank}
              </button>
            </div>
          ) : (
            <p className="text-sm text-[var(--muted)]">{t.callBeforePay}</p>
          )}
        </section>
      ) : null}
      <OfficialFacts hits={guidance} />
    </div>
    </RequireSignIn>
  );
}

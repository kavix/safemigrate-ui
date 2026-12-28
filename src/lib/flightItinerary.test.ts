import { describe, expect, it } from "vitest";
import { buildItineraryText, routeForAirport } from "./flightItinerary";

describe("flight itinerary", () => {
  it("builds CMB ticket text from a planned route", () => {
    expect(routeForAirport("DXB")?.country).toBe("UAE");
    expect(
      buildItineraryText({
        destinationAirport: "DXB",
        departureDate: "2026-12-28",
        returnDate: "2027-12-28",
        returnPromised: true,
      }),
    ).toContain("CMB Colombo to Dubai DXB");
  });
});

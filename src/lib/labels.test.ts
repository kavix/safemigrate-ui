import { describe, expect, it } from "vitest";
import {
  agencyMatchText,
  airportPlace,
  findingTitle,
  flightStatusText,
  licenseStatusText,
  severityText,
  workerEvidence,
  workerHandoff,
} from "./labels";

describe("friendly labels", () => {
  it("turns backend codes into worker-facing text", () => {
    expect(findingTitle("route_matched", "en")).toBe("The route matches a known Colombo flight");
    expect(severityText("critical", "en")).toBe("Urgent");
    expect(licenseStatusText("active", "en")).toBe("Current license");
    expect(flightStatusText("matched", "en")).toBe("This is a known Colombo flight.");
    expect(airportPlace("DXB")).toBe("Dubai");
    expect(
      agencyMatchText("not_found", {
        matchExact: "Official record matched",
        matchFuzzy: "Possible match",
        matchClone: "Clone suspected",
        matchNotFound: "No official agency match was found.",
      }),
    ).toBe("No official agency match was found.");
  });

  it("hides scores, route IDs, and airport codes in worker text", () => {
    expect(workerEvidence("Ticket route CMB→DXB matches a known CMB service to UAE.")).toBe(
      "Ticket route Colombo to Dubai matches a known Colombo service to UAE.",
    );
    expect(workerHandoff("SafeMigrate Check Summary — Verdict: Check these points (Risk Score: 25)")).toBe(
      "SafeMigrate Check Summary — Verdict: Check these points",
    );
  });
});

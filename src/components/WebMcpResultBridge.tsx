"use client";

import { useEffect, useState } from "react";
import type {
  AgencyCheckResponse,
  FeeCheckResponse,
  FlightCheckResponse,
  FullCheckResponse,
} from "@/lib/api/types";
import { isEmergencyHelp } from "@/lib/api/types";
import { CheckResult } from "./CheckResult";
import { EmergencyHelp } from "./EmergencyHelp";

type BridgeResult =
  | { kind: "agency"; data: AgencyCheckResponse }
  | { kind: "fee"; data: FeeCheckResponse }
  | { kind: "flight"; data: FlightCheckResponse }
  | { kind: "full"; data: FullCheckResponse };

export function WebMcpResultBridge() {
  const [result, setResult] = useState<BridgeResult | null>(null);

  useEffect(() => {
    const onAgency = (event: Event) =>
      setResult({ kind: "agency", data: (event as CustomEvent<AgencyCheckResponse>).detail });
    const onFee = (event: Event) =>
      setResult({ kind: "fee", data: (event as CustomEvent<FeeCheckResponse>).detail });
    const onFlight = (event: Event) =>
      setResult({ kind: "flight", data: (event as CustomEvent<FlightCheckResponse>).detail });
    const onFull = (event: Event) =>
      setResult({ kind: "full", data: (event as CustomEvent<FullCheckResponse>).detail });
    window.addEventListener("safemigrate:agency-result", onAgency);
    window.addEventListener("safemigrate:fee-result", onFee);
    window.addEventListener("safemigrate:flight-result", onFlight);
    window.addEventListener("safemigrate:full-result", onFull);
    return () => {
      window.removeEventListener("safemigrate:agency-result", onAgency);
      window.removeEventListener("safemigrate:fee-result", onFee);
      window.removeEventListener("safemigrate:flight-result", onFlight);
      window.removeEventListener("safemigrate:full-result", onFull);
    };
  }, []);

  if (!result) return null;
  if (result.kind === "full" && isEmergencyHelp(result.data)) {
    return (
      <div className="mb-6">
        <EmergencyHelp contacts={result.data.contacts} />
      </div>
    );
  }
  if (result.kind === "full" && result.data.mode === "verification") {
    return (
      <div className="mb-6">
        <CheckResult
          checkId={result.data.check_id}
          verdict={result.data.verdict}
          handoff={result.data.handoff}
          onReset={() => setResult(null)}
        />
      </div>
    );
  }
  if (result.kind === "agency" || result.kind === "fee" || result.kind === "flight") {
    return (
      <div className="mb-6">
        <CheckResult
          checkId={result.data.check_id}
          verdict={result.data.verdict}
          onReset={() => setResult(null)}
        />
      </div>
    );
  }
  return null;
}

import { ApiError, mapHttpError } from "./errors";
import type {
  AgencyCheckRequest,
  AgencyCheckResponse,
  AgencyRecord,
  AgentChatRequest,
  AgentChatResponse,
  FeedbackRequest,
  FeedbackResponse,
  FeeCheckRequest,
  FeeCheckResponse,
  FlightBooking,
  FlightCheckRequest,
  FlightCheckResponse,
  FlightSearchResponse,
  FullCheckRequest,
  FullCheckResponse,
  GuidanceSearchResponse,
  HealthResponse,
  MlClassifyResponse,
  IdentityAgentsResponse,
  IdentityStatusResponse,
} from "./types";

const DEFAULT_TIMEOUT_MS = 20000;
const PRODUCTION_API_URL = "https://caring-consideration-production-16f7c195.up.railway.app";

function isLocalApiUrl(value: string): boolean {
  return /^(https?:\/\/)?(localhost|127\.0\.0\.1)(:\d+)?$/i.test(value);
}

export function getApiBaseUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SAFEMIGRATE_API_URL?.replace(/\/$/, "");
  if (typeof window !== "undefined") {
    if (window.location.hostname.endsWith(".github.io")) return raw || PRODUCTION_API_URL;
    if (!raw || isLocalApiUrl(raw)) return "/backend";
    return raw;
  }
  return (process.env.SAFEMIGRATE_BACKEND_URL || raw || "http://127.0.0.1:8000").replace(/\/$/, "");
}

function redactForLog(value: unknown): unknown {
  if (typeof value === "string") {
    return value.length > 80 ? `${value.slice(0, 24)}…[redacted]` : "[text]";
  }
  if (Array.isArray(value)) return value.map(redactForLog);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([key, nested]) => [
        key,
        /comment|message|phone|address|name|text/i.test(key) ? "[redacted]" : redactForLog(nested),
      ]),
    );
  }
  return value;
}

async function request<T>(
  path: string,
  init: RequestInit & { timeoutMs?: number } = {},
): Promise<T> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), init.timeoutMs ?? DEFAULT_TIMEOUT_MS);
  const url = `${getApiBaseUrl()}${path}`;

  if (process.env.NODE_ENV === "development") {
    console.info("[safemigrate]", init.method || "GET", path, redactForLog(init.body));
  }

  try {
    const response = await fetch(url, {
      ...init,
      signal: init.signal ?? controller.signal,
      headers: {
        "Content-Type": "application/json",
        ...(init.headers || {}),
      },
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      const detail =
        typeof payload?.detail === "string"
          ? payload.detail
          : Array.isArray(payload?.detail)
            ? "Please check the form and try again."
            : undefined;
      throw mapHttpError(response.status, detail);
    }
    return payload as T;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new ApiError("timeout", "The request timed out. Please try again.");
    }
    throw new ApiError(
      "offline",
      "SafeMigrate could not be reached. Check your connection and try again.",
    );
  } finally {
    clearTimeout(timeout);
  }
}

export const api = {
  health: () => request<HealthResponse>("/health"),
  getAgency: (agencyId: string) => request<AgencyRecord>(`/agencies/${encodeURIComponent(agencyId)}`),
  checkAgency: (body: AgencyCheckRequest) =>
    request<AgencyCheckResponse>("/check/agency", { method: "POST", body: JSON.stringify(body) }),
  checkFee: (body: FeeCheckRequest) =>
    request<FeeCheckResponse>("/check/fee", { method: "POST", body: JSON.stringify(body) }),
  checkFlight: (body: FlightCheckRequest) =>
    request<FlightCheckResponse>("/check/flight", { method: "POST", body: JSON.stringify(body) }),
  checkFull: (body: FullCheckRequest) =>
    request<FullCheckResponse>("/check/full", { method: "POST", body: JSON.stringify(body) }),
  feedback: (body: FeedbackRequest) =>
    request<FeedbackResponse>("/feedback", { method: "POST", body: JSON.stringify(body) }),
  chat: (body: AgentChatRequest) =>
    request<AgentChatResponse>("/agent/chat", {
      method: "POST",
      body: JSON.stringify(body),
      timeoutMs: 45000,
    }),
  identityStatus: () => request<IdentityStatusResponse>("/identity/status"),
  identityAgents: () => request<IdentityAgentsResponse>("/identity/agents"),
  searchFlights: (body: { destination_airport: string; departure_date: string; passengers: number }) =>
    request<FlightSearchResponse>("/flights/search", { method: "POST", body: JSON.stringify(body) }),
  holdFlight: (body: { offer_id: string; passengers: number }) =>
    request<FlightBooking>("/flights/book", { method: "POST", body: JSON.stringify(body) }),
  payFlight: (body: { booking_id: string; payment_method: "agency_counter" | "bank_transfer" }) =>
    request<FlightBooking>("/flights/pay", { method: "POST", body: JSON.stringify(body) }),
  searchGuidance: (body: { query: string; limit?: number }) =>
    request<GuidanceSearchResponse>("/guidance/search", { method: "POST", body: JSON.stringify(body) }),
  classifyWording: (body: { text: string }) =>
    request<MlClassifyResponse>("/ml/classify", { method: "POST", body: JSON.stringify(body) }),
};

export type LanguageCode = "si" | "ta" | "en";
export type SeverityLevel = "info" | "warning" | "high" | "critical";
export type AgencyStatus = "active" | "expired" | "suspended" | "cancelled";
export type VerdictLabel =
  | "No red flags found"
  | "Check these points"
  | "High risk, do not pay or sign"
  | "Could not verify";

export const VERDICT_LABELS: readonly VerdictLabel[] = [
  "No red flags found",
  "Check these points",
  "High risk, do not pay or sign",
  "Could not verify",
];

export interface Finding {
  checker: string;
  label: string;
  severity: SeverityLevel;
  points: number;
  evidence_text: string;
  source_url: string;
  source_date?: string | null;
}

export interface RiskVerdict {
  verdict: VerdictLabel;
  score: number;
  critical_override: boolean;
  missing_key_data: boolean;
  findings: Finding[];
}

export interface AgencyLookupResult {
  match_status: "exact" | "fuzzy" | "clone_suspected" | "not_found";
  agency_id?: string | null;
  official_name?: string | null;
  license_no?: string | null;
  status?: AgencyStatus | null;
  official_phones: string[];
  official_address?: string | null;
  match_score: number;
  phone_mismatch: boolean;
  owner_overlap_warning?: string | null;
  source_url?: string | null;
  last_updated?: string | null;
}

export interface AgencyRecord {
  id: string;
  name: string;
  aliases: string[];
  license_no: string;
  status: AgencyStatus;
  issued_on: string;
  expires_on: string;
  address: string;
  district?: string | null;
  phones: string[];
  email?: string | null;
  owners: string[];
  countries_recruiting: string[];
  source_url: string;
  last_updated: string;
}

export interface FeeCheckResult {
  status: "within_limit" | "above_limit" | "could_not_verify";
  max_fee_lkr?: number | null;
  demanded_lkr: number;
  difference_lkr?: number | null;
  effective_date?: string | null;
  outdated_warning: boolean;
  source_url?: string | null;
}

export interface FlightTicketFacts {
  airline?: string | null;
  flight_number?: string | null;
  origin_airport?: string | null;
  destination_airport?: string | null;
  departure_date?: string | null;
  trip_type?: "one_way" | "return" | null;
  ticket_fee_lkr?: number | null;
  sanitized_text: string;
  readable: boolean;
}

export interface FlightCheckResult {
  status: "matched" | "mismatch" | "could_not_verify";
  facts: FlightTicketFacts;
  matched_route_id?: string | null;
  destination_country?: string | null;
  missing_key_data: boolean;
  findings: Finding[];
  source_url?: string | null;
}

export interface OfficialContact {
  id: string;
  body: string;
  purpose: string;
  situations: string[];
  country?: string | null;
  phone: string;
  url?: string | null;
  language_support: LanguageCode[];
}

export interface HandoffSummary {
  verdict: VerdictLabel;
  score: number;
  agency_name?: string | null;
  country?: string | null;
  key_red_flags: string[];
  recommended_contacts: OfficialContact[];
  summary_text: string;
}

export interface EmergencyCheckResult {
  is_emergency: boolean;
  situation_type?: string | null;
  matched_signals: string[];
}

export interface ContractExtractionResult {
  employer_name?: string | null;
  country?: string | null;
  job_title?: string | null;
  monthly_salary?: number | null;
  currency?: string | null;
  working_hours_per_day?: number | null;
  contract_duration_months?: number | null;
  housing_provided?: boolean | null;
  return_ticket_provided?: boolean | null;
  salary_deductions?: string | null;
  passport_retention_clause?: boolean | null;
  unreadable_pages: number[];
  confidence: Record<string, "high" | "low" | "missing">;
}

export interface AgencyCheckRequest {
  name?: string;
  phone?: string;
  address?: string;
  channel: string;
  language: LanguageCode;
}

export interface FeeCheckRequest {
  country: string;
  job_category: string;
  amount_lkr: number;
  channel: string;
  language: LanguageCode;
}

export interface FlightCheckRequest {
  ticket_text: string;
  country?: string;
  return_ticket_promised?: boolean;
  ticket_fee_lkr?: number;
  channel: string;
  language: LanguageCode;
}

export interface FullCheckRequest {
  message_text?: string;
  agency_name?: string;
  agency_phone?: string;
  country?: string;
  job_title?: string;
  employer?: string;
  fee_lkr?: number;
  contract?: ContractExtractionResult;
  ticket_text?: string;
  return_ticket_promised?: boolean;
  ticket_fee_lkr?: number;
  channel: string;
  language: LanguageCode;
}

export interface FeedbackRequest {
  check_id: number;
  helpful: boolean;
  comment?: string;
}

export interface AgentChatRequest {
  message: string;
  session_id?: string;
  user_id: string;
}

export interface HealthResponse {
  status: string;
  service: string;
}

export interface AgencyCheckResponse {
  check_id: number;
  agency: AgencyLookupResult;
  verdict: RiskVerdict;
}

export interface FeeCheckResponse {
  check_id: number;
  fee: FeeCheckResult;
  verdict: RiskVerdict;
}

export interface FlightCheckResponse {
  check_id: number;
  flight: FlightCheckResult;
  verdict: RiskVerdict;
}

export interface FullVerificationResponse {
  mode: "verification";
  check_id: number;
  verdict: RiskVerdict;
  handoff: HandoffSummary;
}

export interface EmergencyHelpResponse {
  mode: "emergency_help";
  emergency: EmergencyCheckResult;
  contacts: OfficialContact[];
}

export type FullCheckResponse = FullVerificationResponse | EmergencyHelpResponse;

export interface FeedbackResponse {
  feedback_id: number;
  status: string;
}

export interface AgentTraceStep {
  specialist: string;
  tool?: string | null;
  source_urls: string[];
  kind: string;
}

export interface AgentChatResponse {
  session_id: string;
  reply: string;
  traces?: AgentTraceStep[];
  specialists?: string[];
  tools?: string[];
  source_urls?: string[];
  verdict?: VerdictLabel | null;
  emergency?: boolean;
}

export interface IdentityStatusResponse {
  enabled: boolean;
  reachable: boolean;
  protects_checks: boolean;
  protects_chat: boolean;
  protects_booking: boolean;
  protects_guidance: boolean;
  worker_login_required: boolean;
  worker_permissions?: {
    chat: string;
    checks: string;
    booking: string;
    guidance: string;
  };
}

export type IdentityAgentRole = "coordinator" | "agency" | "flight" | "telegram" | "api";

export interface IdentityAgentStatus {
  name: string;
  role: IdentityAgentRole;
  credentials_configured: boolean;
  a2a_url?: string | null;
  card_public?: boolean | null;
  tasks_require_token?: boolean | null;
}

export interface IdentityAgentsResponse {
  enabled: boolean;
  reachable: boolean;
  agents: IdentityAgentStatus[];
}

export interface FlightOffer {
  offer_id: string;
  airline: string;
  flight_number: string;
  origin_airport: string;
  destination_airport: string;
  destination_city: string;
  destination_country: string;
  departure_date: string;
  departure_time: string;
  arrival_time: string;
  fare_lkr: number;
  seats_left: number;
  source_url: string;
}

export interface FlightBooking {
  booking_id: string;
  offer_id: string;
  airline: string;
  flight_number: string;
  origin_airport: string;
  destination_airport: string;
  destination_city: string;
  destination_country: string;
  departure_date: string;
  passengers: number;
  amount_lkr: number;
  status: "held" | "paid";
  payment_method?: "agency_counter" | "bank_transfer" | null;
  source_url: string;
}

export interface GuidanceHit {
  id: string;
  title: string;
  text: string;
  source_url: string;
  score: number;
  backend: string;
}

export interface GuidanceSearchResponse {
  backend: string;
  hits: GuidanceHit[];
  disclaimer: string;
}

export interface MlLabelResult {
  task: string;
  label: "positive" | "negative" | string;
  probability: number;
  used_model: boolean;
  model_name: string;
}

export interface MlClassifyResponse {
  emergency: MlLabelResult;
  scam: MlLabelResult;
  disclaimer: string;
}

export interface FlightSearchResponse {
  origin_airport: string;
  offers: FlightOffer[];
  guidance: GuidanceHit[];
}

export function isEmergencyHelp(
  result: FullCheckResponse,
): result is EmergencyHelpResponse {
  return result.mode === "emergency_help";
}

export function isVerdictLabel(value: string): value is VerdictLabel {
  return (VERDICT_LABELS as readonly string[]).includes(value);
}

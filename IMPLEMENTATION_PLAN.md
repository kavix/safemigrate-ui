# SafeMigrate UI Implementation Plan

This plan covers the mobile-first web UI for the SafeMigrate backend in
`/Users/kavix/Desktop/carrer-agent` (the local checkout is named `carrer-agent`).
The UI must help a worker check an agency, vacancy fee, job/contract details,
or ask a follow-up question without collecting unnecessary personal data.

## Issue traceability

The implementation is organized around the existing GitHub issues. Keep one
issue per independently reviewable slice and update the issue checklists as
each phase lands.

| UI slice | GitHub issue | Planned phase |
| --- | --- | --- |
| App scaffold and typed API client | [UI #1](https://github.com/kavix/safemigrate-ui/issues/1) | 1 |
| Trilingual landing page and safety banner | [UI #2](https://github.com/kavix/safemigrate-ui/issues/2) | 1 |
| Agency, fee, full-check, and verdict UI | [UI #3](https://github.com/kavix/safemigrate-ui/issues/3) | 2–3 |
| ADK chat with session persistence | [UI #4](https://github.com/kavix/safemigrate-ui/issues/4) | 4 |
| WebMCP provider and lifecycle | [UI #5](https://github.com/kavix/safemigrate-ui/issues/5) | 5 |
| WebMCP deterministic verification tools | [UI #6](https://github.com/kavix/safemigrate-ui/issues/6) | 5 |
| WebMCP emergency escalation | [UI #7](https://github.com/kavix/safemigrate-ui/issues/7) | 5 |
| Declarative WebMCP form attributes | [UI #8](https://github.com/kavix/safemigrate-ui/issues/8) | 5 |
| WebMCP chat and feedback tools | [UI #9](https://github.com/kavix/safemigrate-ui/issues/9) | 5 |
| WebMCP confirmation, redaction, and safety | [UI #10](https://github.com/kavix/safemigrate-ui/issues/10) | 5–6 |
| WebMCP automated tests | [UI #11](https://github.com/kavix/safemigrate-ui/issues/11) | 6 |
| OSS documentation and templates | [UI #12](https://github.com/kavix/safemigrate-ui/issues/12) | 6 |
| CI workflow | [UI #13](https://github.com/kavix/safemigrate-ui/issues/13) | 6 |
| WebMCP contributor and browser testing docs | [UI #14](https://github.com/kavix/safemigrate-ui/issues/14) | 6 |

## Product guardrails

- Use Sinhala, Tamil, and English; default to English only when no preference
  is available. Keep language selection available from every screen.
- Never label a result “safe.” Render only the backend verdicts: “No red
  flags found”, “Check these points”, “High risk, do not pay or sign”, and
  “Could not verify”.
- Show every finding’s source URL and the backend’s guidance. Keep the SLBFE
  hotline `1989` prominent for urgent help and official verification.
- Do not request passport numbers, NIC numbers, full names, or raw contact
  details. Do not persist uploaded document images or expose sensitive values
  in URLs, analytics, logs, or error messages.
- Treat all returned assistant text and user-supplied ad/contract text as
  untrusted content: render text safely, never inject HTML, and do not present
  model prose as a deterministic result.

## Implementation phases

### 1. Foundation and API client

- Create the app shell, route structure, responsive layout, design tokens,
  loading/error/empty states, and language state.
- Add a typed API client with a single configurable backend base URL.
- Implement request IDs/timeouts, cancellation for abandoned requests, safe
  error mapping, and development-only request logging with payload redaction.
- Define client types matching `AgencyCheckRequest`, `FeeCheckRequest`,
  `FullCheckRequest`, `AgentChatRequest`, and `FeedbackRequest`.
- Add unit tests for API serialization, non-2xx responses, rate-limit errors,
  offline mode, and redaction.

Acceptance: the app starts with no backend credentials in source, works on a
small viewport, and shows an actionable retry state for network failures.

### 2. Agency verification

- Build a short form for agency name, phone, and address, with all fields
  optional at the UI level but requiring at least one meaningful input before
  submission.
- Send `POST /check/agency` with `channel: "web"` and the selected language.
- Display match status, license status, official name/contact comparison,
  clone/owner-overlap warnings, last-updated metadata, findings, verdict,
  source links, and next steps.
- Clearly distinguish “not found” from “could not verify”; do not imply that a
  fuzzy match is an official match.

Acceptance: a worker can complete the flow with one field, understands what
was checked, and can start a new check without stale results being reused.

### 3. Fee and full verification

- Add a fee-check form for destination country, job category, and amount in
  LKR; validate numeric ranges and preserve the entered amount locally only
  for the active session.
- Send `POST /check/fee` and display maximum fee, difference, effective date,
  outdated-data warning, verdict, findings, and citations.
- Add a guided full-check form for message/ad text, agency details, country,
  job title, employer, and optional fee. Keep contract extraction as a
  backend-compatible extension point; do not upload images until the API
  exposes an explicit multipart/image contract.
- Provide a review step before submitting, with a clear “no passport/NIC
  numbers” reminder.

Acceptance: invalid input is caught before submission; partial data results in
“Could not verify” where appropriate; the UI never invents missing fields.

### 4. Conversational assistant

- Add a chat screen backed by `POST /agent/chat`.
- Generate and retain a per-browser session ID; use a non-identifying user ID
  such as `web-user` unless the backend contract changes.
- Render assistant replies as plain text with safe link handling. Show a
  visible emergency/help treatment when the reply references danger, a held
  passport, abuse, trafficking, or SLBFE `1989`.
- Add starter prompts for agency, fee, vacancy, and contract questions, plus a
  clear handoff from chat to deterministic check forms.
- Preserve conversation only in memory/session storage, never in a server
  analytics payload or URL.

Acceptance: refresh/new-session behavior is explicit, rate-limit errors are
understandable, and urgent help is visible without requiring more intake.

### 5. Results, feedback, and trust UX

- Build reusable verdict banner, finding card, source citation, confidence/
  missing-data notice, and next-step components.
- Add `POST /feedback` from each completed deterministic check, using only the
  returned `check_id`; make comments optional and warn users not to include
  personal identifiers.
- Provide print/share-safe output that excludes hidden metadata and sensitive
  form values. Prefer copying a privacy-safe summary over sharing a URL.
- Add accessible focus management, keyboard navigation, semantic headings,
  screen-reader labels, sufficient contrast, and localized error messages.

Acceptance: every result has a clear verdict, evidence, source, limitation,
and next action; feedback submission is non-blocking and retryable.

### 6. Hardening and release

- Add component, API-client, and end-to-end tests for all four verdicts,
  missing data, clone-agency warnings, outdated fee data, emergency replies,
  backend timeouts, and rate limiting.
- Run accessibility checks at mobile and desktop breakpoints and test Sinhala,
  Tamil, and English rendering with long strings.
- Verify no secrets are bundled, no PII is logged, uploads are absent unless
  explicitly supported, and external links use safe `https` navigation.
- Document local setup, backend URL configuration, test commands, deployment
  variables, and the API compatibility assumptions above.

## Backend integration checklist

Backend dependencies that should be coordinated with the UI work:

- [Backend #68](https://github.com/kavix/safemigrate/issues/68) — typed
  response models and exported OpenAPI schema; use this to replace any
  temporary client response types.
- [Backend #69](https://github.com/kavix/safemigrate/issues/69) — configurable
  CORS for the UI and browser clients; required for deployed browser calls.
- [Backend #52](https://github.com/kavix/safemigrate/issues/52) — live SLBFE
  data refresh; show `last_updated` and stale-data warnings in results.
- [Backend #50](https://github.com/kavix/safemigrate/issues/50) — photo/document
  upload support; do not implement browser uploads until its request contract
  and privacy behavior are finalized.

- `POST /check/agency` — agency lookup and license-related result.
- `POST /check/fee` — fee-limit result.
- `POST /check/full` — combined message/agency/vacancy/fee/contract result.
- `POST /agent/chat` — ADK coordinator conversation; rate-limited by client IP.
- `POST /feedback` — anonymous helpfulness feedback linked to `check_id`.
- `GET /agencies/{agency_id}` — use only when the product explicitly needs an
  official agency detail view; avoid exposing more data than the result needs.

## Definition of done

- Every planned UI issue is linked in the traceability table and has a reviewable
  PR against the UI repository’s main branch.
- All supported flows have loading, success, empty, validation, offline,
  timeout, rate-limit, and server-error states.
- Verdict wording, source citations, SLBFE `1989`, and privacy constraints are
  preserved in all supported languages.
- Automated tests and an accessibility pass are green, and the production
  build contains no API keys or personally identifying telemetry.

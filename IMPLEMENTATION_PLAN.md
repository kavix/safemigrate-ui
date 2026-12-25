# SafeMigrate End-to-End Implementation Plan

This plan ships a worker-facing SafeMigrate product: the FastAPI backend in
`/Users/kavix/Desktop/carrer-agent` (`kavix/safemigrate`) plus this web UI
(`kavix/safemigrate-ui`). The Flutter scaffold in `safemigrate-app` stays a
secondary client. Deterministic checks, scoring, citations, and privacy rules
remain on the backend.

## Current state

| Surface | Status |
| --- | --- |
| Backend checkers, FastAPI, ADK chat, Telegram, A2A | Implemented |
| CORS for browser clients ([backend #69](https://github.com/kavix/safemigrate/issues/69)) | Merged, then missing from current `main` — restore |
| Typed response models + OpenAPI ([backend #68](https://github.com/kavix/safemigrate/issues/68)) | Open — required for the UI client |
| `/agent/chat` session reuse | Broken: a new in-memory session store is created per request |
| Web UI issues [#1–#14](https://github.com/kavix/safemigrate-ui/issues) | Open — repository has plan/docs only |
| Photo/document upload ([backend #50](https://github.com/kavix/safemigrate/issues/50)) | Open — UI must not upload files yet |
| Live SLBFE auto-refresh ([backend #52](https://github.com/kavix/safemigrate/issues/52)) | Open — UI shows `last_updated` and stale-data warnings |

## Product guardrails

- Languages: Sinhala (`si`), Tamil (`ta`), English (`en`). Persist the choice.
- Never display or invent the word “safe” as a verdict.
- Render only: “No red flags found”, “Check these points”,
  “High risk, do not pay or sign”, and “Could not verify”.
- Keep SLBFE `1989` visible. Preserve findings, `source_url`, dates,
  limitations, and warnings.
- Do not collect passport numbers, NIC numbers, full names, or raw contacts.
- Render assistant replies and user-supplied ads/contracts as text.
- Do not add browser uploads until the backend upload contract is explicit.

## Issue traceability

| Slice | Issue | Phase |
| --- | --- | --- |
| Restore CORS | [Backend #69](https://github.com/kavix/safemigrate/issues/69) | 0 |
| Typed responses + OpenAPI | [Backend #68](https://github.com/kavix/safemigrate/issues/68) | 0 |
| Persist ADK chat sessions | UI [#4](https://github.com/kavix/safemigrate-ui/issues/4) dependency | 0 |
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

## Phase 0 — Backend contracts the UI needs

1. Restore `CORSMiddleware` with `SAFEMIGRATE_CORS_ORIGINS`. Development
   defaults to `http://localhost:3000` and `http://127.0.0.1:3000`. Production
   fails closed. Wildcards are rejected.
2. Add Pydantic response models and `response_model=` on `/health`,
   `/agencies/{agency_id}`, `/check/agency`, `/check/fee`, `/check/full`,
   `/feedback`, and `/agent/chat`. Export `docs/openapi.json`.
3. Reuse one ADK session service so a returned `session_id` continues the
   conversation. If the session is missing, create it with the supplied ID.
4. Keep `/admin/*` off the public UI and WebMCP surface.

Acceptance: browser preflight from the UI origin succeeds; OpenAPI lists typed
responses; a second `/agent/chat` call with the same `session_id` does not
raise `AlreadyExistsError`.

## Phase 1 — Foundation, landing, and API client

- Next.js + TypeScript + Tailwind app with routes for landing, agency, fee,
  full check, chat, and urgent help.
- Typed client using `NEXT_PUBLIC_SAFEMIGRATE_API_URL`.
- Timeouts, cancellation, 404/429/503 mapping, and development-only redacted
  logging.
- Trilingual landing page, language switcher, SLBFE `1989` banner, disclaimer,
  privacy section, and four primary entry points.

Acceptance: the app starts with no backend credentials in source, works on a
small viewport, and shows a retry state for network failures.

## Phase 2–3 — Deterministic verification

- Agency form: name, phone, address; at least one field required.
- Fee form: country, job category, amount in LKR.
- Full check: ad/WhatsApp text, agency, country, job, employer, optional fee,
  optional structured contract fields. Review step with a no-passport/NIC
  reminder. No image upload.
- Shared verdict banner, finding cards, citations, limitations, handoff, and
  feedback.
- `mode: "emergency_help"` short-circuits to official contacts.

Acceptance: all four verdicts render from backend payloads; clone warnings and
“not found” vs “could not verify” stay distinct.

## Phase 4 — Assistant

- Chat against `POST /agent/chat` with `user_id: "web-user"` and a per-browser
  session ID stored in `sessionStorage`.
- Starter prompts and handoff to deterministic forms.
- 429 cooldown, retry, and emergency treatment when a reply mentions danger or
  `1989`.
- Replies rendered as plain text with safe `https` links only.

Acceptance: refresh/new-session behaviour is explicit; urgent help is visible
without extra intake.

## Phase 5 — WebMCP

- Feature-detect `navigator.modelContext` and fail soft when it is absent.
- Register read-only verification and emergency tools, plus chat and feedback.
- Feedback requires `requestUserInteraction`. Admin tools are never registered.
- Redact NIC/passport patterns before tool calls.
- Annotate forms with `toolname`, `tooldescription`, and
  `toolparamdescription`. Handle `SubmitEvent.agentInvoked` + `respondWith`.
- Tool results update the visible UI.

Acceptance: browsers without WebMCP keep working; tool calls cannot skip the
four verdict labels or the `1989` hotline.

## Phase 6 — Hardening and release

- Unit tests for the API client, i18n, verdict rendering, PII redaction, and
  WebMCP schemas.
- Playwright coverage for a check flow and mocked WebMCP emergency mode.
- GitHub Actions: install, lint, typecheck, unit tests, production build.
- README, CONTRIBUTING, SECURITY, LICENSE, WebMCP docs, and local backend
  setup.

## Out of scope for this ship

- ThunderID / OAuth agent identity ([backend #75–#78](https://github.com/kavix/safemigrate/issues/75))
- Production WhatsApp Cloud API routing ([backend #51](https://github.com/kavix/safemigrate/issues/51))
- Telegram photo/document upload ([backend #50](https://github.com/kavix/safemigrate/issues/50))
- Scheduled full SLBFE refresh ([backend #52](https://github.com/kavix/safemigrate/issues/52))
- Flutter feature work beyond the existing scaffold

## Local run

```bash
# backend
cd /Users/kavix/Desktop/carrer-agent
uv run uvicorn carrer_agent.api.app:app --host 0.0.0.0 --port 8000

# ui
cd /Users/kavix/Desktop/safemigrate-ui
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`. Deterministic checks work without an LLM key.
Chat needs `GOOGLE_API_KEY` (or a configured fallback) on the backend.

## Definition of done

- Worker can complete agency, fee, full-check, urgent-help, feedback, and chat
  flows against the local backend.
- Verdict wording, citations, SLBFE `1989`, and privacy constraints hold in
  `si`, `ta`, and `en`.
- CORS, typed OpenAPI, and chat session reuse are in the backend.
- Tests and production build pass. No API keys or PII are bundled or logged.

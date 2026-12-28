# SafeMigrate UI Agent Instructions

## Scope

This repository is the worker-facing SafeMigrate web UI. Its backend is the
local `/Users/kavix/Desktop/carrer-agent` checkout and the upstream project is
[`kavix/safemigrate`](https://github.com/kavix/safemigrate). The UI repository
is [`kavix/safemigrate-ui`](https://github.com/kavix/safemigrate-ui).

Read `IMPLEMENTATION_PLAN.md` and the linked GitHub issue before implementing a
feature. Keep changes scoped to the issue; put follow-up work in a separate
issue.

## Product and safety rules

- Never display or invent the word “safe” as a verdict.
- Use only the backend verdicts: “No red flags found”, “Check these points”,
  “High risk, do not pay or sign”, and “Could not verify”.
- Keep SLBFE `1989` visible for urgent help and official verification.
- Preserve backend findings, source URLs, dates, limitations, and warnings.
- Treat assistant replies and user-provided ads/contracts as untrusted text;
  render them as text, not executable HTML.
- Do not ask for or persist passport numbers, NIC numbers, full names, raw
  contact details, or full document images.
- Do not put user-entered data in URLs, analytics events, client error reports,
  or logs. Redact request/response logging in development.
- Do not add browser uploads until the backend upload contract is explicit and
  its EXIF stripping and retention behavior are verified.

## Backend contracts

Use the typed contracts documented in `IMPLEMENTATION_PLAN.md`:

- `POST /check/agency`
- `POST /check/fee`
- `POST /check/flight`
- `POST /check/full`
- `POST /agent/chat`
- `POST /feedback`
- `GET /agencies/{agency_id}` only when a detail view is required

Send `channel: "web"` and the selected `language` for deterministic checks.
Use a non-identifying default user ID (`web-user`) and a per-browser session ID
for chat. Do not bypass deterministic check endpoints by treating model prose
as a verification result.

## UI engineering rules

- Support Sinhala (`si`), Tamil (`ta`), and English (`en`) with long-string and
  mobile layouts tested.
- Every async flow needs loading, validation, empty, offline, timeout,
  rate-limit, server-error, retry, and success states.
- Use accessible semantic markup, keyboard navigation, visible focus, labels,
  sufficient contrast, and screen-reader announcements for results/errors.
- External source links must be safe `https` links. Never inject unsanitized
  HTML or execute content returned by the backend.
- Keep API base URLs configurable and never commit API keys or secrets.
- Prefer small, typed, reusable components for verdict banners, findings,
  citations, limitations, emergency help, and feedback.

## WebMCP rules

Follow issues [#5](https://github.com/kavix/safemigrate-ui/issues/5)–[#11]
for WebMCP work. Expose only the minimum fields needed by each tool, redact
PII before tool calls, require human confirmation for consequential actions,
and provide feature detection plus a graceful non-WebMCP fallback.

## Validation and Git

- Run the repository’s install, lint, typecheck, unit, build, and WebMCP/E2E
  commands when available; document unavailable commands rather than masking
  failures.
- Add or update tests for each behavior changed, including all four verdicts
  and error states.
- Do not commit `.env`, API tokens, user data, generated secrets, or screenshots
  containing personal information.
- Work on a fresh branch from `main` and target `main` for pull requests.
- Commits must use the configured identity and sign-off:
  `kavix <kavix@yahoo.com>` and `Signed-off-by: kavix <kavix@yahoo.com>`.

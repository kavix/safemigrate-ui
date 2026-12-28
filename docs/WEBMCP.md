# SafeMigrate WebMCP guide

SafeMigrate exposes the same FastAPI checks used by the worker UI as WebMCP tools through `navigator.modelContext`.

## Imperative tools

| Tool | Backend |
| --- | --- |
| `safemigrate_check_agency` | `POST /check/agency` |
| `safemigrate_get_agency` | `GET /agencies/{agency_id}` |
| `safemigrate_check_fee` | `POST /check/fee` |
| `safemigrate_check_flight` | `POST /check/flight` |
| `safemigrate_run_full_check` | `POST /check/full` |
| `safemigrate_emergency_triage` | `POST /check/full` emergency pre-router |
| `safemigrate_agent_chat` | `POST /agent/chat` |
| `safemigrate_submit_feedback` | `POST /feedback` after user confirmation |

Admin endpoints are never registered.

## Declarative forms

Agency, fee, full-check, and feedback forms include `toolname`, `tooldescription`, and `toolparamdescription`. Agent-invoked submits call `event.respondWith(...)`. Feedback never auto-submits.

## Local testing without native WebMCP

1. Run the backend and UI as described in `README.md`.
2. Open the development inspector in the bottom-right corner.
3. If `navigator.modelContext` is missing, the worker UI still works normally.
4. Unit tests mock tool schemas, PII redaction, and verdict language.

## Safety checklist for new tools

- Set `readOnlyHint` / `idempotentHint` accurately.
- Require `requestUserInteraction` for mutating actions.
- Redact NIC and passport patterns before API calls.
- Return the four SafeMigrate verdicts, source URLs, and SLBFE `1989`.

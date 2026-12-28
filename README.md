# SafeMigrate UI

Worker-facing web app for the SafeMigrate Sri Lanka migrant worker recruitment checker.

The backend lives in [`kavix/safemigrate`](https://github.com/kavix/safemigrate). This UI never invents a verdict and never describes a job or agency as safe.

## Features

- Trilingual landing page (`si` / `ta` / `en`) with SLBFE `1989`
- Worker scenarios: job offer, message wording, agency, fee, promised ticket, flight booking, question, ThunderID, and urgent help
- Agency, fee, promised-ticket, and full recruitment checks
- Wording check at `/check/wording` for urgent or scam-like message text, with official facts and a path to `/help` or `/check/full`. This page is advisory and never returns a verdict.
- Colombo flight search, seat hold, and payment confirmation without card numbers
- ThunderID status, optional worker sign-in, and a public agents protection screen
- Official SLBFE guidance retrieval with citations
- Urgent help mode with official contacts
- Assistant chat through `POST /agent/chat`
- WebMCP tools for browser agents, with a non-WebMCP fallback
- No passport/NIC collection and no document uploads

## Local setup

1. Start the backend:

```bash
cd /Users/kavix/Desktop/carrer-agent
uv run uvicorn carrer_agent.api.app:app --host 0.0.0.0 --port 8000
```

2. Start the UI:

```bash
cd /Users/kavix/Desktop/safemigrate-ui
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Deterministic checks work without an LLM key. Chat needs a backend model key such as `GOOGLE_API_KEY`.

When the backend has `THUNDERID_ENABLED=true`, keep ThunderID client secrets in server-side env only. The local UI calls `/backend`, and the Next.js proxy attaches a SafeMigrate API token. Open `/identity` to see ThunderID status. Workers can optionally sign in with ThunderID. Checks still work without login. Do not put `THUNDERID_*_CLIENT_SECRET` in any `NEXT_PUBLIC_` variable.

## GitHub Pages

The static site is published at [https://kavix.github.io/safemigrate-ui/](https://kavix.github.io/safemigrate-ui/).

GitHub Pages cannot run the Next.js `/backend` proxy, so the Pages build calls the Railway API directly:

```bash
npm run build:pages
```

That build sets `GITHUB_PAGES=true` and `NEXT_PUBLIC_SAFEMIGRATE_API_URL` to the production backend. The Railway service must allow the browser origin `https://kavix.github.io` through `SAFEMIGRATE_CORS_ORIGINS`.

## Railway

The UI image listens on `$PORT` and proxies `/backend` to `SAFEMIGRATE_BACKEND_URL`. After the Railway UI domain exists, add that origin to the API `SAFEMIGRATE_UI_ORIGIN` or `SAFEMIGRATE_CORS_ORIGINS` allowlist.

## Scripts


```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run build:pages
npm run test:e2e
```

## Safety rules

- Use only: No red flags found; Check these points; High risk, do not pay or sign; Could not verify.
- Keep SLBFE `1989` visible.
- Preserve findings, source URLs, dates, and warnings.
- Render assistant and user text as text, not HTML.

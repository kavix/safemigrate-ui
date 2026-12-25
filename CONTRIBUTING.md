# Contributing to SafeMigrate UI

Thank you for helping Sri Lankan migrant workers check recruitment offers before they pay or sign.

## Local setup

1. Run the backend from [`kavix/safemigrate`](https://github.com/kavix/safemigrate).
2. Copy `.env.example` to `.env.local`.
3. `npm install && npm run dev`.

## Rules

- Create a focused branch from `main`.
- Use Conventional Commits such as `feat(frontend): ...` or `feat(web-mcp): ...`.
- Never declare a job or agency safe.
- Keep SLBFE `1989` and source citations visible.
- Do not collect passport numbers, NIC numbers, or document photos.
- Run `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build` before opening a pull request.

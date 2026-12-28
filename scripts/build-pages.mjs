import { cpSync, existsSync, rmSync } from "node:fs";
import { spawnSync } from "node:child_process";

const live = "src/app/backend";
const parked = ".pages-skip-backend";
const loginRoutes = ["login", "callback", "logout", "session"].map((name) => ({
  live: `src/app/identity/${name}`,
  parked: `.pages-skip-identity-${name}`,
}));

function parkDir(from: string, to: string) {
  if (!existsSync(from)) return;
  rmSync(to, { recursive: true, force: true });
  cpSync(from, to, { recursive: true });
  rmSync(from, { recursive: true, force: true });
}

function restoreDir(from: string, to: string) {
  if (!existsSync(from)) return;
  rmSync(to, { recursive: true, force: true });
  cpSync(from, to, { recursive: true });
  rmSync(from, { recursive: true, force: true });
}

function parkProxy() {
  parkDir(live, parked);
  for (const route of loginRoutes) parkDir(route.live, route.parked);
}

function restoreProxy() {
  restoreDir(parked, live);
  for (const route of loginRoutes) restoreDir(route.parked, route.live);
}

parkProxy();
let status = 1;
try {
  const result = spawnSync("npx", ["next", "build"], {
    stdio: "inherit",
    env: {
      ...process.env,
      GITHUB_PAGES: "true",
      NEXT_PUBLIC_SAFEMIGRATE_API_URL:
        process.env.NEXT_PUBLIC_SAFEMIGRATE_API_URL ||
        "https://caring-consideration-production-16f7c195.up.railway.app",
    },
  });
  status = result.status ?? 1;
} finally {
  restoreProxy();
}
process.exit(status);

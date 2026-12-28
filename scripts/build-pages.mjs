import { cpSync, existsSync, rmSync } from "node:fs";
import { spawnSync } from "node:child_process";

const live = "src/app/backend";
const parked = ".pages-skip-backend";

function parkProxy() {
  if (!existsSync(live)) return;
  rmSync(parked, { recursive: true, force: true });
  cpSync(live, parked, { recursive: true });
  rmSync(live, { recursive: true, force: true });
}

function restoreProxy() {
  if (!existsSync(parked)) return;
  rmSync(live, { recursive: true, force: true });
  cpSync(parked, live, { recursive: true });
  rmSync(parked, { recursive: true, force: true });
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

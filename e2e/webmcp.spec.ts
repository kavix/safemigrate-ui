import { expect, test } from "@playwright/test";

test("landing page shows SLBFE 1989 and check entry points", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: /1989/i }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: /agency/i }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: /flight|ticket/i }).first()).toBeVisible();
});

test("mocked WebMCP emergency tool can be registered", async ({ page }) => {
  await page.addInitScript(() => {
    const tools: Record<string, unknown> = {};
    (navigator as Navigator & { modelContext?: unknown }).modelContext = {
      registerTool(tool: { name: string }) {
        tools[tool.name] = tool;
        (window as unknown as { __webmcpTools: typeof tools }).__webmcpTools = tools;
      },
      unregisterTool(name: string) {
        delete tools[name];
      },
    };
  });
  await page.goto("/");
  await expect
    .poll(async () =>
      page.evaluate(() =>
        Object.keys((window as unknown as { __webmcpTools?: Record<string, unknown> }).__webmcpTools || {}),
      ),
    )
    .toContain("safemigrate_emergency_triage");
});

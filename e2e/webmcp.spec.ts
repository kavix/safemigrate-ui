import { expect, test } from "@playwright/test";

test("landing page shows SLBFE 1989 and worker scenarios", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: /1989/i }).first()).toBeVisible();
  await expect(page.getByRole("heading", { name: /what happened/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /i got a job offer/i }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: /does this message sound dangerous/i }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: /is this agency real/i }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: /they asked me to pay a fee/i }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: /they promised me a ticket/i }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: /thunderid/i }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: /sign in/i }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: /i need to book a flight/i }).first()).toBeVisible();
  await expect(page.getByRole("button", { name: /webmcp/i })).toHaveCount(0);
  await expect(page.getByText(/score/i)).toHaveCount(0);
});

test("promised ticket scenario is reachable", async ({ page }) => {
  await page.goto("/check/flight");
  await expect(page.getByRole("heading", { name: /they promised me a ticket/i })).toBeVisible();
  await expect(page.getByRole("button", { name: /check this itinerary/i })).toBeVisible();
});

test("wording check page is reachable", async ({ page }) => {
  await page.goto("/check/wording");
  await expect(page.getByRole("heading", { name: /check the wording/i })).toBeVisible();
  await expect(page.getByText(/does not give a verdict/i)).toBeVisible();
  await expect(page.getByRole("button", { name: /check/i })).toBeVisible();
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

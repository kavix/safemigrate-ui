import { describe, expect, it } from "vitest";
import { createPkcePair, readSignedPayload, signPayload } from "./workerLogin";

describe("worker login helpers", () => {
  it("creates a PKCE verifier and S256 challenge", () => {
    const pair = createPkcePair();
    expect(pair.verifier.length).toBeGreaterThan(20);
    expect(pair.challenge.length).toBeGreaterThan(20);
    expect(pair.challenge).not.toBe(pair.verifier);
  });

  it("round-trips a signed session payload", () => {
    process.env.THUNDERID_UI_CLIENT_SECRET = "test-secret";
    const signed = signPayload({ sub: "worker", name: "SafeMigrate Worker" });
    expect(readSignedPayload<{ name: string }>(signed)?.name).toBe("SafeMigrate Worker");
    expect(readSignedPayload(signed + "x")).toBeNull();
  });
});

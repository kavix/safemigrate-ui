import { describe, expect, it } from "vitest";
import {
  createPkcePair,
  publicOrigin,
  readSignedPayload,
  scopesFromAccessToken,
  signPayload,
  workerMayAccess,
} from "./workerLogin";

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

  it("builds the public login origin from the request host", () => {
    expect(publicOrigin("localhost:3000")).toBe("http://localhost:3000");
    expect(publicOrigin("127.0.0.1:3000")).toBe("http://localhost:3000");
    expect(publicOrigin("safemigrate.example.com", "https")).toBe("https://safemigrate.example.com");
  });

  it("maps signed-in worker scopes to chat and checks", () => {
    const session = { sub: "worker", name: "Worker", exp: Date.now() + 1000, scopes: ["verify:read"] };
    expect(workerMayAccess(session, "verify:read")).toBe(true);
    expect(workerMayAccess(session, "agent:access")).toBe(false);
    expect(workerMayAccess({ ...session, scopes: [] }, "agent:access")).toBe(true);
    expect(workerMayAccess({ ...session, scopes: ["openid", "profile"] }, "verify:read")).toBe(true);
  });

  it("reads worker API scopes from ThunderID role claims", () => {
    const payload = Buffer.from(
      JSON.stringify({ scope: "openid profile", roles: ["SafeMigrate Worker"] }),
    ).toString("base64url");
    const scopes = scopesFromAccessToken(`aaa.${payload}.sig`);
    expect(scopes).toEqual(expect.arrayContaining(["openid", "profile", "verify:read", "agent:access"]));
  });
});

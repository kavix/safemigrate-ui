import { describe, expect, it } from "vitest";
import { scopeForPath } from "./thunderid";

describe("ThunderID proxy scopes", () => {
  it("maps verification and chat paths to the matching API scopes", () => {
    expect(scopeForPath("/check/flight")).toBe("verify:read");
    expect(scopeForPath("/check/full")).toBe("verify:read");
    expect(scopeForPath("/feedback")).toBe("verify:read");
    expect(scopeForPath("/agent/chat")).toBe("agent:access");
    expect(scopeForPath("/health")).toBeNull();
  });
});

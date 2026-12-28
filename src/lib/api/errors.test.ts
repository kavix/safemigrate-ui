import { describe, expect, it } from "vitest";
import { mapHttpError } from "./errors";

describe("API error mapping", () => {
  it("maps rate limits, missing records, and outages", () => {
    expect(mapHttpError(429).kind).toBe("rate_limit");
    expect(mapHttpError(401).kind).toBe("unauthorized");
    expect(mapHttpError(404).kind).toBe("not_found");
    expect(mapHttpError(503).kind).toBe("unavailable");
  });
});

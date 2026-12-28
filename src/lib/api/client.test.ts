import { describe, expect, it } from "vitest";
import { getApiBaseUrl } from "./client";

describe("API base URL", () => {
  it("uses the local /backend proxy instead of a browser ThunderID secret", () => {
    expect(getApiBaseUrl()).toBe("/backend");
  });
});

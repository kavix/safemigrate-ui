import { describe, expect, it } from "vitest";
import { containsSensitiveId, redactSensitiveText } from "./privacy";

describe("privacy redaction", () => {
  it("redacts NIC and passport-like values", () => {
    expect(redactSensitiveText("NIC 123456789V").redacted).toBe(true);
    expect(redactSensitiveText("passport N1234567").text).toContain("[redacted-id]");
    expect(containsSensitiveId("Lanka Horizon 0112345678")).toBe(false);
  });
});

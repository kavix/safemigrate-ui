import { describe, expect, it } from "vitest";
import { FORBIDDEN_WEBMCP_TOOLS, WEBMCP_TOOLS } from "./tools";
import { WEBMCP_DISCLAIMER, sanitizeToolInput } from "./safety";
import { VERDICT_LABELS } from "@/lib/api/types";

describe("WebMCP tools", () => {
  it("registers the required SafeMigrate tools and excludes admin tools", () => {
    const names = WEBMCP_TOOLS.map((tool) => tool.name);
    expect(names).toEqual(
      expect.arrayContaining([
        "safemigrate_check_wording",
        "safemigrate_check_agency",
        "safemigrate_get_agency",
        "safemigrate_check_fee",
        "safemigrate_check_flight",
        "safemigrate_run_full_check",
        "safemigrate_emergency_triage",
        "safemigrate_agent_chat",
        "safemigrate_submit_feedback",
      ]),
    );
    for (const forbidden of FORBIDDEN_WEBMCP_TOOLS) {
      expect(names).not.toContain(forbidden);
    }
  });

  it("keeps verdict and hotline safety language", () => {
    expect(WEBMCP_DISCLAIMER).toContain("1989");
    for (const label of VERDICT_LABELS) {
      expect(WEBMCP_DISCLAIMER).toContain(label);
    }
    expect(WEBMCP_DISCLAIMER.toLowerCase()).not.toContain("is safe");
  });

  it("redacts PII from tool inputs", () => {
    const clean = sanitizeToolInput({ message_text: "NIC 123456789V and passport N1234567" });
    expect(String(clean.message_text)).not.toContain("123456789V");
  });
});

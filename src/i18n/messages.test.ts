import { describe, expect, it } from "vitest";
import { messages } from "./messages";

describe("i18n", () => {
  it("covers Sinhala, Tamil, and English with the four verdicts", () => {
    for (const language of ["en", "si", "ta"] as const) {
      expect(messages[language].call1989).toContain("1989");
      expect(Object.keys(messages[language].verdicts)).toHaveLength(4);
      expect(messages[language].neverSafe.length).toBeGreaterThan(10);
    }
  });
});

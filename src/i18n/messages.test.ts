import { describe, expect, it } from "vitest";
import { messages } from "./messages";

describe("i18n", () => {
  it("covers Sinhala, Tamil, and English with the four verdicts", () => {
    for (const language of ["en", "si", "ta"] as const) {
      expect(messages[language].call1989).toContain("1989");
      expect(Object.keys(messages[language].verdicts)).toHaveLength(4);
      expect(messages[language].neverSafe.length).toBeGreaterThan(10);
      expect(messages[language].scenarioTitle.length).toBeGreaterThan(3);
      expect(messages[language].backHome.length).toBeGreaterThan(5);
      expect(messages[language].callBeforePay).toContain("1989");
      expect(messages[language].startFull.length).toBeGreaterThan(5);
      expect(messages[language].startWording.length).toBeGreaterThan(5);
      expect(messages[language].wordingDisclaimer).toContain("1989");
      expect(messages[language].wordingNextEmergency).toContain("1989");
      expect(messages[language].wordingHint.toLowerCase()).not.toMatch(/\bsafe\b/);
      expect(messages[language].checkItinerary.length).toBeGreaterThan(5);
      expect(messages[language].identityNav).toMatch(/ThunderID/);
      expect(messages[language].agentsTitle.length).toBeGreaterThan(5);
      expect(messages[language].bookTitle.length).toBeGreaterThan(5);
      expect(JSON.stringify(messages[language])).not.toMatch(/WebMCP|critical override|Risk Score/i);
      expect(messages[language].findings.length).toBeGreaterThan(3);
      expect(messages[language].colomboOrigin.length).toBeGreaterThan(3);
    }
  });
});

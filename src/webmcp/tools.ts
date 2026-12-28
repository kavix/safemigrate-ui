import { api } from "@/lib/api/client";
import type { LanguageCode } from "@/lib/api/types";
import { isEmergencyHelp } from "@/lib/api/types";
import { sanitizeToolInput, wrapToolResult } from "./safety";
import type { ModelContextClient, ModelContextTool } from "./types";

function languageOf(value: unknown): LanguageCode {
  return value === "si" || value === "ta" || value === "en" ? value : "en";
}

export const WEBMCP_TOOLS: ModelContextTool[] = [
  {
    name: "safemigrate_check_wording",
    description:
      "Flag urgent or scam-like wording in a job ad or WhatsApp message. This is advisory only and never returns a SafeMigrate verdict.",
    inputSchema: {
      type: "object",
      properties: {
        text: { type: "string" },
      },
      required: ["text"],
    },
    annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
    execute: async (input) => {
      const clean = sanitizeToolInput(input);
      const result = await api.classifyWording({ text: String(clean.text || "") });
      window.dispatchEvent(new CustomEvent("safemigrate:wording-result", { detail: result }));
      return wrapToolResult(
        result,
        "Wording check is advisory. It does not give a verdict. Call SLBFE 1989.",
      );
    },
  },
  {
    name: "safemigrate_check_agency",
    description:
      "Verify a Sri Lankan recruitment agency against SLBFE records. Never describe the result as safe.",
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string" },
        phone: { type: "string" },
        address: { type: "string" },
        language: { type: "string", enum: ["si", "ta", "en"] },
      },
    },
    annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
    execute: async (input) => {
      const clean = sanitizeToolInput(input);
      const result = await api.checkAgency({
        name: typeof clean.name === "string" ? clean.name : undefined,
        phone: typeof clean.phone === "string" ? clean.phone : undefined,
        address: typeof clean.address === "string" ? clean.address : undefined,
        channel: "web-mcp",
        language: languageOf(clean.language),
      });
      window.dispatchEvent(new CustomEvent("safemigrate:agency-result", { detail: result }));
      return wrapToolResult(result, `Agency check verdict: ${result.verdict.verdict}`);
    },
  },
  {
    name: "safemigrate_get_agency",
    description: "Fetch one official SLBFE agency record by agency_id.",
    inputSchema: {
      type: "object",
      properties: { agency_id: { type: "string" } },
      required: ["agency_id"],
    },
    annotations: { readOnlyHint: true, idempotentHint: true },
    execute: async (input) => {
      const agencyId = String(input.agency_id || "");
      const result = await api.getAgency(agencyId);
      return wrapToolResult(result, `Official agency record for ${result.name}`);
    },
  },
  {
    name: "safemigrate_check_fee",
    description: "Compare a demanded recruitment fee in LKR with published SLBFE limits.",
    inputSchema: {
      type: "object",
      properties: {
        country: { type: "string" },
        job_category: { type: "string" },
        amount_lkr: { type: "number" },
        language: { type: "string", enum: ["si", "ta", "en"] },
      },
      required: ["country", "job_category", "amount_lkr"],
    },
    annotations: { readOnlyHint: true, idempotentHint: true },
    execute: async (input) => {
      const clean = sanitizeToolInput(input);
      const result = await api.checkFee({
        country: String(clean.country || ""),
        job_category: String(clean.job_category || ""),
        amount_lkr: Number(clean.amount_lkr),
        channel: "web-mcp",
        language: languageOf(clean.language),
      });
      window.dispatchEvent(new CustomEvent("safemigrate:fee-result", { detail: result }));
      return wrapToolResult(result, `Fee check verdict: ${result.verdict.verdict}`);
    },
  },
  {
    name: "safemigrate_check_flight",
    description:
      "Verify a promised flight ticket route, return ticket, and extra ticket fee. Never describe the result as safe.",
    inputSchema: {
      type: "object",
      properties: {
        ticket_text: { type: "string" },
        country: { type: "string" },
        return_ticket_promised: { type: "boolean" },
        ticket_fee_lkr: { type: "number" },
        language: { type: "string", enum: ["si", "ta", "en"] },
      },
      required: ["ticket_text"],
    },
    annotations: { readOnlyHint: true, idempotentHint: true },
    execute: async (input) => {
      const clean = sanitizeToolInput(input);
      const result = await api.checkFlight({
        ticket_text: String(clean.ticket_text || ""),
        country: typeof clean.country === "string" ? clean.country : undefined,
        return_ticket_promised:
          typeof clean.return_ticket_promised === "boolean" ? clean.return_ticket_promised : undefined,
        ticket_fee_lkr: typeof clean.ticket_fee_lkr === "number" ? clean.ticket_fee_lkr : undefined,
        channel: "web-mcp",
        language: languageOf(clean.language),
      });
      window.dispatchEvent(new CustomEvent("safemigrate:flight-result", { detail: result }));
      return wrapToolResult(result, `Flight check verdict: ${result.verdict.verdict}`);
    },
  },
  {
    name: "safemigrate_run_full_check",
    description:
      "Run a full recruitment check. If the worker is in danger, this returns emergency contacts instead of a verdict.",
    inputSchema: {
      type: "object",
      properties: {
        message_text: { type: "string" },
        agency_name: { type: "string" },
        agency_phone: { type: "string" },
        country: { type: "string" },
        job_title: { type: "string" },
        employer: { type: "string" },
        fee_lkr: { type: "number" },
        ticket_text: { type: "string" },
        return_ticket_promised: { type: "boolean" },
        ticket_fee_lkr: { type: "number" },
        language: { type: "string", enum: ["si", "ta", "en"] },
      },
    },
    annotations: { readOnlyHint: true, idempotentHint: false },
    execute: async (input) => {
      const clean = sanitizeToolInput(input);
      const result = await api.checkFull({
        message_text: typeof clean.message_text === "string" ? clean.message_text : "",
        agency_name: typeof clean.agency_name === "string" ? clean.agency_name : undefined,
        agency_phone: typeof clean.agency_phone === "string" ? clean.agency_phone : undefined,
        country: typeof clean.country === "string" ? clean.country : undefined,
        job_title: typeof clean.job_title === "string" ? clean.job_title : undefined,
        employer: typeof clean.employer === "string" ? clean.employer : undefined,
        fee_lkr: typeof clean.fee_lkr === "number" ? clean.fee_lkr : undefined,
        ticket_text: typeof clean.ticket_text === "string" ? clean.ticket_text : undefined,
        return_ticket_promised:
          typeof clean.return_ticket_promised === "boolean" ? clean.return_ticket_promised : undefined,
        ticket_fee_lkr: typeof clean.ticket_fee_lkr === "number" ? clean.ticket_fee_lkr : undefined,
        channel: "web-mcp",
        language: languageOf(clean.language),
      });
      window.dispatchEvent(new CustomEvent("safemigrate:full-result", { detail: result }));
      const summary = isEmergencyHelp(result)
        ? "Emergency help mode. Show SLBFE 1989 and official contacts immediately."
        : `Full check verdict: ${result.verdict.verdict}`;
      return wrapToolResult(result, summary);
    },
  },
  {
    name: "safemigrate_emergency_triage",
    description:
      "Use immediately if the user mentions held passport, abuse, unpaid wages, detention, or trafficking abroad. Do NOT ask follow-up intake questions; present the returned official contacts immediately.",
    inputSchema: {
      type: "object",
      properties: {
        message_text: { type: "string" },
        country: { type: "string" },
        language: { type: "string", enum: ["si", "ta", "en"] },
      },
      required: ["message_text"],
    },
    annotations: { readOnlyHint: true, idempotentHint: true },
    execute: async (input) => {
      const clean = sanitizeToolInput(input);
      const result = await api.checkFull({
        message_text: String(clean.message_text || "I need urgent help. My passport is held."),
        country: typeof clean.country === "string" ? clean.country : undefined,
        channel: "web-mcp",
        language: languageOf(clean.language),
      });
      window.dispatchEvent(new CustomEvent("safemigrate:full-result", { detail: result }));
      return wrapToolResult(result, "Emergency triage complete. Call SLBFE 1989.");
    },
  },
  {
    name: "safemigrate_agent_chat",
    description: "Ask the SafeMigrate assistant a follow-up question in Sinhala, Tamil, or English.",
    inputSchema: {
      type: "object",
      properties: {
        message: { type: "string" },
        session_id: { type: "string" },
        user_id: { type: "string" },
      },
      required: ["message"],
    },
    annotations: { readOnlyHint: false, idempotentHint: false, openWorldHint: false },
    execute: async (input) => {
      const clean = sanitizeToolInput(input);
      const result = await api.chat({
        message: String(clean.message || ""),
        session_id: typeof clean.session_id === "string" ? clean.session_id : undefined,
        user_id: "web-user",
      });
      window.dispatchEvent(new CustomEvent("safemigrate:chat-result", { detail: result }));
      return wrapToolResult(result, result.reply);
    },
  },
  {
    name: "safemigrate_submit_feedback",
    description: "Submit helpfulness feedback for a completed check. Requires user confirmation.",
    inputSchema: {
      type: "object",
      properties: {
        check_id: { type: "number" },
        helpful: { type: "boolean" },
        comment: { type: "string" },
      },
      required: ["check_id", "helpful"],
    },
    annotations: { readOnlyHint: false, idempotentHint: true },
    execute: async (input, client?: ModelContextClient) => {
      const approved = client?.requestUserInteraction
        ? await client.requestUserInteraction("Submit this SafeMigrate feedback?")
        : window.confirm("Submit this SafeMigrate feedback?");
      if (!approved) return wrapToolResult({ status: "cancelled" }, "Feedback was not submitted.");
      const clean = sanitizeToolInput(input);
      const result = await api.feedback({
        check_id: Number(clean.check_id),
        helpful: Boolean(clean.helpful),
        comment: typeof clean.comment === "string" ? clean.comment : undefined,
      });
      return wrapToolResult(result, "Feedback recorded.");
    },
  },
];

export const FORBIDDEN_WEBMCP_TOOLS = ["safemigrate_admin_stats", "safemigrate_admin_ingest"];

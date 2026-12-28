"use client";

import { ApiError } from "@/lib/api/errors";
import { useLanguage } from "@/i18n/LanguageProvider";

export function errorText(error: unknown, t: ReturnType<typeof useLanguage>["t"]): string {
  if (error instanceof ApiError) {
    if (error.kind === "offline") return t.offline;
    if (error.kind === "timeout") return t.timeout;
    if (error.kind === "rate_limit") return t.rateLimit;
    if (error.kind === "unauthorized") return t.unauthorized;
    return error.message || t.serverError;
  }
  return t.serverError;
}

export function StatusMessage({
  tone,
  children,
}: {
  tone: "error" | "info" | "success";
  children: string;
}) {
  const styles = {
    error: "border-[var(--danger)] bg-red-50 text-[var(--danger)]",
    info: "border-[var(--teal)] bg-teal-50 text-[var(--navy)]",
    success: "border-[var(--ok)] bg-green-50 text-[var(--ok)]",
  }[tone];
  return (
    <p role={tone === "error" ? "alert" : "status"} className={`rounded-lg border px-4 py-3 text-sm ${styles}`}>
      {children}
    </p>
  );
}

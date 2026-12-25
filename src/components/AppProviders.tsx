"use client";

import type { ReactNode } from "react";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import { AppShell } from "./AppShell";
import { WebMcpProvider } from "@/webmcp/WebMcpProvider";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <WebMcpProvider>
        <AppShell>{children}</AppShell>
      </WebMcpProvider>
    </LanguageProvider>
  );
}

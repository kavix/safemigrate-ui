"use client";

import type { ReactNode } from "react";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import { AppShell } from "./AppShell";
import { SessionProvider } from "./SessionProvider";
import { WebMcpProvider } from "@/webmcp/WebMcpProvider";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <SessionProvider>
        <WebMcpProvider>
          <AppShell>{children}</AppShell>
        </WebMcpProvider>
      </SessionProvider>
    </LanguageProvider>
  );
}

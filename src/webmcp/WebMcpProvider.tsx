"use client";

import { useEffect, type ReactNode } from "react";
import { WEBMCP_TOOLS } from "./tools";
import type { ModelContextTool } from "./types";
import "./types";

export function isWebMcpSupported(): boolean {
  return typeof navigator !== "undefined" && "modelContext" in navigator && !!navigator.modelContext;
}

export function WebMcpProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (!isWebMcpSupported() || !navigator.modelContext) return;

    const registered: string[] = [];
    for (const tool of WEBMCP_TOOLS) {
      const wrapped: ModelContextTool = {
        ...tool,
        execute: async (input, client) => tool.execute(input, client),
      };
      void navigator.modelContext.registerTool(wrapped);
      registered.push(tool.name);
    }

    return () => {
      for (const name of registered) {
        void navigator.modelContext?.unregisterTool?.(name);
      }
    };
  }, []);

  return children;
}

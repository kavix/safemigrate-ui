"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { WEBMCP_TOOLS } from "./tools";
import type { ModelContextTool } from "./types";
import "./types";

type WebMcpContextValue = {
  supported: boolean;
  tools: ModelContextTool[];
  log: string[];
};

const WebMcpContext = createContext<WebMcpContextValue>({
  supported: false,
  tools: [],
  log: [],
});

export function isWebMcpSupported(): boolean {
  return typeof navigator !== "undefined" && "modelContext" in navigator && !!navigator.modelContext;
}

export function WebMcpProvider({ children }: { children: ReactNode }) {
  const [supported, setSupported] = useState(false);
  const [log, setLog] = useState<string[]>([]);

  useEffect(() => {
    const available = isWebMcpSupported();
    setSupported(available);
    if (!available || !navigator.modelContext) return;

    const registered: string[] = [];
    for (const tool of WEBMCP_TOOLS) {
      const wrapped: ModelContextTool = {
        ...tool,
        execute: async (input, client) => {
          const started = performance.now();
          try {
            const result = await tool.execute(input, client);
            setLog((current) => [
              `${tool.name} ok ${Math.round(performance.now() - started)}ms`,
              ...current,
            ].slice(0, 20));
            return result;
          } catch (error) {
            setLog((current) => [`${tool.name} error`, ...current].slice(0, 20));
            throw error;
          }
        },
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

  const value = useMemo(
    () => ({ supported, tools: WEBMCP_TOOLS, log }),
    [supported, log],
  );

  return (
    <WebMcpContext.Provider value={value}>
      {children}
      {process.env.NODE_ENV === "development" ? <WebMcpInspector /> : null}
    </WebMcpContext.Provider>
  );
}

function WebMcpInspector() {
  const { supported, tools, log } = useContext(WebMcpContext);
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-sm text-xs">
      <button
        className="min-h-11 rounded-full bg-[var(--navy)] px-4 py-2 text-white"
        type="button"
        onClick={() => setOpen((value) => !value)}
      >
        WebMCP {supported ? "on" : "off"}
      </button>
      {open ? (
        <div className="mt-2 max-h-72 overflow-auto rounded-xl border border-black/10 bg-white p-3 shadow-lg">
          <p className="font-semibold">Tools</p>
          <ul className="mt-1 space-y-1">
            {tools.map((tool) => (
              <li key={tool.name}>{tool.name}</li>
            ))}
          </ul>
          <p className="mt-3 font-semibold">Recent calls</p>
          <ul className="mt-1 space-y-1">
            {log.map((entry) => (
              <li key={entry}>{entry}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

export function useWebMcp() {
  return useContext(WebMcpContext);
}

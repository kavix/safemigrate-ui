export type JsonSchema = Record<string, unknown>;

export interface ModelContextTool {
  name: string;
  description: string;
  inputSchema: JsonSchema;
  annotations?: {
    readOnlyHint?: boolean;
    idempotentHint?: boolean;
    openWorldHint?: boolean;
  };
  execute: (input: Record<string, unknown>, client?: ModelContextClient) => Promise<unknown>;
}

export interface ModelContextClient {
  requestUserInteraction?: (prompt: string) => Promise<boolean>;
}

export interface ModelContextApi {
  registerTool: (tool: ModelContextTool) => void | Promise<void>;
  unregisterTool?: (name: string) => void | Promise<void>;
  provideContext?: (context: unknown) => void | Promise<void>;
  clearContext?: () => void | Promise<void>;
}

declare global {
  interface Navigator {
    modelContext?: ModelContextApi;
  }

  interface SubmitEvent {
    agentInvoked?: boolean;
    respondWith?: (value: Promise<unknown>) => void;
  }
}

export {};

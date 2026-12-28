import { readFileSync } from "node:fs";
import https from "node:https";
import path from "node:path";
import { URL } from "node:url";

type TokenCache = { token: string; expiresAt: number };

const tokenCache = new Map<string, TokenCache>();

function envFlag(name: string, fallback = ""): string {
  return (process.env[name] || fallback).trim();
}

function loadBackendEnvFallback(): void {
  if (envFlag("THUNDERID_SAFEMIGRATE_API_CLIENT_ID") && envFlag("THUNDERID_SAFEMIGRATE_API_CLIENT_SECRET")) {
    return;
  }
  const candidates = [
    envFlag("SAFEMIGRATE_BACKEND_ENV_FILE"),
    path.resolve(process.cwd(), "../carrer-agent/.env"),
  ].filter(Boolean);
  for (const file of candidates) {
    try {
      const text = readFileSync(file, "utf8");
      for (const line of text.split(/\r?\n/)) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) continue;
        const index = trimmed.indexOf("=");
        const key = trimmed.slice(0, index).trim();
        const value = trimmed.slice(index + 1).trim();
        if (key.startsWith("THUNDERID_") && !process.env[key]) {
          process.env[key] = value;
        }
      }
      return;
    } catch {
      // Local desktop fallback is optional; missing files are ignored.
    }
  }
}

export function thunderidEnabled(): boolean {
  loadBackendEnvFallback();
  return ["1", "true", "yes"].includes(envFlag("THUNDERID_ENABLED").toLowerCase());
}

function thunderidBaseUrl(): string {
  return envFlag("THUNDERID_BASE_URL", "https://localhost:8090").replace(/\/$/, "");
}

function thunderidServerUrl(): string {
  return envFlag("THUNDERID_INTERNAL_URL", thunderidBaseUrl()).replace(/\/$/, "");
}

function sslVerify(): boolean {
  return ["1", "true", "yes"].includes(envFlag("THUNDERID_VERIFY_SSL", "false").toLowerCase());
}

function postForm(url: string, body: string, authorization: string): Promise<{ status: number; json: Record<string, unknown> }> {
  const target = new URL(url);
  const payload = Buffer.from(body);
  return new Promise((resolve, reject) => {
    const request = https.request(
      {
        protocol: target.protocol,
        hostname: target.hostname,
        port: target.port || 443,
        path: `${target.pathname}${target.search}`,
        method: "POST",
        rejectUnauthorized: sslVerify(),
        headers: {
          Authorization: authorization,
          "Content-Type": "application/x-www-form-urlencoded",
          "Content-Length": payload.length,
        },
      },
      (response) => {
        const chunks: Buffer[] = [];
        response.on("data", (chunk) => chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)));
        response.on("end", () => {
          const text = Buffer.concat(chunks).toString("utf8");
          let json: Record<string, unknown> = {};
          try {
            json = text ? (JSON.parse(text) as Record<string, unknown>) : {};
          } catch {
            json = {};
          }
          resolve({ status: response.statusCode || 500, json });
        });
      },
    );
    request.on("error", reject);
    request.write(payload);
    request.end();
  });
}

export function scopeForPath(path: string): "verify:read" | "agent:access" | null {
  if (path.startsWith("/agent/chat")) return "agent:access";
  if (
    path.startsWith("/check/") ||
    path.startsWith("/feedback") ||
    path.startsWith("/flights/") ||
    path.startsWith("/guidance/") ||
    path.startsWith("/ml/classify")
  ) {
    return "verify:read";
  }
  return null;
}

export async function fetchApiToken(scope: "verify:read" | "agent:access"): Promise<string> {
  loadBackendEnvFallback();
  const cached = tokenCache.get(scope);
  if (cached && cached.expiresAt > Date.now() + 30_000) return cached.token;

  const clientId = envFlag("THUNDERID_SAFEMIGRATE_API_CLIENT_ID");
  const clientSecret = envFlag("THUNDERID_SAFEMIGRATE_API_CLIENT_SECRET");
  if (!clientId || !clientSecret) {
    throw new Error("ThunderID API client credentials are not configured.");
  }

  const audience = envFlag("THUNDERID_API_AUDIENCE", "http://localhost:8000");
  const body = new URLSearchParams({
    grant_type: "client_credentials",
    resource: audience,
    scope,
  }).toString();
  const authorization = `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString("base64")}`;
  const response = await postForm(`${thunderidServerUrl()}/oauth2/token`, body, authorization);
  const token = typeof response.json.access_token === "string" ? response.json.access_token : "";
  if (response.status >= 400 || !token) {
    throw new Error("ThunderID token request failed.");
  }
  const expiresIn = typeof response.json.expires_in === "number" ? response.json.expires_in : 300;
  tokenCache.set(scope, { token, expiresAt: Date.now() + expiresIn * 1000 });
  return token;
}

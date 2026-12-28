import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import https from "node:https";
import { URL } from "node:url";

export const OIDC_COOKIE = "safemigrate.oidc";
export const SESSION_COOKIE = "safemigrate.session";

type OidcStart = { verifier: string; state: string; nonce: string; returnTo: string; redirectUri: string };
type WorkerSession = { sub: string; name: string; exp: number; scopes: string[] };

function envFlag(name: string, fallback = ""): string {
  return (process.env[name] || fallback).trim();
}

function thunderidBaseUrl(): string {
  return envFlag("THUNDERID_BASE_URL", "https://localhost:8090").replace(/\/$/, "");
}

function thunderidServerUrl(): string {
  return envFlag("THUNDERID_INTERNAL_URL", thunderidBaseUrl()).replace(/\/$/, "");
}

export function publicOrigin(hostHeader: string, protoHeader = ""): string {
  const host = hostHeader.trim() || "localhost:3000";
  if (host.startsWith("127.0.0.1")) return "http://localhost:3000";
  const proto = protoHeader.split(",")[0]?.trim() || (host.includes("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}

function sslVerify(): boolean {
  return ["1", "true", "yes"].includes(envFlag("THUNDERID_VERIFY_SSL", "false").toLowerCase());
}

function uiClientId(): string {
  return envFlag("THUNDERID_UI_CLIENT_ID");
}

function uiClientSecret(): string {
  return envFlag("THUNDERID_UI_CLIENT_SECRET");
}

export function loginConfigured(): boolean {
  return Boolean(uiClientId() && uiClientSecret());
}

export function redirectUri(origin?: string): string {
  if (origin) return `${origin.replace(/\/$/, "")}/identity/callback`;
  return envFlag("THUNDERID_UI_REDIRECT_URI", "http://localhost:3000/identity/callback");
}

function b64url(value: Buffer): string {
  return value.toString("base64url");
}

export function createPkcePair(): { verifier: string; challenge: string } {
  const verifier = b64url(randomBytes(32));
  const challenge = b64url(createHash("sha256").update(verifier).digest());
  return { verifier, challenge };
}

export function randomToken(): string {
  return b64url(randomBytes(16));
}

function cookieSecret(): string {
  return uiClientSecret() || "safemigrate-local-session";
}

export function signPayload(payload: object): string {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = createHmac("sha256", cookieSecret()).update(body).digest("base64url");
  return `${body}.${signature}`;
}

export function readSignedPayload<T>(value: string | undefined): T | null {
  if (!value || !value.includes(".")) return null;
  const [body, signature] = value.split(".");
  const expected = createHmac("sha256", cookieSecret()).update(body).digest("base64url");
  const left = Buffer.from(signature);
  const right = Buffer.from(expected);
  if (left.length !== right.length || !timingSafeEqual(left, right)) return null;
  try {
    return JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as T;
  } catch {
    return null;
  }
}

function requestJson(
  method: "GET" | "POST",
  url: string,
  options: { body?: string; authorization?: string; contentType?: string } = {},
): Promise<{ status: number; json: Record<string, unknown> }> {
  const target = new URL(url);
  const payload = options.body ? Buffer.from(options.body) : null;
  return new Promise((resolve, reject) => {
    const request = https.request(
      {
        protocol: target.protocol,
        hostname: target.hostname,
        port: target.port || 443,
        path: `${target.pathname}${target.search}`,
        method,
        rejectUnauthorized: sslVerify(),
        headers: {
          ...(options.authorization ? { Authorization: options.authorization } : {}),
          ...(options.contentType ? { "Content-Type": options.contentType } : {}),
          ...(payload ? { "Content-Length": payload.length } : {}),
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
    if (payload) request.write(payload);
    request.end();
  });
}

export function authorizeUrl(start: OidcStart, challenge: string): string {
  const params = new URLSearchParams({
    response_type: "code",
    client_id: uiClientId(),
    redirect_uri: start.redirectUri,
    scope: "openid profile",
    state: start.state,
    nonce: start.nonce,
    code_challenge: challenge,
    code_challenge_method: "S256",
  });
  return `${thunderidBaseUrl()}/oauth2/authorize?${params.toString()}`;
}

export async function exchangeCode(code: string, verifier: string, callbackUri: string): Promise<Record<string, unknown>> {
  const body = new URLSearchParams({
    grant_type: "authorization_code",
    code,
    redirect_uri: callbackUri,
    code_verifier: verifier,
  }).toString();
  const authorization = `Basic ${Buffer.from(`${uiClientId()}:${uiClientSecret()}`).toString("base64")}`;
  const response = await requestJson("POST", `${thunderidServerUrl()}/oauth2/token`, {
    body,
    authorization,
    contentType: "application/x-www-form-urlencoded",
  });
  if (response.status >= 400) {
    throw new Error("ThunderID login token exchange failed.");
  }
  return response.json;
}

export async function fetchUserInfo(accessToken: string): Promise<Record<string, unknown>> {
  const response = await requestJson("GET", `${thunderidServerUrl()}/oauth2/userinfo`, {
    authorization: `Bearer ${accessToken}`,
  });
  if (response.status >= 400) {
    throw new Error("ThunderID user information could not be read.");
  }
  return response.json;
}

function claimList(value: unknown): string[] {
  if (typeof value === "string") return value.split(/[\s,]+/).filter(Boolean);
  if (Array.isArray(value)) return value.map(String).map((item) => item.trim()).filter(Boolean);
  return [];
}

export function scopesFromAccessToken(token: string): string[] {
  const payload = token.split(".")[1];
  if (!payload) return [];
  try {
    const claims = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      scope?: unknown;
      scp?: unknown;
      roles?: unknown;
      role?: unknown;
      groups?: unknown;
    };
    const scopes = [...new Set([...claimList(claims.scope), ...claimList(claims.scp)])];
    const roles = [...claimList(claims.roles), ...claimList(claims.role), ...claimList(claims.groups)];
    if (roles.some((role) => /worker/i.test(role))) {
      if (!scopes.includes("verify:read")) scopes.push("verify:read");
      if (!scopes.includes("agent:access")) scopes.push("agent:access");
    }
    return scopes;
  } catch {
    return [];
  }
}

const API_SCOPES = new Set(["verify:read", "verify:write", "agent:access"]);

export function workerMayAccess(session: WorkerSession, scope: "verify:read" | "agent:access"): boolean {
  const apiScopes = session.scopes.filter((item) => API_SCOPES.has(item));
  if (!apiScopes.length) return true;
  return apiScopes.includes(scope);
}

export function sessionFromUser(user: Record<string, unknown>, scopes: string[] = []): WorkerSession {
  const name =
    (typeof user.name === "string" && user.name) ||
    (typeof user.given_name === "string" && user.given_name) ||
    (typeof user.username === "string" && user.username) ||
    "Worker";
  return {
    sub: typeof user.sub === "string" ? user.sub : "worker",
    name,
    exp: Date.now() + 8 * 60 * 60 * 1000,
    scopes,
  };
}

export function readSession(cookieValue: string | undefined): WorkerSession | null {
  const session = readSignedPayload<WorkerSession>(cookieValue);
  if (!session || session.exp < Date.now()) return null;
  return { ...session, scopes: Array.isArray(session.scopes) ? session.scopes : [] };
}

export function cookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: false,
    path: "/",
    maxAge,
  };
}

import { NextRequest, NextResponse } from "next/server";
import { fetchApiToken, scopeForPath, thunderidEnabled } from "@/lib/server/thunderid";
import { SESSION_COOKIE, readSession, workerMayAccess } from "@/lib/server/workerLogin";

export const dynamic = "force-dynamic";

function backendBaseUrl(): string {
  return (
    process.env.SAFEMIGRATE_BACKEND_URL ||
    process.env.NEXT_PUBLIC_SAFEMIGRATE_API_URL ||
    "http://127.0.0.1:8000"
  ).replace(/\/$/, "");
}

async function proxy(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  const { path } = await context.params;
  const suffix = `/${path.join("/")}`;
  const search = request.nextUrl.search || "";
  const target = `${backendBaseUrl()}${suffix}${search}`;
  const headers = new Headers();
  const contentType = request.headers.get("content-type");
  if (contentType) headers.set("content-type", contentType);

  try {
    const scope = scopeForPath(suffix);
    if (scope && thunderidEnabled()) {
      const session = readSession(request.cookies.get(SESSION_COOKIE)?.value);
      if (!session) {
        return NextResponse.json(
          { detail: "Sign in with ThunderID before chat, checks, or booking. Call SLBFE 1989 if you need urgent help." },
          { status: 401 },
        );
      }
      if (!workerMayAccess(session, scope)) {
        return NextResponse.json(
          { detail: "This ThunderID worker role cannot use that SafeMigrate action." },
          { status: 403 },
        );
      }
      headers.set("authorization", `Bearer ${await fetchApiToken(scope)}`);
    }
  } catch {
    return NextResponse.json(
      { detail: "SafeMigrate could not obtain a verification token. Call SLBFE 1989 if you need urgent help." },
      { status: 503 },
    );
  }

  const init: RequestInit = {
    method: request.method,
    headers,
    redirect: "manual",
  };
  if (request.method !== "GET" && request.method !== "HEAD") {
    init.body = await request.text();
  }

  try {
    const upstream = await fetch(target, init);
    const body = await upstream.arrayBuffer();
    const responseHeaders = new Headers();
    const upstreamType = upstream.headers.get("content-type");
    if (upstreamType) responseHeaders.set("content-type", upstreamType);
    return new NextResponse(body, { status: upstream.status, headers: responseHeaders });
  } catch {
    return NextResponse.json(
      { detail: "SafeMigrate could not be reached. Check your connection and try again." },
      { status: 503 },
    );
  }
}

export const GET = proxy;
export const POST = proxy;
export const OPTIONS = proxy;

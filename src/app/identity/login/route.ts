import { NextRequest, NextResponse } from "next/server";
import {
  OIDC_COOKIE,
  authorizeUrl,
  cookieOptions,
  createPkcePair,
  loginConfigured,
  randomToken,
  redirectUri,
  signPayload,
} from "@/lib/server/workerLogin";

export const dynamic = "force-dynamic";

export function GET(request: NextRequest) {
  if (!loginConfigured()) {
    return NextResponse.redirect(new URL("/identity?login=unavailable", request.url));
  }
  const host = request.headers.get("host") || "";
  if (host.startsWith("127.0.0.1")) {
    return NextResponse.redirect(`http://localhost:3000/identity/login${request.nextUrl.search}`);
  }
  const { verifier, challenge } = createPkcePair();
  const start = {
    verifier,
    state: randomToken(),
    nonce: randomToken(),
    returnTo: request.nextUrl.searchParams.get("returnTo") || "/identity",
    redirectUri: redirectUri("http://localhost:3000"),
  };
  const response = NextResponse.redirect(authorizeUrl(start, challenge));
  response.cookies.set(OIDC_COOKIE, signPayload(start), cookieOptions(600));
  return response;
}

import { NextRequest, NextResponse } from "next/server";
import {
  OIDC_COOKIE,
  SESSION_COOKIE,
  cookieOptions,
  exchangeCode,
  fetchUserInfo,
  readSignedPayload,
  scopesFromAccessToken,
  sessionFromUser,
  signPayload,
} from "@/lib/server/workerLogin";

export const dynamic = "force-dynamic";

type OidcStart = { verifier: string; state: string; nonce: string; returnTo: string; redirectUri: string };

export async function GET(request: NextRequest) {
  const failed = NextResponse.redirect(new URL("/identity?login=failed", request.url));
  const code = request.nextUrl.searchParams.get("code") || "";
  const state = request.nextUrl.searchParams.get("state") || "";
  const start = readSignedPayload<OidcStart>(request.cookies.get(OIDC_COOKIE)?.value);
  if (!code || !start || start.state !== state) {
    if (process.env.NODE_ENV === "development") {
      console.info("[safemigrate] ThunderID callback rejected", {
        hasCode: Boolean(code),
        hasStartCookie: Boolean(start),
        stateMatches: Boolean(start && start.state === state),
      });
    }
    return failed;
  }

  try {
    const tokens = await exchangeCode(code, start.verifier, start.redirectUri || `${request.nextUrl.origin}/identity/callback`);
    const accessToken = typeof tokens.access_token === "string" ? tokens.access_token : "";
    if (!accessToken) return failed;
    const user = await fetchUserInfo(accessToken);
    const returnTo = start.returnTo.startsWith("/") ? start.returnTo : "/identity";
    const response = NextResponse.redirect(new URL(returnTo, request.url));
    response.cookies.set(
      SESSION_COOKIE,
      signPayload(sessionFromUser(user, scopesFromAccessToken(accessToken))),
      cookieOptions(8 * 60 * 60),
    );
    response.cookies.set(OIDC_COOKIE, "", cookieOptions(0));
    return response;
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.info("[safemigrate] ThunderID callback failed", error instanceof Error ? error.message : "unknown");
    }
    return failed;
  }
}

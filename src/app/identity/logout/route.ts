import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, cookieOptions } from "@/lib/server/workerLogin";

export const dynamic = "force-dynamic";

export function GET(request: NextRequest) {
  const response = NextResponse.redirect(new URL("/identity", request.url));
  response.cookies.set(SESSION_COOKIE, "", cookieOptions(0));
  return response;
}

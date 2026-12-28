import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, readSession } from "@/lib/server/workerLogin";

export const dynamic = "force-dynamic";

export function GET(request: NextRequest) {
  const session = readSession(request.cookies.get(SESSION_COOKIE)?.value);
  if (!session) {
    return NextResponse.json({ signedIn: false, name: null });
  }
  return NextResponse.json({ signedIn: true, name: session.name });
}

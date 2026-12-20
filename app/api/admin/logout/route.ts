import { NextRequest, NextResponse } from "next/server";
import { config } from "../../../../lib/config";
import { isSameOrigin } from "../../../../lib/security";

export const runtime = "nodejs";

export async function POST(raw: NextRequest) {
  if (!isSameOrigin(raw)) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(config.admin.cookieName, "", {
    httpOnly: true,
    sameSite: "strict",
    secure: config.admin.cookieSecure,
    path: "/",
    maxAge: 0,
  });
  return res;
}

import { NextResponse } from "next/server";
import {
  PRIVACY_HEADERS,
  SESSION_COOKIE_NAME,
  getSessionCookieOptions,
} from "@/lib/auth";

export async function POST() {
  const response = NextResponse.json(
    { ok: true },
    {
      status: 200,
      headers: {
        ...PRIVACY_HEADERS,
        "Cache-Control": "private, no-store, max-age=0",
      },
    },
  );
  response.cookies.set(SESSION_COOKIE_NAME, "", getSessionCookieOptions(0));
  return response;
}

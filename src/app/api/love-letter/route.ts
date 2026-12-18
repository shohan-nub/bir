import { NextResponse, type NextRequest } from "next/server";
import {
  PRIVACY_HEADERS,
  SESSION_COOKIE_NAME,
  verifySessionToken,
} from "@/lib/auth";
import { getCachedLoveLetter } from "@/lib/cached-story";

export async function GET(request: NextRequest) {
  // Always validate the HttpOnly session dynamically per request before
  // serving the 10-day server-cached Love Letter payload.
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  if (!verifySessionToken(token)) {
    return NextResponse.json(
      { error: "Unauthorized" },
      {
        status: 401,
        headers: {
          ...PRIVACY_HEADERS,
          "Cache-Control": "private, no-store, max-age=0",
          Vary: "Cookie",
        },
      },
    );
  }

  const content = await getCachedLoveLetter();
  if (content === null) {
    return NextResponse.json(
      { error: "Letter unavailable" },
      {
        status: 404,
        headers: {
          ...PRIVACY_HEADERS,
          "Cache-Control": "private, no-store, max-age=0",
          Vary: "Cookie",
        },
      },
    );
  }

  return new NextResponse(content, {
    status: 200,
    headers: {
      ...PRIVACY_HEADERS,
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "private, no-store, max-age=0",
      Vary: "Cookie",
    },
  });
}

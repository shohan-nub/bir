import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { NextResponse, type NextRequest } from "next/server";
import {
  PRIVACY_HEADERS,
  SESSION_COOKIE_NAME,
  verifySessionToken,
} from "@/lib/auth";

export async function GET(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  if (!verifySessionToken(token)) {
    return NextResponse.json(
      { error: "Unauthorized" },
      {
        status: 401,
        headers: {
          ...PRIVACY_HEADERS,
          "Cache-Control": "private, no-store, max-age=0",
        },
      },
    );
  }

  try {
    const filePath = join(process.cwd(), "public", "Khadijah_Birthday_Letter.md");
    const content = await readFile(filePath, "utf8");
    return new NextResponse(content, {
      status: 200,
      headers: {
        ...PRIVACY_HEADERS,
        "Content-Type": "text/markdown; charset=utf-8",
        "Cache-Control": "private, no-store, max-age=0",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Letter unavailable" },
      {
        status: 404,
        headers: {
          ...PRIVACY_HEADERS,
          "Cache-Control": "private, no-store, max-age=0",
        },
      },
    );
  }
}

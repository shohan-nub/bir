import { NextResponse, type NextRequest } from "next/server";
import {
  PRIVACY_HEADERS,
  SESSION_COOKIE_NAME,
  createSessionToken,
  getSessionCookieOptions,
  isSitePasswordConfigured,
  sanitizeNextPath,
  verifySitePassword,
} from "@/lib/auth";
import {
  checkRateLimit,
  clearFailedAttempts,
  getClientIdentifier,
  recordFailedAttempt,
} from "@/lib/rate-limit";

const FAILED_ATTEMPT_DELAY_MS = 250;

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  extraHeaders?: Record<string, string>,
) {
  return NextResponse.json(body, {
    status,
    headers: {
      ...PRIVACY_HEADERS,
      "Cache-Control": "private, no-store, max-age=0",
      ...extraHeaders,
    },
  });
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function POST(request: NextRequest) {
  if (!isSitePasswordConfigured()) {
    return jsonResponse(
      {
        ok: false,
        error:
          "Access is not configured yet. Please set SITE_ACCESS_PASSWORD on the server.",
      },
      503,
    );
  }

  const clientKey = getClientIdentifier(request.headers);
  const limit = checkRateLimit(clientKey);
  if (!limit.allowed) {
    return jsonResponse(
      {
        ok: false,
        error: `Too many incorrect attempts. Please wait ${Math.ceil(limit.retryAfterSeconds / 60)} minute(s) and try again.`,
        retryAfterSeconds: limit.retryAfterSeconds,
      },
      429,
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  let rawPassword = "";
  let rawNext: string | undefined;

  try {
    const body = (await request.json()) as {
      password?: unknown;
      next?: unknown;
    };
    if (typeof body?.password !== "string" || body.password.length > 512) {
      return jsonResponse({ ok: false, error: "Please enter a password." }, 400);
    }
    rawPassword = body.password;
    if (typeof body.next === "string") {
      rawNext = body.next;
    }
  } catch {
    return jsonResponse({ ok: false, error: "Invalid request." }, 400);
  }

  if (rawPassword.length === 0) {
    return jsonResponse({ ok: false, error: "Please enter the password." }, 400);
  }

  const valid = verifySitePassword(rawPassword);
  if (!valid) {
    const attemptState = recordFailedAttempt(clientKey);
    await wait(FAILED_ATTEMPT_DELAY_MS);

    if (attemptState.locked) {
      return jsonResponse(
        {
          ok: false,
          error: `Too many incorrect attempts. Please wait ${Math.ceil(attemptState.retryAfterSeconds / 60)} minute(s) and try again.`,
          retryAfterSeconds: attemptState.retryAfterSeconds,
        },
        429,
        { "Retry-After": String(attemptState.retryAfterSeconds) },
      );
    }

    return jsonResponse(
      {
        ok: false,
        error: "That password does not unlock this storybook.",
        remainingAttempts: attemptState.remaining,
      },
      401,
    );
  }

  clearFailedAttempts(clientKey);
  const token = createSessionToken();
  if (!token) {
    return jsonResponse(
      { ok: false, error: "Unable to create session. Please try again." },
      503,
    );
  }

  const response = jsonResponse(
    { ok: true, redirectTo: sanitizeNextPath(rawNext) },
    200,
  );
  response.cookies.set(SESSION_COOKIE_NAME, token, getSessionCookieOptions());
  return response;
}

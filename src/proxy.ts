import { NextResponse, type NextRequest } from "next/server";
import {
  PRIVACY_HEADERS,
  SESSION_COOKIE_NAME,
  sanitizeNextPath,
  verifySessionToken,
} from "@/lib/auth";

const PUBLIC_EXACT_PATHS = new Set([
  "/robots.txt",
  "/favicon.ico",
  "/north-star.svg",
  "/api/auth/unlock",
  "/api/auth/logout",
]);

function applyPrivacyHeaders(response: NextResponse, noStore = false) {
  for (const [key, value] of Object.entries(PRIVACY_HEADERS)) {
    response.headers.set(key, value);
  }
  if (noStore) {
    response.headers.set("Cache-Control", "private, no-store, max-age=0");
  }
  return response;
}

function isAssetOrApiPath(pathname: string): boolean {
  if (pathname.startsWith("/api/")) return true;
  if (pathname.startsWith("/_next/image")) return true;
  if (pathname.startsWith("/images/")) return true;
  if (pathname.startsWith("/audio/")) return true;
  return /\.[a-z0-9]{1,8}$/i.test(pathname);
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // Allow framework static assets needed to render the password gate.
  if (pathname.startsWith("/_next/static/")) {
    return applyPrivacyHeaders(NextResponse.next());
  }

  // Allow robots.txt, generic favicon, and auth API endpoints publicly.
  if (PUBLIC_EXACT_PATHS.has(pathname)) {
    const isAuthApi = pathname.startsWith("/api/auth/");
    return applyPrivacyHeaders(NextResponse.next(), isAuthApi);
  }

  const sessionToken = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const authenticated = verifySessionToken(sessionToken);

  // Password gate route: bounce already-authenticated visitors straight into the storybook.
  if (pathname === "/unlock") {
    if (authenticated) {
      const target = sanitizeNextPath(request.nextUrl.searchParams.get("next"));
      const redirectUrl = new URL(target, request.url);
      return applyPrivacyHeaders(NextResponse.redirect(redirectUrl, 307), true);
    }
    return applyPrivacyHeaders(NextResponse.next(), true);
  }

  // Enforce server-side authentication for every page, API, and private asset.
  if (!authenticated) {
    if (isAssetOrApiPath(pathname)) {
      return applyPrivacyHeaders(
        new NextResponse("Unauthorized", {
          status: 401,
          headers: { "Content-Type": "text/plain; charset=utf-8" },
        }),
        true,
      );
    }

    const unlockUrl = new URL("/unlock", request.url);
    const requested = sanitizeNextPath(`${pathname}${search}`);
    if (requested !== "/") {
      unlockUrl.searchParams.set("next", requested);
    }
    return applyPrivacyHeaders(NextResponse.redirect(unlockUrl, 307), true);
  }

  // Authenticated request: attach privacy headers and prevent shared CDN caching.
  const response = NextResponse.next();
  applyPrivacyHeaders(response, !isAssetOrApiPath(pathname) || pathname.endsWith(".md"));
  if (isAssetOrApiPath(pathname) && !pathname.endsWith(".md")) {
    response.headers.set("Cache-Control", "private, no-cache");
  }
  return response;
}

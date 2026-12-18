import { NextResponse, type NextRequest } from "next/server";
import {
  PRIVACY_HEADERS,
  SESSION_COOKIE_NAME,
  sanitizeNextPath,
  verifySessionToken,
} from "@/lib/auth";

const TEN_DAYS_SECONDS = 60 * 60 * 24 * 10; // 864000 seconds
const ONE_DAY_SECONDS = 60 * 60 * 24;

const NO_STORE_CACHE = "private, no-store, max-age=0";
const PRIVATE_MEDIA_10D_CACHE = `private, max-age=${TEN_DAYS_SECONDS}, stale-while-revalidate=${ONE_DAY_SECONDS}`;
const PUBLIC_STATIC_10D_CACHE = `public, max-age=${TEN_DAYS_SECONDS}, stale-while-revalidate=${ONE_DAY_SECONDS}`;

const PUBLIC_GENERIC_ICONS = new Set(["/favicon.ico", "/north-star.svg"]);
const PUBLIC_AUTH_APIS = new Set(["/api/auth/unlock", "/api/auth/logout"]);

const CACHEABLE_MEDIA_EXT =
  /\.(?:webp|png|jpe?g|gif|avif|ico|svg|mp3|mpeg|m4a|ogg|wav|woff2?|ttf|otf)$/i;

function applyHeaders(
  response: NextResponse,
  cacheControl?: string,
  varyCookie = false,
) {
  for (const [key, value] of Object.entries(PRIVACY_HEADERS)) {
    response.headers.set(key, value);
  }
  if (cacheControl) {
    response.headers.set("Cache-Control", cacheControl);
  }
  if (varyCookie) {
    response.headers.set("Vary", "Cookie");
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

function isCacheablePrivateMedia(pathname: string): boolean {
  if (pathname.startsWith("/api/")) return false;
  if (pathname.endsWith(".md")) return false;
  return (
    pathname.startsWith("/images/") ||
    pathname.startsWith("/audio/") ||
    CACHEABLE_MEDIA_EXT.test(pathname)
  );
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // Fingerprinted Next.js build assets (JS/CSS/fonts) — let Next.js serve its
  // built-in `public, max-age=31536000, immutable` in production without breaking dev HMR.
  if (pathname.startsWith("/_next/static/")) {
    return applyHeaders(NextResponse.next());
  }

  // Generic non-sensitive favicon assets — 10-day public cache.
  if (PUBLIC_GENERIC_ICONS.has(pathname)) {
    return applyHeaders(NextResponse.next(), PUBLIC_STATIC_10D_CACHE);
  }

  // Crawler policy — public, short 1-day cache with background revalidation.
  if (pathname === "/robots.txt") {
    return applyHeaders(
      NextResponse.next(),
      `public, max-age=${ONE_DAY_SECONDS}, stale-while-revalidate=${ONE_DAY_SECONDS}`,
    );
  }

  // Authentication endpoints — strictly never cached.
  if (PUBLIC_AUTH_APIS.has(pathname)) {
    return applyHeaders(NextResponse.next(), NO_STORE_CACHE, true);
  }

  const sessionToken = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const authenticated = verifySessionToken(sessionToken);

  // Password gate route — never cached; redirect already-authenticated visitors.
  if (pathname === "/unlock") {
    if (authenticated) {
      const target = sanitizeNextPath(request.nextUrl.searchParams.get("next"));
      const redirectUrl = new URL(target, request.url);
      return applyHeaders(
        NextResponse.redirect(redirectUrl, 307),
        NO_STORE_CACHE,
        true,
      );
    }
    return applyHeaders(NextResponse.next(), NO_STORE_CACHE, true);
  }

  // Block all unauthenticated requests to protected pages, APIs, and private assets.
  if (!authenticated) {
    if (isAssetOrApiPath(pathname)) {
      return applyHeaders(
        new NextResponse("Unauthorized", {
          status: 401,
          headers: { "Content-Type": "text/plain; charset=utf-8" },
        }),
        NO_STORE_CACHE,
        true,
      );
    }

    const unlockUrl = new URL("/unlock", request.url);
    const requested = sanitizeNextPath(`${pathname}${search}`);
    if (requested !== "/") {
      unlockUrl.searchParams.set("next", requested);
    }
    return applyHeaders(
      NextResponse.redirect(unlockUrl, 307),
      NO_STORE_CACHE,
      true,
    );
  }

  // Authenticated requests:
  // - Private illustrations, character art, backgrounds, fonts & audio tracks:
  //   browser-only 10-day cache (`private, max-age=864000, stale-while-revalidate=86400`)
  //   so repeat views load instantly while shared CDNs NEVER cache private media.
  // - Protected HTML pages, APIs, and private markdown documents:
  //   `private, no-store, max-age=0` (inner storybook & letter data use Next.js 16
  //   server-side `"use cache"` with 10-day revalidation behind the session check).
  const response = NextResponse.next();
  if (isCacheablePrivateMedia(pathname)) {
    return applyHeaders(response, PRIVATE_MEDIA_10D_CACHE, true);
  }
  return applyHeaders(response, NO_STORE_CACHE, true);
}

import crypto from "node:crypto";

export const SESSION_COOKIE_NAME = "fairytale_session";
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

const SIGNING_DOMAIN = "khadijah-fairytale-session-signing-v1";
const PASSWORD_DOMAIN = "khadijah-fairytale-password-digest-v1";

export const PRIVACY_HEADERS: Record<string, string> = {
  "X-Robots-Tag": "noindex, nofollow, noarchive, nosnippet, noimageindex",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "no-referrer",
};

type SessionPayload = {
  v: 1;
  iat: number;
  exp: number;
  n: string;
};

const PASSWORD_ENV_KEY = "SITE_ACCESS_PASSWORD";

function getConfiguredPassword(): string | null {
  // Dynamic bracket access guarantees bundlers never statically inline this
  // server secret as `undefined` during production builds.
  const value = process.env[PASSWORD_ENV_KEY];
  if (typeof value !== "string" || value.length === 0) {
    return null;
  }
  return value;
}

export function isSitePasswordConfigured(): boolean {
  return getConfiguredPassword() !== null;
}

function digestPassword(secret: string): Buffer {
  return crypto
    .createHmac("sha256", PASSWORD_DOMAIN)
    .update(secret, "utf8")
    .digest();
}

function deriveSigningKey(configuredPassword: string): Buffer {
  return crypto
    .createHmac("sha256", SIGNING_DOMAIN)
    .update(configuredPassword, "utf8")
    .digest();
}

export function verifySitePassword(candidate: string): boolean {
  const configured = getConfiguredPassword();
  if (!configured || typeof candidate !== "string" || candidate.length === 0) {
    return false;
  }
  const expectedDigest = digestPassword(configured);
  const candidateDigest = digestPassword(candidate);
  return crypto.timingSafeEqual(expectedDigest, candidateDigest);
}

export function createSessionToken(
  nowSeconds = Math.floor(Date.now() / 1000),
  maxAgeSeconds = SESSION_MAX_AGE_SECONDS,
): string | null {
  const configured = getConfiguredPassword();
  if (!configured) return null;

  const payload: SessionPayload = {
    v: 1,
    iat: nowSeconds,
    exp: nowSeconds + maxAgeSeconds,
    n: crypto.randomBytes(16).toString("hex"),
  };

  const encodedPayload = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url",
  );
  const key = deriveSigningKey(configured);
  const signature = crypto
    .createHmac("sha256", key)
    .update(encodedPayload, "utf8")
    .digest("base64url");

  return `${encodedPayload}.${signature}`;
}

export function verifySessionToken(
  token: string | undefined | null,
  nowSeconds = Math.floor(Date.now() / 1000),
): boolean {
  const configured = getConfiguredPassword();
  if (!configured || !token || typeof token !== "string") {
    return false;
  }

  const dotIndex = token.indexOf(".");
  if (dotIndex <= 0 || dotIndex !== token.lastIndexOf(".")) {
    return false;
  }

  const encodedPayload = token.slice(0, dotIndex);
  const providedSig = token.slice(dotIndex + 1);
  if (!encodedPayload || !providedSig) {
    return false;
  }

  const key = deriveSigningKey(configured);
  const expectedSig = crypto
    .createHmac("sha256", key)
    .update(encodedPayload, "utf8")
    .digest("base64url");

  const providedBuf = Buffer.from(providedSig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (
    providedBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(providedBuf, expectedBuf)
  ) {
    return false;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8"),
    ) as Partial<SessionPayload>;

    if (
      parsed.v !== 1 ||
      typeof parsed.iat !== "number" ||
      typeof parsed.exp !== "number" ||
      !Number.isFinite(parsed.iat) ||
      !Number.isFinite(parsed.exp)
    ) {
      return false;
    }

    if (parsed.exp <= nowSeconds || parsed.iat > nowSeconds + 60) {
      return false;
    }

    return true;
  } catch {
    return false;
  }
}

export function getSessionCookieOptions(maxAge = SESSION_MAX_AGE_SECONDS) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge,
  };
}

export function sanitizeNextPath(raw: string | null | undefined): string {
  if (!raw || typeof raw !== "string") return "/";
  const trimmed = raw.trim();
  if (
    !trimmed.startsWith("/") ||
    trimmed.startsWith("//") ||
    trimmed.startsWith("/\\") ||
    trimmed.startsWith("/unlock") ||
    trimmed.startsWith("/api/")
  ) {
    return "/";
  }
  return trimmed;
}

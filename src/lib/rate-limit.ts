const MAX_FAILED_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const LOCKOUT_MS = 15 * 60 * 1000; // 15 minutes
const MAX_TRACKED_KEYS = 2000;

type AttemptBucket = {
  attempts: number[];
  lockedUntil: number;
};

const buckets = new Map<string, AttemptBucket>();

function pruneStaleBuckets(now: number) {
  if (buckets.size < MAX_TRACKED_KEYS) return;
  for (const [key, bucket] of buckets) {
    const recent = bucket.attempts.filter((ts) => now - ts < WINDOW_MS);
    if (recent.length === 0 && bucket.lockedUntil <= now) {
      buckets.delete(key);
    } else {
      bucket.attempts = recent;
    }
  }
}

export function getClientIdentifier(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first.slice(0, 128);
  }
  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 128);
  return "local-client";
}

export function checkRateLimit(key: string, now = Date.now()): {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
} {
  const bucket = buckets.get(key);
  if (!bucket) {
    return { allowed: true, remaining: MAX_FAILED_ATTEMPTS, retryAfterSeconds: 0 };
  }

  if (bucket.lockedUntil > now) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil((bucket.lockedUntil - now) / 1000)),
    };
  }

  bucket.attempts = bucket.attempts.filter((ts) => now - ts < WINDOW_MS);
  if (bucket.attempts.length === 0) {
    buckets.delete(key);
    return { allowed: true, remaining: MAX_FAILED_ATTEMPTS, retryAfterSeconds: 0 };
  }

  return {
    allowed: true,
    remaining: Math.max(0, MAX_FAILED_ATTEMPTS - bucket.attempts.length),
    retryAfterSeconds: 0,
  };
}

export function recordFailedAttempt(key: string, now = Date.now()): {
  locked: boolean;
  remaining: number;
  retryAfterSeconds: number;
} {
  pruneStaleBuckets(now);

  const existing = buckets.get(key) ?? { attempts: [], lockedUntil: 0 };
  existing.attempts = existing.attempts.filter((ts) => now - ts < WINDOW_MS);
  existing.attempts.push(now);

  if (existing.attempts.length >= MAX_FAILED_ATTEMPTS) {
    existing.lockedUntil = now + LOCKOUT_MS;
    existing.attempts = [];
    buckets.set(key, existing);
    return {
      locked: true,
      remaining: 0,
      retryAfterSeconds: Math.ceil(LOCKOUT_MS / 1000),
    };
  }

  buckets.set(key, existing);
  return {
    locked: false,
    remaining: Math.max(0, MAX_FAILED_ATTEMPTS - existing.attempts.length),
    retryAfterSeconds: 0,
  };
}

export function clearFailedAttempts(key: string) {
  buckets.delete(key);
}

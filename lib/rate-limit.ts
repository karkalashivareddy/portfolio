import type { NextRequest } from "next/server";
import { isIP } from "node:net";

/**
 * Minimal fixed-window, in-memory rate limiting.
 *
 * Used for /api/admin/login brute-force protection. State lives only in the
 * process memory (never persisted, never written to disk) so raw IPs are never
 * stored — the maps hold last-seen timestamps/counters only.
 *
 * Serverless caveat: each warm instance keeps its own counter, so this is a
 * best-effort throttle, not a hard global limit. Documented in docs/security.md.
 */

const WINDOW_MS = 15 * 60_000;
const MAX_ATTEMPTS = 5;
const MAX_BUCKETS = 10_000;

type Bucket = { windowStart: number; count: number };

const buckets = new Map<string, Bucket>();

function sweep() {
  if (buckets.size < MAX_BUCKETS) return;
  const now = Date.now();
  for (const [key, b] of buckets) {
    if (now - b.windowStart >= WINDOW_MS) buckets.delete(key);
  }
}

export function checkLoginRateLimit(ip: string): {
  allowed: boolean;
  retryAfterSeconds: number;
  unavailable?: boolean;
} {
  const now = Date.now();
  const b = buckets.get(ip);
  if (!b || now - b.windowStart >= WINDOW_MS) {
    sweep();
    // Never bypass throttling when the bounded in-memory store is full. A
    // caller can return a temporary service error and preserve the hard cap.
    if (buckets.size >= MAX_BUCKETS) {
      return { allowed: false, retryAfterSeconds: 0, unavailable: true };
    }
    buckets.set(ip, { windowStart: now, count: 1 });
    return { allowed: true, retryAfterSeconds: 0 };
  }
  if (b.count >= MAX_ATTEMPTS) {
    const retryAfterSeconds = Math.max(1, Math.ceil((b.windowStart + WINDOW_MS - now) / 1000));
    return { allowed: false, retryAfterSeconds };
  }
  b.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

/** Drop the counter after a successful login so a legit user isn't throttled. */
export function resetLoginRateLimit(ip: string) {
  buckets.delete(ip);
}

/**
 * Use only a header explicitly configured as overwritten by the trusted edge.
 * Never trust arbitrary X-Forwarded-For values. Without a configured trusted
 * header, login throttling shares one process-local bucket across all clients.
 */
export function trustedClientIp(raw: NextRequest): string | null {
  const header = process.env.TRUSTED_CLIENT_IP_HEADER?.trim().toLowerCase();
  if (!header || !/^[a-z0-9-]{1,64}$/.test(header)) return null;
  const value = raw.headers.get(header)?.trim();
  // The trusted edge must provide exactly one normalized IP address. Reject
  // chains, ports, zones, whitespace and malformed values rather than letting
  // them collapse unrelated clients into a shared bucket.
  if (!value || value.length > 64 || /[,\s%]/.test(value) || !isIP(value)) return null;
  return value.toLowerCase();
}

/** Backward-compatible fallback for non-auth analytics attribution only. */
export function clientIp(raw: NextRequest): string {
  return trustedClientIp(raw) ?? "unknown";
}

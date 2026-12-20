import { test, expect } from "@playwright/test";
import { normalizeVisitorId } from "../lib/analytics";
import { checkLoginRateLimit, trustedClientIp } from "../lib/rate-limit";
import { POST as adminLogin } from "../app/api/admin/login/route";
import { verifyWebhook } from "../lib/security";
import { createHmac } from "node:crypto";

test("analytics visitor identifiers are normalized and bounded before use", () => {
  expect(normalizeVisitorId("  visitor-123  ")).toBe("visitor-123");
  expect(normalizeVisitorId("x".repeat(100))).toHaveLength(64);
  expect(normalizeVisitorId("bad id")).toBe("anon");
  expect(normalizeVisitorId("\u0000user")).toBe("user");
  expect(normalizeVisitorId(null)).toBe("anon");
});

test("login rate-limit identity ignores untrusted forwarding headers by default", () => {
  const prior = process.env.TRUSTED_CLIENT_IP_HEADER;
  try {
    delete process.env.TRUSTED_CLIENT_IP_HEADER;
    const req = new Request("http://localhost", {
      headers: { "x-forwarded-for": "attacker, 10.0.0.1", "x-real-ip": "198.51.100.3" },
    });
    expect(trustedClientIp(req as never)).toBeNull();
  } finally {
    if (prior !== undefined) process.env.TRUSTED_CLIENT_IP_HEADER = prior;
  }
});

test("configured trusted IP header is normalized and accepts one valid address only", () => {
  const previous = process.env.TRUSTED_CLIENT_IP_HEADER;
  try {
    process.env.TRUSTED_CLIENT_IP_HEADER = " X-EDGE-CLIENT-IP ";
    expect(trustedClientIp(new Request("http://localhost", { headers: { "x-edge-client-ip": "2001:DB8::1" } }) as never))
      .toBe("2001:db8::1");
    expect(trustedClientIp(new Request("http://localhost", { headers: { "x-edge-client-ip": "198.51.100.1, 10.0.0.1" } }) as never))
      .toBeNull();
    expect(trustedClientIp(new Request("http://localhost", { headers: { "x-edge-client-ip": "not-an-ip" } }) as never))
      .toBeNull();
  } finally {
    if (previous === undefined) delete process.env.TRUSTED_CLIENT_IP_HEADER;
    else process.env.TRUSTED_CLIENT_IP_HEADER = previous;
  }
});

test("production admin login fails closed without a configured trusted client IP", async () => {
  const previous = { nodeEnv: process.env.NODE_ENV, trusted: process.env.TRUSTED_CLIENT_IP_HEADER };
  const env = process.env as Record<string, string | undefined>;
  env.NODE_ENV = "production";
  delete process.env.TRUSTED_CLIENT_IP_HEADER;
  try {
    const response = await adminLogin(new Request("http://localhost/api/admin/login", {
      method: "POST", headers: { "content-type": "application/json", "x-forwarded-for": "203.0.113.4" },
      body: JSON.stringify({ token: "irrelevant" }),
    }) as never);
    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({ ok: false, error: "login temporarily unavailable" });
  } finally {
    if (previous.nodeEnv === undefined) delete env.NODE_ENV; else env.NODE_ENV = previous.nodeEnv;
    if (previous.trusted === undefined) delete process.env.TRUSTED_CLIENT_IP_HEADER; else process.env.TRUSTED_CLIENT_IP_HEADER = previous.trusted;
  }
});

test("login limiter enforces its hard bucket cap without bypassing throttling", () => {
  let rejected = false;
  for (let index = 0; index < 10_001; index += 1) {
    const result = checkLoginRateLimit(`198.51.${Math.floor(index / 256) % 256}.${index % 256}`);
    if (result.unavailable) { rejected = true; break; }
  }
  expect(rejected).toBe(true);
});

test("GitHub signature verification requires exact documented sha256 format", () => {
  const secret = "test-webhook-secret";
  const payload = '{"zen":"test"}';
  const digest = createHmac("sha256", secret).update(payload).digest("hex");
  if (process.env.GITHUB_WEBHOOK_SECRET === secret) {
    expect(verifyWebhook(secret, `sha256=${digest}`, payload)).toBe(true);
  }
  expect(verifyWebhook(secret, digest, payload)).toBe(false);
  expect(verifyWebhook(secret, `sha1=${digest}`, payload)).toBe(false);
  expect(verifyWebhook(secret, `sha256=${digest.slice(1)}`, payload)).toBe(false);
});

test("admin logout rejects cross-origin requests", async ({ request }, testInfo) => {
  const response = await request.post("/api/admin/logout", {
    headers: { origin: "https://attacker.example", "sec-fetch-site": "cross-site" },
  });
  expect(response.status()).toBe(401);
  expect(response.headers()["set-cookie"]).toBeUndefined();

  const origin = new URL(String(testInfo.project.use.baseURL ?? "http://127.0.0.1:3210")).origin;
  const sameOriginResponse = await request.post("/api/admin/logout", {
    headers: { origin, "sec-fetch-site": "same-origin" },
  });
  expect(sameOriginResponse.status()).toBe(200);
  expect(sameOriginResponse.headers()["set-cookie"]).toMatch(/admin_session=;.*(?:Max-Age=0|Expires=Thu, 01 Jan 1970)/i);
});

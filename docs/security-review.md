# Security Review

Scope: the codebase as of the production-hardening pass (2026-09-06). This documents what is implemented today, the verified smoke tests, and the remaining deployment-time items.

## What is protected

| Surface | Gate | Enforced where |
| --- | --- | --- |
| Admin UI (`/admin`, `/admin/analytics`, `/admin/settings`) | Signed, expiring session cookie via `isAdminRequest` | Route handlers return `401`; pages emit `robots: noindex` |
| `POST /api/admin/*`, `POST /api/sync/now`, `POST /api/readme`, `POST /api/readme/publish` | `requireAdminMutation` = session + same-origin check | Each mutating admin route handler |
| `POST /api/webhooks/github` | HMAC-SHA256 `X-Hub-Signature-256` vs `GITHUB_WEBHOOK_SECRET` | Route handler |
| `POST /api/admin/login` | Timing-safe token check + fixed-window rate limit | Route handler |
| Public analytics | Unauthenticated by design; only aggregates & last-event exposed | `/api/analytics?scope=public` projection |
| README publish | Session + origin + `AUTO_UPDATE_README` stays `false` | `/api/readme/publish` |

## Admin session mechanics (implemented)

- Session value = `<expHex>.<iatHex>.<sig>` where `sig = HMAC-SHA256(key=ADMIN_TOKEN, msg="portfolio-admin-session:<expHex>.<iatHex>")` (`lib/security.ts`). Stateless: no server-side store, no revocation list.
- Verification: requires exactly 3 dot-parts, `exp` in the future, `iat` not in the future (+60s skew tolerance), and the signature compared with `timingSafeEqual` on equal-length strings.
- Cookie: `admin_session`, `HttpOnly`, `SameSite=Strict`, `Path=/`, `Max-Age=12h` (matching the expiry claim), `Secure` set in production (override with `ADMIN_COOKIE_SECURE=false` only for local/proxy testing).
- `verifySecret` uses constant-time compare; the guard short-circuits with `503` when `ADMIN_TOKEN` is empty (admin fully disabled).
- Login brute-force protection: fixed 15-minute window, five attempts per validated client IP (`lib/rate-limit.ts`). Forwarded IPs are ignored unless `TRUSTED_CLIENT_IP_HEADER` names a header the deployment proxy strips and overwrites. Production login fails closed if trusted-IP configuration or its single-address value is missing/invalid. Local development uses a process-local development bucket. IPs are not persisted. A full per-process bucket returns temporary unavailability rather than bypassing throttling.
- CSRF / origin guard: mutating routes additionally require the request to be same-origin (`Origin`/`Host` matching) and not `Sec-Fetch-Site: cross-site` via `isSameOrigin`.

## Verified during production smoke test (2026-09-06, `npm run start`)

- Pages `/`, `/projects`, `/projects/pharmastock-medicine-stock-management`, `/coding`, `/github`, `/contact`, `/admin` â†’ `200`; all carry CSP/X-Frame-Options/XCTO/Referrer-Policy headers âœ“
- `GET /api/admin/analytics`, `/api/admin/settings`, `/api/readme` without session â†’ `401` âœ“
- `POST /api/sync/now`, `/api/readme/publish`, `/api/admin/analytics`, `/api/webhooks/github` (no sig) without auth â†’ `401` âœ“
- Login: wrong token â†’ `401`; 5Ã—`401` then `429` with `Retry-After`; valid login clears the counter; valid token during block â†’ `429` âœ“
- Session: real login â†’ `authed=true` on `/api/admin/gate` + working admin endpoints; expired-claims session â†’ rejected; signature minted with the wrong key â†’ rejected; cross-origin `Origin: https://evil.example` + valid cookie â†’ `401` âœ“
- Webhook: valid HMAC push event â†’ `{ok:true, invalidated:"github"}`, pull_request â†’ `ok`; missing/bad signature â†’ `401` âœ“
- Analytics: valid ingest â†’ totals; immediate second event from same IP â†’ `{ok:true, throttled:true}` (2s IP cooldown); unknown type â†’ `400`; oversized body â†’ `400`; `javascript:` referrer â†’ `400`; control-char / >200-char path cleaned to `/`; public GET exposes only `views, viewsToday, uniqueVisitors, lastEventAt`; summary requires a session â†’ `401` without âœ“
- No secret appears in `start.log`; `data-store/` and logs are gitignored; only `.env.example` is committed âœ“

## Attack surface & mitigations (current)

- **Injection** — Analytics accepts only `pageview` and `outbound`; POST bodies are read incrementally and rejected with `400` as soon as streamed bytes exceed 4 KiB, before buffering the complete body. Per-visitor/IP throttles remain process-local (2s IP cooldown, 1s visitor cooldown, 500/visitor/day, 240/IP/hour; maps capped at 20k) (`app/api/analytics/route.ts`, `lib/analytics.ts`).
- **Content Security Policy** — production `script-src` permits same-origin and inline scripts but omits `unsafe-eval`; development retains it for framework debugging. Installed Next.js CSP guidance says eval is not required by Next.js/React in production by default. No nonce architecture was introduced; `style-src` still permits inline styles.
- **Cross-site / CSRF** â€” admin mutations require a same-origin request in addition to the strict/secure cookie.
- **Secret leak via git** â€” `.env*` ignored except `.env.example`; `/data-store`, `*.log`, `/start.log` ignored; no secret is printed by any route or startup log.
- **Replay / CSRF on webhook** â€” HMAC is bound to the exact payload; replays are idempotent (they only invalidate the GitHub cache).
- **Brute force** â€” `verifySecret` is constant-time and the login route is rate-limited per IP.
- **Transport** â€” `ADMIN_TOKEN` travels over the wire during login; **HTTPS is required in production** (cookie is `Secure` there by default).

## Deployment-time items (unchanged requirements)

1. **HTTPS in front** of the deployment (cookie is already `Secure` in production builds).
2. Behind Vercel/Cloudflare, consider an additional edge/WAF ruleset on `/api/admin/*` and `/api/sync/now` for defense-in-depth.
3. Persisted analytics + distributed rate limiting (Upstash/Turso for the `data-store`; per-instance throttle is a documented best-effort caveat on serverless).

## Known non-issues (accepted)

- Public `/api/analytics` exposes aggregate counters (by design â€” cookieless, no IPs stored, no raw events exposed publicly).
- GitHub repo names/languages exposed publicly (intended; public repos).
- Login/session limiter is per-instance memory on serverless (documented, not a security hole).
# Security hardening follow-up — 2026-12-19

Implemented bounded GitHub webhook streaming (256 KiB), JSON content-type checks, strict `sha256=<64 hex>` signature parsing, and an allowlist for cache-invalidating event types. Analytics visitor IDs are normalized to at most 64 safe characters; throttle maps expire stale entries and evict oldest entries at capacity. Analytics POST bodies are streamed with a hard 4 KiB byte limit before JSON parsing. Login throttling ignores untrusted forwarding headers; configure `TRUSTED_CLIENT_IP_HEADER` only when the proxy overwrites it. Production login fails closed when trusted client IP configuration is absent or invalid. Admin logout applies same-origin checks. Sync and README publishing return generic errors and log only operation/source and exception class. Production CSP omits `unsafe-eval`; development retains it for framework debugging, consistent with installed Next.js CSP guidance.

Focused tests: `e2e/security-hardening.spec.ts` covers visitor normalization, forwarding-header spoof resistance, webhook signature format, cross-origin logout, trusted IP validation, and limiter capacity. Analytics byte-bound and production CSP changes require focused runtime checks against a rebuilt production server; no full build was run for this follow-up.

Threat-model limits remain: rate limits are process-local and reset across restarts/instances; trusted proxy header correctness is deployment-dependent; no infrastructure body-size limit was verified, so configure the edge/platform to match the 256 KiB application limit. This is not a security approval or a deployment configuration audit.

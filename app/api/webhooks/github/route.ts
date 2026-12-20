import { NextRequest, NextResponse } from "next/server";
import { config } from "../../../../lib/config";
import { verifyWebhook } from "../../../../lib/security";
import { deleteJson } from "../../../../lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_WEBHOOK_BYTES = 256 * 1024;
const SUPPORTED_EVENTS = new Set(["ping", "push", "repository", "star", "watch"]);

async function readBoundedBody(request: Request, maxBytes: number): Promise<string | null> {
  const length = request.headers.get("content-length");
  if (length && (!/^\d+$/.test(length) || Number(length) > maxBytes)) return null;
  if (!request.body) return "";
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}

/**
 * POST /api/webhooks/github
 * Receives GitHub webhooks (push, repository, starred…).
 * Signature-verified via x-hub-signature-256 + GITHUB_WEBHOOK_SECRET.
 * On a valid push we invalidate the GitHub cache so the next read is live.
 */
export async function POST(raw: NextRequest) {
  if (!config.webhook.githubSecret) {
    return NextResponse.json({ ok: false, error: "webhook not configured" }, { status: 503 });
  }

  const signature = raw.headers.get("x-hub-signature-256");
  const event = raw.headers.get("x-github-event") ?? "unknown";
  if (!/^application\/json(?:\s*;|$)/i.test(raw.headers.get("content-type") ?? "")) {
    return NextResponse.json({ ok: false, error: "unsupported media type" }, { status: 415 });
  }
  let payload: string | null;
  try { payload = await readBoundedBody(raw, MAX_WEBHOOK_BYTES); } catch { payload = null; }
  if (payload === null) return NextResponse.json({ ok: false, error: "payload too large or invalid" }, { status: 413 });

  if (!verifyWebhook(config.webhook.githubSecret, signature, payload)) {
    return NextResponse.json({ ok: false, error: "invalid signature" }, { status: 401 });
  }

  if (event === "ping") {
    return NextResponse.json({ ok: true, event });
  }

  if (!SUPPORTED_EVENTS.has(event)) {
    return NextResponse.json({ ok: true, event, ignored: true });
  }

  // Push events to the public account invalidate the GitHub snapshot cache.
  await deleteJson(`github:${config.github.username}`);

  return NextResponse.json({ ok: true, event, invalidated: "github" });
}

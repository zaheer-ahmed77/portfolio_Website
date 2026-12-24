import { NextResponse } from "next/server";
import { sendemail } from "@/lib/mail";
import { isValidEmail } from "@/lib/validators";

export const runtime = "nodejs";

const LIMITS = { name: 100, email: 254, message: 5000 };
const MAX_BODY_BYTES = 16 * 1024;

// Best-effort per-instance rate limit. Serverless instances don't share
// memory, so this blunts bursts rather than guaranteeing a hard cap —
// the honeypot and length limits do the rest.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 1000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
    }
  }
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(req: Request) {
  try {
    const contentType = req.headers.get("content-type") ?? "";
    if (!contentType.includes("application/json")) {
      return NextResponse.json({ message: "Unsupported content type" }, { status: 415 });
    }
    const contentLength = Number(req.headers.get("content-length") ?? 0);
    if (contentLength > MAX_BODY_BYTES) {
      return NextResponse.json({ message: "Message is too large" }, { status: 413 });
    }

    // Same-origin check when the browser sends an Origin header.
    const origin = req.headers.get("origin");
    const host = req.headers.get("host");
    if (origin && host) {
      try {
        if (new URL(origin).host !== host) {
          return NextResponse.json({ message: "Forbidden" }, { status: 403 });
        }
      } catch {
        return NextResponse.json({ message: "Forbidden" }, { status: 403 });
      }
    }

    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (rateLimited(ip)) {
      return NextResponse.json(
        { message: "Too many messages — please wait a few minutes and try again." },
        { status: 429, headers: { "Retry-After": "600" } }
      );
    }

    const body = await req.json().catch(() => null);
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const message = typeof body?.message === "string" ? body.message.trim() : "";
    const honeypot = typeof body?.company === "string" ? body.company.trim() : "";

    // Bots fill the hidden field; answer as if it worked and drop it.
    if (honeypot) {
      return NextResponse.json({ message: "Thanks for messaging!" }, { status: 200 });
    }

    if (!name || !email || !message) {
      return NextResponse.json({ message: "All three fields are required" }, { status: 400 });
    }
    if (
      name.length > LIMITS.name ||
      email.length > LIMITS.email ||
      message.length > LIMITS.message
    ) {
      return NextResponse.json({ message: "One of the fields is too long" }, { status: 400 });
    }
    if (!isValidEmail(email)) {
      return NextResponse.json({ message: "Please enter a valid email" }, { status: 400 });
    }

    const result = await sendemail({ name, email, message });

    if (!result.configured) {
      if (process.env.NODE_ENV !== "production") {
        return NextResponse.json(
          { message: "Demo mode — Resend env vars not set yet.", demo: true },
          { status: 200 }
        );
      }
      // In production, never fake success or leak setup details.
      return NextResponse.json(
        {
          message:
            "The form is temporarily unavailable. Please write directly to za5528788@gmail.com.",
        },
        { status: 503 }
      );
    }
    if (!result.success) {
      return NextResponse.json({ message: "Failed to send email" }, { status: 500 });
    }
    return NextResponse.json({ message: "Thanks for messaging!" }, { status: 200 });
  } catch (error) {
    console.error(
      "Error sending email:",
      error instanceof Error ? error.message : "unknown error"
    );
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}

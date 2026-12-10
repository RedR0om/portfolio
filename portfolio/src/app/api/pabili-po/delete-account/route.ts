import { NextResponse } from "next/server";
import {
  accountDeletionRequestSchema,
  type AccountDeletionRequestInput,
} from "@/lib/validations/forms";
import { checkRateLimit, clientIp } from "@/lib/rate-limit";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 8_192;

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function formatDeletionEmail(
  payload: Omit<AccountDeletionRequestInput, "website">,
  reference: string | null,
): { subject: string; text: string; html: string } {
  const subject = "[Pabili Po!] Account deletion request";
  const lines = [
    "New Pabili Po! account deletion request",
    "",
    `Reference: ${reference ?? "(not stored — database unavailable)"}`,
    `Username: ${payload.username ?? "(not provided)"}`,
    `Account ID: ${payload.accountId ?? "(not provided)"}`,
    `Contact email: ${payload.contactEmail ?? "(not provided)"}`,
    `Verification code: ${payload.verificationCode ?? "(not provided)"}`,
    "",
    "Additional information:",
    payload.additionalInfo ?? "(none)",
    "",
    "This submission only creates a request. Do not delete any account until ownership is verified.",
  ];

  const html = `
    <div style="font-family: system-ui, sans-serif; line-height: 1.5; color: #111;">
      <h2 style="margin: 0 0 16px;">Pabili Po! account deletion request</h2>
      <p style="margin: 0 0 8px;"><strong>Reference:</strong> ${escapeHtml(reference ?? "(not stored)")}</p>
      <p style="margin: 0 0 8px;"><strong>Username:</strong> ${escapeHtml(payload.username ?? "(not provided)")}</p>
      <p style="margin: 0 0 8px;"><strong>Account ID:</strong> ${escapeHtml(payload.accountId ?? "(not provided)")}</p>
      <p style="margin: 0 0 8px;"><strong>Contact email:</strong> ${escapeHtml(payload.contactEmail ?? "(not provided)")}</p>
      <p style="margin: 0 0 16px;"><strong>Verification code:</strong> ${escapeHtml(payload.verificationCode ?? "(not provided)")}</p>
      <p style="margin: 0 0 8px;"><strong>Additional information:</strong></p>
      <p style="margin: 0 0 16px; white-space: pre-wrap;">${escapeHtml(payload.additionalInfo ?? "(none)")}</p>
      <p style="margin: 0; color: #555;">This submission only creates a request. Do not delete any account until ownership is verified.</p>
    </div>
  `.trim();

  return { subject, text: lines.join("\n"), html };
}

/**
 * Public intake for Pabili Po! account deletion requests.
 * Never deletes Supabase Auth or leaderboard data.
 */
export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Request too large." }, { status: 413 });
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const ip = clientIp(request);
  if (!checkRateLimit(`deletion:${ip}`)) {
    return NextResponse.json(
      {
        error:
          "Too many requests from this network. Please wait a bit and try again.",
      },
      { status: 429 },
    );
  }

  const parsed = accountDeletionRequestSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed.", issues: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const { website, ...payload } = parsed.data;

  // Honeypot filled → fake success
  if (website.trim()) {
    return NextResponse.json({ ok: true });
  }

  let reference: string | null = null;

  if (isDatabaseConfigured()) {
    try {
      const row = await prisma.accountDeletionRequest.create({
        data: {
          game: "pabili-po",
          username: payload.username,
          accountId: payload.accountId,
          contactEmail: payload.contactEmail,
          additionalInfo: payload.additionalInfo,
          verificationCode: payload.verificationCode,
          status: "Pending",
        },
      });
      reference = row.id;
    } catch (err) {
      console.error("Failed to store account deletion request", err);
      return NextResponse.json(
        { error: "Unable to save your request right now." },
        { status: 502 },
      );
    }
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || "onboarding@resend.dev";

  if (apiKey && toEmail) {
    try {
      const { subject, text, html } = formatDeletionEmail(payload, reference);
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          ...(payload.contactEmail
            ? { reply_to: payload.contactEmail }
            : {}),
          subject,
          text,
          html,
        }),
      });

      if (!res.ok) {
        console.error("Resend error", await res.text());
        // Request may already be stored; still acknowledge to the user.
        if (!reference) {
          return NextResponse.json(
            { error: "Unable to deliver your request right now." },
            { status: 502 },
          );
        }
      }
    } catch (err) {
      console.error("Mail send failed", err);
      if (!reference) {
        return NextResponse.json(
          { error: "Unable to deliver your request right now." },
          { status: 502 },
        );
      }
    }
  } else if (!reference) {
    console.info("[pabili-po-delete-account]", payload);
  }

  return NextResponse.json({
    ok: true,
    ...(reference ? { reference } : {}),
  });
}

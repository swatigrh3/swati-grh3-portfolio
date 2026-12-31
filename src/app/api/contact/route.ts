import { NextRequest, NextResponse } from "next/server";
import { CONTACT_EMAIL } from "@/data/social";

function escapeHtml(str: string): string {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const data = (body ?? {}) as Record<string, unknown>;
  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const subject = typeof data.subject === "string" ? data.subject.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";
  const websiteHoneypot =
    typeof data.website === "string" ? data.website.trim() : "";

  // Silent reject for automated spam bots filling the hidden honeypot
  if (websiteHoneypot.length > 0) {
    return NextResponse.json(
      { ok: false, error: "Submission rejected." },
      { status: 400 }
    );
  }

  // Server-side validation
  const fieldErrors: Record<string, string> = {};
  if (name.length < 2 || name.length > 120) {
    fieldErrors.name = "Please enter your name (2–120 characters).";
  }
  if (!EMAIL_RE.test(email) || email.length > 160) {
    fieldErrors.email = "Please enter a valid email address.";
  }
  if (subject.length < 3 || subject.length > 180) {
    fieldErrors.subject = "Please enter a subject (3–180 characters).";
  }
  if (message.length < 10 || message.length > 4000) {
    fieldErrors.message = "Please enter a message (10–4000 characters).";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { ok: false, error: "Please fix the highlighted fields.", fieldErrors },
      { status: 422 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        ok: false,
        code: "EMAIL_NOT_CONFIGURED",
        error:
          "Email delivery service is not configured yet on this server (missing RESEND_API_KEY). Please email swatirhiremath@gmail.com directly instead.",
      },
      { status: 503 }
    );
  }

  const fromAddress =
    process.env.CONTACT_FROM_EMAIL || "SWATI GRH3 Portfolio <onboarding@resend.dev>";
  const toAddress = process.env.CONTACT_TO_EMAIL || CONTACT_EMAIL;

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

  try {
    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [toAddress],
        reply_to: email,
        subject: `[SWATI GRH3 Connect] ${subject}`,
        text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
        html: `
          <div style="font-family:monospace;background:#070a0e;color:#eceff2;padding:24px;border:1px solid #1e2630">
            <h2 style="color:#00e5c3;margin:0 0 12px 0;">New Message — SWATI GRH3 Connect</h2>
            <p style="margin:4px 0;"><strong>From:</strong> ${safeName} (${safeEmail})</p>
            <p style="margin:4px 0;"><strong>Subject:</strong> ${safeSubject}</p>
            <hr style="border:none;border-top:1px solid #1e2630;margin:16px 0;" />
            <div style="line-height:1.6;">${safeMessage}</div>
          </div>
        `,
      }),
    });

    const resendJson = await resendRes.json().catch(() => null);

    if (!resendRes.ok) {
      const msg =
        resendJson && typeof resendJson.message === "string"
          ? resendJson.message
          : `Email provider rejected delivery (HTTP ${resendRes.status}).`;
      return NextResponse.json(
        {
          ok: false,
          error: `${msg} You can email ${CONTACT_EMAIL} directly.`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      id: resendJson?.id ?? null,
      message: "Message confirmed and sent successfully.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: `Network error reaching email provider. Please email ${CONTACT_EMAIL} directly.`,
      },
      { status: 502 }
    );
  }
}

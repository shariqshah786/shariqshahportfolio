import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contact-schema";
import { profile } from "@/data/profile";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      return NextResponse.json(
        {
          error: "Please check the highlighted fields and try again.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, projectType, message, companyWebsite } = parsed.data;

    // Honeypot check — bots filling the hidden field get a silent 200.
    if (companyWebsite && companyWebsite.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || profile.email;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL ||
      "Shariq Shah Portfolio <onboarding@resend.dev>";

    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "Email service is not configured yet. Please reach out directly via WhatsApp or email while the API key is being added.",
        },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `Portfolio enquiry · ${projectType} · ${name}`,
      text: [
        `New enquiry from ${profile.name} portfolio`,
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        `Topic: ${projectType}`,
        "",
        "Message:",
        message,
      ].join("\n"),
      html: `
        <div style="font-family:Inter,Arial,sans-serif;line-height:1.6;color:#14171e;max-width:600px;margin:0 auto;padding:24px;">
          <h2 style="margin:0 0 16px;font-size:20px;">New portfolio enquiry</h2>
          <p style="margin:0 0 6px;"><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p style="margin:0 0 6px;"><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p style="margin:0 0 18px;"><strong>Topic:</strong> ${escapeHtml(projectType)}</p>
          <div style="padding:16px;border-radius:12px;background:#f6f3ec;border:1px solid #e5dfd2;white-space:pre-wrap;">${escapeHtml(message)}</div>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        {
          error:
            "Could not send your message right now. Please try email or WhatsApp instead.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      {
        error:
          "Something went wrong while sending your message. Please try again or reach out directly.",
      },
      { status: 500 }
    );
  }
}

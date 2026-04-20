import { NextResponse } from "next/server";

type ContactPayload = {
  name: string;
  email: string;
  message: string;
};

function isValidPayload(payload: unknown): payload is ContactPayload {
  if (!payload || typeof payload !== "object") return false;
  const data = payload as Record<string, unknown>;
  return (
    typeof data.name === "string" &&
    data.name.trim().length >= 2 &&
    typeof data.email === "string" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) &&
    typeof data.message === "string" &&
    data.message.trim().length >= 20
  );
}

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();

    if (!isValidPayload(body)) {
      return NextResponse.json(
        { ok: false, message: "Invalid contact payload." },
        { status: 400 },
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail =
      process.env.CONTACT_TO_EMAIL ?? "vihangadeshapriya1017@gmail.com";
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL ?? "VD WEBSTUDIO <onboarding@resend.dev>";

    if (!resendApiKey) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Email service is not configured. Add RESEND_API_KEY in your environment.",
        },
        { status: 500 },
      );
    }

    const payload = body;

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${resendApiKey}`,
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject: `New Website Inquiry from ${payload.name}`,
        reply_to: payload.email,
        text: [
          "New contact form submission",
          `Name: ${payload.name}`,
          `Email: ${payload.email}`,
          `Project Brief: ${payload.message}`,
        ].join("\n"),
      }),
      cache: "no-store",
    });

    if (!resendResponse.ok) {
      const errorBody = await resendResponse.text();
      return NextResponse.json(
        {
          ok: false,
          message: "Failed to send email via Resend.",
          detail: errorBody,
        },
        { status: 502 },
      );
    }

    return NextResponse.json(
      { ok: true, message: "Message sent successfully to both WhatsApp and Email!" },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: "Unexpected server error." },
      { status: 500 },
    );
  }
}

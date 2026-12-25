import { NextResponse } from "next/server";
import { composeEnquiryText, validateContact } from "@/lib/contact";

function clean(value: string | undefined) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

export async function POST(request: Request) {
  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return NextResponse.json(
      { delivered: false, code: "invalid_request" },
      { status: 400 }
    );
  }

  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return NextResponse.json(
      { delivered: false, code: "invalid_request" },
      { status: 400 }
    );
  }

  const { values, errors } = validateContact(input as Record<string, unknown>);

  // Honeypot: silently accept bots without delivering anything.
  if (values.website) {
    return NextResponse.json({ delivered: true });
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { delivered: false, code: "validation_failed", errors },
      { status: 422 }
    );
  }

  const composed = composeEnquiryText(values);
  const payload = {
    name: values.name,
    email: values.email,
    company: values.company || null,
    service: values.service,
    budget: values.budget || null,
    message: values.message,
    submittedAt: new Date().toISOString(),
    source: "hollowmedia-website",
  };

  const webhookUrl = clean(process.env.CONTACT_WEBHOOK_URL);
  const webhookToken = clean(process.env.CONTACT_WEBHOOK_TOKEN);
  const resendKey = clean(process.env.RESEND_API_KEY);
  const toEmail = clean(process.env.CONTACT_TO_EMAIL);
  const fromEmail = clean(process.env.CONTACT_FROM_EMAIL);

  if (webhookUrl) {
    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(webhookToken ? { Authorization: `Bearer ${webhookToken}` } : {}),
        },
        body: JSON.stringify(payload),
        cache: "no-store",
      });

      if (response.ok) {
        return NextResponse.json({ delivered: true });
      }

      return NextResponse.json(
        { delivered: false, code: "delivery_failed" },
        { status: 502 }
      );
    } catch {
      return NextResponse.json(
        { delivered: false, code: "delivery_failed" },
        { status: 502 }
      );
    }
  }

  if (resendKey && toEmail && fromEmail) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendKey}`,
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          subject: `Project enquiry — ${values.service} — ${values.name}`,
          text: composed,
          reply_to: values.email,
        }),
        cache: "no-store",
      });

      if (response.ok) {
        return NextResponse.json({ delivered: true });
      }

      return NextResponse.json(
        { delivered: false, code: "delivery_failed" },
        { status: 502 }
      );
    } catch {
      return NextResponse.json(
        { delivered: false, code: "delivery_failed" },
        { status: 502 }
      );
    }
  }

  return NextResponse.json(
    { delivered: false, code: "not_configured" },
    { status: 503 }
  );
}

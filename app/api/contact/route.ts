import { NextResponse } from "next/server";

type ContactPayload = {
  name?: string;
  email?: string;
  phone?: string;
  topic?: string;
  message?: string;
  source?: string;
};

export async function POST(request: Request) {
  const body = (await request.json()) as ContactPayload;

  if (!body.email || !body.phone) {
    return NextResponse.json(
      { ok: false, error: "Missing required fields" },
      { status: 400 },
    );
  }

  // Hook up email/CRM here later (Resend, SMTP, etc.).
  console.info("[contact]", {
    source: body.source,
    name: body.name,
    email: body.email,
    phone: body.phone,
    topic: body.topic,
  });

  return NextResponse.json({ ok: true });
}

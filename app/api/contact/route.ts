import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { site } from "@/lib/site";

const shortFields = ["name", "email", "phone", "topic", "location"] as const;
const emailPattern = /^[^\s<>(),;:"@\\]+@[^\s<>(),;:"@\\]+\.[^\s<>(),;:"@\\]+$/u;

function validateSubmission(body: unknown) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;

  const fields = body as Record<string, unknown>;
  const submission = {
    name: fields.name ?? "",
    email: fields.email,
    phone: fields.phone ?? fields["field-7"] ?? fields.Telefonnummer,
    topic: fields.topic ?? fields.Thema ?? fields.field ?? "",
    location: fields.location ?? fields["field-2"] ?? "",
    message: fields.message ?? fields["field-4"] ?? "",
  };

  if (shortFields.some((field) => {
    const value = submission[field];
    return typeof value !== "string" || value.length > 256 || /[\r\n]/.test(value);
  })) return null;

  const { name, email, phone, topic, location, message } = submission;
  if (typeof email !== "string" || !emailPattern.test(email.trim()) ||
      typeof phone !== "string" || !phone.trim() ||
      typeof message !== "string" || message.length > 5000) return null;

  return { name, email: email.trim(), phone: phone.trim(), topic, location, message };
}

function unavailable() {
  return NextResponse.json({ ok: false, error: "Email delivery unavailable" }, { status: 503 });
}

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const submission = validateSubmission(body);
  if (!submission) {
    return NextResponse.json({ ok: false, error: "Invalid contact details" }, { status: 400 });
  }

  const user = process.env.CONTACT_SMTP_USER;
  const pass = process.env.CONTACT_SMTP_PASSWORD;
  if (!user || !pass) {
    console.warn("[contact] SMTP credentials are missing");
    return unavailable();
  }

  const mailer = nodemailer.createTransport({
    host: process.env.CONTACT_SMTP_HOST || "w0206649.kasserver.com",
    port: Number(process.env.CONTACT_SMTP_PORT || 465),
    secure: true,
    auth: { user, pass },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
  });

  const { name, email, phone, topic, location, message } = submission;
  try {
    const result = await mailer.sendMail({
      from: { name: "Bildungsakademie Kiel – Website", address: "website@bildungsakademie-kiel.de" },
      to: site.email,
      replyTo: email,
      subject: "Neue Anfrage über die Website",
      text: [
        `Name: ${name}`,
        `E-Mail-Adresse: ${email}`,
        `Telefonnummer: ${phone}`,
        `Thema: ${topic}`,
        `Bevorzugter Standort: ${location}`,
        "",
        "Nachricht",
        message,
      ].join("\n"),
    });
    if (result.accepted.length === 0) return unavailable();
    return NextResponse.json({ ok: true });
  } catch {
    console.warn("[contact] SMTP submission failed");
    return unavailable();
  }
}

"use client";

import { LocalizedContent } from "@/components/SiteTranslation";
import { FormEvent, useState } from "react";

type Props = {
  id: string;
  className?: string;
};

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm({ id, className }: Props) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("Name"),
          email: data.get("E-Mail"),
          phone: data.get("Telefonnummer"),
          topic: data.get("Thema"),
          message: data.get("Nachricht") || "",
          source: id,
        }),
      });
      if (!response.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <LocalizedContent>
    <div className={className}>
      <form id={id} className="form" onSubmit={onSubmit}>
        <label htmlFor={`${id}-name`} className="field-label">
          Name
        </label>
        <input
          className="text-field w-input"
          maxLength={256}
          name="Name"
          id={`${id}-name`}
          type="text"
        />
        <label htmlFor={`${id}-email`}>E-Mail-Adresse</label>
        <input
          className="text-field-2 w-input"
          maxLength={256}
          name="E-Mail"
          id={`${id}-email`}
          type="email"
          required
        />
        <label htmlFor={`${id}-phone`}>Telefonnummer</label>
        <input
          className="text-field-3 w-input"
          maxLength={256}
          name="Telefonnummer"
          id={`${id}-phone`}
          type="tel"
          required
        />
        <label htmlFor={`${id}-topic`}>Ich interessiere mich für</label>
        <select
          id={`${id}-topic`}
          name="Thema"
          className="select-field w-select"
          defaultValue=""
        >
          <option value="">Thema</option>
          <option value="Weiterbildung">Weiterbildung</option>
          <option value="Kurse">Kurse</option>
          <option value="Sprache">Sprache</option>
        </select>
        <input
          type="submit"
          className="submit-button w-button"
          value={status === "loading" ? "Wird gesendet…" : "Anfrage senden"}
          disabled={status === "loading"}
        />
      </form>
      {status === "success" ? (
        <div className="w-form-done" style={{ display: "block" }}>
          <div>
            Vielen Dank für deine Anfrage! Wir haben deine Nachricht erhalten
            und melden uns so schnell wie möglich bei dir.
          </div>
        </div>
      ) : null}
      {status === "error" ? (
        <div className="w-form-fail" style={{ display: "block" }}>
          <div>Bitte überprüfe deine Eingaben und versuche es erneut.</div>
        </div>
      ) : null}
    </div>
    </LocalizedContent>
  );
}

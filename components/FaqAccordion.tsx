"use client";

import { LocalizedContent } from "@/components/SiteTranslation";
import Link from "next/link";
import { useState } from "react";

type FaqItem = {
  question: string;
  answer: string;
  cta?: {
    href: string;
    label: string;
  };
};

const FAQ_ITEMS: FaqItem[] = [
  {
    question:
      "Welche Sprachkurse und Weiterbildung bietet die Bildungsakademie Kiel an?",
    answer:
      "Wir bieten Deutschkurse sowie über 600 Weiterbildungen in unserer Kursdatenbank an – von Sprachkursen bis zu berufsbezogenen Qualifizierungen. Die passende Weiterbildung findest du in unserer Kursdatenbank oder nach persönlicher Beratung.",
  },
  {
    question: "Wo finden die Kurse statt?",
    answer:
      "An unseren drei Standorten in Kiel (Dahlmannstraße und Segeberger Landstraße) und Hamburg (Steindamm). Die genauen Adressen findest du auf unserer Standorte-Seite.",
  },
  {
    question: "Sind die Kurse AZAV-zertifiziert und förderfähig?",
    answer:
      "Ja, wir sind AZAV-zertifiziert. Viele unserer Weiterbildungen können über den Bildungsgutschein gefördert werden. Die genauen Fördermöglichkeiten klären wir gerne in einem persönlichen Beratungsgespräch.",
  },
  {
    question: "Kann ich mich vorab beraten lassen?",
    answer:
      "Ja, gerne – kontaktiere uns über unser Kontaktformular oder per E-Mail an info@bildungsakademie-kiel.de. Wir beraten dich individuell zu passenden Kursen und Fördermöglichkeiten.",
    cta: { href: "/kontakt", label: "Beratung anfragen" },
  },
  {
    question: "Welche Sprachen werden unterstützt?",
    answer:
      "Unter anderem Deutsch, Englisch, Ukrainisch, Arabisch, Persisch, Russisch, Türkisch, Kurdisch, Französisch und Armenisch.",
  },
  {
    question: "Wie melde ich mich für einen Kurs an?",
    answer:
      "Du meldest dich ganz einfach bei der Bildungsakademie Kiel – telefonisch, per E-Mail an info@bildungsakademie-kiel.de oder über unser Kontaktformular. In einem persönlichen Beratungsgespräch nehmen wir deine Daten auf, besprechen gemeinsam deine Wünsche und Möglichkeiten und planen mit dir den weiteren Ablauf bis zum Kursstart – individuell abgestimmt auf deine Situation.",
    cta: { href: "/kontakt", label: "Jetzt anmelden" },
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <LocalizedContent>
    <div className="faq-list">
      {FAQ_ITEMS.map((item, index) => {
        const open = openIndex === index;
        return (
          <div
            key={item.question}
            data-faq-managed="true"
            className={`start-karte-faq-karte faq-item${open ? " is-open" : ""}`}
          >
            <h3 className="faq-heading">
              <button
                type="button"
                className="faq-trigger"
                aria-expanded={open}
                aria-controls={`faq-answer-${index}`}
                onClick={() => setOpenIndex(open ? null : index)}
              >
                <span>{item.question}</span>
                <span className="faq-indicator" aria-hidden="true">+</span>
              </button>
            </h3>
            <div
              id={`faq-answer-${index}`}
              inert={!open}
              className={`start-text-klein-faq-antwort faq-answer${open ? " is-open" : ""}`}
            >
              <p>{item.answer}</p>
              {item.cta ? (
                <Link
                  href={item.cta.href}
                  className="start-knopf-primaer w-button faq-antwort-knopf"
                >
                  {item.cta.label}
                </Link>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
    </LocalizedContent>
  );
}

"use client";

import { LocalizedContent } from "@/components/SiteTranslation";
import Link from "next/link";
import { FAQ_ITEMS } from "@/lib/site-faq";
import { useState } from "react";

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

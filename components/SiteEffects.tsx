"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function initFaq() {
  const items = document.querySelectorAll<HTMLElement>(
    ".faq-item:not([data-faq-managed]), .start-karte-faq-karte:not([data-faq-managed])",
  );
  const cleanups: Array<() => void> = [];

  items.forEach((item) => {
    const question = item.querySelector<HTMLElement>(
      ".faq-question, .start-kartentitel-faq-frage",
    );
    const answer =
      item.querySelector<HTMLElement>(".antwort-wrapper") ||
      item.querySelector<HTMLElement>(".answer_wrapper") ||
      item.querySelector<HTMLElement>(".start-text-klein-faq-antwort") ||
      item.querySelector<HTMLElement>(".faq-answer");
    if (!question || !answer) return;

    const setOpen = (open: boolean) => {
      item.classList.toggle("is-open", open);
      question.classList.toggle("is-open", open);
      answer.classList.toggle("is-open", open);
      question.setAttribute("aria-expanded", open ? "true" : "false");

      if (answer.classList.contains("start-text-klein-faq-antwort")) {
        answer.style.maxHeight = open ? `${Math.max(answer.scrollHeight, 1)}px` : "0px";
        answer.style.display = "";
      } else {
        answer.style.display = open ? "block" : "none";
      }
    };

    const onClick = () => {
      setOpen(!item.classList.contains("is-open"));
    };

    setOpen(false);
    question.style.cursor = "pointer";
    question.setAttribute("role", "button");
    question.setAttribute("tabindex", "0");
    question.addEventListener("click", onClick);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        onClick();
      }
    };
    question.addEventListener("keydown", onKey);
    cleanups.push(() => {
      question.removeEventListener("click", onClick);
      question.removeEventListener("keydown", onKey);
    });
  });

  return () => cleanups.forEach((fn) => fn());
}

function initForms() {
  const onSubmit = async (event: Event) => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement)) return;
    if (!form.closest(".w-form")) return;
    event.preventDefault();

    const wrap = form.closest(".w-form");
    const done = wrap?.querySelector<HTMLElement>(".w-form-done");
    const fail = wrap?.querySelector<HTMLElement>(".w-form-fail");
    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, source: form.id || "contact" }),
      });
      if (!response.ok) throw new Error("failed");
      form.style.display = "none";
      if (done) done.style.display = "block";
      if (fail) fail.style.display = "none";
    } catch {
      if (fail) fail.style.display = "block";
    }
  };

  document.addEventListener("submit", onSubmit);
  return () => document.removeEventListener("submit", onSubmit);
}

export function SiteEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    // Webflow IX CSS hides elements until .w-mod-ix3 is present.
    // We don't run Webflow interactions, so mark IX as ready immediately.
    root.classList.add("w-mod-js", "w-mod-ix3");
    const cleanups = [initFaq(), initForms()];
    return () => {
      cleanups.forEach((fn) => fn?.());
    };
  }, [pathname]);

  return null;
}

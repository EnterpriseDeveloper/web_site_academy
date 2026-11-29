"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function initReveal() {
  const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
  if (!els.length) return;

  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("reveal-visible"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
  );

  els.forEach((el) => io.observe(el));
  return () => io.disconnect();
}

function initFaq() {
  const items = document.querySelectorAll<HTMLElement>(".faq-item");
  const cleanups: Array<() => void> = [];

  items.forEach((item) => {
    const question = item.querySelector<HTMLElement>(".faq-question");
    const answer =
      item.querySelector<HTMLElement>(".antwort-wrapper") ||
      item.querySelector<HTMLElement>(".answer_wrapper") ||
      item.querySelector<HTMLElement>(".faq-answer");
    if (!question || !answer) return;

    const onClick = () => {
      const open = item.classList.toggle("is-open");
      question.setAttribute("aria-expanded", open ? "true" : "false");
      answer.style.display = open ? "block" : "none";
    };

    // closed by default
    item.classList.remove("is-open");
    question.setAttribute("aria-expanded", "false");
    answer.style.display = "none";
    question.style.cursor = "pointer";
    question.addEventListener("click", onClick);
    cleanups.push(() => question.removeEventListener("click", onClick));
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
    const cleanups = [initReveal(), initFaq(), initForms()];
    return () => {
      cleanups.forEach((fn) => fn?.());
    };
  }, [pathname]);

  return null;
}

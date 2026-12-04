"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { assistantCopy, assistantHelpPrompt } from "@/lib/assistant-copy";
import type { Language } from "@/lib/languages";
import { site } from "@/lib/site";
import { PhoneIcon } from "./icons";
import { useSiteTranslation } from "./SiteTranslation";
import styles from "./SiteAssistant.module.css";

type Reply =
  | { status: "grounded"; answer: string; href: string }
  | { status: "contact"; href: "/kontakt" };
type Turn = {
  question: string;
  language: Language;
  reply?: Reply | "unavailable";
};

function AssistantIcon({ size = 17 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="7" width="16" height="13" rx="3" />
      <path d="M12 7V4M2 12v3m20-3v3M9 16h6" />
      <circle cx="8.5" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="15.5" cy="12" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function SiteAssistant() {
  const { selection, showLanguagePrompt } = useSiteTranslation();
  const language = selection.code;
  const [title, subtitle, greeting, placeholder, send, close, programs, locations, consultation,
    source, phoneLabel, contact, handoff, , , waiting, feedbackForm] = assistantCopy[language];
  const sourceLabels: Record<string, string> = {
    "/massnahmen": programs,
    "/partner": selection.dictionary.Partner ?? "Partner",
  };
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const pending = useRef(false);
  const launcher = useRef<HTMLButtonElement>(null);
  const closer = useRef<HTMLButtonElement>(null);
  const messages = useRef<HTMLDivElement>(null);
  const loading = turns.at(-1)?.reply === undefined && turns.length > 0;
  const showContact = turns.length >= 3 && turns[2].reply !== undefined;

  useEffect(() => {
    if (open) closer.current?.focus();
  }, [open]);

  useEffect(() => {
    const log = messages.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [turns, open]);

  function minimize() {
    setOpen(false);
    launcher.current?.focus();
  }

  async function ask(value: string) {
    const question = value.trim();
    if (!question || pending.current) return;
    pending.current = true;
    setDraft("");
    setTurns([...turns, { question, language }]);

    let reply: Turn["reply"] = "unavailable";
    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language, questions: [...turns.slice(-2).map((turn) => turn.question), question] }),
      });
      if (response.ok) reply = await response.json() as Reply;
    } catch {
      // The visible status below also covers network failures.
    } finally {
      setTurns((current) => current.map((turn, index) => index === current.length - 1 ? { ...turn, reply } : turn));
      pending.current = false;
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void ask(draft);
  }

  if (showLanguagePrompt) return null;

  return (
    <aside className={styles.widget} aria-label={title} onKeyDown={(event) => {
      if (event.key === "Escape" && open) minimize();
    }}>
      {open && (
        <section id="bak-assistant-panel" className={styles.panel} aria-labelledby="bak-assistant-title">
          <header className={styles.header}>
            <span className={styles.logo}>
              <Image src={site.logo.src} alt="" width={28} height={32} unoptimized />
            </span>
            <div className={styles.heading}>
              <div className={styles.title}>
                <h2 id="bak-assistant-title">BAK {title}</h2>
                <span className={styles.badge} aria-hidden="true">AI</span>
              </div>
              <p className={styles.subtitle}><span aria-hidden="true" />{subtitle}</p>
            </div>
            <button type="button" ref={closer} onClick={minimize} className={styles.close} aria-label={close}>×</button>
          </header>

          <div className={styles.messages} role="log" aria-label={title} ref={messages}>
            <div className={styles.assistantRow}>
              <span className={styles.avatar}><AssistantIcon /></span>
              <div className={styles.assistantBubble}><p dir="auto">{greeting}</p></div>
            </div>
            {turns.map(({ question, language: turnLanguage, reply }, index) => {
              const [, , , , , , , , , , , , , noAnswer, unavailable] = assistantCopy[turnLanguage];
              return (
                <div className={styles.turn} key={index} lang={turnLanguage}>
                  <div className={styles.userRow}><p className={styles.userBubble} dir="auto">{question}</p></div>
                  {reply !== undefined && (
                    <div className={styles.assistantRow}>
                      <span className={styles.avatar}><AssistantIcon /></span>
                      <div className={styles.assistantBubble}>
                        <p dir="auto">{reply === "unavailable" ? unavailable : reply.status === "contact" ? noAnswer : reply.answer}</p>
                        {reply !== "unavailable" && (
                          <Link className={styles.source} href={reply.href} onNavigate={minimize}>
                            {reply.status === "contact" ? contact : (sourceLabels[reply.href] ?? source)} →
                          </Link>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
            {loading && <p className={styles.waiting} role="status">{waiting}</p>}
          </div>

          {showContact ? (
            <div className={styles.handoff}>
              <p dir="auto">{handoff}</p>
              <p className={styles.handoffPhone}>
                <PhoneIcon />
                <span>{phoneLabel}{": "}<a href={`tel:${site.phoneTel}`} dir="ltr">{site.phoneDisplay}</a></span>
              </p>
              <Link className={styles.handoffForm} href="/kontakt#kontaktformular" onNavigate={minimize}>
                <span dir="auto">{feedbackForm}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          ) : (
            <div className={styles.actions}>
              <Link href="/massnahmen" onNavigate={minimize}>{programs}</Link>
              <Link href="/#standorte" onNavigate={minimize}>{locations}</Link>
              <Link href="/kontakt" onNavigate={minimize}>{consultation}</Link>
            </div>
          )}

          <form className={styles.form} onSubmit={submit}>
            <input type="text" dir="auto" aria-label={placeholder} placeholder={placeholder} maxLength={400}
              value={draft} onChange={(event) => setDraft(event.currentTarget.value)} />
            <button className={styles.send} type="submit" disabled={loading || !draft.trim()} aria-label={send}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13" />
              </svg>
            </button>
          </form>
        </section>
      )}
      <button type="button" ref={launcher} className={styles.launcher} aria-expanded={open}
        aria-controls={open ? "bak-assistant-panel" : undefined} onClick={() => open ? minimize() : setOpen(true)}>
        <AssistantIcon size={20} />
        {title}
        <span className={styles.launcherDot} aria-hidden="true" />
        {!open && (
          <span className={styles.helpPrompt} dir="auto" aria-hidden="true">
            {assistantHelpPrompt[language]}
          </span>
        )}
      </button>
    </aside>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { availableLanguages, languages, type Language } from "@/lib/languages";
import { site } from "@/lib/site";
import { useSiteTranslation } from "./SiteTranslation";
import styles from "./LanguageWelcome.module.css";

export function LanguageWelcome() {
  const { showLanguagePrompt, dismissLanguagePrompt, selectLanguage, pending, failed } = useSiteTranslation();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!showLanguagePrompt || !dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, [showLanguagePrompt]);

  if (!showLanguagePrompt) return null;

  async function chooseLanguage(code: Language) {
    if (await selectLanguage(code)) dismissLanguagePrompt();
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="language-welcome-title"
      aria-describedby="language-welcome-description"
      onCancel={(event) => {
        event.preventDefault();
        dismissLanguagePrompt();
      }}
    >
      <button
        type="button"
        className={styles.close}
        aria-label="Close language selector"
        lang="en"
        onClick={dismissLanguagePrompt}
      >
        <span aria-hidden="true">×</span>
      </button>
      <div className={styles.header}>
        <Image src={site.logo.src} alt={site.name} width={142} height={48} unoptimized />
        <h2 id="language-welcome-title" lang="en">Choose your language</h2>
        <p id="language-welcome-description">Wähle deine bevorzugte Sprache für die Website.</p>
      </div>
      <div className={styles.content}>
        <div className={styles.options}>
          {languages.filter(({ code }) => availableLanguages.includes(code)).map(({ code, native, dir, flag }) => (
            <button
              key={code}
              type="button"
              className={styles.option}
              disabled={pending !== null}
              onClick={() => void chooseLanguage(code)}
            >
              <Image src={flag} width={24} height={24} alt="" unoptimized />
              <span className={styles.languageCode} aria-hidden="true">{code.toUpperCase()}</span>
              <span className={styles.languageName} lang={code} dir={dir}>{native}</span>
            </button>
          ))}
        </div>
        {(pending || failed) && (
          <p role="status" lang="en">
            {pending ? "Loading translation…" : "Could not load the translation. Please try again."}
          </p>
        )}
        <div className={styles.footer}>
          <p>Du kannst die Sprache jederzeit im Menü ändern.</p>
          <button
            type="button"
            className={styles.confirm}
            disabled={pending !== null}
            onClick={() => void chooseLanguage("de")}
          >
            Weiter auf Deutsch
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </dialog>
  );
}

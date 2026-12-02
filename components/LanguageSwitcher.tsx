"use client";

import Image from "next/image";
import { useId } from "react";
import { availableLanguages, languages, type Language } from "@/lib/languages";
import { LocalizedContent, useSiteTranslation } from "./SiteTranslation";

export function LanguageCards() {
  const { selection, selectLanguage, pending } = useSiteTranslation();

  return (
    <div className="grid-4coll_2" aria-busy={pending !== null} translate="no">
      {languages.map(({ code, label, flag }) => (
        <button
          key={code}
          type="button"
          className="start-karte-sprachkarte"
          disabled={!availableLanguages.includes(code)}
          aria-pressed={selection.code === code}
          onClick={() => void selectLanguage(code)}
        >
          <Image src={flag} width={50} height={50} alt="" unoptimized />
          <span className="lang-card-native">{label}</span>
        </button>
      ))}
    </div>
  );
}

export function LanguageSwitcher() {
  const selectId = useId();
  const { selection, selectLanguage, pending, failed } = useSiteTranslation();

  return (
    <div className="site-language-switcher">
      <LocalizedContent>
        <label htmlFor={selectId} className="site-language-label">Sprache auswählen</label>
      </LocalizedContent>
      <select
        id={selectId}
        translate="no"
        value={pending ?? selection.code}
        onChange={(event) => void selectLanguage(event.target.value as Language)}
      >
        {languages.filter(({ code }) => availableLanguages.includes(code)).map(({ code, native, dir }) => (
          <option key={code} value={code} lang={code} dir={dir}>{native}</option>
        ))}
      </select>
      <span role="status" className="site-language-status">
        <LocalizedContent>
          {failed
            ? "Die Übersetzung ist vorübergehend nicht verfügbar."
            : pending
              ? "Übersetzung wird geladen…"
              : ""}
        </LocalizedContent>
      </span>
    </div>
  );
}

import { LocalizedContent } from "@/components/SiteTranslation";
import type { Metadata } from "next";

import "@/styles/pages/kontakt.css";
import { pageMeta } from "@/lib/site";

const meta = pageMeta["/kontakt"];

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: meta.path },
};


export default function KontaktPage() {
  return (
    <LocalizedContent>
      <section className="kontakt-hero-abschnitt">
      <div className="w-layout-blockcontainer kontakt-container w-container">
      <div className="kontakt-hero-grid">
      <div data-reveal="left" id="w-node-b2285439-d350-2183-48a4-f2744f4cf5c1-4658b592" className="kontakt-hero-left">
      <div className="kontakt-plakette">
      <div className="kontakt-plakette-symbol">
      <div className="w-embed"><svg width={16} height={16} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 5H20C21.1 5 22 5.9 22 7V17C22 18.1 21.1 19 20 19H4C2.9 19 2 18.1 2 17V7C2 5.9 2.9 5 4 5Z" stroke="#5BB8E8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path>
      <path d="M2 7L12 14L22 7" stroke="#5BB8E8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path></svg></div></div>
      <p className="kontakt-plakette-text">Kontakt</p></div>
      <h1 className="kontakt-banner-title-haupttitel">Kontakt</h1>
      <p className="kontakt-banner-breadcrumb">
      <a href="/" className="kontakt-banner-breadcrumb-link">Startseite</a> / <a href="#" className="kontakt-banner-breadcrumb-current">Kontakt</a></p>
      <p className="kontakt-hero-subtitle">Ob per Formular, E-Mail oder direkt vor Ort — wir sind für dich da.</p></div>
      <div data-reveal-delay="150" data-reveal="right" className="kontakt-hero-visual">
      <div className="kontakt-hero-card">
      <div className="kontakt-hero-card-icon">
      <div className="w-embed"><svg width={22} height={22} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 5H20C21.1 5 22 5.9 22 7V17C22 18.1 21.1 19 20 19H4C2.9 19 2 18.1 2 17V7C2 5.9 2.9 5 4 5Z" stroke="#0D2A4A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path>
      <path d="M2 7L12 14L22 7" stroke="#0D2A4A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path></svg></div></div>
      <div className="kontakt-hero-card-line-1">Bildungsakademie Kiel</div>
      <div className="kontakt-hero-card-line-2"></div>
      <div className="kontakt-hero-card-line-3"></div>
      <div className="kontakt-hero-chip">
      <p className="paragraph">Wir melden uns schnell</p></div></div></div></div></div></section>
      <section id="kontaktformular" className="kontakt-abschnitt-hell">
      <div className="w-layout-blockcontainer kontakt-container w-container">
      <h1 data-reveal="fade" className="kontakt-banner-title-haupttitel">Kontaktformular</h1>
      <p className="text-body-kontakt section-lead-copy">Du hast Fragen zu unseren Kursen, möchtest dich beraten lassen oder suchst das passende Bildungsangebot?<br />Schreib uns, unser Team hilft dir gerne weiter.</p>
      <div className="contact-split">
      <div data-reveal="left" className="form-card form-card-split">
      <p className="kontakt-text-klein">* Pflichtfeld</p>
      <div className="w-form">
      <form id="wf-form-Kontaktformular-Website-Bildungsakademie-kiel.de" name="wf-form-Kontaktformular-Website-Bildungsakademie-kiel.de" data-name="Kontaktformular Website Bildungsakademie-kiel de" method="get"><label htmlFor="Name" className="kontakt-formular-beschriftung">Vor- und Nachnamen *</label><input className="kontakt-formular-feld w-input" maxLength={256} name="name" data-name="Name" placeholder="Vor- und Nachnamen" type="text" id="Name" /><label htmlFor="Email-Adresse" className="kontakt-formular-beschriftung">E-Mail-Adresse *</label><input className="kontakt-formular-feld w-input" maxLength={256} name="email" data-name="Email" placeholder="Email-Adresse" type="email" id="Email-Adresse" required={true} /><label htmlFor="Telefonnummer" className="kontakt-formular-beschriftung">Telefonnummer</label><input className="kontakt-formular-feld w-input" maxLength={256} name="field-7" data-name="Field 7" placeholder="Telefonnummer" type="text" id="Telefonnummer" required={true} /><label htmlFor="Thema" className="kontakt-formular-beschriftung">Ich interessiere mich für *</label><select id="Thema" name="Thema" data-name="Thema" className="kontakt-formular-feld w-select"><option value="">Suche einen Thema aus</option><option value="Weiterbildungen">Weiterbildungen</option><option value="Sprachkurs">Sprachkurs</option><option value="Maßnahme">Maßnahme</option></select><label htmlFor="Standorte" className="kontakt-formular-beschriftung">Bevorzugter Standort</label><select id="Standorte" name="field-2" data-name="Field 2" className="kontakt-formular-feld w-select"><option value="">Suche einen Standort aus</option><option value="Kiel Zentrum">Kiel Zentrum</option><option value="Kiel Wellsee">Kiel Wellsee</option><option value="Hamburg Steindamm">Hamburg Steindamm</option></select><label htmlFor="Nachricht" className="kontakt-formular-beschriftung">Nachricht *</label><textarea placeholder="Nachricht" maxLength={5000} id="Nachricht" name="field-4" data-name="Field 4" className="kontakt-formular-feld w-input"></textarea><label className="w-checkbox"><input type="checkbox" id="Datenschutz" name="Datenschutz" data-name="Datenschutz" className="w-checkbox-input" /><span className="w-form-label" data-for="Datenschutz">Zustimmung *</span></label><label htmlFor="" className="field-label">Ich habe die Datenschutzerklärung gelesen und stimme der Verarbeitung meiner Angaben zur Bearbeitung meiner Anfrage zu. *</label><input type="submit" data-wait="Bitte warten.." className="kontakt-knopf-primaer w-button" value="Anfrage senden" /></form>
      <div className="success-message-2 w-form-done">
      <p>Vielen Dank für deine Anfrage! Wir haben deine Nachricht erhalten und melden uns so schnell wie möglich bei dir.</p>
      <a href="#" className="kontakt-knopf-schlicht">Zurück zur Startseite</a></div>
      <div className="w-form-fail">
      <p>Etwas ist schiefgelaufen. Bitte überprüfe deine Angaben und versuche es erneut, oder schreib uns direkt an info@bildungsakademie-kiel.de.</p></div></div></div>
      <div data-reveal-delay="150" data-reveal="right" className="form-card form-card-split">
      <h2 className="kontakt-kartentitel">Kontaktinformationen</h2>
      <p className="kontakt-text-klein">Wir sind persönlich, telefonisch oder per E-Mail für dich da.</p>
      <div className="info-row">
      <div className="info-icon-chip">
      <div className="w-embed"><svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="#5BB8E8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width={20} height={16} rx="2"></rect>
      <path d="m22 6-10 7L2 6"></path></svg></div></div>
      <div>
      <p className="info-label">E-Mail</p>
      <a href="mailto:info@bildungsakademie-kiel.de" className="info-value-link">info@bildungsakademie-kiel.de</a></div></div>
      <div className="info-row">
      <div className="info-icon-chip">
      <div className="w-embed"><svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="#5BB8E8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"></path></svg></div></div>
      <div>
      <p className="info-label">Telefon</p>
      <p className="info-value">
      <a href="tel:+4943188860006" className="link-46">0431 888 6000 6</a></p></div></div>
      <div className="info-row">
      <div className="info-icon-chip">
      <div className="w-embed"><svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="#5BB8E8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg></div></div>
      <div>
      <p className="info-label">Standorte</p>
      <p className="info-value">3 Standorte in Kiel & Hamburg</p>
      <a href="/standorte" className="info-value-link">Alle Standorte ansehen →</a></div></div>
      <div className="info-row">
      <div className="info-icon-chip">
      <div className="w-embed"><svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="#5BB8E8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle>
      <path d="M12 6v6l4 2"></path></svg></div></div>
      <div>
      <p className="info-label">Öffnungszeiten</p>
      <p className="info-value">Mo. - Fr. 9:00 - 18:00 Uhr<br />Sam. und Son. Geschlossen</p></div></div></div></div></div></section>
      <section className="kontakt-abschnitt-hell">
      <div className="w-layout-blockcontainer kontakt-container w-container">
      <h2 data-reveal="fade" className="kontakt-abschnittstitel">Unsere Standorte</h2>
      <div className="kontakt-raster">
      <div data-reveal="up" className="kontakt-karte">
      <img src="/assets/6abf637d9e0c3304aaf8d2c6_kiel-zentrum-haupteingang-bak.jpeg" loading="lazy" sizes="100vw" srcSet="/assets/6abf637d9e0c3304aaf8d2c6_kiel-zentrum-haupteingang-bak-p-500.jpeg 500w, /assets/6abf637d9e0c3304aaf8d2c6_kiel-zentrum-haupteingang-bak-p-800.jpeg 800w, /assets/6abf637d9e0c3304aaf8d2c6_kiel-zentrum-haupteingang-bak-p-1080.jpeg 1080w, /assets/6abf637d9e0c3304aaf8d2c6_kiel-zentrum-haupteingang-bak.jpeg 1448w" alt="Eingang von Bildungsakademie Kiel Standort Kiel-Zentrum" className="kontakt-bild-3" />
      <h3 className="kontakt-kartentitel"><br />Kiel – Zentrum</h3>
      <p className="kontakt-text-klein">Dahlmannstraße 5, 24103 Kiel</p>
      <div className="kontakt-knopfreihe">
      <a href="https://www.google.com/maps/search/?api=1&query=Dahlmannstra%C3%9Fe+5%2C+24103+Kiel" className="kontakt-knopf-schlicht">Route planen →</a></div></div>
      <div data-reveal-delay="100" data-reveal="up" className="kontakt-karte-2">
      <img src="/assets/6abf6355aa1690534034d487_Bildungsakademie-kiel-wellsee-haupteingang.jpeg" loading="lazy" sizes="100vw" srcSet="/assets/6abf6355aa1690534034d487_Bildungsakademie-kiel-wellsee-haupteingang-p-500.jpeg 500w, /assets/6abf6355aa1690534034d487_Bildungsakademie-kiel-wellsee-haupteingang-p-800.jpeg 800w, /assets/6abf6355aa1690534034d487_Bildungsakademie-kiel-wellsee-haupteingang-p-1080.jpeg 1080w, /assets/6abf6355aa1690534034d487_Bildungsakademie-kiel-wellsee-haupteingang.jpeg 1448w" alt="Unser Haupteingang im Standort Kiel-Wellsee\n" className="kontakt-bild" />
      <h3 className="kontakt-kartentitel"><br />Kiel – Wellsee</h3>
      <p className="kontakt-text-klein">Segeberger Landstraße 1A, 24145 Kiel</p>
      <div className="kontakt-knopfreihe">
      <a href="https://www.google.com/maps/search/?api=1&query=Segeberger+Landstra%C3%9Fe+1A%2C+24145+Kiel" className="kontakt-standort-link">Route planen →</a></div></div>
      <div data-reveal-delay="200" data-reveal="up" className="kontakt-karte">
      <img src="/assets/6abf843ce8548dfa2aca94e0_Hamburg-Steindamm-Haupteingang-Bildungsakademie-kiel.jpeg" loading="lazy" sizes="100vw" alt="Haupteingang Bildungsakademie Kiel Standort Hamburg Steindamm" srcSet="/assets/6abf843ce8548dfa2aca94e0_Hamburg-Steindamm-Haupteingang-Bildungsakademie-kiel-p-500.jpeg 500w, /assets/6abf843ce8548dfa2aca94e0_Hamburg-Steindamm-Haupteingang-Bildungsakademie-kiel-p-800.jpeg 800w, /assets/6abf843ce8548dfa2aca94e0_Hamburg-Steindamm-Haupteingang-Bildungsakademie-kiel.jpeg 1024w" className="kontakt-bild-2" />
      <h3 className="kontakt-kartentitel"><br />Hamburg – Steindamm</h3>
      <p className="kontakt-text-klein">Steindamm 91, 20099 Hamburg<br />‍</p>
      <div className="kontakt-knopfreihe">
      <a href="https://www.google.com/maps/search/?api=1&query=Steindamm+91%2C+20099+Hamburg" className="kontakt-knopf-schlicht">Route planen →</a></div></div></div></div></section>
    </LocalizedContent>
  );
}

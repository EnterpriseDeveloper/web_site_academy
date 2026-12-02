import { LocalizedContent } from "@/components/SiteTranslation";
import type { Metadata } from "next";

import "@/styles/pages/standorte.css";
import { pageMeta } from "@/lib/site";

const meta = pageMeta["/standorte"];

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: meta.path },
};


export default function StandortePage() {
  return (
    <LocalizedContent>
      <section className="standorte-abschnitt">
      <div className="w-layout-blockcontainer standorte-container w-container">
      <p id="standorte-seite-Standorte" className="standorte-hero-text">Standorte</p>
      <h1 data-reveal="fade" className="standorte-haupttitel">Bildung in deiner Nähe.</h1>
      <p data-reveal-delay="100" data-reveal="fade" className="text-body-standort">Drei Standorte, ein Ziel: dir den Zugang zu Bildung so einfach wie möglich zu machen — zwei in Kiel, einer in Hamburg.</p>
      <div data-reveal-delay="150" data-reveal="fade" className="trust-strip">
      <div className="standorte-vertrauens-chip">3 Standorte</div>
      <div className="standorte-vertrauens-chip">AZAV-zertifiziert</div>
      <div className="standorte-vertrauens-chip">Kiel & Hamburg</div></div>
      <div className="grid-standort1">
      <div data-reveal="up" className="standorte-standort-karte">
      <div className="standort-image-ph">
      <img src="/assets/6abf637d9e0c3304aaf8d2c6_kiel-zentrum-haupteingang-bak.jpeg" loading="lazy" sizes="100vw" srcSet="/assets/6abf637d9e0c3304aaf8d2c6_kiel-zentrum-haupteingang-bak-p-500.jpeg 500w, /assets/6abf637d9e0c3304aaf8d2c6_kiel-zentrum-haupteingang-bak-p-800.jpeg 800w, /assets/6abf637d9e0c3304aaf8d2c6_kiel-zentrum-haupteingang-bak-p-1080.jpeg 1080w, /assets/6abf637d9e0c3304aaf8d2c6_kiel-zentrum-haupteingang-bak.jpeg 1448w" alt="Fassade der Bildungsakademie Kiel mit weißer Außenwand, mehreren Fenstern und einer Tür, darüber ein großer Schriftzug mit dem Text 'Bildungsakademie Kiel Ihr Weg beginnt hier..'." /></div>
      <div className="standorte-standort-karte-inhalt">
      <p className="standorte-standort-zusatz">Kiel</p>
      <h2 className="standorte-kartentitel">Kiel – Dahlmannstraße</h2>
      <div className="standorte-standort-meta-zeile">
      <div className="standorte-standort-symbol">
      <div className="w-embed"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: "100%", height: "100%" }}>
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"></path><circle cx="12" cy="9.5" r="2.5"></circle></svg></div></div>
      <p className="standorte-standort-text">Dahlmannstraße 5, 24103 Kiel</p></div>
      <div className="standorte-standort-meta-zeile">
      <div className="standorte-standort-symbol">
      <div className="w-embed"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: "100%", height: "100%" }}><circle cx="12" cy="12" r="9"></circle>
      <path d="M12 7v5l3.5 2"></path></svg></div></div>
      <p className="standorte-standort-text">Mo.–Fr. 9:00–18:00 Uhr, Sa./So. geschlossen</p></div>
      <div className="standorte-standort-aktionen">
      <a href="https://www.google.com/maps/search/?api=1&query=Dahlmannstra%C3%9Fe%205%2C%2024103%20Kiel" className="standorte-knopf-sekundaer-klein w-inline-block">Route planen</a>
      <a href="/kiel-zentrum" className="standorte-knopf-primaer-klein w-inline-block">Standort ansehen</a></div></div></div>
      <div data-reveal-delay="100" data-reveal="up" className="standorte-standort-karte">
      <div className="standort-image-ph">
      <img src="/assets/6abf6355aa1690534034d487_Bildungsakademie-kiel-wellsee-haupteingang.jpeg" loading="lazy" sizes="(max-width: 767px) 100vw, (max-width: 991px) 728px, 940px" srcSet="/assets/6abf6355aa1690534034d487_Bildungsakademie-kiel-wellsee-haupteingang-p-500.jpeg 500w, /assets/6abf6355aa1690534034d487_Bildungsakademie-kiel-wellsee-haupteingang-p-800.jpeg 800w, /assets/6abf6355aa1690534034d487_Bildungsakademie-kiel-wellsee-haupteingang-p-1080.jpeg 1080w, /assets/6abf6355aa1690534034d487_Bildungsakademie-kiel-wellsee-haupteingang.jpeg 1448w" alt="Unser Haupteingang im Standort Kiel-Wellsee\n" /></div>
      <div className="standorte-standort-karte-inhalt">
      <p className="standorte-standort-zusatz">Kiel</p>
      <h3 className="standorte-kartentitel">Kiel – Segeberger Landstraße</h3>
      <div className="standorte-standort-meta-zeile">
      <div className="standorte-standort-symbol">
      <div className="w-embed"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: "100%", height: "100%" }}>
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"></path><circle cx="12" cy="9.5" r="2.5"></circle></svg></div></div>
      <p className="standorte-standort-text">Segeberger Landstraße 1A, 24145 Kiel</p></div>
      <div className="standorte-standort-meta-zeile">
      <div className="standorte-standort-symbol">
      <div className="w-embed"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: "100%", height: "100%" }}><circle cx="12" cy="12" r="9"></circle>
      <path d="M12 7v5l3.5 2"></path></svg></div></div>
      <p className="standorte-standort-text">Mo.–Fr. 9:00–18:00 Uhr, Sa./So. geschlossen</p></div>
      <div className="standorte-standort-aktionen">
      <a href="https://www.google.com/maps/search/?api=1&query=Segeberger%20Landstra%C3%9Fe%201A%2C%2024145%20Kiel" className="btn-sekund-r btn-sm w-inline-block">Route planen</a>
      <a href="/kiel-wellsee" className="standorte-knopf-primaer-klein w-inline-block">Standort ansehen</a></div></div></div>
      <div data-reveal-delay="200" data-reveal="up" className="standorte-standort-karte">
      <div className="standort-image-ph">
      <img src="/assets/6abf843ce8548dfa2aca94e0_Hamburg-Steindamm-Haupteingang-Bildungsakademie-kiel.jpeg" loading="lazy" sizes="(max-width: 767px) 100vw, (max-width: 991px) 728px, 940px" srcSet="/assets/6abf843ce8548dfa2aca94e0_Hamburg-Steindamm-Haupteingang-Bildungsakademie-kiel-p-500.jpeg 500w, /assets/6abf843ce8548dfa2aca94e0_Hamburg-Steindamm-Haupteingang-Bildungsakademie-kiel-p-800.jpeg 800w, /assets/6abf843ce8548dfa2aca94e0_Hamburg-Steindamm-Haupteingang-Bildungsakademie-kiel.jpeg 1024w" alt="Eingangsbereich eines modernen Gebäudes mit einer Glastür, daneben mehrere Schilder mit Informationen zu verschiedenen Einrichtungen und Etagen wie Wundzahn Zahnmedizin, Chancen-Campus, Therapiezentrum und DISW, rechts ein Schaufenster mit pinken und weißen Blumen und dekorativen Flaschen." /></div>
      <div className="standorte-standort-karte-inhalt">
      <p className="standorte-standort-zusatz">Hamburg</p>
      <h3 className="standorte-kartentitel">Hamburg – Steindamm</h3>
      <div className="standorte-standort-meta-zeile">
      <div className="standorte-standort-symbol">
      <div className="w-embed"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: "100%", height: "100%" }}>
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"></path><circle cx="12" cy="9.5" r="2.5"></circle></svg></div></div>
      <p className="standorte-standort-text">Steindamm 91, 20099 Hamburg</p></div>
      <div className="standorte-standort-meta-zeile">
      <div className="standorte-standort-symbol">
      <div className="w-embed"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: "100%", height: "100%" }}><circle cx="12" cy="12" r="9"></circle>
      <path d="M12 7v5l3.5 2"></path></svg></div></div>
      <p className="standorte-standort-text">Mo.–Fr. 9:00–18:00 Uhr, Sa./So. geschlossen</p></div>
      <div className="standorte-standort-aktionen">
      <a href="https://www.google.com/maps/search/?api=1&query=Steindamm%2091%2C%2020099%20Hamburg" className="standorte-knopf-sekundaer-klein-sekundaer w-inline-block">Route planen</a>
      <a href="/hamburg-steindamm" className="standorte-knopf-primaer-klein w-inline-block">Standort ansehen</a></div></div></div></div></div></section>
      <section id="standorte-kiel" className="standorte-cta-band">
      <div className="w-layout-blockcontainer standorte-container w-container">
      <h2 data-reveal="fade" className="standorte-cta-titel">Noch Fragen zu unseren Standorten?</h2>
      <p className="standorte-cta-text">Wir helfen dir gerne, den passenden Standort für dich zu finden.</p>
      <a href="#" className="standorte-knopf-primaer w-button">Kontakt aufnehmen</a></div></section>
    </LocalizedContent>
  );
}

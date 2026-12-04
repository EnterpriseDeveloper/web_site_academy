import { LocalizedContent } from "@/components/SiteTranslation";
import type { Metadata } from "next";

import "@/styles/pages/massnahmen.css";
import { pageMeta } from "@/lib/site";

const meta = pageMeta["/massnahmen"];

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: meta.path },
};


export default function MassnahmenPage() {
  return (
    <LocalizedContent>
      <section className="massn-hero">
      <div className="massn-hero-textcol">
      <p className="massn-eyebrow">Maßnahmen</p>
      <h1 className="massn-haupttitel">Deine Maßnahme für den Weg in Arbeit und Ausbildung</h1>
      <p className="massn-hero-text">Wir begleiten dich persönlich, individuell und praxisnah — von der ersten Orientierung bis zur erfolgreichen Vermittlung in Arbeit oder Ausbildung. AZAV-zertifiziert und bei Vorliegen eines Aktivierungs- und Vermittlungsgutscheins (AVGS) für dich vollständig kostenfrei.</p>
      <div className="massn-trust-row">
      <div className="massn-vertrauens-chip">
      <p className="trust-chip-text">★ Persönlich</p></div>
      <div className="massn-vertrauens-chip">
      <p className="trust-chip-text">◆ Individuell</p></div>
      <div className="massn-vertrauens-chip">
      <p className="trust-chip-text">▲ Praxisnah</p></div>
      <div className="massn-vertrauens-chip">
      <p className="trust-chip-text">✓ AZAV-zertifiziert</p></div></div>
      <div className="massn-hero-actions">
      <a href="/kontakt" target="_blank" className="massn-knopf-primaer w-button">Beratung anfragen</a>
      <a href="#aktivierungsmassnahmen" className="massn-knopf-sekundaer w-button">Unsere Maßnahmen ansehen</a></div></div>
      <div className="massn-hero-wrap">
      <div className="massn-hero-photo">
      <img src="/assets/6aab1c131cb4064ba27d42f3_Gemini_Generated_Image_d9gsm6d9gsm6d9gs.jpg" loading="lazy" sizes="(max-width: 1200px) 100vw, 1200px" srcSet="/assets/6aab1c131cb4064ba27d42f3_Gemini_Generated_Image_d9gsm6d9gsm6d9gs-p-500.jpg 500w, /assets/6aab1c131cb4064ba27d42f3_Gemini_Generated_Image_d9gsm6d9gsm6d9gs-p-800.jpg 800w, /assets/6aab1c131cb4064ba27d42f3_Gemini_Generated_Image_d9gsm6d9gsm6d9gs-p-1080.jpg 1080w, /assets/6aab1c131cb4064ba27d42f3_Gemini_Generated_Image_d9gsm6d9gsm6d9gs.jpg 1200w" alt="Persönliche Arbeitsmarktberatung im Rahmen einer Aktivierungsmaßnahme bei der Bildungsakademie Kiel" className="massn-hero-img" /></div>
      <a href="/kontakt" className="massn-badge-glow-foto-plakette">
      <div className="massn-foto-plakette-symbol">
      <div className="w-embed"><svg width={20} height={20} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 20 L10 6 L14 14 L17 9 L20 20" stroke="#0D2A4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path><circle cx="19" cy="6" r="2" fill="#0D2A4A"></circle></svg></div></div>
      <div>
      <p className="massn-plakette-titel">Persönliche Begleitung</p>
      <p className="massn-plakette-untertitel">Von der Orientierung bis zur Vermittlung</p></div></a></div></section>
      <section id="aktivierungsmassnahmen" className="massn-abschnitt-hell">
      <div className="w-layout-blockcontainer massn-container w-container">
      <h2 data-reveal="fade" className="massn-abschnittstitel-mittig">Unsere Aktivierungsmaßnahmen</h2>
      <p data-reveal="fade" className="massn-intro-links">Vier Maßnahmen, die dich je nach Ausgangslage gezielt beim Einstieg in Arbeit oder Ausbildung unterstützen — von der ersten Orientierung bis zur erfolgreichen Vermittlung.</p>
      <div className="massn-grid-4">
      <a className="massn-karte-karte massn-flyer-card" href="/assets/massnahmen/arbeitgeberkontakt-vermittlung.pdf" target="_blank" rel="noopener noreferrer">
      <span className="massn-flyer-label">PDF <span aria-hidden="true">↗</span></span>
      <p className="massn-karten-symbol">▣</p>
      <h3 className="massn-kartentitel">Arbeitgeberkontakt & Vermittlung</h3>
      <p className="massn-karte-tag">40 UE · 5 Wochen</p>
      <p className="massn-text-klein">Für Menschen, die bereits wissen, in welche berufliche Richtung sie gehen möchten und schon erste Unterlagen oder Erfahrungen mitbringen. Wir unterstützen gezielt bei der Stellensuche, optimieren den Bewerbungsprozess und begleiten aktiv bis zur erfolgreichen Vermittlung.</p></a>
      <a className="massn-karte-karte massn-flyer-card" href="/assets/massnahmen/arbeitgeberkontakt-vermittlung-plus.pdf" target="_blank" rel="noopener noreferrer">
      <span className="massn-flyer-label">PDF <span aria-hidden="true">↗</span></span>
      <p className="massn-karten-symbol">◐</p>
      <p className="massn-plus-tag">PLUS</p>
      <h3 className="massn-kartentitel">Arbeitgeberkontakt & Vermittlung PLUS</h3>
      <p className="massn-karte-tag">60 UE · 10 Wochen</p>
      <p className="massn-text-klein">Für Menschen mit wenig Erfahrung, lückenhaften Unterlagen oder größerem Unterstützungsbedarf. Wir helfen Schritt für Schritt beim Aufbau aussagekräftiger Bewerbungsunterlagen, bei der Orientierung und bei der Vermittlung in den Arbeitsmarkt.</p></a>
      <a className="massn-karte-karte massn-flyer-card" href="/assets/massnahmen/orientierung-heranfuehrung.pdf" target="_blank" rel="noopener noreferrer">
      <span className="massn-flyer-label">PDF <span aria-hidden="true">↗</span></span>
      <p className="massn-karten-symbol">✦</p>
      <h3 className="massn-kartentitel">Orientierung & Heranführung</h3>
      <p className="massn-karte-tag">55 UE · 4 Wochen</p>
      <p className="massn-text-klein">Für Menschen, die bereits eine ungefähre Richtung haben, aber noch mehr Klarheit und Struktur brauchen. Gemeinsam erkennen wir Stärken, entwickeln berufliche Ziele und bereiten den nächsten Schritt in Arbeit oder Ausbildung vor.</p></a>
      <a className="massn-karte-karte massn-flyer-card" href="/assets/massnahmen/orientierung-heranfuehrung-plus.pdf" target="_blank" rel="noopener noreferrer">
      <span className="massn-flyer-label">PDF <span aria-hidden="true">↗</span></span>
      <p className="massn-karten-symbol">▲</p>
      <p className="massn-plus-tag">PLUS</p>
      <h3 className="massn-kartentitel">Orientierung & Heranführung PLUS</h3>
      <p className="massn-karte-tag">80 UE · 10 Wochen</p>
      <p className="massn-text-klein">Für Menschen, die noch ganz am Anfang stehen, sich unsicher fühlen oder akute Unterstützung benötigen. Intensive Orientierung, Aufbau von Perspektiven und Begleitung bei den ersten Schritten in Richtung Arbeitsmarkt.</p></a></div></div></section>
      <section className="massn-abschnitt">
      <div className="w-layout-blockcontainer g-container-massnahme w-container">
      <h2 data-reveal="fade" className="massn-h2-links">Unsere weiteren Maßnahmen</h2>
      <div className="text-body-massnahmen">Neben der klassischen Aktivierung bieten wir spezialisierte Maßnahmen für unterschiedliche Lebens- und Berufssituationen.</div>
      <div className="massn-grid-3">
      <a className="massn-karte-karte massn-flyer-card" href="/assets/massnahmen/gobusiness.pdf" target="_blank" rel="noopener noreferrer">
      <span className="massn-flyer-label">PDF <span aria-hidden="true">↗</span></span>
      <p className="massn-karten-symbol">◆</p>
      <h3 className="massn-kartentitel">GoBusiness</h3>
      <p className="massn-karte-tag">100 UE 8 Wochen</p>
      <p className="massn-text-klein">Für Menschen mit Interesse an Selbstständigkeit oder unternehmerischen Perspektiven. Wir begleiten bei der Entwicklung einer Geschäftsidee, der Strukturierung erster Schritte, der Planung und der Vorbereitung auf dem Weg in die Selbstständigkeit.</p></a>
      <a className="massn-karte-karte massn-flyer-card" href="/assets/massnahmen/ganzheitliche-betreuung.pdf" target="_blank" rel="noopener noreferrer">
      <span className="massn-flyer-label">PDF <span aria-hidden="true">↗</span></span>
      <p className="massn-karten-symbol">✎</p>
      <h3 className="massn-kartentitel">Ganzheitliche Betreuung</h3>
      <p className="massn-karte-tag">140 UE 16K · ab 25 Jahren</p>
      <p className="massn-text-klein">Richtet sich an Menschen ab 25 Jahren im Bereich Alltagsbetreuung. Wir unterstützen individuell bei persönlichen Herausforderungen, bei der Stabilisierung des Alltags und bei Themen, die eine berufliche Integration erschweren — mit dem Ziel, Orientierung, Selbstständigkeit und Teilhabe nachhaltig zu stärken.</p></a>
      <a className="massn-karte-karte massn-flyer-card" href="/assets/massnahmen/jobstabil.pdf" target="_blank" rel="noopener noreferrer">
      <span className="massn-flyer-label">PDF <span aria-hidden="true">↗</span></span>
      <p className="massn-karten-symbol">⌂</p>
      <h3 className="massn-kartentitel">Jobstabil</h3>
      <p className="massn-karte-tag">56 UE · 16 Wochen</p>
      <p className="massn-text-klein">Begleitet Menschen direkt im bestehenden Arbeitsverhältnis. Wir unterstützen im Arbeitsalltag, helfen bei Herausforderungen am Arbeitsplatz, beraten bei Veränderungen oder Konflikten und tragen dazu bei, Beschäftigung langfristig zu sichern.</p></a></div>
      <div data-reveal="fade" className="massn-info-box">
      <p className="massn-karten-symbol">ⓘ</p>
      <div>
      <h3 className="massn-kartentitel">Wichtig zu wissen</h3>
      <p className="text-ma-nahmen">Alle Maßnahmen sind für dich kostenfrei, wenn du einen Aktivierungs- und Vermittlungsgutschein (AVGS) vom Jobcenter oder der Agentur für Arbeit erhalten hast. Sprich uns gerne an — wir beraten dich persönlich und finden gemeinsam das passende Angebot für dich.</p></div></div></div></section>
      <section className="massn-abschnitt-hell">
      <div className="w-layout-blockcontainer massn-container w-container">
      <h2 data-reveal="fade" className="massn-abschnittstitel-mittig">Deine Vorteile bei der Bildungsakademie Kiel</h2>
      <div className="massn-grid-vorteile">
      <div data-reveal="up" className="massn-vorteil-vorteil-karte">
      <p className="massn-karten-symbol">★</p>
      <h3 className="massn-kartentitel">Persönliche Betreuung</h3>
      <p className="massn-text-klein">Wir begleiten dich individuell auf deinem Weg in Arbeit oder Ausbildung.</p></div>
      <div data-reveal-delay="240" data-reveal="up" className="massn-vorteil-vorteil-karte">
      <p className="massn-karten-symbol">✉</p>
      <h3 className="massn-kartentitel">Unterstützung bei Bewerbungen</h3>
      <p className="massn-text-klein">Von der Bewerbungsmappe bis zum Anschreiben. Wir helfen dir dabei.</p></div>
      <div data-reveal-delay="400" data-reveal="up" className="massn-vorteil-vorteil-karte">
      <p className="massn-karten-symbol">⌂</p>
      <h3 className="massn-kartentitel">Kontakte zu Arbeitgebern</h3>
      <p className="massn-text-klein">Dank unseres großen Partnerpools unterstützen wir dich gezielt bei deinem Berufseinstieg.</p></div>
      <div data-reveal-delay="560" data-reveal="up" className="massn-vorteil-vorteil-karte">
      <p className="massn-karten-symbol">◈</p>
      <h3 className="massn-kartentitel">Vorbereitung auf Vorstellungsgespräche</h3>
      <p className="massn-text-klein">Damit du sicher und vorbereitet in dein nächstes Gespräch gehst.</p></div>
      <div data-reveal-delay="640" data-reveal="up" className="massn-vorteil-vorteil-karte">
      <p className="massn-karten-symbol">✎</p>
      <h3 className="massn-kartentitel">Berufsbezogenes Deutsch</h3>
      <p className="massn-text-klein">Sprachliche Unterstützung, passend zu deinem Berufsalltag.</p></div>
      <div data-reveal-delay="720" data-reveal="up" className="massn-vorteil-karte">
      <p className="massn-karten-symbol">✓</p>
      <h3 className="massn-kartentitel">100 % kostenfrei mit AVGS</h3>
      <p className="massn-text-klein">Bei Vorliegen eines Aktivierungs- und Vermittlungsgutscheins vollständig kostenfrei.</p></div></div></div></section>
      <section className="massn-cta-band">
      <div className="w-layout-blockcontainer massn-container w-container">
      <h2 data-reveal="fade" className="massn-cta-titel">Bereit für deinen nächsten Schritt?</h2>
      <p className="massn-cta-text">Sprich mit uns — wir beraten dich persönlich und finden gemeinsam die passende Maßnahme für dich. Mit AVGS/Bildungsgutschein 100 % kostenfrei.</p>
      <a href="/kontakt" className="massn-knopf-primaer-2 w-button">Kontakt aufnehmen</a></div></section>
    </LocalizedContent>
  );
}

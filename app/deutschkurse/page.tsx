import { LocalizedContent } from "@/components/SiteTranslation";

import "@/styles/pages/deutschkurse.css";
import { PageStructuredData } from "@/components/PageStructuredData";
import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/deutschkurse");


export default function DeutschkursePage() {
  return (
    <LocalizedContent>
      <PageStructuredData path="/deutschkurse" />
      <section className="deutschkurs-hero">
      <div className="deutschkurs-textcol">
      <p className="deutschkurs-eyebrow">Deutschkurse</p>
      <h1 className="deutsch-haupttitel">Deutsch lernen - in Kiel und Hamburg – für Alltag und Beruf</h1>
      <p className="deutschkurs-hero-text">Unser Deutschkurs ist ein kostenloses Zusatzangebot ohne Sprachzertifikat. In kleinen Gruppen übst du Deutsch für den Alltag und für Gespräche am Arbeitsplatz. Ruf uns an – wir besprechen mit dir, welcher Kurs zu dir passt.</p>
      <div className="deutschkurs-chips"><span className="deutschkurs-chip">Kleine Gruppen</span><span className="deutschkurs-chip">Niveaus A2–B1</span><span className="deutschkurs-chip">Standorte Kiel & Hamburg</span></div>
      <div className="deutschkurs-hero-actions">
      <a href="/kontakt" className="deutschkurs-knopf-haupt-knopf-primaer">Kurs anfragen</a>
      <a href="#Kurs-Niveau" className="deutschkurs-knopf-zweit-knopf-sekundaer">Zu den Kursniveaus</a></div></div>
      <div className="deutschkurs-hero-wrap">
      <img src="/assets/6aab11bc0be0513ce0c0ca69_Gemini_Generated_Image_swaqt2swaqt2swaq.jpg" loading="lazy" sizes="(max-width: 1408px) 100vw, 1408px" alt="Teilnehmer in einem A1 Deutschkurs lernen gemeinsam Grammatik an einer Whiteboard-Tafel in einer Sprachschule" srcSet="/assets/6aab11bc0be0513ce0c0ca69_Gemini_Generated_Image_swaqt2swaqt2swaq-p-500.jpg 500w, /assets/6aab11bc0be0513ce0c0ca69_Gemini_Generated_Image_swaqt2swaqt2swaq-p-800.jpg 800w, /assets/6aab11bc0be0513ce0c0ca69_Gemini_Generated_Image_swaqt2swaqt2swaq-p-1080.jpg 1080w, /assets/6aab11bc0be0513ce0c0ca69_Gemini_Generated_Image_swaqt2swaqt2swaq.jpg 1408w" className="deutschkurs-hero-bild" /></div></section>
      <section id="Kurs-Niveau" className="deutsch-abschnitt-hell-anker">
      <div className="w-layout-blockcontainer deutsch-container w-container">
      <p data-reveal="fade" className="kurs-eyebrow">Sprachniveaus</p>
      <h2 data-reveal="fade" className="deutsch-abschnittstitel">Unsere Kursniveaus – von A1 bis B1</h2>
      <p data-reveal-delay="80" data-reveal="fade" className="deutsch-text">Wir finden gemeinsam dein passendes Sprachniveau – vom ersten Deutschkurs ohne Vorkenntnisse bis zur Prüfungsvorbereitung </p>
      <div className="niveau-grid">
      <div data-reveal-delay="80" data-reveal="up" className="niveau-karte">
      <div className="niveau-kreis">
      <p className="niveau-kreis-text">A2</p></div>
      <h3 className="deutsch-kartentitel">Alltag</h3>
      <p className="niveau-text">Erste Alltagskommunikation – einkaufen, Termine vereinbaren und einfache Gespräche führen.<br />‍</p>
      <div className="niveau-tag">
      <p className="niveau-tag-text">Aufbaukurs</p></div></div>
      <div data-reveal-delay="160" data-reveal="up" className="niveau-karte">
      <div className="niveau-kreis">
      <p className="niveau-kreis-text">B1</p></div>
      <h3 className="deutsch-kartentitel">Fortgeschritten</h3>
      <p className="niveau-text">Sicherer im Alltag und im Beruf – eigene Meinungen äußern und längere Gespräche führen.<br />‍</p>
      <div className="niveau-tag">
      <p className="niveau-tag-text">Mittelstufe</p></div></div></div></div></section>
      <section className="deutsch-abschnitt">
      <div className="w-layout-blockcontainer deutsch-container w-container">
      <div className="fuerwen-grid">
      <div className="kurs-hero-wrap">
      <div className="kurs-bildflaeche">
      <img src="/assets/6aab137615869dfd2183b3e6_Gemini_Generated_Image_l70tu7l70tu7l70t.jpg" loading="lazy" sizes="(max-width: 767px) 100vw, (max-width: 991px) 728px, 940px" srcSet="/assets/6aab137615869dfd2183b3e6_Gemini_Generated_Image_l70tu7l70tu7l70t-p-500.jpg 500w, /assets/6aab137615869dfd2183b3e6_Gemini_Generated_Image_l70tu7l70tu7l70t-p-800.jpg 800w, /assets/6aab137615869dfd2183b3e6_Gemini_Generated_Image_l70tu7l70tu7l70t-p-1080.jpg 1080w, /assets/6aab137615869dfd2183b3e6_Gemini_Generated_Image_l70tu7l70tu7l70t.jpg 1408w" alt="Zwei sympathische Lernende sitzen mit ihrer Lehrerin lächelnd an einem Tisch und lernen gemeinsam Deutsch in entspannter Atmosphäre." className="kurs-hero-photo" /></div>
      <div className="deutsch-foto-plakette">
      <div className="deutsch-foto-plakette-symbol">
      <div className="w-embed">
      <div style={{ width: "20px", height: "20px" }}><svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg></div></div></div>
      <div>
      <p className="deutsch-plakette-titel">Individuell begleitet</p>
      <p className="deutsch-plakette-untertitel">Beratung vor deinem Kursstart</p></div></div></div>
      <div className="div-block-3">
      <p data-reveal="fade" className="kurs-eyebrow">Zielgruppen</p>
      <h2 data-reveal="fade" className="deutsch-abschnittstitel">Für wen sind unsere Deutschkurse?</h2>
      <p data-reveal-delay="80" data-reveal="fade" className="text-zielgruppe">Ob Neustart in Deutschland, berufliche Weiterentwicklung oder Prüfungsvorbereitung – unsere Deutschkurse richten sich an ganz unterschiedliche Lernende mit individuellen Zielen.</p>
      <div className="zielgruppen-liste">
      <div data-reveal="up" className="zielgruppen-punkt">
      <div className="zielgruppen-icon">
      <div className="w-embed">
      <div style={{ width: "18px", height: "18px" }}><svg viewBox="0 0 24 24" fill="none" stroke="#2f6f93" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"></polyline></svg></div></div></div>
      <p className="zielgruppen-text">Neuzuwanderer & Migrant:innen – Einstieg in die deutsche Sprache und den Alltag in Deutschland.</p></div>
      <div data-reveal-delay="80" data-reveal="up" className="zielgruppen-punkt">
      <div className="zielgruppen-icon">
      <div className="w-embed">
      <div style={{ width: "18px", height: "18px" }}><svg viewBox="0 0 24 24" fill="none" stroke="#2f6f93" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"></polyline></svg></div></div></div>
      <p className="zielgruppen-text">Berufstätige & Fachkräfte – Deutsch für Beruf, Bewerbung und Karriere.</p></div>
      <div data-reveal-delay="160" data-reveal="up" className="zielgruppen-punkt">
      <div className="zielgruppen-icon">
      <div className="w-embed">
      <div style={{ width: "18px", height: "18px" }}><svg viewBox="0 0 24 24" fill="none" stroke="#2f6f93" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"></polyline></svg></div></div></div>
      <p className="zielgruppen-text">Studierende & Auszubildende – gezielte Vorbereitung auf Studium und Ausbildung.</p></div>
      <div data-reveal-delay="240" data-reveal="up" className="zielgruppen-punkt">
      <div className="zielgruppen-icon">
      <div className="w-embed">
      <div style={{ width: "18px", height: "18px" }}><svg viewBox="0 0 24 24" fill="none" stroke="#2f6f93" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"></polyline></svg></div></div></div>
      <p className="zielgruppen-text">Familien & Eltern – Alltagsdeutsch für Kita, Schule und Behördengänge.</p></div></div></div></div></div></section>
      <section className="deutsch-cta-band">
      <div className="w-layout-blockcontainer deutsch-container w-container">
      <h2 data-reveal="fade" className="deutsch-cta-titel">Bereit für deinen nächsten Schritt?</h2>
      <p className="deutsch-cta-text">Schreib uns — wir beraten dich zum passenden Kurs.</p>
      <a href="/kontakt" target="_blank" className="deutsch-knopf-primaer w-button">Kurs anfragen</a></div></section>
    </LocalizedContent>
  );
}

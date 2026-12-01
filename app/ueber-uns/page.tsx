import type { Metadata } from "next";

import { HeroScrollHint } from "@/components/HeroScrollHint";
import "@/styles/pages/ueber-uns.css";
import { pageMeta } from "@/lib/site";

const meta = pageMeta["/ueber-uns"];

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: meta.path },
};


export default function UeberUnsPage() {
  return (
    <>
      <section className="ueber-hero-bereich">
      <img src="/assets/6a8ef93ce9cac82268d0a532_Kiel_Rathaus_0336.jpg" loading="lazy" width={3000} height={420} alt="Beleuchtete Stadtansicht mit Turm am Wasser bei Nacht – Bildungsakademie Kiel in Kiel und Hamburg" srcSet="/assets/6a8ef93ce9cac82268d0a532_Kiel_Rathaus_0336-p-500.jpg 500w, /assets/6a8ef93ce9cac82268d0a532_Kiel_Rathaus_0336-p-800.jpg 800w, /assets/6a8ef93ce9cac82268d0a532_Kiel_Rathaus_0336-p-1080.jpg 1080w, /assets/6a8ef93ce9cac82268d0a532_Kiel_Rathaus_0336-p-1600.jpg 1600w, /assets/6a8ef93ce9cac82268d0a532_Kiel_Rathaus_0336-p-2000.jpg 2000w, /assets/6a8ef93ce9cac82268d0a532_Kiel_Rathaus_0336.jpg 2551w" sizes="100vw" className="ueber-hero-bild" />
      <div className="ueber-hero-schleier"></div>
      <div className="w-layout-blockcontainer g-container-ueberuns ueber-hero-inhalt w-container">
      <div className="ueber-hero-textspalte">
      <p className="ueber-hero-marke">Über uns</p>
      <h1 className="ueber-hero-titel-haupttitel">Bildungsakademie Kiel: Menschen, die zuhören – und weiterhelfen</h1>
      <p className="ueber-hero-text">Wir begleiten Menschen in Kiel und Hamburg auf ihrem Weg zu Sprache, Weiterbildung und Arbeit – persönlich, mehrsprachig und AZAV-zertifiziert. Jede Beratung beginnt bei uns mit Zuhören, nicht mit einem Formular.</p>
      <div className="ueber-hero-merkmale">
      <a href="/kontakt" className="ueber-hero-merkmal">Individuelle Begleitung statt Formular</a>
      <a href="/deutschkurse" className="ueber-hero-merkmal">Beratung in deiner Sprache</a>
      <a href="/kontakt" className="ueber-hero-merkmal">Drei Standorte in Kiel & Hamburg</a></div>
      <div className="ueber-hero-knopfreihe">
      <a href="/kontakt" className="ueber-hero-knopf-haupt-knopf-primaer">Kostenlos beraten lassen</a>
      <a href="/standorte" className="ueber-hero-knopf-zweit-knopf-sekundaer">Unsere Standorte</a></div></div></div>
      <HeroScrollHint
        targetId="unser-leitbild"
        label="Mehr über uns"
        className="ueber-hero-scrollhinweis"
        labelClassName="ueber-hero-scroll-label"
        chevronClassName="ueber-hero-pfeil"
        ariaLabel="Mehr über uns: zu Unser Leitbild scrollen"
      /></section>
      <section id="unser-leitbild" className="ueber-abschnitt-hell">
      <div className="w-layout-blockcontainer ueber-container w-container">
      <div className="grid-2col">
      <img className="image-4" src="/assets/6a9feb70d24f60e68d780fa9_Gemini_Generated_Image_u6ur6ou6ur6ou6ur.jpg" alt="Ein Bild eines Sprachkursen, wo viele Personen gemeinsam lernen " data-reveal="left" sizes="(max-width: 767px) 100vw, (max-width: 991px) 728px, 940px" loading="lazy" srcSet="/assets/6a9feb70d24f60e68d780fa9_Gemini_Generated_Image_u6ur6ou6ur6ou6ur-p-500.jpg 500w, /assets/6a9feb70d24f60e68d780fa9_Gemini_Generated_Image_u6ur6ou6ur6ou6ur-p-800.jpg 800w, /assets/6a9feb70d24f60e68d780fa9_Gemini_Generated_Image_u6ur6ou6ur6ou6ur-p-1080.jpg 1080w, /assets/6a9feb70d24f60e68d780fa9_Gemini_Generated_Image_u6ur6ou6ur6ou6ur.jpg 1376w" />
      <div data-reveal-delay="150" data-reveal="right">
      <div className="ueber-plakette">
      <div className="ueber-plakette-symbol">
      <div className="code-embed-2 w-embed"><svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="#5BB8E8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 21V4"></path>
      <path d="M5 4h13l-3 4 3 4H5"></path></svg></div></div>
      <p className="ueber-plakette-text">Unsere Haltung</p></div>
      <h2 className="h2-leitbild">Unser Leitbild</h2>
      <p className="text-leitbild">Unsere Vision und Mission<br />Die Bildungsakademie Kiel verfolgt die Vision, arbeitsuchenden Menschen – unabhängig von Herkunft, Alter, Bildungsstand oder Sprachkenntnissen – eine echte Chance auf nachhaltige Integration in den ersten Arbeitsmarkt oder in die schulische Bildung zu ermöglichen. Unsere Mission ist es, mit modernen Bildungsangeboten, individueller Betreuung und praxisorientierter Qualifizierung Menschen zu befähigen, ihr berufliches und gesellschaftliches Leben eigenständig und erfolgreich zu gestalten.<br />Wir glauben daran, dass jeder Mensch Stärken und Potenziale besitzt, die erkannt, gefördert und entfaltet werden können. Wir geben den Raum, um ihre Kompetenzen zu erweitern – unabhängig von äußeren und sozialen Umständen.</p>
      <div className="tab-row">
      <p data-tab="mission" role="button" tabIndex={0} className="tab-pill">Unsere Mission</p>
      <p data-tab="vision" role="button" tabIndex={0} className="tab-pill">Unsere Vision</p>
      <p data-tab="ziel" role="button" tabIndex={0} className="tab-pill">Unser Anspruch</p></div>
      <p data-panel="mission" className="tab-panel is-active">Wir schaffen echten Zugang zu Sprache und Bildung — persönlich, praxisnah und auf Augenhöhe. Jede Beratung beginnt bei uns mit Zuhören, nicht mit einem Formular.</p>
      <p data-panel="vision" className="tab-panel">Wir wünschen uns eine Zukunft, in der Herkunft oder Sprache nie über die berufliche Chance eines Menschen entscheiden. Bildung soll ein Weg sein, den wirklich jede und jeder gehen kann.</p>
      <p data-panel="ziel" className="tab-panel">Unser Anspruch: Jede Teilnehmerin und jeder Teilnehmer verlässt uns mit einer klaren nächsten Perspektive — ob Kursabschluss, Weiterbildung oder der nächste Schritt Richtung Arbeit.</p></div></div></div></section>
      <section className="ueber-abschnitt">
      <div className="w-layout-blockcontainer ueber-container w-container">
      <h2 data-reveal="fade" className="ueber-abschnittstitel-mittig">Wofür wir stehen</h2>
      <div className="grid---massnahmen">
      <div data-reveal="up" className="ueber-vorteil-karte">
      <div className="ueber-karten-symbol">
      <div className="w-embed"><svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#5BB8E8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg></div></div>
      <h3 className="ueber-kartentitel">Menschen im Mittelpunkt</h3>
      <p className="text--beruns">Unsere Angebote orientieren sich an deinen individuellen Bedürfnissen — nicht an einem starren Lehrplan.</p></div>
      <div data-reveal-delay="100" data-reveal="up" className="ueber-vorteil-karte">
      <div className="ueber-karten-symbol">
      <div className="w-embed"><svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#5BB8E8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle>
      <path d="M2 12h20"></path>
      <path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z"></path></svg></div></div>
      <h3 className="ueber-kartentitel">Mehrsprachige Unterstützung</h3>
      <p className="text--beruns">Kommunikation soll keine Barriere sein. Deshalb sprechen wir mit dir in der Sprache, in der du dich sicher fühlst.</p></div>
      <div data-reveal-delay="200" data-reveal="up" className="ueber-vorteil-karte">
      <div className="ueber-karten-symbol">
      <div className="w-embed"><svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#5BB8E8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle>
      <path d="m17 11 2 2 4-4"></path></svg></div></div>
      <h3 className="ueber-kartentitel">Persönliche Betreuung</h3>
      <p className="text--beruns">Wir nehmen uns Zeit für deine individuellen Fragen und Ziele — an drei Standorten in Kiel und Hamburg.</p></div></div></div></section>
      <section className="section--beruns-team">
      <div className="w-layout-blockcontainer ueber-container w-container">
      <div className="grid-2col">
      <div data-reveal="left" id="w-node-_64b25433-b206-1b96-3afc-eef3357a1886-191ffed2" className="placeholder-label">
      <img src="/assets/6a8edf1f7a4ed0881859f38a_pexels-ivan-s-5676663.jpeg" loading="lazy" sizes="100vw" srcSet="/assets/6a8edf1f7a4ed0881859f38a_pexels-ivan-s-5676663-p-500.jpeg 500w, /assets/6a8edf1f7a4ed0881859f38a_pexels-ivan-s-5676663-p-800.jpeg 800w, /assets/6a8edf1f7a4ed0881859f38a_pexels-ivan-s-5676663-p-1080.jpeg 1080w, /assets/6a8edf1f7a4ed0881859f38a_pexels-ivan-s-5676663.jpeg 1200w" alt="Zwei junge Männer sitzen am Holztisch und studieren gemeinsam mit Büchern und Markern." className="image-5" /></div>
      <div data-reveal-delay="150" data-reveal="right">
      <h2 className="ueber-abschnittstitel">Unser Team</h2>
      <p className="ueber-text">Hinter der Bildungsakademie Kiel steht ein Team, das mit Erfahrung, Empathie und Sprachkompetenz für dich da ist. [PLATZHALTER: ausführliche Teamvorstellung folgt, sobald Fotos und Kurzprofile vorliegen.]</p></div></div></div></section>
      <section className="ueber-cta-band">
      <div className="w-layout-blockcontainer ueber-container w-container">
      <h2 data-reveal="fade" className="ueber-cta-titel">Du möchtest uns kennenlernen?</h2>
      <p className="ueber-cta-text">Ob Frage zu einem Kurs oder persönliches Gespräch — wir sind für dich da.</p>
      <a href="/kontakt" target="_blank" className="ueber-knopf-primaer w-button">Kontakt aufnehmen</a></div></section>
    </>
  );
}

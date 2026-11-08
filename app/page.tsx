import type { Metadata } from "next";

import "@/styles/pages/home.css";
import { pageMeta } from "@/lib/site";

const meta = pageMeta["/"];

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: meta.path },
};


export default function HomePage() {
  return (
    <>
      <section className="hero-section start-hero-voll">
      <img src="/assets/6a9fe2b4d4129dbbc51877e6_Gemini_Generated_Image_mxgdcnmxgdcnmxgd.jpg" loading="lazy" sizes="100vw" srcSet="/assets/6a9fe2b4d4129dbbc51877e6_Gemini_Generated_Image_mxgdcnmxgdcnmxgd-p-500.jpg 500w, /assets/6a9fe2b4d4129dbbc51877e6_Gemini_Generated_Image_mxgdcnmxgdcnmxgd-p-800.jpg 800w, /assets/6a9fe2b4d4129dbbc51877e6_Gemini_Generated_Image_mxgdcnmxgdcnmxgd-p-1080.jpg 1080w, /assets/6a9fe2b4d4129dbbc51877e6_Gemini_Generated_Image_mxgdcnmxgdcnmxgd.jpg 1259w" alt="Stadtansicht von Kiel mit Rathausturm am Wasser – Bildungsakademie Kiel mit Deutschkursen und Weiterbildungen in Kiel und Hamburg" className="start-hero-bg" />
      <div className="start-hero-overlay"></div>
      <div className="hero-fx-blob-b"></div>
      <div className="hero-fx-blob-a"></div>
      <div className="hero-fx-grid"></div>
      <div className="hero-decor-ring"></div>
      <div className="w-layout-blockcontainer start-container w-container">
      <div className="hero-grid">
      <div className="hero-text-col">
      <div className="hero-fx-arc w-embed"><svg width={70} height={70} viewBox="0 0 70 70" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 46C4 22.8 22.8 4 46 4" stroke="rgb(91,184,232)" strokeWidth="6" strokeLinecap="round"></path></svg></div>
      <div className="hero-badge">
      <div className="hero-badge-icon w-embed"><svg width={16} height={16} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 0.5C8 5 8 5 15.5 8C8 8 8 8 8 15.5C8 8 8 8 0.5 8C8 8 8 5 8 0.5Z" fill="rgb(91,184,232)"></path></svg></div>
      <h3 className="start-hero-text-hero-badge-label">Bildungsakademie Kiel</h3></div>
      <h1 className="start-haupttitel">Deutsch lernen, weiterbilden, Arbeit finden – in Kiel und Hamburg</h1>
      <p className="text-startseite-hero">Ob neue Arbeit, neue Kompetenzen oder besseres Deutsch – wir begleiten dich persönlich, von der ersten Beratung bis zum Abschluss. AZAV-zertifiziert, Angebote kostenfrei über Bildungsgutschein oder Jobcenter.</p>
      <div className="start-hero-chip-row">
      <p className="start-hero-chip">Über 600 Weiterbildungen</p>
      <p className="start-hero-chip">Deutschkurse </p>
      <p className="start-hero-chip">AZAV-zertifiziert</p>
      <p className="start-hero-chip">Kiel & Hamburg</p></div>
      <div data-hero-actions="true" className="hero-ma-nahmen">
      <a href="/massnahmen" target="_blank" className="start-knopf-primaer w-button">Unsere Kurse entdecken</a>
      <a href="/kontakt" target="_blank" className="start-knopf-sekundaer w-button">Jetzt beraten lassen</a></div>
      <div className="hero-fx-chevrons w-embed"><svg width={84} height={45} viewBox="0 0 84 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 4L30 32L4 60" stroke="rgb(13,42,74)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"></path>
      <path d="M27 4L53 32L27 60" stroke="rgb(91,184,232)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" opacity="0.7"></path>
      <path d="M50 4L76 32L50 60" stroke="rgb(91,184,232)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" opacity="0.4"></path></svg></div></div></div></div>
      <div className="start-hero-scroll">
      <p className="start-hero-scroll-label">Mehr entdecken</p>
      <p className="start-hero-chevron">⌄</p></div></section>
      <section id="Flaggen-mit-Flyer" className="start-abschnitt">
      <div id="Flaggen" className="w-layout-blockcontainer container_startseite1 w-container">
      <div data-reveal="fade" className="section-header">
      <h2 className="start-abschnittstitel">Viele Sprachen. Eine gemeinsame Zukunft.</h2>
      <p className="text-flagge">Ob neue Arbeit, mehr Kompetenzen oder besseres Deutsch – bei der Bildungsakademie Kiel bist du richtig. Wir beraten dich persönlich, begleiten dich Schritt für Schritt und finden gemeinsam die Weiterbildung, den Kurs oder die Maßnahme, die zu dir passt.</p></div>
      <div className="grid-4coll_2">
      <a href="/assets/6aa32bf54ac2198a16112b38_bildungsakademie-kiel-infoflyer-deutsch.pdf" target="_blank" className="start-karte-sprachkarte w-inline-block">
      <img src="/assets/6aa326e1917c8ba260361240_bildungsakademie-kiel-flagge-deutschland-rund.svg" loading="lazy" width={50} height={50} alt="Flagge von Deutschland, rundes Icon" />
      <p className="lang-card-native">Deutsch</p></a>
      <a href="/assets/6aa32cc14d1ee4172893ccaf_bildungsakademie-kiel-infoflyer-englisch.pdf" target="_blank" className="start-karte-sprachkarte w-inline-block">
      <img src="/assets/6a90aa29d67a3dc510540819_englisch-uk.png" loading="lazy" width={50} height={50} alt="Englischen Info-Flyer der Bildungsakademie Kiel herunterladen – Flagge Großbritannien" srcSet="/assets/6a90aa29d67a3dc510540819_englisch-uk-p-500.png 500w, /assets/6a90aa29d67a3dc510540819_englisch-uk.png 512w" sizes="50px" />
      <p className="lang-card-native">Englisch</p></a>
      <a href="/assets/6aa32d1c4ac2198a1611916b_bildungsakademie-kiel-infoflyer-ukrainisch.pdf" target="_blank" className="start-karte-sprachkarte w-inline-block">
      <img src="/assets/6aa326e1386684f5dcca9300_bildungsakademie-kiel-flagge-ukraine-rund.svg" loading="lazy" width={50} height={50} alt="Flagge der Ukraine, rundes Icon" />
      <p className="lang-card-native">Ukrainisch</p></a>
      <a href="/assets/6aa32bde98279c97f1f519f1_bildungsakademie-kiel-infoflyer-arabisch.pdf" target="_blank" className="start-karte-sprachkarte w-inline-block">
      <img src="/assets/6aa326e172bc93cd4ece770e_bildungsakademie-kiel-flagge-aegypten-rund.svg" loading="lazy" width={50} height={50} alt="	Flagge von Ägypten, rundes Icon" />
      <p className="lang-card-native">Arabisch</p></a>
      <a href="/assets/6aa32c523508e4436c0a4434_bildungsakademie-kiel-infoflyer-farsi.pdf" target="_blank" className="start-karte-sprachkarte w-inline-block">
      <img src="/assets/6aa326e1d6babe334ab53b86_bildungsakademie-kiel-flagge-afghanistan-rund.svg" loading="lazy" width={50} height={50} alt="	Flagge von Afghanistan, rundes Icon" />
      <p className="lang-card-native">Farsi/Dari</p></a>
      <a href="/assets/6aa32c6751e8aa4b9aca7c12_bildungsakademie-kiel-infoflyer-russisch.pdf" target="_blank" className="start-karte-sprachkarte w-inline-block">
      <img src="/assets/6aa326e1b1f9e4df6664d085_bildungsakademie-kiel-flagge-russland-rund.svg" loading="lazy" width={50} height={50} alt="Flagge von Russland, rundes Icon" />
      <p className="lang-card-native">Russisch</p></a>
      <a href="/assets/6aa32de4734d3343bed61edf_bildungsakademie-kiel-infoflyer-tuerkisch.pdf" target="_blank" className="start-karte-sprachkarte w-inline-block">
      <img src="/assets/6aa326e1715372a3eed20662_bildungsakademie-kiel-flagge-tuerkei-rund.svg" loading="lazy" width={50} height={50} alt="	Flagge der Türkei, rundes Icon" />
      <p className="lang-card-native">Türkisch</p></a>
      <a href="/assets/6aa32c7ff80069ff53bb07ca_bildungsakademie-kiel-infoflyer-kurdisch.pdf" target="_blank" className="start-karte-sprachkarte w-inline-block">
      <img src="/assets/6aa32892c92f8ead947270ce_gemini-svg.svg" loading="lazy" width={50} height={50} alt="Flagge Kurdistans, rundes Icon" />
      <p className="lang-card-native">Kurdisch</p></a>
      <a href="/assets/6aa32cab9c122ff8b65a0096_bildungsakademie-kiel-infoflyer-franzoesisch.pdf" target="_blank" className="start-karte-sprachkarte w-inline-block">
      <img src="/assets/6aa329c7a5da4b1c9b14c1b6_gemini-svg-3.svg" loading="lazy" width={50} height={50} alt="Französischen Info-Flyer der Bildungsakademie Kiel herunterladen – Flagge Frankreich" />
      <p className="lang-card-native">Französisch</p></a>
      <a href="/assets/6aa32c90f84c2fa61ff810f2_bildungsakademie-kiel-infoflyer-armenisch..pdf" target="_blank" className="start-karte-sprachkarte w-inline-block">
      <img src="/assets/6aa328ec2f0bb69c1fdd8bd0_gemini-svg-2.svg" loading="lazy" width={50} height={50} alt="Flagge Armenien Icon Rot, Blau und Gelb" />
      <p className="lang-card-native">Armenisch</p></a></div></div></section>
      <section className="start-abschnitt-hell">
      <div className="w-layout-blockcontainer startseite-unterst-tz w-container">
      <h2 data-reveal="fade" className="start-abschnittstitel">Wie wir dich unterstützen</h2>
      <div className="grid_startseite1">
      <div data-reveal="up" className="start-karte">
      <p className="start-karten-symbol">DE</p>
      <h3 className="start-kartentitel">Deutsch lernen</h3>
      <p className="start-text-klein">Sprachkurse für jedes Niveau — vom ersten Wort bis zur Prüfungsvorbereitung.<br />‍</p>
      <a href="/deutschkurse" target="_blank" className="start-knopf-schlicht">Deutschkurse entdecken →</a></div>
      <div data-reveal-delay="90" data-reveal="up" className="start-karte">
      <p className="start-karten-symbol">✓</p>
      <h3 className="start-kartentitel">Maßnahmen</h3>
      <p className="start-text-klein">AZAV-zertifizierte Aktivierungs- und Vermittlungsmaßnahmen — kostenfrei mit AVGS<br />‍</p>
      <a href="/massnahmen" target="_blank" className="start-knopf-schlicht">Maßnahmen entdecken →</a></div>
      <div data-reveal-delay="180" data-reveal="up" className="start-karte">
      <p className="start-karten-symbol">↗</p>
      <h3 className="start-kartentitel">Weiterbildung</h3>
      <p className="start-text-klein">Neue Kompetenzen für deine persönliche und berufliche Entwicklung.<br />‍<br />‍</p>
      <a href="#" className="start-knopf-schlicht">Weiterbildungen entdecken →</a></div>
      <div data-reveal-delay="270" data-reveal="up" className="start-karte">
      <p className="start-karten-symbol">❤</p>
      <h3 className="start-kartentitel">Beratung</h3>
      <p className="start-text-klein">Individuelle Beratung — wir finden gemeinsam den passenden Weg für dich.<br /><br />‍</p>
      <a href="/kontakt" target="_blank" className="start-knopf-schlicht">Beratung anfragen →</a></div></div></div></section>
      <section className="start-abschnitt-hell">
      <div className="w-layout-blockcontainer container_warum w-container">
      <h2 data-reveal="fade" className="start-abschnittstitel-mittig">Warum Bildungsakademie Kiel?</h2>
      <div className="grid_startseite2">
      <div data-reveal="up" className="start-vorteil-karte">
      <p className="start-karten-symbol">★</p>
      <h3 className="start-kartentitel">Persönliche Betreuung</h3>
      <p className="start-text-klein">Individuelle Begleitung von der <br />ersten Beratung bis zum<br /> nächsten Schritt. </p></div>
      <div data-reveal-delay="90" data-reveal="up" className="start-vorteil-karte">
      <p className="start-karten-symbol">❖</p>
      <h3 className="start-kartentitel">Mehrsprachige Unterstützung</h3>
      <p className="start-text-klein">Beratung in mehreren Sprachen <br />für mehr Verständnis und Sicherheit </p></div>
      <div data-reveal-delay="180" data-reveal="up" className="start-vorteil-karte">
      <p className="start-karten-symbol">✦</p>
      <h3 className="start-kartentitel">Moderne Lernmethoden</h3>
      <p className="start-text-klein">Praxisnah, flexibel und auf den <br />Arbeitsmarkt ausgerichtet</p></div>
      <div data-reveal-delay="270" data-reveal="up" className="start-vorteil-karte">
      <p className="start-karten-symbol">⌂</p>
      <h3 className="start-kartentitel">Arbeitsgeber-Kontakte</h3>
      <p className="start-text-klein">Direkte Kontakte zu Unternehmen <br />und reale berufliche Chancen</p></div>
      <div data-reveal-delay="360" data-reveal="up" className="start-vorteil-karte">
      <p className="start-karten-symbol">●</p>
      <h3 className="start-kartentitel">Menschen im Mittelpunkt</h3>
      <p className="start-text-klein">Wir orientieren uns an deinen <br />Zielen, Stärken und Möglichkeiten</p></div>
      <div data-reveal-delay="450" data-reveal="up" className="start-vorteil-karte">
      <p className="start-karten-symbol">♾</p>
      <h3 className="start-kartentitel">Flexibilität </h3>
      <p className="start-text-klein">Coaching, Weiterbilung und <br />Beratung passend zu deinem Bedarf</p></div></div></div></section>
      <section className="start-abschnitt">
      <div className="w-layout-blockcontainer start-container w-container">
      <div data-reveal="fade" className="form_startseite1">
      <h2 className="start-abschnittstitel">Du möchtest mehr erfahren?</h2>
      <div className="w-form">
      <form id="wf-form-Kontaktformular-Startseite-Bildungsakademie-kiel.de" name="wf-form-Kontaktformular-Startseite-Bildungsakademie-kiel.de" data-name="Kontaktformular Startseite Bildungsakademie-kiel de" method="get" className="form"><label htmlFor="Name" className="start-formular-beschriftung">Name</label><input className="start-formular-feld w-input" maxLength={256} name="name" data-name="Name" placeholder="" type="text" id="Name" /><label htmlFor="Email" className="start-formular-beschriftung">E-Mail-Adresse</label><input className="start-formular-feld w-input" maxLength={256} name="email" data-name="Email" placeholder="" type="email" id="Email" required={true} /><label htmlFor="Telefonnummer" className="start-formular-beschriftung">Telefonnummer</label><input className="start-formular-feld w-input" maxLength={256} name="Telefonnummer" data-name="Telefonnummer" placeholder="" type="tel" id="Telefonnummer" required={true} /><label htmlFor="Thema" className="start-formular-beschriftung">Ich interessiere mich für</label><select id="Thema" name="field" data-name="Field" className="start-formular-feld w-select"><option value="">Thema</option><option value="First">Weiterbildung</option><option value="Second">Kurse</option><option value="Third">Sprache</option></select><input type="submit" data-wait="Bitte warten..." className="btn-primary-kontakt w-button" value="Anfrage senden" /></form>
      <div className="success-message w-form-done">
      <p className="start-text">Vielen Dank für deine Anfrage! Wir haben deine Nachricht erhalten und melden uns so schnell wie möglich bei dir.</p></div>
      <div className="error-message w-form-fail">
      <p className="start-text-klein">Bitte überprüfe deine Eingaben und versuche es erneut.</p></div></div>
      <a href="mailto:info@bildungsakademie-kiel.de" className="start-text-klein">Oder schreibe uns direkt: info@bildungsakademie-kiel.de</a></div></div></section>
      <section className="start-abschnitt-hell">
      <div className="w-layout-blockcontainer container-startseite-menschen w-container">
      <div className="hero-grid">
      <div data-reveal="left" className="hero-image-wrap">
      <div className="hero-image-wrap">
      <img src="/assets/6aa01be28f7fb6fb74ff07e0_Gemini_Generated_Image_dd77n8dd77n8dd77.jpg" loading="lazy" sizes="100vw" srcSet="/assets/6aa01be28f7fb6fb74ff07e0_Gemini_Generated_Image_dd77n8dd77n8dd77-p-500.jpg 500w, /assets/6aa01be28f7fb6fb74ff07e0_Gemini_Generated_Image_dd77n8dd77n8dd77-p-800.jpg 800w, /assets/6aa01be28f7fb6fb74ff07e0_Gemini_Generated_Image_dd77n8dd77n8dd77.jpg 880w" alt="Zwei Lernende der Bildungsakademie Kiel bereiten sich gemeinsam auf den Unterricht vor." className="hero-photo" />
      <div className="start-foto-plakette">
      <div className="start-foto-plakette-symbol">
      <div className="hover w-embed"><svg width={18} height={18} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 13L9.5 17.5L19 7" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"></path></svg></div></div>
      <div>
      <p className="start-plakette-titel">Bildungsakademie Kiel</p>
      <p className="start-plakette-untertitel">Sprache. Bildung. Perspektive.</p></div></div></div></div>
      <div data-reveal-delay="150" data-reveal="right" className="hero-text-col">
      <h2 className="h2-mehrueberuns">Menschen, die zuhören.<br /> Menschen, die weiterhelfen.</h2>
      <p className="text-mehrueberuns">Die Bildungsakademie Kiel unterstützt Menschen auf ihrem <br />Weg in Arbeit, Ausbildung und berufliche Weiterbildung. <br />Mit persönlicher Beratung, verständlichen Angeboten und <br />direktem Praxisbezug schaffen wir echte Perspektiven. </p>
      <a href="/ueber-uns" target="_blank" className="start-knopf-schlicht">Mehr über uns erfahren →</a></div></div></div></section>
      <section className="start-abschnitt">
      <div className="w-layout-blockcontainer start-container w-container">
      <div data-reveal="fade" className="section-header-center">
      <h2 className="start-abschnittstitel">Gemeinsam für bessere Bildungschancen.</h2>
      <p className="text_body_2">Alle Maßnahmen sind AZAV zertifiziert und mit AVGS/Bildungsgutschein förderfähig</p></div>
      <div data-reveal="up" className="partner-startseite">
      <div id="w-node-_48eb030e-29a8-92d8-0bd8-26e6e2d8aa4b-2c057fe4" className="ptr-card-2 start-partner-logo">
      <img src="/assets/6a8ef2d42416d147d6c7e4e1_Partner.BAK.Bildungsakademie-kiel.Jobcenter.svg" loading="lazy" alt="Ein Logo vom Jobcenter, welches ein Partner von Bildungsakademie Kiel ist" className="image-8" /></div>
      <div id="w-node-_48eb030e-29a8-92d8-0bd8-26e6e2d8aa4d-2c057fe4" className="ptr-card-2 start-partner-logo">
      <img src="/assets/6aa326fbca80b6c7ff369bac_bildungsakademie-kiel-partner-logo-bundesagentur-fuer-arbeit.svg" loading="lazy" alt="Einen Logo von der Bundesagentur für Arbeit, welches ein Partner von der Bildungsakademie Kiel ist" className="image-6" /></div></div></div></section>
      <section className="start-abschnitt">
      <div className="w-layout-blockcontainer g-container_startseite1 w-container">
      <h2 data-reveal="fade" className="start-abschnittstitel-mittig">Häufige Fragen</h2>
      <div className="faq-list">
      <div data-reveal="up" className="card-base-start1 faq-item">
      <h3 className="start-kartentitel-faq-frage">Welche Sprachkurse und Weiterbildung bietet die Bildungsakademie Kiel an?</h3>
      <p className="start-text-klein-faq-antwort">Wir bieten Deutschkurse sowie über 600 Weiterbildungen in unserer Kursdatenbank an – von Sprachkursen bis zu berufsbezogenen Qualifizierungen. Die passende Weiterbildung findest du in unserer Kursdatenbank oder nach persönlicher Beratung.</p></div>
      <div data-reveal-delay="80" data-reveal="up" className="start-karte-faq-karte">
      <h3 className="start-kartentitel-faq-frage">Wo finden die Kurse statt?</h3>
      <p className="start-text-klein-faq-antwort">An unseren drei Standorten in Kiel (Dahlmannstraße und Segeberger Landstraße) und Hamburg (Steindamm). Die genauen Adressen findest du auf unserer Standorte-Seite.</p></div>
      <div data-reveal-delay="160" data-reveal="up" className="start-karte-faq-karte">
      <h3 className="start-kartentitel-faq-frage">Sind die Kurse AZAV-zertifiziert und förderfähig?</h3>
      <p className="start-text-klein-faq-antwort">Ja, wir sind AZAV-zertifiziert. Viele unserer Weiterbildungen können über den Bildungsgutschein gefördert werden. Die genauen Fördermöglichkeiten klären wir gerne in einem persönlichen Beratungsgespräch.</p></div>
      <div data-reveal-delay="240" data-reveal="up" className="start-karte-faq-karte">
      <h3 className="start-kartentitel-faq-frage">Kann ich mich vorab beraten lassen?</h3>
      <p className="start-text-klein-faq-antwort">Ja, gerne – kontaktiere uns über unser Kontaktformular oder per E-Mail an info@bildungsakademie-kiel.de. Wir beraten dich individuell zu passenden Kursen und Fördermöglichkeiten.</p></div>
      <div data-reveal-delay="320" data-reveal="up" className="start-karte-faq-karte">
      <h3 className="start-kartentitel-faq-frage">Welche Sprachen werden unterstützt?</h3>
      <p className="start-text-klein-faq-antwort">Unter anderem Deutsch, Englisch, Ukrainisch, Arabisch, Persisch, Russisch, Türkisch, Kurdisch, Französisch und Armenisch. </p></div>
      <div data-reveal-delay="400" data-reveal="up" className="start-karte-faq-karte">
      <h3 className="start-kartentitel-faq-frage">Wie melde ich mich für einen Kurs an?</h3>
      <p className="start-text-klein-faq-antwort">Du meldest dich ganz einfach bei der Bildungsakademie Kiel – telefonisch, per E-Mail an info@bildungsakademie-kiel.de oder über unser Kontaktformular. In einem persönlichen Beratungsgespräch nehmen wir deine Daten auf, besprechen gemeinsam deine Wünsche und Möglichkeiten und planen mit dir den weiteren Ablauf bis zum Kursstart – individuell abgestimmt auf deine Situation.</p></div></div></div></section>
      <section className="start-abschnitt-hell">
      <div className="w-layout-blockcontainer start-container w-container">
      <h2 data-reveal="fade" className="start-abschnittstitel">Bildung in deiner Nähe.</h2>
      <h3 className="text-startseite-end">Unsere Standorte</h3>
      <div className="start-raster">
      <div data-reveal="up" className="start-karte">
      <img src="/assets/6abf637d9e0c3304aaf8d2c6_kiel-zentrum-haupteingang-bak.jpeg" loading="lazy" sizes="100vw" srcSet="/assets/6abf637d9e0c3304aaf8d2c6_kiel-zentrum-haupteingang-bak-p-500.jpeg 500w, /assets/6abf637d9e0c3304aaf8d2c6_kiel-zentrum-haupteingang-bak-p-800.jpeg 800w, /assets/6abf637d9e0c3304aaf8d2c6_kiel-zentrum-haupteingang-bak-p-1080.jpeg 1080w, /assets/6abf637d9e0c3304aaf8d2c6_kiel-zentrum-haupteingang-bak.jpeg 1448w" alt="Eingang von Bildungsakademie Kiel Standort Kiel-Zentrum" className="start-bild-3" />
      <h3 className="start-kartentitel"><br />Kiel – Zentrum</h3>
      <p className="start-text-klein">Dahlmannstraße 5, 24103 Kiel</p>
      <div className="start-knopfreihe">
      <a href="https://www.google.com/maps/search/?api=1&query=Dahlmannstra%C3%9Fe+5%2C+24103+Kiel" className="start-knopf-schlicht">Route planen →</a></div></div>
      <div data-reveal-delay="100" data-reveal="up" className="start-karte-2">
      <img src="/assets/6abf6355aa1690534034d487_Bildungsakademie-kiel-wellsee-haupteingang.jpeg" loading="lazy" sizes="100vw" srcSet="/assets/6abf6355aa1690534034d487_Bildungsakademie-kiel-wellsee-haupteingang-p-500.jpeg 500w, /assets/6abf6355aa1690534034d487_Bildungsakademie-kiel-wellsee-haupteingang-p-800.jpeg 800w, /assets/6abf6355aa1690534034d487_Bildungsakademie-kiel-wellsee-haupteingang-p-1080.jpeg 1080w, /assets/6abf6355aa1690534034d487_Bildungsakademie-kiel-wellsee-haupteingang.jpeg 1448w" alt="Unser Haupteingang im Standort Kiel-Wellsee\n" className="start-bild" />
      <h3 className="start-kartentitel"><br />Kiel – Wellsee</h3>
      <p className="start-text-klein">Segeberger Landstraße 1A, 24145 Kiel</p>
      <div className="start-knopfreihe">
      <a href="https://www.google.com/maps/search/?api=1&query=Segeberger+Landstra%C3%9Fe+1A%2C+24145+Kiel" className="start-standort-link">Route planen →</a></div></div>
      <div data-reveal-delay="200" data-reveal="up" className="start-karte">
      <img src="/assets/6abf843ce8548dfa2aca94e0_Hamburg-Steindamm-Haupteingang-Bildungsakademie-kiel.jpeg" loading="lazy" sizes="100vw" srcSet="/assets/6abf843ce8548dfa2aca94e0_Hamburg-Steindamm-Haupteingang-Bildungsakademie-kiel-p-500.jpeg 500w, /assets/6abf843ce8548dfa2aca94e0_Hamburg-Steindamm-Haupteingang-Bildungsakademie-kiel-p-800.jpeg 800w, /assets/6abf843ce8548dfa2aca94e0_Hamburg-Steindamm-Haupteingang-Bildungsakademie-kiel.jpeg 1024w" alt="Eingang von Standort Bildungsakademie Kiel in Hamburg Steindamm" className="start-bild-2" />
      <h3 className="start-kartentitel"><br />Hamburg – Steindamm</h3>
      <p className="start-text-klein">Steindamm 91, 20099 Hamburg</p>
      <div className="start-knopfreihe">
      <a href="https://www.google.com/maps/search/?api=1&query=Steindamm+91%2C+20099+Hamburg" className="start-knopf-schlicht">Route planen →</a></div></div></div></div></section>
      <section className="start-cta-band">
      <div className="w-layout-blockcontainer start-container w-container">
      <h2 data-reveal="fade" className="start-cta-titel">Du Hast Fragen? Wir sind für dich da.</h2>
      <p className="start-cta-text">Ob Sprachkurs, Weiterbildung oder persönliche Beratung — unser Team hilft dir gerne weiter.</p>
      <a href="/kontakt" target="_blank" className="btn-primary_2 w-button">Kontakt aufnehmen</a></div></section>
    </>
  );
}

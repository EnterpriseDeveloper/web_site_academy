import { LocalizedContent } from "@/components/SiteTranslation";
import type { Metadata } from "next";

import "@/styles/pages/kiel-zentrum.css";
import { pageMeta } from "@/lib/site";

const meta = pageMeta["/kiel-zentrum"];

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: meta.path },
};


export default function KielZentrumPage() {
  return (
    <LocalizedContent>
      <section className="zentrum-hero">
      <img src="/assets/6abf637d9e0c3304aaf8d2c6_kiel-zentrum-haupteingang-bak.jpeg" loading="lazy" sizes="(max-width: 1448px) 100vw, 1448px" srcSet="/assets/6abf637d9e0c3304aaf8d2c6_kiel-zentrum-haupteingang-bak-p-500.jpeg 500w, /assets/6abf637d9e0c3304aaf8d2c6_kiel-zentrum-haupteingang-bak-p-800.jpeg 800w, /assets/6abf637d9e0c3304aaf8d2c6_kiel-zentrum-haupteingang-bak-p-1080.jpeg 1080w, /assets/6abf637d9e0c3304aaf8d2c6_kiel-zentrum-haupteingang-bak.jpeg 1448w" alt="Außenansicht der Bildungsakademie Kiel in der Dahlmannstraße 5 in Kiel-Zentrum" className="zentrum-hero-bild" />
      <div className="zentrum-hero-schleier"></div>
      <div className="w-layout-blockcontainer zentrum-hero-inhalt-container w-container">
      <p id="standorte-seite-Standorte" className="zentrum-marke">Standort Kiel-Zentrum</p>
      <h1 className="zentrum-hero-titel-haupttitel">Unser Standort Kiel-Zentrum – mitten in der Stadt</h1>
      <p className="zentrum-hero-text">Dahlmannstraße 5 im Stadtteil Damperhof: rund 500 Meter von der Kieler Innenstadt entfernt, die Bushaltestelle Hospitalstraße liegt etwa 100 Meter vor der Tür. Komm vorbei, ruf an oder schreib uns – wir nehmen uns Zeit für dich.</p>
      <div className="zentrum-merkmale">
      <p className="zentrum-merkmal">Stadtteil Damperhof</p>
      <p className="zentrum-merkmal">rund 1,6km zur Innenstadt</p>
      <p className="zentrum-merkmal">Bus Hospitalstraße: ca. 100 m</p></div>
      <div className="zentrum-knopfreihe">
      <a href="https://www.google.com/maps/search/?api=1&query=Dahlmannstra%C3%9Fe%205%2C%2024103%20Kiel" className="zentrum-knopf-haupt-knopf-primaer">Route planen</a>
      <a href="/kontakt" className="zentrum-knopf-zweit-knopf-sekundaer">Kontakt aufnehmen</a></div></div></section>
      <section className="zentrum-abschnitt-2">
      <div className="w-layout-blockcontainer zentrum-container-2 w-container">
      <h2 className="zentrum-abschnittstitel">Hier findest du uns</h2>
      <p className="zentrum-text">Unser Standort liegt in einer ruhigen Anliegerstraße im Herzen von Kiel – gut erreichbar mit Bus und Bahn und in wenigen Minuten zu Fuß von der Innenstadt.</p>
      <div className="zentrum-raster">
      <div className="zentrum-standort-karte">
      <img src="/assets/6abf96e19f113cc797723761_Buero-Standort-Kiel-Zentrum-BAK.jpeg" loading="lazy" width={280} sizes="(max-width: 479px) 100vw, 280px" alt="Empfangs- und Wartebereich der Bildungsakademie Kiel am Standort Kiel-Zentrum" srcSet="/assets/6abf96e19f113cc797723761_Buero-Standort-Kiel-Zentrum-BAK-p-500.jpeg 500w, /assets/6abf96e19f113cc797723761_Buero-Standort-Kiel-Zentrum-BAK-p-800.jpeg 800w, /assets/6abf96e19f113cc797723761_Buero-Standort-Kiel-Zentrum-BAK-p-1080.jpeg 1080w, /assets/6abf96e19f113cc797723761_Buero-Standort-Kiel-Zentrum-BAK.jpeg 1448w" className="zentrum-foto" />
      <div className="zentrum-standort-karte-inhalt">
      <p className="zentrum-standort-zusatz">Kiel-Zentrum</p>
      <h3 className="zentrum-kartentitel">Bildungsakademie Kiel – Kiel-Zentrum</h3>
      <div className="zentrum-standort-meta-zeile">
      <div className="zentrum-standort-symbol">
      <div className="w-embed"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: "100%", height: "100%" }}>
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"></path><circle cx="12" cy="9.5" r="2.5"></circle></svg></div></div>
      <p className="zentrum-standort-text">Dahlmannstraße 5, 24103 Kiel</p></div>
      <div className="zentrum-standort-meta-zeile">
      <div className="zentrum-standort-symbol">
      <div className="w-embed"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: "100%", height: "100%" }}><circle cx="12" cy="12" r="9"></circle>
      <path d="M12 7v5l3.5 2"></path></svg></div></div>
      <p className="zentrum-standort-text">Mo.–Fr. 9:00–18:00 Uhr, Sa./So. geschlossen</p></div>
      <div className="zentrum-standort-meta-zeile">
      <div className="zentrum-standort-symbol">
      <div className="w-embed"><svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="#5BB8E8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="3" width={16} height={13} rx="2"></rect>
      <path d="M4 9h16"></path>
      <path d="M7 16v2"></path>
      <path d="M17 16v2"></path><circle cx="8" cy="12.5" r="0.6" fill="#5BB8E8"></circle><circle cx="16" cy="12.5" r="0.6" fill="#5BB8E8"></circle></svg></div></div>
      <p className="zentrum-standort-text">Bushaltestelle Hospitalstraße – rund 100 m zu Fuß</p></div>
      <div className="zentrum-standort-meta-zeile">
      <div className="zentrum-standort-symbol">
      <div className="w-embed"><svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="#5BB8E8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="3" width={14} height={13} rx="3"></rect>
      <path d="M5 10h14"></path>
      <path d="M8 20l2-4"></path>
      <path d="M16 20l-2-4"></path><circle cx="9" cy="13" r="0.6" fill="#5BB8E8"></circle><circle cx="15" cy="13" r="0.6" fill="#5BB8E8"></circle></svg></div></div>
      <p className="zentrum-standort-text">Kiel Hauptbahnhof – rund 1,6 km entfernt</p></div>
      <div className="zentrum-standort-aktionen">
      <a href="https://www.google.com/maps/search/?api=1&query=Dahlmannstra%C3%9Fe%205%2C%2024103%20Kiel" className="zentrum-knopf-sekundaer-klein w-inline-block">Route planen</a></div></div></div></div></div></section>
      <section className="zentrum-abschnitt">
      <div className="w-layout-blockcontainer zentrum-container w-container">
      <h2 className="zentrum-abschnittstitel">Mitten in Kiel: der Stadtteil Damperhof</h2>
      <div className="zentrum-umgebung">
      <div className="zentrum-umgebung-karte">
      <p className="zentrum-umgebung-titel">Hiroshimapark</p>
      <p className="zentrum-umgebung-text">Grüne Parkanlage im Stadtteil – gut für eine Pause zwischen zwei Terminen.</p></div>
      <div className="zentrum-umgebung-karte">
      <p className="zentrum-umgebung-titel">Rathaus & Kleiner Kiel</p>
      <p className="zentrum-umgebung-text">Beide liegen direkt an der Stadtteilgrenze – das Herz der Kieler Innenstadt.</p></div>
      <div className="zentrum-umgebung-karte">
      <p className="zentrum-umgebung-titel">Muthesius Kunsthochschule</p>
      <p className="zentrum-umgebung-text">Die Kieler Kunsthochschule hat ihren Sitz im Stadtteil Damperhof.</p></div>
      <div className="zentrum-umgebung-karte">
      <p className="zentrum-umgebung-titel">Volkshochschule Kiel</p>
      <p className="zentrum-umgebung-text">Auch die Kieler Volkshochschule liegt im Viertel – Bildung hat hier Tradition.</p></div>
      <div className="zentrum-umgebung-karte">
      <p className="zentrum-umgebung-titel">Wunderino Arena</p>
      <p className="zentrum-umgebung-text">Kiels große Veranstaltungshalle befindet sich ebenfalls im Stadtteil.</p></div>
      <div className="zentrum-umgebung-karte">
      <p className="zentrum-umgebung-titel">Holtenauer Straße & Dreiecksplatz</p>
      <p className="zentrum-umgebung-text">Bilden die nördliche Stadtteilgrenze – mit Geschäften, Cafés und Gastronomie.</p></div></div></div></section>
      <section className="zentrum-cta-band">
      <div className="w-layout-blockcontainer zentrum-container w-container">
      <h2 data-reveal="fade" className="zentrum-cta-titel">Noch Fragen zum Standort Kiel-Zentrum?</h2>
      <p className="zentrum-cta-text">Ruf uns an oder schreib uns – wir sagen dir, welches Angebot in der Dahlmannstraße zu dir passt.</p>
      <a href="/kontakt" target="_blank" className="zentrum-knopf-primaer w-button">Kontakt aufnehmen</a></div></section>
    </LocalizedContent>
  );
}

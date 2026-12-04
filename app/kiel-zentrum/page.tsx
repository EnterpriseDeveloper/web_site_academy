import { LocationDetail, LocationFinder } from "@/components/LocationFinder";
import { LocalizedContent } from "@/components/SiteTranslation";
import type { Metadata } from "next";
import Image from "next/image";
import { KielZentrumGallery } from "@/components/KielZentrumGallery";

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
      <Image
        src="/assets/kiel-zentrum-eingang-4722-logo-v2.webp"
        alt="Außenansicht der Bildungsakademie Kiel in der Dahlmannstraße 5 in Kiel-Zentrum"
        width={2048}
        height={1536}
        sizes="100vw"
        loading="eager"
        fetchPriority="high"
        className="zentrum-hero-bild"
      />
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
      <LocationFinder
        label="Kiel-Zentrum · Dahlmannstraße 5"
        description={<p>Unser Lernzentrum liegt im Herzen von Kiel, nur wenige Gehminuten von der Innenstadt und dem Hiroshimapark entfernt.</p>}
        title={<h3>Bildungsakademie Kiel – Kiel-Zentrum</h3>}
        directions="https://www.google.com/maps/search/?api=1&query=Dahlmannstra%C3%9Fe%205%2C%2024103%20Kiel"
        media={<KielZentrumGallery />}
      >
        <LocationDetail kind="address"><dd>Dahlmannstraße 5, 24103 Kiel</dd></LocationDetail>
        <LocationDetail kind="hours"><dd>Mo.–Fr. 9:00–18:00 Uhr, Sa./So. geschlossen</dd></LocationDetail>
        <LocationDetail kind="bus"><dd>Bushaltestelle Hospitalstraße – rund 100 m zu Fuß</dd></LocationDetail>
        <LocationDetail kind="station"><dd>Kiel Hauptbahnhof – rund 1,6 km entfernt</dd></LocationDetail>
      </LocationFinder>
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

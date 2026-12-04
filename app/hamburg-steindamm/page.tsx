import { LocationDetail, LocationFinder, LocationPhoto } from "@/components/LocationFinder";
import { LocalizedContent } from "@/components/SiteTranslation";
import type { Metadata } from "next";

import "@/styles/pages/hamburg-steindamm.css";
import { pageMeta } from "@/lib/site";

const meta = pageMeta["/hamburg-steindamm"];

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: meta.path },
};


export default function HamburgSteindammPage() {
  return (
    <LocalizedContent>
      <section className="steindamm-hero">
      <img src="/assets/6abf843ce8548dfa2aca94e0_Hamburg-Steindamm-Haupteingang-Bildungsakademie-kiel.jpeg" loading="lazy" sizes="(max-width: 1024px) 100vw, 1024px" alt="Eingang der Bildungsakademie Kiel am Steindamm 91 in Hamburg St. Georg" srcSet="/assets/6abf843ce8548dfa2aca94e0_Hamburg-Steindamm-Haupteingang-Bildungsakademie-kiel-p-500.jpeg 500w, /assets/6abf843ce8548dfa2aca94e0_Hamburg-Steindamm-Haupteingang-Bildungsakademie-kiel-p-800.jpeg 800w, /assets/6abf843ce8548dfa2aca94e0_Hamburg-Steindamm-Haupteingang-Bildungsakademie-kiel.jpeg 1024w" className="steindamm-hero-bild" />
      <div className="steindamm-hero-schleier"></div>
      <div className="steindamm-hero-inhalt-container">
      <p className="steindamm-marke">Standort Hamburg-Steindamm</p>
      <h1 className="steindamm-hero-titel-haupttitel">Unser Standort Hamburg-Steindamm – im Herzen von St. Georg</h1>
      <p className="steindamm-hero-text">Steindamm 91 in Hamburg St. Georg – dem Stadtteil direkt hinter dem Hauptbahnhof. Im Chancen-Campus Hamburg beraten wir dich persönlich. Komm vorbei, ruf an oder schreib uns – wir nehmen uns Zeit für dich.</p>
      <div className="steindamm-merkmale"><span className="steindamm-merkmal">Stadtteil St. Georg</span><span className="steindamm-merkmal">Chancen-Campus Hamburg</span><span className="steindamm-merkmal">Mo.–Fr. 9:00–18:00 Uhr</span></div>
      <div className="steindamm-knopfreihe">
      <a href="https://www.google.com/maps/search/?api=1&query=Steindamm%2091%2C%2020099%20Hamburg" className="steindamm-knopf-haupt-knopf-primaer">Route planen</a>
      <a href="/kontakt" className="steindamm-knopf-zweit-knopf-sekundaer">Kontakt aufnehmen</a></div></div></section>
      <LocationFinder
        label="Hamburg-Steindamm · Steindamm 91"
        description={<p>Der Steindamm zählt zu den ältesten Straßen Hamburgs: 1539 wurde er als erste gepflasterte Straße vor den Stadtmauern angelegt. Heute ist er eine lebendige, rund 800 Meter lange Geschäftsstraße im bunten Stadtteil St. Georg – Hauptbahnhof und Zentraler Omnibusbahnhof liegen im selben Stadtteil.</p>}
        title={<h3>Bildungsakademie Kiel – Chancen-Campus Hamburg</h3>}
        directions="https://www.google.com/maps/search/?api=1&query=Steindamm%2091%2C%2020099%20Hamburg"
        phone={{ phoneDisplay: "040 41911001", phoneTel: "+494041911001" }}
        media={<LocationPhoto src="/assets/6abf843c5b2be521e7cc85e6_Bildungsakademie-kiel-Hamburg-Steindamm.jpeg" alt="Heller Beratungsraum mit großem Tisch im Chancen-Campus Hamburg, Bildungsakademie Kiel" />}
      >
        <LocationDetail kind="address"><dd>Steindamm 91, 20099 Hamburg</dd></LocationDetail>
        <LocationDetail kind="hours"><dd>Mo.–Fr. 9:00–18:00 Uhr, Sa./So. geschlossen</dd></LocationDetail>
        <LocationDetail kind="station"><dd>Hauptbahnhof und Zentraler Omnibusbahnhof im selben Stadtteil</dd></LocationDetail>
      </LocationFinder>
      <section className="steindamm-abschnitt">
      <div className="steindamm-container">
      <h2 className="steindamm-abschnittstitel">St. Georg – lebendig, bunt und zentral</h2>
      <p className="steindamm-text">Rund um den Steindamm findest du Kultur, Cafés, Wasser und beste Verbindungen – ein Stadtteil, in dem Lernen und Ankommen leichtfällt.</p>
      <div className="steindamm-umgebung">
      <div className="steindamm-umgebung-karte">
      <h3 className="steindamm-umgebung-titel">Die Außenalster</h3>
      <p className="steindamm-umgebung-text">St. Georg grenzt an die Außenalster – ideal für einen Spaziergang oder eine Pause am Wasser zwischen zwei Terminen.</p></div>
      <div className="steindamm-umgebung-karte">
      <h3 className="steindamm-umgebung-titel">Lange Reihe</h3>
      <p className="steindamm-umgebung-text">Die Lange Reihe ist mit rund 730 Metern die Flaniermeile des Viertels – mit Cafés, Restaurants und kleinen Läden.</p></div>
      <div className="steindamm-umgebung-karte">
      <h3 className="steindamm-umgebung-titel">Hansaplatz mit Hansa-Brunnen</h3>
      <p className="steindamm-umgebung-text">Der Hansaplatz ist der Mittelpunkt des Viertels. Der Hansa-Brunnen in der Platzmitte wurde 1878 errichtet.</p></div>
      <div className="steindamm-umgebung-karte">
      <h3 className="steindamm-umgebung-titel">Theater und Kultur</h3>
      <p className="steindamm-umgebung-text">Das Deutsche Schauspielhaus, das Ohnsorg Theater und das HANSA-Theater (seit 1894) prägen die Kulturszene rund um den Hauptbahnhof.</p></div>
      <div className="steindamm-umgebung-karte">
      <h3 className="steindamm-umgebung-titel">Savoy Filmtheater</h3>
      <p className="steindamm-umgebung-text">Das Savoy Filmtheater am Steindamm 54 ist seit 1957 ein fester Anlaufpunkt für Kinofans.</p></div>
      <div className="steindamm-umgebung-karte">
      <h3 className="steindamm-umgebung-titel">Hauptbahnhof und ZOB</h3>
      <p className="steindamm-umgebung-text">Rund 500.000 Reisende nutzen den Hamburger Hauptbahnhof täglich. Auch der Zentrale Omnibusbahnhof liegt in St. Georg.</p></div></div></div></section>
      <section className="steindamm-cta-band">
      <div className="w-layout-blockcontainer steindamm-container w-container">
      <h2 data-reveal="fade" className="steindamm-cta-titel">Noch Fragen zum Standort Hamburg-Steindamm?</h2>
      <p className="steindamm-cta-text">Schreib uns oder ruf an – wir beraten dich gern persönlich zu Weiterbildung, Maßnahmen und deinem Weg zu uns an den Steindamm.</p>
      <a href="/kontakt" className="steindamm-knopf-primaer w-button">Kontakt aufnehmen</a></div></section>
    </LocalizedContent>
  );
}

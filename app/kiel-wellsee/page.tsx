import { LocationDetail, LocationFinder, LocationPhoto } from "@/components/LocationFinder";
import { LocalizedContent } from "@/components/SiteTranslation";
import type { Metadata } from "next";

import "@/styles/pages/kiel-wellsee.css";
import { pageMeta } from "@/lib/site";

const meta = pageMeta["/kiel-wellsee"];

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: meta.path },
};


export default function KielWellseePage() {
  return (
    <LocalizedContent>
      <section className="wellsee-hero">
      <img src="/assets/6abf6355aa1690534034d487_Bildungsakademie-kiel-wellsee-haupteingang.jpeg" loading="lazy" sizes="(max-width: 1448px) 100vw, 1448px" alt="Haupteingang der Bildungsakademie Kiel am Standort Kiel-Wellsee, Segeberger Landstraße 1A" srcSet="/assets/6abf6355aa1690534034d487_Bildungsakademie-kiel-wellsee-haupteingang-p-500.jpeg 500w, /assets/6abf6355aa1690534034d487_Bildungsakademie-kiel-wellsee-haupteingang-p-800.jpeg 800w, /assets/6abf6355aa1690534034d487_Bildungsakademie-kiel-wellsee-haupteingang-p-1080.jpeg 1080w, /assets/6abf6355aa1690534034d487_Bildungsakademie-kiel-wellsee-haupteingang.jpeg 1448w" className="wellsee-hero-bild" />
      <div className="wellsee-hero-schleier"></div>
      <div className="wellsee-hero-inhalt-container">
      <p className="wellsee-marke">Standort Kiel-Wellsee</p>
      <h1 className="wellsee-hero-titel-haupttitel">Unser Standort Kiel-Wellsee – direkt an der Segeberger Landstraße</h1>
      <p className="wellsee-hero-text">Segeberger Landstraße 1A im Kieler Stadtteil Wellsee: Hier beraten wir dich persönlich zu Sprache, Weiterbildung und Arbeit. Komm vorbei, ruf an oder schreib uns – wir nehmen uns Zeit für dich.</p>
      <div className="wellsee-merkmale">
      <p className="wellsee-merkmal">Stadtteil Wellsee</p>
      <p className="wellsee-merkmal">Segeberger Landstraße 1A</p>
      <p className="wellsee-merkmal">Mo.–Fr. 9:00–18:00 Uhr</p></div>
      <div className="wellsee-knopfreihe">
      <a href="https://www.google.com/maps/search/?api=1&query=Segeberger%20Landstra%C3%9Fe%201A%2C%2024145%20Kiel" className="wellsee-knopf-haupt-knopf-primaer">Route planen</a>
      <a href="/kontakt" className="wellsee-knopf-zweit-knopf-sekundaer">Kontakt aufnehmen</a></div></div></section>
      <LocationFinder
        label="Kiel-Wellsee · Segeberger Landstraße 1A"
        description={<p>Unser Standort liegt an der Segeberger Landstraße im Kieler Stadtteil Wellsee – einem gewachsenen Dorf, das seit 1970 zu Kiel gehört und heute Wohnen, Naherholung und Gewerbe verbindet.</p>}
        title={<h3>Bildungsakademie Kiel – Kiel-Wellsee</h3>}
        directions="https://www.google.com/maps/search/?api=1&query=Segeberger%20Landstra%C3%9Fe%201A%2C%2024145%20Kiel"
        media={<LocationPhoto src="/assets/6abf62d05596162a4d81aa8f_WhatsApp%20Image%202026-09-30%20at%2013.41.25.jpeg" alt="Empfangs- und Wartebereich der Bildungsakademie Kiel am Standort Kiel-Wellsee" />}
      >
        <LocationDetail kind="address"><dd>Segeberger Landstraße 1A, 24145 Kiel</dd></LocationDetail>
        <LocationDetail kind="hours"><dd>Mo.–Fr. 9:00–18:00 Uhr, Sa./So. geschlossen</dd></LocationDetail>
        <LocationDetail kind="bus"><dd>Buslinien im Stadtteil u. a.: 8, 41, 900, 901 und 902</dd></LocationDetail>
        <LocationDetail kind="parking"><dd>Parkfläche vor dem Eingang</dd></LocationDetail>
      </LocationFinder>
      <section className="wellsee-abschnitt">
      <div className="wellsee-container">
      <h2 className="wellsee-abschnittstitel">Der Stadtteil Wellsee: Dorf, Natur und Gewerbe</h2>
      <p className="wellsee-text">Wellsee wurde 1270 erstmals erwähnt und 1970 nach Kiel eingemeindet. Heute treffen hier alte Dorfstrukturen auf moderne Wohnquartiere, einen beliebten See und ein Gewerbegebiet.</p>
      <div className="wellsee-umgebung">
      <div className="wellsee-umgebung-karte">
      <h3 className="wellsee-umgebung-titel">Der Wellsee</h3>
      <p className="wellsee-umgebung-text">Der Stadtteil trägt den Namen eines Sees: „Welse“ ist slawisch und bedeutet Erlensee. Der Wellsee gilt als beliebtes Naherholungsgebiet.</p></div>
      <div className="wellsee-umgebung-karte">
      <h3 className="wellsee-umgebung-titel">Dorf mit langer Geschichte</h3>
      <p className="wellsee-umgebung-text">Seit seiner ersten Erwähnung 1270 hat sich Wellsee zum Stadtteil entwickelt und verbindet bis heute historische Strukturen mit modernem Wohnungsbau.</p></div>
      <div className="wellsee-umgebung-karte">
      <h3 className="wellsee-umgebung-titel">Neubaugebiet seit den 1990ern</h3>
      <p className="wellsee-umgebung-text">Westlich des alten Dorfkerns entstand in den 1990er Jahren ein rund 4 km² großes Neubaugebiet mit Reihenhäusern, Mehrfamilienhäusern und Einzelhäusern.</p></div>
      <div className="wellsee-umgebung-karte">
      <h3 className="wellsee-umgebung-titel">Gewerbe und Arbeit</h3>
      <p className="wellsee-umgebung-text">Im Industrie- und Gewerbegebiet sind verschiedenste Unternehmen ansässig, darunter die AOK NordWest, die LBS Bausparkasse und die Autokraft GmbH.</p></div>
      <div className="wellsee-umgebung-karte">
      <h3 className="wellsee-umgebung-titel">Schule, Bildung und Sport</h3>
      <p className="wellsee-umgebung-text">In Wellsee gibt es die Grundschule Wellsee, die Bildungsstätte Wellsee des Jugendaufbauwerks Kiel und den Sportplatz des SC Fortuna Wellsee.</p></div>
      <div className="wellsee-umgebung-karte">
      <h3 className="wellsee-umgebung-titel">Bus und Bahn</h3>
      <p className="wellsee-umgebung-text">Mehrere Buslinien bedienen den Stadtteil. Nach 2030 ist am Wellseedamm ein Haltepunkt der S-Bahn Kiel geplant.</p></div></div></div></section>
      <section className="wellsee-cta-band">
      <div className="w-layout-blockcontainer wellsee-container w-container">
      <h2 data-reveal="fade" className="wellsee-cta-titel">Noch Fragen zum Standort Kiel-Wellsee?</h2>
      <p className="wellsee-cta-text">Ruf uns an oder schreib uns – wir sagen dir, welches Angebot in der Segeberger Landstraße zu dir passt.</p>
      <a href="/kontakt" className="wellsee-knopf-primaer w-button">Kontakt aufnehmen</a></div></section>
    </LocalizedContent>
  );
}

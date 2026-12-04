import Image from "next/image";
import Link from "next/link";
import "@/styles/office-cards.css";

export function OfficeCards() {
  return (
    <div className="start-raster">
      <div data-reveal="up" className="start-karte">
        <Link href="/kiel-zentrum" className="start-standort-karte-link">
          <Image
            src="/assets/kiel-zentrum-eingang-4722-logo-v2.webp"
            alt="Eingang von Bildungsakademie Kiel Standort Kiel-Zentrum"
            width={2048}
            height={1536}
            sizes="(max-width: 767px) 100vw, (max-width: 991px) 33vw, 360px"
            className="start-bild-3"
            style={{ height: "auto" }}
          />
          <h3 className="start-kartentitel"><br />Kiel – Zentrum</h3>
          <p className="start-text-klein">Dahlmannstraße 5, 24103 Kiel</p>
          <p className="start-text-klein start-standort-hours">Mo.–Fr. 9:00–18:00 Uhr, Sa./So. geschlossen</p>
        </Link>
        <div className="start-knopfreihe">
          <a href="https://www.google.com/maps/search/?api=1&query=Dahlmannstra%C3%9Fe+5%2C+24103+Kiel" className="start-knopf-schlicht">Route planen →</a>
        </div>
      </div>
      <div data-reveal-delay="100" data-reveal="up" className="start-karte-2">
        <Link href="/kiel-wellsee" className="start-standort-karte-link">
          <img
            src="/assets/6abf6355aa1690534034d487_Bildungsakademie-kiel-wellsee-haupteingang.jpeg"
            loading="lazy"
            sizes="100vw"
            srcSet="/assets/6abf6355aa1690534034d487_Bildungsakademie-kiel-wellsee-haupteingang-p-500.jpeg 500w, /assets/6abf6355aa1690534034d487_Bildungsakademie-kiel-wellsee-haupteingang-p-800.jpeg 800w, /assets/6abf6355aa1690534034d487_Bildungsakademie-kiel-wellsee-haupteingang-p-1080.jpeg 1080w, /assets/6abf6355aa1690534034d487_Bildungsakademie-kiel-wellsee-haupteingang.jpeg 1448w"
            alt="Unser Haupteingang im Standort Kiel-Wellsee\n"
            className="start-bild"
          />
          <h3 className="start-kartentitel"><br />Kiel – Wellsee</h3>
          <p className="start-text-klein">Segeberger Landstraße 1A, 24145 Kiel</p>
          <p className="start-text-klein start-standort-hours">Mo.–Fr. 9:00–18:00 Uhr, Sa./So. geschlossen</p>
        </Link>
        <div className="start-knopfreihe">
          <a href="https://www.google.com/maps/search/?api=1&query=Segeberger+Landstra%C3%9Fe+1A%2C+24145+Kiel" className="start-standort-link">Route planen →</a>
        </div>
      </div>
      <div data-reveal-delay="200" data-reveal="up" className="start-karte">
        <Link href="/hamburg-steindamm" className="start-standort-karte-link">
          <img
            src="/assets/6abf843ce8548dfa2aca94e0_Hamburg-Steindamm-Haupteingang-Bildungsakademie-kiel.jpeg"
            loading="lazy"
            sizes="100vw"
            srcSet="/assets/6abf843ce8548dfa2aca94e0_Hamburg-Steindamm-Haupteingang-Bildungsakademie-kiel-p-500.jpeg 500w, /assets/6abf843ce8548dfa2aca94e0_Hamburg-Steindamm-Haupteingang-Bildungsakademie-kiel-p-800.jpeg 800w, /assets/6abf843ce8548dfa2aca94e0_Hamburg-Steindamm-Haupteingang-Bildungsakademie-kiel.jpeg 1024w"
            alt="Eingang von Standort Bildungsakademie Kiel in Hamburg Steindamm"
            className="start-bild-2"
          />
          <h3 className="start-kartentitel"><br />Hamburg – Steindamm</h3>
          <p className="start-text-klein">Steindamm 91, 20099 Hamburg</p>
          <p className="start-text-klein start-standort-hours">Mo.–Fr. 9:00–18:00 Uhr, Sa./So. geschlossen</p>
        </Link>
        <div className="start-knopfreihe">
          <a href="https://www.google.com/maps/search/?api=1&query=Steindamm+91%2C+20099+Hamburg" className="start-knopf-schlicht">Route planen →</a>
        </div>
      </div>
    </div>
  );
}

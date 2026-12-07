import type { Metadata } from "next";
import { pageMeta, site } from "@/lib/site";

const socialPreviews: Record<string, { image?: string; title?: string; description?: string }> = {
  "/": {
    image: "/assets/6a882b0c8c402b251095b554_Logo%20BAK%20.png",
    title: "Bildungsakademie Kiel - Sprachkurse & Weiterbildungen in Kiel & Hamburg",
  },
  "/deutschkurse": {
    image: "/assets/6aab11bc0be0513ce0c0ca69_Gemini_Generated_Image_swaqt2swaqt2swaq.jpg",
    title: "Deutschkurse in Kiel & Hamburg – A2 und B1",
    description: "Persönliche Betreuung, kleine Gruppen und praxisnahe Methoden – finde jetzt dein passendes Deutschkurs-Niveau bei der Bildungsakademie Kiel.",
  },
  "/massnahmen": {
    image: "/assets/6aab1c131cb4064ba27d42f3_Gemini_Generated_Image_d9gsm6d9gsm6d9gs.jpg",
  },
  "/weiterbildung": {
    image: "/assets/6aab37cb9e06ee026f14dcf1_Gemini_Generated_Image_9z9su69z9su69z9s.jpg",
    title: "Weiterbildung in Kiel & Hamburg – über 600 Kurse",
    description: "Entdecke deine beruflichen Möglichkeiten: 16 Themenfelder, persönliche Beratung, AZAV-zertifiziert.",
  },
  "/partner": {
    image: "/assets/partner-hero-bildungsakademie-kiel.webp",
    title: "Partner in Kiel & Hamburg – Bildungsakademie Kiel",
    description: "Praktika, Ausbildungsplätze und Jobs über unsere Partnerbetriebe in Kiel und Hamburg – von Handwerk und Pflege bis Personaldienstleistung.",
  },
  "/kiel-zentrum": {
    image: "/assets/kiel-zentrum-eingang-4722-logo-v2.webp",
  },
  "/kiel-wellsee": {
    image: "/assets/6abf6355aa1690534034d487_Bildungsakademie-kiel-wellsee-haupteingang.jpeg",
    title: "Standort Kiel-Wellsee – Bildungsakademie Kiel",
    description: "Hier findest du uns in Kiel-Wellsee: Segeberger Landstraße 1A, 24145 Kiel. Persönliche Beratung Mo–Fr 9–18 Uhr.",
  },
  "/hamburg-steindamm": {
    image: "/assets/6abf843ce8548dfa2aca94e0_Hamburg-Steindamm-Haupteingang-Bildungsakademie-kiel.jpeg",
    title: "Standort Hamburg-Steindamm – Bildungsakademie Kiel",
    description: "Hier findest du uns in Hamburg St. Georg: Steindamm 91, 20099 Hamburg. Persönliche Beratung Mo–Fr 9–18 Uhr im Chancen-Campus Hamburg.",
  },
};

export function getPageMetadata(path: string): Metadata {
  const page = pageMeta[path];
  const preview = socialPreviews[path];
  const image = preview?.image ?? site.logo.src;
  const title = preview?.title ?? page.title;
  const description = preview?.description ?? page.description;

  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "de_DE",
      siteName: site.name,
      title,
      description,
      url: path,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

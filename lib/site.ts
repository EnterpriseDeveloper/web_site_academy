export const site = {
  name: "Bildungsakademie Kiel",
  email: "info@bildungsakademie-kiel.de",
  phoneDisplay: "0431 88860006",
  phoneTel: "+4943188860006",
  description:
    "Deutsch lernen, sich weiterbilden, neue Perspektiven finden: Die Bildungsakademie Kiel begleitet dich persönlich — an drei Standorten in Kiel und Hamburg.",
  facebookUrl:
    "https://www.facebook.com/people/Bildungsakademie-Kiel/61580727668117/?mibextid=wwXIfr",
  css: "/assets/bildungsakademie-kiel-komplett-neu.webflow.shared.0ef3a61ea.css",
  logo: {
    src: "/assets/6a9aab96e4875b062d399820_Logo%20BAK%20geschnitten%20.png",
    srcSet:
      "/assets/6a9aab96e4875b062d399820_Logo%20BAK%20geschnitten%20-p-500.png 500w, /assets/6a9aab96e4875b062d399820_Logo%20BAK%20geschnitten%20.png 530w",
  },
  azavSeal:
    "/assets/6ab3976bb4c4c5734a4611ee_hh_GZQ_Siegel_TM_AZAV-removebg-preview.png",
} as const;

export type NavItem =
  | { type: "link"; href: string; label: string }
  | {
      type: "dropdown";
      label: string;
      items: { href: string; label: string; icon: "compass" | "chat" | "pin" }[];
    };

export const mainNav: NavItem[] = [
  { type: "link", href: "/", label: "Startseite" },
  { type: "link", href: "/ueber-uns", label: "Über uns" },
  {
    type: "dropdown",
    label: "Leistungen",
    items: [
      { href: "/massnahmen", label: "Maßnahmen", icon: "compass" },
      { href: "/deutschkurse", label: "Deutschkurs", icon: "chat" },
    ],
  },
  { type: "link", href: "/partner", label: "Partner" },
  {
    type: "dropdown",
    label: "Standorte",
    items: [
      { href: "/kiel-zentrum", label: "Kiel - Zentrum", icon: "pin" },
      { href: "/kiel-wellsee", label: "Kiel – Wellsee", icon: "pin" },
      {
        href: "/hamburg-steindamm",
        label: "Hamburg - Steindamm",
        icon: "pin",
      },
    ],
  },
];

export const footerNav = [
  { href: "/", label: "→ Startseite" },
  { href: "/ueber-uns", label: "→ Über uns" },
  { href: "/massnahmen", label: "→ Maßnahmen" },
  { href: "/deutschkurse", label: "→ Deutschkurs" },
  { href: "/partner", label: "→ Partner" },
  { href: "/standorte", label: "→ Standorte" },
  { href: "/kontakt", label: "→ Kontakt" },
] as const;

export const legalNav = [
  { href: "/impressum", label: "→ Impressum" },
  { href: "/datenschutz", label: "→ Datenschutz" },
] as const;

export const flyerLinks = [
  {
    code: "de",
    href: "/assets/6aa32bf54ac2198a16112b38_bildungsakademie-kiel-infoflyer-deutsch.pdf",
    label: "→ Flyer Deutsch",
  },
  {
    code: "en",
    href: "/assets/6aa32cc14d1ee4172893ccaf_bildungsakademie-kiel-infoflyer-englisch.pdf",
    label: "→ Flyer Englisch",
  },
  {
    code: "uk",
    href: "/assets/6aa32d1c4ac2198a1611916b_bildungsakademie-kiel-infoflyer-ukrainisch.pdf",
    label: "→ Flyer Ukrainisch",
  },
  {
    code: "ar",
    href: "/assets/6aa32bde98279c97f1f519f1_bildungsakademie-kiel-infoflyer-arabisch.pdf",
    label: "→ Flyer Arabisch",
  },
  {
    code: "prs",
    href: "/assets/6aa32c523508e4436c0a4434_bildungsakademie-kiel-infoflyer-farsi.pdf",
    label: "→ Flyer Persisch",
  },
  {
    code: "ru",
    href: "/assets/6aa32c6751e8aa4b9aca7c12_bildungsakademie-kiel-infoflyer-russisch.pdf",
    label: "→ Flyer Russisch",
  },
  {
    code: "tr",
    href: "/assets/6aa32de4734d3343bed61edf_bildungsakademie-kiel-infoflyer-tuerkisch.pdf",
    label: "→ Flyer Türkisch",
  },
  {
    code: "kmr",
    href: "/assets/6aa32c7ff80069ff53bb07ca_bildungsakademie-kiel-infoflyer-kurdisch.pdf",
    label: "→ Flyer Kurdisch",
  },
  {
    code: "fr",
    href: "/assets/6aa32cab9c122ff8b65a0096_bildungsakademie-kiel-infoflyer-franzoesisch.pdf",
    label: "→ Flyer Französisch",
  },
  {
    code: "hy",
    href: "/assets/6aa32c90f84c2fa61ff810f2_bildungsakademie-kiel-infoflyer-armenisch..pdf",
    label: "→ Flyer Armenisch",
  },
] as const;

export const moreFlyerLinks = [
  {
    href: "/assets/6aad5302422e257774709f12_Flyer%20alle%20Ma%C3%9Fnahmen.pdf",
    label: "→ Flyer Maßnahmen",
  },
] as const;

export const pageMeta: Record<
  string,
  { title: string; description: string; path: string }
> = {
  "/": {
    path: "/",
    title:
      "Bildungsakademie Kiel — Sprachkurse & Weiterbildung in Kiel & Hamburg",
    description: site.description,
  },
  "/ueber-uns": {
    path: "/ueber-uns",
    title: "Über uns – Bildungsakademie Kiel | Sprache, Weiterbildung & Arbeit",
    description:
      "Wer wir sind und wie die Bildungsakademie Kiel Menschen in Kiel und Hamburg begleitet.",
  },
  "/deutschkurse": {
    path: "/deutschkurse",
    title:
      "Deutschkurse in Kiel & Hamburg – Alle Niveaus A1–C1 | Bildungsakademie Kiel",
    description:
      "Deutschkurse für alle Niveaus in Kiel und Hamburg – von A1 bis C1.",
  },
  "/massnahmen": {
    path: "/massnahmen",
    title: "Aktivierungsmaßnahmen Kiel — Bildungsakademie Kiel",
    description:
      "AZAV-zertifizierte Aktivierungs- und Vermittlungsmaßnahmen – förderfähig mit AVGS.",
  },
  "/weiterbildung": {
    path: "/weiterbildung",
    title: "Weiterbildung Kiel & Hamburg – 600+ Kurse | Bildungsakademie",
    description:
      "Über 600 Weiterbildungen in Kiel und Hamburg – beruflich und praxisnah.",
  },
  "/standorte": {
    path: "/standorte",
    title: "Standorte in Kiel und Hamburg | Bildungsakademie Kiel",
    description:
      "Unsere Standorte in Kiel-Zentrum, Kiel-Wellsee und Hamburg-Steindamm.",
  },
  "/partner": {
    path: "/partner",
    title: "Partner in Kiel & Hamburg — Bildungsakademie Kiel",
    description:
      "Arbeitgeber- und Kooperationspartner der Bildungsakademie Kiel.",
  },
  "/kontakt": {
    path: "/kontakt",
    title: "Kontakt aufnehmen & Beratung anfragen | Bildungsakademie Kiel",
    description:
      "Kontaktiere die Bildungsakademie Kiel für Beratung zu Kursen und Maßnahmen.",
  },
  "/impressum": {
    path: "/impressum",
    title: "Impressum | Bildungsakademie Kiel",
    description: "Impressum der Bildungsakademie Kiel.",
  },
  "/datenschutz": {
    path: "/datenschutz",
    title: "Datenschutzerklärung | Bildungsakademie Kiel",
    description: "Datenschutzerklärung der Bildungsakademie Kiel.",
  },
  "/kiel-zentrum": {
    path: "/kiel-zentrum",
    title: "Standort Kiel-Zentrum – Bildungsakademie Kiel, Dahlmannstraße 5",
    description: "Standort Kiel-Zentrum: Dahlmannstraße 5, 24103 Kiel.",
  },
  "/kiel-wellsee": {
    path: "/kiel-wellsee",
    title:
      "Standort Kiel-Wellsee – Bildungsakademie Kiel | Segeberger Landstraße 1A",
    description: "Standort Kiel-Wellsee: Segeberger Landstraße 1A, 24145 Kiel.",
  },
  "/hamburg-steindamm": {
    path: "/hamburg-steindamm",
    title:
      "Standort Hamburg-Steindamm – Bildungsakademie Kiel | Steindamm 91",
    description: "Standort Hamburg-Steindamm: Steindamm 91, 20099 Hamburg.",
  },
};

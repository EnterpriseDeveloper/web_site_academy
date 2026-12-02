export const languages = [
  { code: "de", label: "Deutsch", native: "Deutsch", dir: "ltr", flag: "/assets/6aa326e1917c8ba260361240_bildungsakademie-kiel-flagge-deutschland-rund.svg" },
  { code: "en", label: "Englisch", native: "English", dir: "ltr", flag: "/assets/6a90aa29d67a3dc510540819_englisch-uk.png" },
  { code: "uk", label: "Ukrainisch", native: "Українська", dir: "ltr", flag: "/assets/6aa326e1386684f5dcca9300_bildungsakademie-kiel-flagge-ukraine-rund.svg" },
  { code: "ar", label: "Arabisch", native: "العربية", dir: "rtl", flag: "/assets/6aa326e172bc93cd4ece770e_bildungsakademie-kiel-flagge-aegypten-rund.svg" },
  { code: "prs", label: "Farsi/Dari", native: "دری", dir: "rtl", flag: "/assets/6aa326e1d6babe334ab53b86_bildungsakademie-kiel-flagge-afghanistan-rund.svg" },
  { code: "ru", label: "Russisch", native: "Русский", dir: "ltr", flag: "/assets/6aa326e1b1f9e4df6664d085_bildungsakademie-kiel-flagge-russland-rund.svg" },
  { code: "tr", label: "Türkisch", native: "Türkçe", dir: "ltr", flag: "/assets/6aa326e1715372a3eed20662_bildungsakademie-kiel-flagge-tuerkei-rund.svg" },
  { code: "kmr", label: "Kurdisch", native: "Kurmancî", dir: "ltr", flag: "/assets/6aa32892c92f8ead947270ce_gemini-svg.svg" },
  { code: "fr", label: "Französisch", native: "Français", dir: "ltr", flag: "/assets/6aa329c7a5da4b1c9b14c1b6_gemini-svg-3.svg" },
  { code: "hy", label: "Armenisch", native: "Հայերեն", dir: "ltr", flag: "/assets/6aa328ec2f0bb69c1fdd8bd0_gemini-svg-2.svg" },
] as const;

export type Language = (typeof languages)[number]["code"];
export const availableLanguages: readonly Language[] = ["de", "en", "uk", "ar", "prs", "ru", "tr", "kmr", "fr", "hy"];

export type Dictionary = Record<string, string>;

export function messageKey(text: string) {
  return text.replace(/\s+/gu, " ").trim();
}

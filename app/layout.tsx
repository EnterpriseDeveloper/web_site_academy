import { SiteTranslation } from "@/components/SiteTranslation";
import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LanguageWelcome } from "@/components/LanguageWelcome";
import { SiteAssistant } from "@/components/SiteAssistant";
import { SiteEffects } from "@/components/SiteEffects";
import { site } from "@/lib/site";
import "@/styles/site-effects.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.bildungsakademie-kiel.de"),
  title: {
    default: "Bildungsakademie Kiel — Sprachkurse & Weiterbildung in Kiel & Hamburg",
    template: "%s",
  },
  description: site.description,
  icons: [
    {
      rel: "icon",
      url: "/assets/6aa016676e2bacc37e3de07b_Logo%20BAK%20geschnitten%20.png",
      sizes: "32x32",
    },
    {
      rel: "apple-touch-icon",
      url: "/assets/6aa01667fe1de4e6c8666e65_Logo%20BAK%20geschnitten%20.png",
      sizes: "180x180",
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" dir="ltr">
      <head>
        <link rel="stylesheet" href={site.css} />
      </head>
      <body className="body" suppressHydrationWarning>
        <SiteTranslation>
          <Header />
          <main id="inhalt">{children}</main>
          <Footer />
          <LanguageWelcome />
          <SiteAssistant />
        </SiteTranslation>
        <SiteEffects />
      </body>
    </html>
  );
}

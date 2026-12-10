import { SiteTranslation } from "@/components/SiteTranslation";
import type { Metadata } from "next";
import { Cookiebot, cookieConsentHosts } from "@/components/Cookiebot";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LanguageWelcome } from "@/components/LanguageWelcome";
import { SiteAssistant } from "@/components/SiteAssistant";
import { SiteEffects } from "@/components/SiteEffects";
import { SiteAnalytics } from "@/components/SiteAnalytics";
import { site } from "@/lib/site";
import "@/styles/site-effects.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  robots: process.env.VERCEL_ENV === "preview" ? { index: false, follow: true } : undefined,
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
      type: "image/png",
    },
    {
      rel: "icon",
      url: "/assets/6aa0166760796ba23be19b33_Logo%20BAK%20geschnitten%20.png",
      sizes: "48x48",
      type: "image/png",
    },
    {
      rel: "icon",
      url: "/assets/6aa016672f6c8b5023a4e4a2_Logo%20BAK%20geschnitten%20.png",
      sizes: "192x192",
      type: "image/png",
    },
    {
      rel: "icon",
      url: "/assets/6aa016674fdc523b514ddea2_Logo%20BAK%20geschnitten%20.png",
      sizes: "512x512",
      type: "image/png",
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
        <Cookiebot />
        <SiteTranslation>
          <Header />
          <main id="inhalt">{children}</main>
          <Footer />
          <LanguageWelcome cookieConsentHosts={cookieConsentHosts} />
          <SiteAssistant />
        </SiteTranslation>
        <SiteEffects />
        <SiteAnalytics />
      </body>
    </html>
  );
}

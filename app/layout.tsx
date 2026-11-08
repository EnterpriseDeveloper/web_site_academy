import type { Metadata } from "next";
import { site } from "@/lib/webflow";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.bildungsakademie-kiel.de"),
  title: {
    default: "Bildungsakademie Kiel — Sprachkurse & Weiterbildung in Kiel & Hamburg",
    template: "%s",
  },
  description: site.description,
  icons: site.icons.map((icon) => ({
    rel: icon.rel,
    url: icon.url,
    sizes: icon.sizes || undefined,
    media: icon.media || undefined,
    type: "image/png",
  })),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" data-wf-site={site.wfSite} suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href={site.css} />
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(o,c){var n=c.documentElement,t=" w-mod-";n.className+=t+"js",("ontouchstart"in o||o.DocumentTouch&&c instanceof DocumentTouch)&&(n.className+=t+"touch")}(window,document);`,
          }}
        />
        <script
          id="Cookiebot"
          src="https://consent.cookiebot.com/uc.js"
          data-cbid="ce12d357-3c57-4db6-8777-248a7b239f38"
          type="text/javascript"
          async
        />
      </head>
      <body className="body" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

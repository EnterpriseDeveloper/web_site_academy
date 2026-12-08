import Script from "next/script";
import { site } from "@/lib/site";

const domainGroup = process.env.COOKIEBOT_DOMAIN_GROUP_ID ?? "ce12d357-3c57-4db6-8777-248a7b239f38";
export const cookieConsentHosts = [
  new URL(site.origin).hostname,
  ...(process.env.COOKIEBOT_ADDITIONAL_HOSTS ?? "").split(",").map((host) => host.trim().toLowerCase()).filter(Boolean),
];

export function Cookiebot() {
  const config = JSON.stringify({ domainGroup, authorizedHosts: cookieConsentHosts }).replace(/</g, "\\u003c");

  return (
    <Script id="cookiebot-loader" strategy="beforeInteractive">
      {`(() => {
        const { domainGroup, authorizedHosts } = ${config};
        if (!authorizedHosts.includes(window.location.hostname)) return;
        const script = document.createElement("script");
        script.id = "Cookiebot";
        script.dataset.cbid = domainGroup;
        script.dataset.blockingmode = "auto";
        script.dataset.widgetEnabled = "true";
        script.src = "https://consent.cookiebot.com/uc.js";
        document.head.appendChild(script);
      })();`}
    </Script>
  );
}

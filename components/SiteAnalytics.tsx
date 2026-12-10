"use client";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { useSyncExternalStore } from "react";

const consentEvents = ["CookiebotOnConsentReady", "CookiebotOnAccept", "CookiebotOnDecline"];

function subscribeToConsent(onChange: () => void) {
  for (const event of consentEvents) window.addEventListener(event, onChange);
  return () => {
    for (const event of consentEvents) window.removeEventListener(event, onChange);
  };
}

function hasStatisticsConsent() {
  return window.Cookiebot?.hasResponse === true && window.Cookiebot.consent?.statistics === true;
}

function beforeSend<Event>(event: Event): Event | null {
  return hasStatisticsConsent() ? event : null;
}

export function SiteAnalytics() {
  const statisticsAllowed = useSyncExternalStore(subscribeToConsent, hasStatisticsConsent, () => false);

  if (!statisticsAllowed) return null;

  return (
    <>
      <Analytics beforeSend={beforeSend} />
      <SpeedInsights beforeSend={beforeSend} />
    </>
  );
}

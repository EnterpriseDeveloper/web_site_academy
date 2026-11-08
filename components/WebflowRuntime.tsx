"use client";

import { useEffect } from "react";
import type { WebflowSegment } from "@/lib/webflow";

type Props = {
  slug: string;
  bodyClass: string;
  wfPage: string;
  wfSite: string;
  scripts: WebflowSegment[];
};

declare global {
  interface Window {
    DocumentTouch?: new () => Document;
  }
}

function loadExternalScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[data-bak-src="${CSS.escape(src)}"]`,
    );
    if (existing) {
      if (existing.dataset.loaded === "true") {
        resolve();
        return;
      }
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener(
        "error",
        () => reject(new Error(`Failed to load ${src}`)),
        { once: true },
      );
      return;
    }

    const script = document.createElement("script");
    script.src = src;
    script.async = false;
    script.dataset.bakSrc = src;
    script.onload = () => {
      script.dataset.loaded = "true";
      resolve();
    };
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.body.appendChild(script);
  });
}

function runInlineScript(code: string, key: string) {
  const script = document.createElement("script");
  script.dataset.bakInline = key;
  script.text = code;
  document.body.appendChild(script);
}

export function WebflowRuntime({
  slug,
  bodyClass,
  wfPage,
  wfSite,
  scripts,
}: Props) {
  useEffect(() => {
    const root = document.documentElement;
    root.lang = "de";
    root.setAttribute("data-wf-site", wfSite);
    root.setAttribute("data-wf-page", wfPage);
    document.body.className = bodyClass || "body";
    root.classList.add("w-mod-js");
    if (
      "ontouchstart" in window ||
      (window.DocumentTouch &&
        document instanceof (window.DocumentTouch as new () => Document))
    ) {
      root.classList.add("w-mod-touch");
    }

    // Reset Webflow init flags so page scripts re-bind after client navigations.
    Reflect.deleteProperty(window, "__bakNavInit");

    let cancelled = false;
    const inlineKeys: string[] = [];

    (async () => {
      for (const [index, segment] of scripts.entries()) {
        if (cancelled || segment.type !== "script") continue;
        if ("src" in segment && segment.src) {
          try {
            await loadExternalScript(segment.src);
          } catch {
            // Keep rendering even if an optional Webflow chunk fails.
          }
          continue;
        }
        if ("code" in segment && segment.code) {
          const key = `${slug}-${index}`;
          inlineKeys.push(key);
          runInlineScript(segment.code, key);
        }
      }

      // Re-dispatch load for Webflow IX2 / interactions that bind on window load.
      window.dispatchEvent(new Event("resize"));
    })();

    return () => {
      cancelled = true;
      for (const key of inlineKeys) {
        document
          .querySelectorAll(`script[data-bak-inline="${CSS.escape(key)}"]`)
          .forEach((node) => node.remove());
      }
    };
      // scripts are stable per slug (imported Webflow page payload)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug, bodyClass, wfPage, wfSite]);

  return null;
}

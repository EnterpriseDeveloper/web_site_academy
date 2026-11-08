import pagesJson from "@/content/pages.json";
import siteJson from "@/content/site.json";

export type WebflowSegment =
  | { type: "html"; html: string }
  | { type: "style"; css: string }
  | { type: "script"; src: string; code?: never }
  | { type: "script"; code: string; src?: never };

export type WebflowPage = {
  slug: string;
  title: string;
  description: string;
  ogImage: string;
  bodyClass: string;
  wfPage: string;
  wfSite: string;
  jsonLd: string[];
  segments: WebflowSegment[];
};

export type WebflowSite = {
  css: string;
  wfSite: string;
  description: string;
  icons: {
    rel: string;
    url: string;
    sizes: string;
    media: string;
  }[];
};

export const site = siteJson as WebflowSite;
export const pages = pagesJson as WebflowPage[];

export function getPage(slug: string): WebflowPage | undefined {
  return pages.find((page) => page.slug === slug);
}

export function slugFromParams(slug?: string[]): string {
  if (!slug || slug.length === 0) return "";
  return slug.join("/");
}

export function buildPageMarkup(segments: WebflowSegment[]): string {
  let markup = "";
  for (const segment of segments) {
    if (segment.type === "html") {
      markup += segment.html;
    } else if (segment.type === "style") {
      markup += `<style>${segment.css}</style>`;
    }
  }
  return markup;
}

export function getPageScripts(segments: WebflowSegment[]): WebflowSegment[] {
  return segments.filter((segment) => segment.type === "script");
}

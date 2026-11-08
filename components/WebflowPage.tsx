import { WebflowRuntime } from "@/components/WebflowRuntime";
import {
  buildPageMarkup,
  getPageScripts,
  type WebflowPage as WebflowPageData,
} from "@/lib/webflow";

type Props = {
  page: WebflowPageData;
};

export function WebflowPage({ page }: Props) {
  const markup = buildPageMarkup(page.segments);
  const scripts = getPageScripts(page.segments);

  return (
    <>
      {page.jsonLd.map((json, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: json }}
        />
      ))}
      <div
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: markup }}
      />
      <WebflowRuntime
        key={page.slug || "home"}
        slug={page.slug || "home"}
        bodyClass={page.bodyClass}
        wfPage={page.wfPage}
        wfSite={page.wfSite}
        scripts={scripts}
      />
    </>
  );
}

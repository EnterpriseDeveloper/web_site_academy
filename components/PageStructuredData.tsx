import { pageMeta, site } from "@/lib/site";
import { FAQ_ITEMS } from "@/lib/site-faq";
import { partners, programs } from "@/content/search-entities.json";

const organizationId = `${site.origin}/#organization`;
const websiteId = `${site.origin}/#website`;
const organizationRef = { "@id": organizationId };

const address = (streetAddress: string, postalCode: string, addressLocality: string) => ({
  "@type": "PostalAddress",
  streetAddress,
  postalCode,
  addressLocality,
  addressCountry: "DE",
});

const locations = {
  "/kiel-zentrum": {
    name: "Kiel-Zentrum",
    address: address("Dahlmannstraße 5", "24103", "Kiel"),
    telephone: site.phoneTel,
    image: "/assets/kiel-zentrum-eingang-4722-logo-v2.webp",
  },
  "/kiel-wellsee": {
    name: "Kiel-Wellsee",
    address: address("Segeberger Landstraße 1A", "24145", "Kiel"),
    telephone: site.phoneTel,
    image: "/assets/6abf6355aa1690534034d487_Bildungsakademie-kiel-wellsee-haupteingang.jpeg",
  },
  "/hamburg-steindamm": {
    name: "Hamburg-Steindamm (Chancen-Campus Hamburg)",
    address: address("Steindamm 91", "20099", "Hamburg"),
    telephone: "+494041911001",
    image: "/assets/6abf843ce8548dfa2aca94e0_Hamburg-Steindamm-Haupteingang-Bildungsakademie-kiel.jpeg",
  },
};

const locationId = (path: string) => `${site.origin}${path}#location`;
const branches = Object.entries(locations).map(([path, location]) => ({
  "@type": "EducationalOrganization",
  "@id": locationId(path),
  ...location,
  name: `${site.name} – ${location.name}`,
  url: new URL(path, site.origin).href,
  image: new URL(location.image, site.origin).href,
  email: site.email,
  parentOrganization: organizationRef,
  openingHoursSpecification: [{
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "18:00",
  }],
}));

const organization = {
  "@type": "EducationalOrganization",
  "@id": organizationId,
  name: site.name,
  legalName: "Bildungsakademie Kiel UG",
  url: `${site.origin}/`,
  description: site.description,
  logo: new URL(site.logo.src, site.origin).href,
  email: site.email,
  telephone: site.phoneTel,
  address: locations["/kiel-zentrum"].address,
  areaServed: ["Kiel", "Hamburg"],
  sameAs: [site.facebookUrl],
  subOrganization: branches.map((branch) => ({ "@id": branch["@id"] })),
};

const website = {
  "@type": "WebSite",
  "@id": websiteId,
  name: site.name,
  url: `${site.origin}/`,
  inLanguage: "de",
  publisher: organizationRef,
};

const course = (name: string, description: string) => ({
  "@type": "Course",
  name,
  description,
  provider: organizationRef,
  inLanguage: "de",
});

function itemList(name: string, items: object[]) {
  return {
    "@type": "ItemList",
    name,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item,
    })),
  };
}

const extraPageData: Record<string, object> = {
  "/": {
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  },
  "/ueber-uns": { "@type": "AboutPage" },
  "/kontakt": { "@type": "ContactPage", mainEntity: organizationRef },
  "/standorte": {
    "@type": "CollectionPage",
    mainEntity: itemList("Standorte in Kiel und Hamburg", organization.subOrganization),
  },
  "/deutschkurse": {
    mainEntity: itemList("Deutschkurs-Niveaus", [
      course("A2 Deutschkurs – Alltag", "Erste Alltagskommunikation – einkaufen, Termine vereinbaren und einfache Gespräche führen."),
      course("B1 Deutschkurs – Fortgeschritten", "Sicherer im Alltag und im Beruf – eigene Meinungen äußern und längere Gespräche führen."),
    ]),
  },
  "/massnahmen": { hasPart: programs.map(({ name, description }) => course(name, description)) },
  "/partner": {
    mainEntity: itemList("Partnerbetriebe der Bildungsakademie Kiel",
      partners.map(({ name }) => ({ "@type": "Organization", name }))),
  },
};

const breadcrumbNames: Record<string, string> = {
  "/ueber-uns": "Über uns",
  "/deutschkurse": "Deutschkurse",
  "/massnahmen": "Maßnahmen",
  "/weiterbildung": "Weiterbildung",
  "/standorte": "Standorte",
  "/partner": "Partner",
  "/kontakt": "Kontakt",
  "/impressum": "Impressum",
  "/datenschutz": "Datenschutz",
  "/kiel-zentrum": "Kiel-Zentrum",
  "/kiel-wellsee": "Kiel-Wellsee",
  "/hamburg-steindamm": "Hamburg-Steindamm",
};

export function PageStructuredData({ path }: { path: string }) {
  const { title, description } = pageMeta[path];
  const url = new URL(path, site.origin).href;
  const branch = branches.find((item) => item.url === url);
  const breadcrumbs = branch ? ["/", "/standorte", path] : ["/", path];
  const graph: object[] = [{
    "@type": branch ? "ContactPage" : "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: "de",
    isPartOf: { "@id": websiteId },
    about: organizationRef,
    ...(branch && { mainEntity: { "@id": branch["@id"] } }),
    ...extraPageData[path],
  }];

  if (path === "/") {
    graph.push(website, organization, ...branches);
  } else {
    if (path === "/kontakt") graph.push(organization);
    if (branch) graph.push(branch);
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((route, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: breadcrumbNames[route] ?? "Startseite",
        item: new URL(route, site.origin).href,
      })),
    });
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c"),
      }}
    />
  );
}

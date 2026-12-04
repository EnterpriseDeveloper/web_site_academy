import Image from "next/image";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { PhoneIcon } from "./icons";
import { LocalizedContent } from "./SiteTranslation";
import "@/styles/location-finder.css";

const details = {
  address: {
    label: "Adresse",
    icon: <><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  },
  hours: {
    label: "Öffnungszeiten am Standort",
    icon: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>,
  },
  bus: {
    label: "Bus",
    icon: <><rect x="4" y="3" width="16" height="13" rx="2" /><path d="M4 9h16M7 16v2m10-2v2" /><circle cx="8" cy="12.5" r=".6" /><circle cx="16" cy="12.5" r=".6" /></>,
  },
  station: {
    label: "Bahnhof",
    icon: <><rect x="5" y="3" width="14" height="13" rx="3" /><path d="M5 10h14M8 20l2-4m6 4-2-4" /><circle cx="9" cy="13" r=".6" /><circle cx="15" cy="13" r=".6" /></>,
  },
  parking: {
    label: "Parken",
    icon: <path d="M8 19V5h5a4 4 0 0 1 0 8H8" />,
  },
};

export function LocationDetail({ kind, children }: { kind: keyof typeof details; children: ReactNode }) {
  const { label, icon } = details[kind];
  return (
    <div>
      <dt>
        <span className="location-find-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {icon}
          </svg>
        </span>
        <span>{label}</span>
      </dt>
      {children}
    </div>
  );
}

export function LocationPhoto({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="location-gallery location-gallery-figure">
      <div className="location-gallery-frame">
        <Image src={src} alt={alt} fill sizes="(max-width: 899px) calc(100vw - 32px), (max-width: 1280px) 57vw, 710px" />
      </div>
    </figure>
  );
}

type LocationFinderProps = {
  label: ReactNode;
  description: ReactNode;
  title: ReactNode;
  media: ReactNode;
  directions: string;
  phone?: { phoneDisplay: string; phoneTel: string };
  children: ReactNode;
};

export function LocationFinder({ label, description, title, media, directions, phone = site, children }: LocationFinderProps) {
  return (
    <LocalizedContent>
      <section id="find-us" className="location-find" aria-labelledby="location-find-heading">
        <div className="location-find-inner">
          <div className="location-find-heading">
            <div>
              <p className="location-find-label">{label}</p>
              <h2 id="location-find-heading">Hier findest du uns</h2>
            </div>
            {description}
          </div>

          <div className="location-find-grid">
            {media}
            <article className="location-find-card">
              <header className="location-find-card-header">
                <span className="location-find-logo">
                  <Image src={site.logo.src} alt="" width={32} height={40} />
                </span>
                {title}
                <span className="location-find-certification">AZAV</span>
              </header>

              <dl className="location-find-details">{children}</dl>

              <div className="location-find-actions">
                <a className="location-find-route" href={directions}>
                  <span>Route planen</span><span aria-hidden="true">→</span>
                </a>
                <a className="location-find-call" href={`tel:${phone.phoneTel}`}>
                  <PhoneIcon /><span dir="ltr">{phone.phoneDisplay}</span>
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
    </LocalizedContent>
  );
}

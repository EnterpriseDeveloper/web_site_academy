"use client";

import Image from "next/image";
import { useState } from "react";
import { LocalizedContent } from "./SiteTranslation";

const photos = [
  { file: "kiel-zentrum-eingang-4718-logo.webp", caption: "Haupteingang · Dahlmannstraße 5", position: "left center" },
  { file: "kiel-zentrum-eingang-4722-logo-v2.webp", caption: "Fassade und Weg zum Hiroshimapark", position: "right center" },
  { file: "kiel-zentrum-innenraum-desktop-v2.webp", caption: "Unterrichtsraum mit interaktivem Bildschirm" },
  { file: "kiel-zentrum-4713-desktop.webp", caption: "Heller Raum für Gruppenunterricht" },
  { file: "kiel-zentrum-4714-desktop.webp", caption: "Bereich für persönliche Beratung und Coaching" },
  { file: "kiel-zentrum-dahlmannstrasse-redacted.webp", caption: "Dahlmannstraße am Hiroshimapark" },
] as const;

export function KielZentrumGallery() {
  const [selected, setSelected] = useState(0);
  const photo = photos[selected];

  return (
    <LocalizedContent>
      <div className="location-gallery">
        <figure className="location-gallery-figure">
          <div className="location-gallery-frame">
            <Image
              src={`/assets/${photo.file}`}
              alt={photo.caption}
              fill
              sizes="(max-width: 899px) calc(100vw - 32px), (max-width: 1280px) 57vw, 710px"
              style={{ objectPosition: "position" in photo ? photo.position : "center" }}
            />
          </div>
          <figcaption className="location-gallery-caption" aria-live="polite">
            <span>{photo.caption}</span>
            <span className="location-gallery-counter">{selected + 1} / {photos.length}</span>
          </figcaption>
        </figure>

        <div className="location-gallery-thumbnails" role="group" aria-label="Fotogalerie Kiel-Zentrum">
          {photos.map(({ file, caption, ...photo }, index) => (
            <button type="button" key={file} aria-pressed={selected === index} aria-label={caption} onClick={() => setSelected(index)}>
              <Image
                src={`/assets/${file}`}
                alt=""
                fill
                sizes="(max-width: 899px) 15vw, 120px"
                style={{ objectPosition: "position" in photo ? photo.position : "center" }}
              />
            </button>
          ))}
        </div>
      </div>
    </LocalizedContent>
  );
}

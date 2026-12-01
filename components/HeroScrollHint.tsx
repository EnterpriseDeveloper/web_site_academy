"use client";

export function HeroScrollHint() {
  return (
    <a
      href="#wie-wir-dich-unterstuetzen"
      className="start-hero-scroll"
      aria-label="Mehr entdecken: zu Wie wir dich unterstützen scrollen"
      onClick={(event) => {
        event.preventDefault();
        document
          .getElementById("wie-wir-dich-unterstuetzen")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
    >
      <span className="start-hero-scroll-label">Mehr entdecken</span>
      <span className="start-hero-chevron">⌄</span>
    </a>
  );
}

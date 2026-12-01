"use client";

type HeroScrollHintProps = {
  targetId: string;
  label: string;
  className?: string;
  labelClassName?: string;
  chevronClassName?: string;
  ariaLabel?: string;
};

export function HeroScrollHint({
  targetId,
  label,
  className = "start-hero-scroll",
  labelClassName = "start-hero-scroll-label",
  chevronClassName = "start-hero-chevron",
  ariaLabel,
}: HeroScrollHintProps) {
  return (
    <a
      href={`#${targetId}`}
      className={className}
      aria-label={ariaLabel ?? `${label}: nach unten scrollen`}
      onClick={(event) => {
        event.preventDefault();
        document
          .getElementById(targetId)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
    >
      <span className={labelClassName}>{label}</span>
      <span className={chevronClassName}>⌄</span>
    </a>
  );
}

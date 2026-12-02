"use client";

import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { LocalizedContent } from "@/components/SiteTranslation";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { NavIcon } from "@/components/icons";
import { mainNav, site } from "@/lib/site";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function dropdownHasActive(
  pathname: string,
  items: { href: string }[],
) {
  return items.some((item) => isActive(pathname, item.href));
}

export function Header() {
  const pathname = usePathname();
  const baseId = useId();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("nav-open", mobileOpen);
    return () => document.body.classList.remove("nav-open");
  }, [mobileOpen]);

  useEffect(() => {
    if (!openDropdown) return;

    function onPointerDown(event: PointerEvent) {
      const target = event.target as Element | null;
      if (!target?.closest(".w-dropdown")) {
        setOpenDropdown(null);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenDropdown(null);
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openDropdown]);

  return (
    <LocalizedContent>
    <div className={`nav-wrap${mobileOpen ? " is-open" : ""}`}>
      <div className="w-layout-blockcontainer g-container w-container">
        <div className="nav-inner">
          <Link href="/" aria-label={site.name}>
            <img
              src={site.logo.src}
              srcSet={site.logo.srcSet}
              sizes="100vw"
              height={175}
              alt={site.name}
              className="nav-brand-logo"
            />
          </Link>

          <div className="nav-links">
            {mainNav.map((item) => {
              if (item.type === "link") {
                const active = isActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`nav-link${active ? " w--current" : ""}`}
                  >
                    {item.label}
                  </Link>
                );
              }

              const dropdownId = `${baseId}-${item.label}`;
              const isOpen = openDropdown === item.label;
              const active = dropdownHasActive(pathname, item.items);

              return (
                <div
                  key={item.label}
                  data-hover="true"
                  className={`w-dropdown${isOpen ? " w--open" : ""}`}
                  onMouseEnter={() => {
                    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                      setOpenDropdown(item.label);
                    }
                  }}
                  onMouseLeave={() => {
                    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                      setOpenDropdown((current) =>
                        current === item.label ? null : current,
                      );
                    }
                  }}
                >
                  <button
                    type="button"
                    className={`nav_dropdown_menu w-dropdown-toggle${active ? " is-active" : ""}`}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    aria-controls={dropdownId}
                    onClick={() =>
                      setOpenDropdown((current) =>
                        current === item.label ? null : item.label,
                      )
                    }
                  >
                    <div className="icon-2 w-icon-dropdown-toggle" />
                    <div className="text-block-2">{item.label}</div>
                  </button>
                  <nav
                    id={dropdownId}
                    className="dropdown-list w-dropdown-list"
                  >
                    {item.items.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className={`dropdown-link w-dropdown-link${
                          isActive(pathname, sub.href) ? " w--current" : ""
                        }`}
                        onClick={() => setOpenDropdown(null)}
                      >
                        <div className="nav-dropdown-link-icon w-embed">
                          <NavIcon name={sub.icon} />
                        </div>
                        {sub.label}
                      </Link>
                    ))}
                  </nav>
                </div>
              );
            })}
            <LanguageSwitcher />
          </div>

          <Link href="/kontakt" className="btn-primary w-button">
            Beratung anfragen
          </Link>

          <button
            type="button"
            aria-controls="nav-mobile-panel"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Menü schließen" : "Menü öffnen"}
            className="nav-burger w-button"
            onClick={() => setMobileOpen((value) => !value)}
          >
            <span className="nav-burger-line" />
            <span className="nav-burger-line" />
            <span className="nav-burger-line" />
          </button>
        </div>
      </div>

      <nav
        id="nav-mobile-panel"
        aria-label="Hauptmenü mobil"
        className="nav-mobile"
      >
        {mainNav.map((item) => {
          if (item.type === "link") {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={`m-${item.href}`}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`nav-mobile-link${active ? " w--current" : ""}`}
              >
                {item.label}
              </Link>
            );
          }

          return (
            <div key={`m-${item.label}`}>
              <div className="nav-mobile-label">{item.label}</div>
              {item.items.map((sub) => (
                <Link
                  key={`m-${sub.href}`}
                  href={sub.href}
                  className={`nav-mobile-link nav-mobile-sub${
                    isActive(pathname, sub.href) ? " w--current" : ""
                  }`}
                >
                  {sub.label}
                </Link>
              ))}
            </div>
          );
        })}
        <LanguageSwitcher />
        <Link href="/kontakt" className="nav-mobile-cta">
          Beratung anfragen
        </Link>
      </nav>
    </div>
    </LocalizedContent>
  );
}

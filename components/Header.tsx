"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { NavIcon } from "@/components/icons";
import { mainNav, site } from "@/lib/site";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const baseId = useId();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("nav-open", mobileOpen);
    return () => document.body.classList.remove("nav-open");
  }, [mobileOpen]);

  return (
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

              return (
                <div
                  key={item.label}
                  data-hover="true"
                  className="w-dropdown"
                >
                  <button
                    type="button"
                    className="nav_dropdown_menu w-dropdown-toggle"
                    aria-expanded="false"
                    aria-haspopup="true"
                    aria-controls={dropdownId}
                    onClick={(event) => {
                      // Touch / keyboard: toggle open class on the parent.
                      const root = event.currentTarget.closest(".w-dropdown");
                      if (!root) return;
                      const willOpen = !root.classList.contains("w--open");
                      document
                        .querySelectorAll(".w-dropdown.w--open")
                        .forEach((node) => {
                          if (node !== root) node.classList.remove("w--open");
                        });
                      root.classList.toggle("w--open", willOpen);
                      event.currentTarget.setAttribute(
                        "aria-expanded",
                        willOpen ? "true" : "false",
                      );
                    }}
                    onBlur={(event) => {
                      const root = event.currentTarget.closest(".w-dropdown");
                      // Close when focus leaves the whole dropdown.
                      requestAnimationFrame(() => {
                        if (!root || root.contains(document.activeElement)) {
                          return;
                        }
                        root.classList.remove("w--open");
                        event.currentTarget.setAttribute(
                          "aria-expanded",
                          "false",
                        );
                      });
                    }}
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
                        className="dropdown-link w-dropdown-link"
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
                  className="nav-mobile-link nav-mobile-sub"
                >
                  {sub.label}
                </Link>
              ))}
            </div>
          );
        })}
        <Link href="/kontakt" className="nav-mobile-cta">
          Beratung anfragen
        </Link>
      </nav>
    </div>
  );
}

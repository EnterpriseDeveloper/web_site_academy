import Link from "next/link";
import {
  EmailIcon,
  FacebookIcon,
  InstagramIcon,
  PhoneIcon,
} from "@/components/icons";
import {
  flyerLinks,
  footerNav,
  legalNav,
  moreFlyerLinks,
  site,
} from "@/lib/site";

export function Footer() {
  return (
    <div className="footer-wrap">
      <div className="w-layout-blockcontainer container-footer w-container">
        <div className="footer-grid">
          <div className="footer-col">
            <img
              src={site.logo.src}
              srcSet={site.logo.srcSet}
              sizes="100vw"
              height={150}
              alt={site.name}
              className="footer-logo-mark"
            />
            <p className="footer-text">
              Wir hören zu und helfen weiter – melde dich einfach bei uns.
              Sprachkurse, Weiterbildung und Beratung in Kiel &amp; Hamburg.
            </p>

            <div className="div-block-2">
              <div className="code-embed-3 w-embed">
                <a
                  href={`mailto:${site.email}`}
                  className="email-hover-icon"
                  aria-label={`E-Mail an ${site.email} senden`}
                >
                  <EmailIcon />
                </a>
              </div>
              <a href={`mailto:${site.email}`} className="footer-contact-value">
                {site.email}
              </a>
            </div>

            <div className="div-block-2">
              <div className="code-embed-3 w-embed">
                <a
                  href={`tel:${site.phoneTel}`}
                  className="phone-hover-icon"
                  aria-label={`${site.name} anrufen: ${site.phoneDisplay}`}
                  title={`Jetzt anrufen: ${site.phoneDisplay}`}
                >
                  <PhoneIcon />
                </a>
              </div>
              <p className="footer-contact-value">
                <a href={`tel:${site.phoneTel}`} className="link-47">
                  &nbsp;{site.phoneDisplay}
                </a>
              </p>
            </div>

            <div className="footer-social-row">
              <a
                href={site.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="footer-social-icon w-inline-block"
              >
                <div className="socialmedia w-embed">
                  <FacebookIcon />
                </div>
              </a>
              <a href="#" className="footer-social-icon w-inline-block">
                <div className="socialmedia w-embed">
                  <InstagramIcon />
                </div>
              </a>
            </div>
          </div>

          <div className="footer-col">
            <p className="footer-heading">Navigation</p>
            {footerNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="footer-link footer-link-btn"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="footer-col">
            <p className="footer-heading">Rechtliches</p>
            {legalNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="footer-link footer-link-btn"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="footer-col">
            <p className="footer-heading">Flyer</p>
            {flyerLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="footer-link footer-link-btn"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="footer-col">
            <p className="footer-heading">Weitere Flyer </p>
            {moreFlyerLinks.map((item) =>
              item.href === "#" ? (
                <a key={item.label} href="#" className="footer-link footer-link-btn">
                  {item.label}
                </a>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-link footer-link-btn"
                >
                  {item.label}
                </a>
              ),
            )}
            <img
              src={site.azavSeal}
              loading="lazy"
              alt="AZAV Träger- und Maßnahmezulassung Zertifikat von GZQ Certification"
              className="image-14"
            />
          </div>
        </div>
        <p className="footer-bottom">
          © 2026 Bildungsakademie Kiel. Alle Rechte vorbehalten.
        </p>
      </div>
    </div>
  );
}

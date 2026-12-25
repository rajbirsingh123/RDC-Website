"use client";

import Link from "next/link";
import { FOOTER_COLUMNS, GOOGLE_PROFILE_HREF } from "@/data/footer";
import { SERVICE_AREA_LINKS } from "@/data/nav";
import { T } from "@/lib/i18n/T";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container-xl">
        <div className="footer-top">
          <div className="footer-mark">
            <Link className="footer-logo" href="/" aria-label="Royal Den Capital home">
              {/* Two faces, so the crest never shows mirrored lettering while it turns. */}
              <span className="footer-logo-spin">
                <img src="/assets/rdc-logo.png" alt="" width={480} height={519} />
                <img src="/assets/rdc-logo.png" alt="" width={480} height={519} />
              </span>
            </Link>
            <p className="footer-license">
              <T k="footer_brokerage_license">Royal Den Capital Brokerage Lic No. 13877</T>
            </p>
          </div>
          <div className="footer-contact">
            <p className="footer-name">Royal Den Capital</p>
            <p>
              <T k="footer_tagline">Mortgage and financing advice in Ontario.</T>
            </p>
            <ul>
              <li>
                <i className="bi bi-telephone" aria-hidden="true" />
                <a href="tel:19056091818">905-609-1818</a>
              </li>
              <li>
                <i className="bi bi-whatsapp" aria-hidden="true" />
                <a href="https://wa.me/19056091818" target="_blank" rel="noopener noreferrer">
                  <T k="footer_whatsapp">Message Us on WhatsApp</T>
                </a>
              </li>
              <li>
                <i className="bi bi-envelope" aria-hidden="true" />
                <a href="mailto:info@royaldencapital.ca">info@royaldencapital.ca</a>
              </li>
              <li>
                <i className="bi bi-geo-alt" aria-hidden="true" />
                <a
                  href={GOOGLE_PROFILE_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Unit 1, 2483 Burnhamthorpe Rd W, Oakville ON L6M 4H1
                </a>
              </li>
            </ul>
            <Link className="btn btn-gold" href="/apply/">
              <T k="svc_cta_button">Book a Consultation</T>
            </Link>
            <div className="footer-social">
              <a href="https://instagram.com/royaldencapital" target="_blank" rel="noopener noreferrer">
                <i className="bi bi-instagram" aria-hidden="true" /> Instagram
              </a>
              <a href="https://www.linkedin.com/in/royal-den-capital-57753943a/" target="_blank" rel="noopener noreferrer">
                <i className="bi bi-linkedin" aria-hidden="true" /> LinkedIn
              </a>
            </div>
          </div>
          <nav className="footer-columns" aria-label="Footer">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.headingKey}>
                <h2>
                  <T k={column.headingKey}>{column.heading}</T>
                </h2>
                <ul>
                  {column.links.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href}>
                        <T k={item.labelKey ?? ""}>{item.fallbackLabel}</T>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <p className="footer-areas">
          <strong>
            <T k="footer_serving_label">Serving:</T>
          </strong>{" "}
          {SERVICE_AREA_LINKS.map((item, index) => (
            <span key={item.href}>
              <Link href={item.href}>
                <T k={item.labelKey ?? ""}>{item.fallbackLabel}</T>
              </Link>
              {index < SERVICE_AREA_LINKS.length - 1 ? " · " : " "}
            </span>
          ))}
          <T k="footer_serving_suffix">and across Ontario.</T>
        </p>
        <div className="footer-alliance">
          <a
            href="https://www.mortgagealliance.com/en/"
            target="_blank"
            rel="noopener noreferrer"
            className="alliance-badge"
            aria-label="Mortgage Alliance member (opens mortgagealliance.com)"
          >
            <img src="/assets/mortgage-alliance-logo.svg" alt="Mortgage Alliance" />
          </a>
          <small>
            <T k="footer_license_line">Mortgage Alliance ON Lic No. 10530 - Independently owned and operated</T>
          </small>
        </div>
        <div className="footer-bottom">
          <span>Copyright (c) 2026 | Royal Den Capital. All Rights Reserved.</span>
          <Link href="/terms-and-conditions/">
            <T k="footer_terms">Terms &amp; Conditions</T>
          </Link>
          <Link href="/privacy-policy/">
            <T k="footer_privacy">Privacy Policy</T>
          </Link>
          <a className="footer-credit" href="https://ardy.media/" target="_blank" rel="noopener noreferrer">
            Website Designed By: Ardy Media
          </a>
        </div>
      </div>
    </footer>
  );
}

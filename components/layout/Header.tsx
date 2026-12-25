"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { useHeaderShrink } from "@/hooks/useHeaderShrink";
import { ABOUT_LINKS, INSIGHTS_LINKS, RATES_TOOLS_LINKS, type NavLink as NavLinkData } from "@/data/nav";
import { ALL_SERVICES_HREF, SERVICES_MENU } from "@/data/servicesMenu";
import { isActivePath } from "@/lib/nav/isActivePath";
import { LANGS, VISIBLE_LANGS, useLanguage } from "@/lib/i18n/LanguageContext";
import { T } from "@/lib/i18n/T";

function NavLink({ href, active, className, children }: { href: string; active: boolean; className: string; children: React.ReactNode }) {
  return (
    <Link href={href} className={active ? `${className} active` : className} aria-current={active ? "page" : undefined}>
      {children}
    </Link>
  );
}

interface MenuGroup {
  icon: string;
  navKey: string;
  navLabel: string;
  headingKey: string;
  heading: string;
  items: NavLinkData[];
}

const MENU: MenuGroup[] = [
  ...SERVICES_MENU,
  { icon: "bi-calculator-fill", navKey: "nav_rates_tools", navLabel: "Rates & Tools", headingKey: "nav_rates_tools", heading: "Rates & Tools", items: RATES_TOOLS_LINKS },
  { icon: "bi-lightbulb-fill", navKey: "nav_insights", navLabel: "Insights", headingKey: "nav_insights", heading: "Insights", items: INSIGHTS_LINKS },
  { icon: "bi-people-fill", navKey: "common_nav_about_us", navLabel: "About Us", headingKey: "common_nav_about_us", heading: "About Us", items: ABOUT_LINKS },
];

function MenuDropdown({ group, active }: { group: MenuGroup; active: (href: string) => boolean }) {
  const isActive = group.items.some((item) => active(item.href));
  return (
    <li className="nav-item dropdown services-nav-item">
      <a
        className={isActive ? "nav-link dropdown-toggle active" : "nav-link dropdown-toggle"}
        href="#"
        role="button"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        <T k={group.navKey}>{group.navLabel}</T>
      </a>
      <div className="dropdown-menu services-menu">
        <div className="container-xl services-menu-grid">
          <div className="services-menu-group">
            <p className="services-menu-heading" id={group.headingKey}>
              <i className={`bi ${group.icon}`} aria-hidden="true" />
              <T k={group.headingKey}>{group.heading}</T>
            </p>
            <ul aria-labelledby={group.headingKey}>
              {group.items.map((item) => (
                <li key={item.href}>
                  <NavLink href={item.href} active={active(item.href)} className="dropdown-item">
                    <T k={item.labelKey ?? ""}>{item.fallbackLabel}</T>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
          <div className="services-menu-cta">
            <p className="services-menu-cta-title">
              <T k="svc_cta_title">Not Sure Where to Start?</T>
            </p>
            <p>
              <T k="svc_cta_text">Every engagement begins with a confidential conversation.</T>
            </p>
            <Link className="btn btn-primary" href="/apply/">
              <T k="svc_cta_button">Book a Consultation</T>
            </Link>
            <Link className="services-menu-all" href={ALL_SERVICES_HREF}>
              <T k="svc_view_all">View All Services</T> <i className="bi bi-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </li>
  );
}

export function Header() {
  const pathname = usePathname() || "/";
  const [hash, setHash] = useState("");
  useEffect(() => {
    const syncHash = () => setHash(window.location.hash);
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);
  const { lang, setLang } = useLanguage();
  const active = (href: string) => isActivePath(pathname, hash, href);
  const headerRef = useRef<HTMLElement>(null);
  useHeaderShrink(headerRef);

  /** Links change page without a reload, so the open menu has to be closed by hand. */
  const closeMenus = (event: MouseEvent<HTMLElement>) => {
    const link = (event.target as HTMLElement).closest("a[href]");
    if (!link || link.getAttribute("href") === "#") return;
    (document.activeElement as HTMLElement | null)?.blur();
    event.currentTarget.classList.add("menus-closed");
    if (event.currentTarget.querySelector("#mainNav.show")) {
      event.currentTarget.querySelector<HTMLButtonElement>(".navbar-toggler")?.click();
    }
  };
  const allowMenus = (event: MouseEvent<HTMLElement>) => event.currentTarget.classList.remove("menus-closed");

  return (
    <header className="site-header" ref={headerRef}>
      <div className="top-strip">
        <div className="container-xl d-flex flex-wrap align-items-center justify-content-center justify-content-lg-between gap-2">
          <div className="d-flex align-items-center gap-2">
            <span>
              <T k="common_topstrip_license">Royal Den Capital Brokerage Lic No. 13877</T>
            </span>
          </div>
          <div className="d-flex flex-wrap align-items-center justify-content-center gap-3">
            <a href="tel:19056091818">
              <i className="bi bi-telephone-fill" /> 905-609-1818
            </a>
            <a href="mailto:info@royaldencapital.ca">
              <i className="bi bi-envelope-fill" /> <span className="top-strip-email">info@royaldencapital.ca</span>
            </a>
            <a className="top-strip-social" href="https://instagram.com/royaldencapital" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <i className="bi bi-instagram" aria-hidden="true" />
            </a>
            <a className="top-strip-social" href="https://www.linkedin.com/in/royal-den-capital-57753943a/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <i className="bi bi-linkedin" aria-hidden="true" />
            </a>
            <div className="dropdown lang-switcher-item">
              <button className="lang-switcher-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false" aria-label="Select language">
                <i className="bi bi-globe2" /> <span className="lang-switcher-current">{LANGS[lang].short}</span>
              </button>
              <ul className="dropdown-menu lang-switcher-menu dropdown-menu-end">
                {VISIBLE_LANGS.map((code) => (
                  <li key={code}>
                    <button
                      type="button"
                      className={lang === code ? "dropdown-item lang-option is-active" : "dropdown-item lang-option"}
                      onClick={() => setLang(code)}
                    >
                      {LANGS[code].label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <nav className="navbar navbar-expand-lg bg-white" aria-label="Main" onClick={closeMenus} onMouseEnter={allowMenus} onMouseLeave={allowMenus}>
        <div className="container-xl">
          <Link className="navbar-brand d-flex align-items-center gap-2" href="/" aria-label="Royal Den Capital home">
            <img src="/assets/rdc-logo.png" alt="Royal Den Capital logo" width={68} height={72} />
            <span>Royal Den Capital</span>
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNav"
            aria-controls="mainNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="mainNav">
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
              {MENU.map((group) => (
                <MenuDropdown key={group.navKey} group={group} active={active} />
              ))}
              <li className="nav-item nav-cta ms-lg-2">
                <Link className="btn btn-primary" href="/apply/">
                  <T k="svc_cta_button">Book a Consultation</T>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}

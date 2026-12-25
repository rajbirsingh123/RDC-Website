import Link from "next/link";
import { ALL_SERVICES_HREF, SERVICES_MENU } from "@/data/servicesMenu";
import { T } from "@/lib/i18n/T";

/** Services shown per card; the main menu lists the full set. */
const ITEMS_PER_CARD = 4;

export function ServicesOverview() {
  return (
    <section className="services-section services-overview" id="mortgages">
      <div className="container-xl">
        <div className="services-overview-heading">
          <div>
            <p className="section-kicker">
              <T k="svc_home_kicker">Our Services</T>
            </p>
            <h2>
              <T k="svc_home_title">One Advisory Relationship. Every Kind of Capital.</T>
            </h2>
          </div>
          <Link className="services-overview-all" href={ALL_SERVICES_HREF}>
            <T k="svc_view_all">View All Services</T> <i className="bi bi-arrow-right" aria-hidden="true" />
          </Link>
        </div>
        <div className="services-overview-grid">
          {SERVICES_MENU.map((group) => (
            <article className="services-overview-card" key={group.headingKey}>
              <img src={group.image} alt="" loading="lazy" />
              <div className="services-overview-body">
                <h3>
                  <i className={`bi ${group.icon}`} aria-hidden="true" />
                  <Link href={group.href}>
                    <T k={group.headingKey}>{group.heading}</T>
                  </Link>
                </h3>
                <p>
                  <T k={group.descriptionKey}>{group.description}</T>
                </p>
                <ul>
                  {group.items.slice(0, ITEMS_PER_CARD).map((item) => (
                    <li key={item.labelKey}>
                      <Link href={item.href}>
                        <T k={item.labelKey}>{item.fallbackLabel}</T>
                        <i className="bi bi-chevron-right" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

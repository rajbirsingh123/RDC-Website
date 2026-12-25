import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { RevealMain } from "@/components/ui/RevealMain";
import { MORTGAGES, mortgageHref } from "@/data/mortgages";
import { SERVICES, serviceHref } from "@/data/services";
import { SERVICES_MENU } from "@/data/servicesMenu";
import { T } from "@/lib/i18n/T";
import { DEFAULT_OG_IMAGE, absoluteUrl, breadcrumbJsonLd } from "@/lib/seo/site";
import { BannerVideo } from "@/components/ui/BannerVideo";
import { TalkBand } from "@/components/ui/TalkBand";
import { PEOPLE } from "@/data/people";

const TITLE = "Mortgage and Financing Services | Royal Den Capital";
const DESCRIPTION =
  "Residential, commercial, and specialized financing in Ontario from Royal Den Capital, from a first home purchase to private lending and business acquisitions.";
const URL = absoluteUrl("/services/");

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, images: [DEFAULT_OG_IMAGE] },
  twitter: { title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE] },
};

/** One-line summary for each service, taken from the page it links to. */
const SUMMARIES = new Map([
  ...SERVICES.map((service) => [serviceHref(service.slug), { key: service.leadKey, fallback: service.lead }] as const),
  ...MORTGAGES.map((mortgage) => [mortgageHref(mortgage.slug), mortgage.hero.lead] as const),
]);

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services/" },
        ])}
      />
      <RevealMain id="services-page">
        <section className="page-hero">
          <BannerVideo name="document-review" />
          <div className="container-xl text-center">
            <h1>
              <T k="svc_home_kicker">Our Services</T>
            </h1>
            <p className="page-lead">
              <T k="svc_home_title">One Advisory Relationship. Every Kind of Capital.</T>
            </p>
          </div>
        </section>
        {SERVICES_MENU.map((group, index) => (
          <section className={index % 2 ? "service-section service-section-soft" : "service-section"} id={group.id} key={group.id}>
            <div className="container-xl">
              <h2 className="service-group-title">
                <i className={`bi ${group.icon}`} aria-hidden="true" />
                <T k={group.headingKey}>{group.heading}</T>
              </h2>
              <p className="service-intro">
                <T k={group.descriptionKey}>{group.description}</T>
              </p>
              <div className="service-links">
                {group.items.map((item) => {
                  const summary = SUMMARIES.get(item.href);
                  return (
                    <Link href={item.href} key={item.labelKey}>
                      <h3>
                        <T k={item.labelKey}>{item.fallbackLabel}</T>
                      </h3>
                      {summary ? (
                        <p>
                          <T k={summary.key}>{summary.fallback}</T>
                        </p>
                      ) : null}
                      <i className="bi bi-arrow-right" aria-hidden="true" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        ))}
        <TalkBand photo={PEOPLE.advisorClient} />
      </RevealMain>
    </>
  );
}

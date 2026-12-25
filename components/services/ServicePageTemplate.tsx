import Link from "next/link";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { RevealMain } from "@/components/ui/RevealMain";
import { SERVICES, serviceHref, type ServicePageData } from "@/data/services";
import { SERVICES_MENU } from "@/data/servicesMenu";
import { T } from "@/lib/i18n/T";
import { ContentVideo } from "@/components/ui/ContentVideo";
import { contentVideoAt } from "@/data/contentVideos";
import { FacePhoto } from "@/components/ui/FacePhoto";
import { personPhotoAt } from "@/data/people";

function CheckPanel({ titleKey, title, icon, items, note }: { titleKey: string; title: string; icon: string; items: string[]; note?: boolean }) {
  return (
    <article className={note ? "service-panel service-panel-note" : "service-panel"}>
      <h3>
        <i className={`bi ${icon}`} aria-hidden="true" />
        <T k={titleKey}>{title}</T>
      </h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  );
}

/** Shared structure for every /services/<slug>/ page. The page's group and related links come from the main menu data. */
export function ServicePageTemplate({ data }: { data: ServicePageData }) {
  const href = serviceHref(data.slug);
  const group = SERVICES_MENU.find((g) => g.items.some((item) => item.href === href));
  const menuItem = group?.items.find((item) => item.href === href);
  const related = group?.items.filter((item) => item.href !== href) ?? [];

  return (
    <RevealMain id="service-page">
      <section className="mortgage-detail-hero service-hero">
        <div className="container-xl">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              {group ? (
                <p className="section-kicker">
                  <T k={group.headingKey}>{group.heading}</T>
                </p>
              ) : null}
              <h1>
                <T k={menuItem?.labelKey ?? ""}>{data.title}</T>
              </h1>
              <p className="hero-lead">
                <T k={data.leadKey}>{data.lead}</T>
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link className="btn btn-gold btn-lg" href="/apply/">
                  <T k="svc_cta_button">Book a Consultation</T>
                </Link>
                <a className="btn btn-outline-primary btn-lg" href="tel:19056091818">
                  <i className="bi bi-telephone-fill" aria-hidden="true" /> 905-609-1818
                </a>
              </div>
            </div>
            <div className="col-lg-6">
              <img className="mortgage-detail-image" src={data.image.src} alt={data.image.alt} />
            </div>
          </div>
        </div>
      </section>

      <section className="service-section">
        <div className="container-xl">
          <div className="text-with-media">
            <p className="service-intro">{data.intro}</p>
            <ContentVideo name={contentVideoAt(SERVICES.indexOf(data))} />
          </div>
          <dl className="service-facts">
            {data.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
          <div className="service-panels">
            <CheckPanel titleKey="svp_advise" title="Where We Advise" icon="bi-compass" items={data.advise} />
            <CheckPanel titleKey="svp_audience" title="Who This Is For" icon="bi-person-check" items={data.audience} />
          </div>
        </div>
      </section>

      <section className="service-section service-section-soft">
        <div className="container-xl">
          <h2>
            <T k="svp_how">How It Works</T>
          </h2>
          <ol className="service-steps">
            {data.steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="service-section">
        <div className="container-xl">
          <h2>
            <T k="svp_requirements">Requirements</T>
          </h2>
          <div className="service-panels">
            <CheckPanel titleKey="svp_review" title="What Lenders Review" icon="bi-search" items={data.lendersReview} />
            <CheckPanel titleKey="svp_documents" title="Documents to Prepare" icon="bi-folder2-open" items={data.documents} />
          </div>
          <h2 className="service-subheading">
            <T k="svp_costs_title">Costs and Considerations</T>
          </h2>
          <div className="service-panels">
            <CheckPanel titleKey="svp_costs" title="Costs to Expect" icon="bi-receipt" items={data.costs} />
            <CheckPanel titleKey="svp_good" title="Good to Know" icon="bi-info-circle" items={data.goodToKnow} note />
          </div>
        </div>
      </section>

      <section className="service-section service-section-soft">
        <div className="container-xl">
          <h2 className="text-center">
            <T k="svp_faq">Frequently Asked Questions</T>
          </h2>
          <FaqAccordion
            id="serviceFaq"
            items={data.faq.map((item, index) => ({ id: `q${index + 1}`, questionKey: "", question: item.question, answerKey: "", answer: item.answer }))}
          />
        </div>
      </section>

      <section className="mortgage-detail-cta">
        <div className="container-xl">
          <div className="detail-cta-panel detail-cta-photo">
            <FacePhoto photo={personPhotoAt(SERVICES.indexOf(data))} />
            <div>
              <h2>
                <T k="svp_cta_title">Let&apos;s Discuss Your Objectives</T>
              </h2>
              <p>
                <T k="svp_cta_text">Speak with our team about how this fits your wider plans.</T>
              </p>
            </div>
            <Link className="btn btn-gold btn-lg" href="/apply/">
              <T k="svc_cta_button">Book a Consultation</T>
            </Link>
          </div>
        </div>
      </section>

      <section className="related-mortgages">
        <div className="container-xl">
          <div className="section-heading text-center">
            <h2>
              <T k="svp_related">Related Services</T>
            </h2>
          </div>
          <div className="related-mortgage-links">
            {related.map((item) => (
              <Link href={item.href} key={item.labelKey}>
                <span>
                  <T k={item.labelKey}>{item.fallbackLabel}</T>
                </span>
                <i className="bi bi-arrow-right" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </RevealMain>
  );
}

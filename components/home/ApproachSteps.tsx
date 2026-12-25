"use client";

import Link from "next/link";
import { useState } from "react";
import { FacePhoto } from "@/components/ui/FacePhoto";
import { APPROACH_STEPS } from "@/data/approachSteps";
import { PEOPLE } from "@/data/people";
import { useT } from "@/lib/i18n/T";

/** One photo per step, in order. */
const PHOTOS = [PEOPLE.advisorThumbsUp, PEOPLE.advisorClient, PEOPLE.teamMeeting, PEOPLE.advisorsPhone, PEOPLE.teamCelebrating];

export function ApproachSteps() {
  const t = useT();
  const [index, setIndex] = useState(0);
  const step = APPROACH_STEPS[index];
  const last = APPROACH_STEPS.length - 1;

  return (
    <section className="approach-section" aria-labelledby="approach-title">
      <div className="container-xl">
        <div className="services-overview-heading">
          <div>
            <p className="section-kicker">{t("nav_approach", "Our Approach")}</p>
            <h2 id="approach-title">{t("appr_title", "Five Steps. One Clear Plan.")}</h2>
          </div>
          <Link className="services-overview-all" href="/about-us/#why-rdc">
            {t("appr_link", "How We Work")} <i className="bi bi-arrow-right" aria-hidden="true" />
          </Link>
        </div>
        <ol className="approach-steps">
          {APPROACH_STEPS.map((item, i) => (
            <li key={item.title.key}>
              <button type="button" className={i === index ? "is-active" : undefined} aria-current={i === index ? "step" : undefined} onClick={() => setIndex(i)}>
                <span className="approach-number">{String(i + 1).padStart(2, "0")}</span>
                <span className="approach-label">{t(item.title.key, item.title.fallback)}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="approach-card">
          <div className="approach-body" aria-live="polite">
            <FacePhoto photo={PHOTOS[index % PHOTOS.length]} />
            <div>
              <p className="approach-count">
                {t("appr_step", "Step")} {index + 1} / {APPROACH_STEPS.length}
              </p>
              <h3>{t(step.title.key, step.title.fallback)}</h3>
              <p>{t(step.text.key, step.text.fallback)}</p>
            </div>
            <ul>
              {step.details.map((detail) => (
                <li key={detail.key}>
                  <i className="bi bi-check-circle-fill" aria-hidden="true" />
                  {t(detail.key, detail.fallback)}
                </li>
              ))}
            </ul>
          </div>
          <div className="approach-nav">
            <button type="button" className="btn btn-outline-secondary" disabled={index === 0} onClick={() => setIndex(index - 1)}>
              <i className="bi bi-arrow-left" aria-hidden="true" /> {t("appr_back", "Back")}
            </button>
            {index < last ? (
              <button type="button" className="btn btn-primary" onClick={() => setIndex(index + 1)}>
                {t("appr_next", "Next Step")} <i className="bi bi-arrow-right" aria-hidden="true" />
              </button>
            ) : (
              <Link className="btn btn-primary" href="/apply/">
                {t("svc_cta_button", "Book a Consultation")}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

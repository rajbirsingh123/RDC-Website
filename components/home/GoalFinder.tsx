"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { FacePhoto } from "@/components/ui/FacePhoto";
import { GOALS } from "@/data/goalFinder";
import { PEOPLE } from "@/data/people";
import { useT } from "@/lib/i18n/T";

/** One photo per goal, in tab order. */
const PHOTOS = [PEOPLE.advisorClient, PEOPLE.advisorsPhone, PEOPLE.advisorThumbsUp, PEOPLE.teamMeeting, PEOPLE.advisorSmiling];

export function GoalFinder() {
  const t = useT();
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const goal = GOALS[activeIndex];

  const onKeyDown = (event: KeyboardEvent) => {
    const last = GOALS.length - 1;
    const next = {
      ArrowRight: activeIndex === last ? 0 : activeIndex + 1,
      ArrowLeft: activeIndex === 0 ? last : activeIndex - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section className="goal-finder-section" aria-labelledby="goal-finder-title">
      <div className="container-xl">
        <div className="goal-finder">
          <h2 className="goal-finder-title" id="goal-finder-title">
            {t("goal_title", "What Would You Like to Do?")}
          </h2>
          <div className="goal-finder-tabs" role="tablist" aria-labelledby="goal-finder-title" onKeyDown={onKeyDown}>
            {GOALS.map((item, index) => (
              <button
                key={item.id}
                id={`goal-tab-${item.id}`}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-controls="goal-panel"
                tabIndex={index === activeIndex ? 0 : -1}
                className={index === activeIndex ? "is-active" : undefined}
                onClick={() => setActiveIndex(index)}
              >
                <i className={`bi ${item.icon}`} aria-hidden="true" />
                <span>{t(item.tab.key, item.tab.fallback)}</span>
              </button>
            ))}
          </div>
          <div className="goal-finder-panel" id="goal-panel" role="tabpanel" aria-labelledby={`goal-tab-${goal.id}`}>
            <FacePhoto photo={PHOTOS[activeIndex % PHOTOS.length]} />
            <div className="goal-finder-copy">
              <h3>{t(goal.title.key, goal.title.fallback)}</h3>
              <p>{t(goal.text.key, goal.text.fallback)}</p>
              <Link className="btn btn-gold" href={goal.cta.href}>
                {t(goal.cta.label.key, goal.cta.label.fallback)}
              </Link>
            </div>
            <ul className="goal-finder-links">
              {goal.links.map((link) => (
                <li key={link.label.key}>
                  <Link href={link.href}>
                    {t(link.label.key, link.label.fallback)} <i className="bi bi-chevron-right" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

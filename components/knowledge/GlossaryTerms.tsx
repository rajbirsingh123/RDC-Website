"use client";

import Link from "next/link";
import { useState } from "react";
import { GLOSSARY_TERMS } from "@/data/glossaryTerms";
import { T, useT } from "@/lib/i18n/T";

/** Mortgage terms with a search box that narrows the list as the visitor types. */
export function GlossaryTerms() {
  const t = useT();
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const terms = GLOSSARY_TERMS.filter((term) => !search || `${t(term.dtKey, term.dt)} ${t(term.ddKey, term.dd)}`.toLowerCase().includes(search));

  return (
    <>
      <input
        className="form-control form-control-lg glossary-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={t("gl_search", "Search a Term")}
        aria-label={t("gl_search", "Search a Term")}
      />
      <dl className="glossary-list glossary-terms">
        {terms.map((term) => (
          <div key={term.dtKey}>
            <dt>
              {term.href ? (
                <Link href={term.href}>
                  <T k={term.dtKey}>{term.dt}</T>
                </Link>
              ) : (
                <T k={term.dtKey}>{term.dt}</T>
              )}
            </dt>
            <dd>
              <T k={term.ddKey}>{term.dd}</T>
            </dd>
          </div>
        ))}
      </dl>
      <p role="status">{terms.length === 0 ? t("gl_no_match", "No matching terms. Try another word.") : ""}</p>
    </>
  );
}

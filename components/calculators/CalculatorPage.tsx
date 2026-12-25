import type { ReactNode } from "react";
import { JsonLd } from "@/components/seo/JsonLd";
import { RevealMain } from "@/components/ui/RevealMain";
import { CALCULATORS, type CalculatorInfo } from "@/data/calculators";
import { T } from "@/lib/i18n/T";
import { breadcrumbJsonLd } from "@/lib/seo/site";
import { TalkBand } from "@/components/ui/TalkBand";
import { personPhotoAt } from "@/data/people";

export function CalculatorPage({ info, children }: { info: CalculatorInfo; children: ReactNode }) {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: info.title, path: `/${info.slug}/` },
        ])}
      />
      <RevealMain id="calculator-page">
        <section className="calculator-clean-hero">
          <div className="container-xl">
            <h1>
              <T k={info.titleKey}>{info.title}</T>
            </h1>
            <p>
              <T k={info.leadKey}>{info.lead}</T>
            </p>
          </div>
        </section>
        <section className="advanced-calculator-section">
          <div className="container-xl">
            {children}
            <div className="calc-notes">
              <h2>
                <T k="cx_how">How This Estimate Works</T>
              </h2>
              <div>
                {info.notes.map((note) => (
                  <div key={note.titleKey}>
                    <h3>
                      <T k={note.titleKey}>{note.title}</T>
                    </h3>
                    <p>
                      <T k={note.textKey}>{note.text}</T>
                    </p>
                  </div>
                ))}
              </div>
              <p>
                <T k="cx_disclaimer">
                  Estimates only. Not tax or legal advice, a rate offer, or a mortgage approval. Confirm the amounts with your lawyer and lender.
                </T>
              </p>
            </div>
          </div>
        </section>
        <TalkBand photo={personPhotoAt(CALCULATORS.indexOf(info))} />
      </RevealMain>
    </>
  );
}

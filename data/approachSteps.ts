import type { I18nText } from "@/data/mortgages";

export interface ApproachStep {
  title: I18nText;
  text: I18nText;
  details: I18nText[];
}

const step = (n: number, title: string, text: string, details: string[]): ApproachStep => ({
  title: { key: `appr_${n}_title`, fallback: title },
  text: { key: `appr_${n}_text`, fallback: text },
  details: details.map((fallback, index) => ({ key: `appr_${n}_d${index + 1}`, fallback })),
});

/** Homepage "Five Steps. One Clear Plan." section. */
export const APPROACH_STEPS: ApproachStep[] = [
  step(1, "Understand", "We begin by understanding your financial objectives, requirements, and timelines before any product or rate is discussed.", [
    "Your short- and long-term goals for the property or business",
    "Timelines, constraints, and what success looks like",
    "Existing lending relationships and commitments",
  ]),
  step(2, "Assess", "We evaluate your full financial position, identifying the opportunities and challenges that will shape the financing.", [
    "Income, assets, liabilities, and credit",
    "The property or business: value, income, and condition",
    "How lenders are likely to view the file, and why",
  ]),
  step(3, "Strategize", "We develop a tailored financing strategy that serves the wider plan, not just the immediate transaction.", [
    "Term, amortization, and rate type weighed against your plans",
    "Sequencing of purchases, sales, refinances, and renewals",
    "Preserving flexibility and future borrowing capacity",
  ]),
  step(4, "Structure", "We identify the most suitable lending solutions across our network and negotiate terms on your behalf.", [
    "Lender selection across banks, credit unions, and alternative lenders",
    "Negotiating rate, fees, prepayment, and conditions",
    "A clear comparison of options and total cost before you commit",
  ]),
  step(5, "Execute", "We coordinate the process through to completion, working with lenders, lawyers, appraisers, and your advisors.", [
    "Documentation, conditions, and lender commitment",
    "Coordination with your lawyer, accountant, and appraiser",
    "A point of contact from approval to funding, and at renewal",
  ]),
];

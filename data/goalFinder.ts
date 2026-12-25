import type { I18nText } from "@/data/mortgages";

export interface GoalLink {
  href: string;
  label: I18nText;
}

export interface Goal {
  id: string;
  icon: string;
  tab: I18nText;
  title: I18nText;
  text: I18nText;
  cta: GoalLink;
  links: GoalLink[];
}

const t = (key: string, fallback: string): I18nText => ({ key, fallback });

/** Homepage "What Would You Like to Do?" tabs. */
export const GOALS: Goal[] = [
  {
    id: "buy",
    icon: "bi-house-door",
    tab: t("goal_buy_tab", "Buy a Home"),
    title: t("goal_buy_title", "Buying a Home"),
    text: t("goal_buy_text", "Know your budget, compare lenders, and get pre-approved before you make an offer."),
    cta: { href: "/apply/", label: t("goal_buy_cta", "Apply for Pre-Approval") },
    links: [
      { href: "/services/home-purchase-financing/", label: t("goal_buy_l1", "Home Purchase Financing") },
      { href: "/mortgage-affordability-calculator/", label: t("goal_buy_l2", "Affordability Calculator") },
      { href: "/knowledge-hub/first-time-home-buyer-programs-canada/", label: t("goal_buy_l3", "First-Time Buyer Programs") },
    ],
  },
  {
    id: "renew",
    icon: "bi-arrow-left-right",
    tab: t("goal_renew_tab", "Renew or Switch"),
    title: t("goal_renew_title", "Renewing or Switching"),
    text: t("goal_renew_text", "Review your options before your renewal date instead of signing the first offer you receive."),
    cta: { href: "/contact-us/", label: t("goal_renew_cta", "Book a Renewal Review") },
    links: [
      { href: "/services/mortgage-transfers/", label: t("goal_renew_l1", "Renewals and Transfers") },
      { href: "/knowledge-hub/mortgage-renewal-guide/", label: t("goal_renew_l2", "Mortgage Renewal Guide") },
      { href: "/mortgage-payment-calculator/", label: t("goal_renew_l3", "Payment Calculator") },
    ],
  },
  {
    id: "refinance",
    icon: "bi-arrow-repeat",
    tab: t("goal_refi_tab", "Refinance"),
    title: t("goal_refi_title", "Refinancing or Using Equity"),
    text: t("goal_refi_text", "Consolidate debt, fund a renovation, or access equity with a structure that fits your plans."),
    cta: { href: "/contact-us/", label: t("goal_refi_cta", "Talk to Our Team") },
    links: [
      { href: "/mortgages/refinance/", label: t("svc_refinancing", "Mortgage Refinancing") },
      { href: "/knowledge-hub/heloc-vs-refinance/", label: t("goal_refi_l2", "HELOC vs. Refinance") },
      { href: "/services/self-employed-financing/", label: t("svc_self_employed", "Self-Employed Financing") },
    ],
  },
  {
    id: "invest",
    icon: "bi-houses",
    tab: t("goal_invest_tab", "Investment Portfolio"),
    title: t("svc_investment", "Investment Properties"),
    text: t("goal_invest_text", "Financing for rentals and multi-unit buildings, structured around income and long-term growth."),
    cta: { href: "/contact-us/", label: t("goal_invest_cta", "Discuss Your Portfolio") },
    links: [
      { href: "/services/investment-property-financing/", label: t("goal_invest_l1", "Investment Property Financing") },
      { href: "/services/multi-unit-residential-financing/", label: t("svc_multi_unit", "Multi-Unit Residential") },
      { href: "/services/income-producing-property-financing/", label: t("svc_income_producing", "Income-Producing Properties") },
    ],
  },
  {
    id: "business",
    icon: "bi-building",
    tab: t("goal_business_tab", "Business"),
    title: t("goal_business_title", "Commercial and Business"),
    text: t("goal_business_text", "Commercial mortgages, acquisitions, and construction financing for business owners and developers."),
    cta: { href: "/contact-us/", label: t("goal_business_cta", "Speak With Commercial") },
    links: [
      { href: "/mortgages/commercial-mortgages/", label: t("svc_commercial_mortgages", "Commercial Mortgages") },
      { href: "/services/business-acquisition-financing/", label: t("goal_business_l2", "Business Acquisition Financing") },
      { href: "/mortgages/construction-financing/", label: t("svc_construction", "Construction Financing") },
    ],
  },
];

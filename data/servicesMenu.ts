import type { NavLink } from "@/data/nav";

export interface ServicesMenuItem extends NavLink {
  labelKey: string;
}

export interface ServicesMenuGroup {
  /** Section id on the /services/ page. */
  id: string;
  icon: string;
  /** Short label in the main menu; the heading is shown inside the panel. */
  navKey: string;
  navLabel: string;
  headingKey: string;
  heading: string;
  /** Overview page, summary and photo for the home page card. */
  href: string;
  descriptionKey: string;
  description: string;
  image: string;
  items: ServicesMenuItem[];
}

export const ALL_SERVICES_HREF = "/services/";

const COMMERCIAL_HREF = "/mortgages/commercial-mortgages/";

/** Main menu service groups, each opening its own full-width panel. */
export const SERVICES_MENU: ServicesMenuGroup[] = [
  {
    id: "residential",
    icon: "bi-house-heart-fill",
    navKey: "svc_nav_residential",
    navLabel: "Residential",
    headingKey: "svc_residential",
    heading: "Residential Financing",
    href: "/services/#residential",
    descriptionKey: "svc_residential_desc",
    description: "Advice for homeowners, buyers, and investors, from a first purchase to a multi-property portfolio.",
    image: "/assets/mortgages/second-home.jpg",
    items: [
      { href: "/services/home-purchase-financing/", labelKey: "svc_home_purchases", fallbackLabel: "Home Purchases" },
      { href: "/mortgages/refinance/", labelKey: "svc_refinancing", fallbackLabel: "Mortgage Refinancing" },
      { href: "/services/mortgage-transfers/", labelKey: "svc_transfers", fallbackLabel: "Mortgage Transfers" },
      { href: "/services/investment-property-financing/", labelKey: "svc_investment", fallbackLabel: "Investment Properties" },
      { href: "/services/self-employed-financing/", labelKey: "svc_self_employed", fallbackLabel: "Self-Employed Financing" },
      { href: "/services/alternative-lending/", labelKey: "svc_alt_lending", fallbackLabel: "Alternative Lending" },
    ],
  },
  {
    id: "commercial",
    icon: "bi-building-fill-check",
    navKey: "svc_nav_commercial",
    navLabel: "Commercial",
    headingKey: "svc_commercial",
    heading: "Commercial Financing",
    href: "/services/#commercial",
    descriptionKey: "svc_commercial_desc",
    description: "Capital structures for commercial property, development, and business acquisitions.",
    image: "/assets/mortgages/commercial-mortgages.jpg",
    items: [
      { href: COMMERCIAL_HREF, labelKey: "svc_commercial_mortgages", fallbackLabel: "Commercial Mortgages" },
      { href: "/services/business-acquisition-financing/", labelKey: "svc_acquisitions", fallbackLabel: "Business Acquisitions" },
      { href: "/services/commercial-refinancing/", labelKey: "svc_commercial_refinancing", fallbackLabel: "Commercial Refinancing" },
      { href: "/mortgages/construction-financing/", labelKey: "svc_construction", fallbackLabel: "Construction Financing" },
      { href: "/services/multi-unit-residential-financing/", labelKey: "svc_multi_unit", fallbackLabel: "Multi-Unit Residential" },
      { href: "/services/income-producing-property-financing/", labelKey: "svc_income_producing", fallbackLabel: "Income-Producing Properties" },
    ],
  },
  {
    id: "specialized",
    icon: "bi-diagram-3-fill",
    navKey: "svc_specialized",
    navLabel: "Specialized Financial Solutions",
    headingKey: "svc_specialized",
    heading: "Specialized Financial Solutions",
    href: "/services/#specialized",
    descriptionKey: "svc_specialized_desc",
    description: "Private, alternative, and bespoke financing for situations conventional lending does not fit.",
    image: "/assets/about-office.jpg",
    items: [
      { href: "/services/private-lending/", labelKey: "svc_private", fallbackLabel: "Private Lending" },
      { href: "/services/alternative-financing/", labelKey: "svc_alt_financing", fallbackLabel: "Alternative Financing" },
      { href: "/services/complex-transactions/", labelKey: "svc_complex", fallbackLabel: "Complex Transactions" },
      { href: "/services/business-financing/", labelKey: "svc_business", fallbackLabel: "Business Financing" },
      { href: "/services/customized-lending-strategies/", labelKey: "svc_customized", fallbackLabel: "Customized Lending Strategies" },
    ],
  },
];

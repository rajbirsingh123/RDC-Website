export interface NavLink {
  href: string;
  labelKey?: string;
  fallbackLabel: string;
}

export const RATES_TOOLS_LINKS: NavLink[] = [
  { href: "/#rates", labelKey: "nav_todays_rates", fallbackLabel: "Today's Rates" },
  { href: "/mortgage-scenario-planner/", labelKey: "cx_nav_scenario", fallbackLabel: "Scenario Planner" },
  { href: "/mortgage-payment-calculator/", labelKey: "common_calc_payment", fallbackLabel: "Mortgage Payment Calculator" },
  { href: "/mortgage-affordability-calculator/", labelKey: "common_calc_affordability", fallbackLabel: "Mortgage Affordability Calculator" },
  { href: "/land-transfer-tax-calculator/", labelKey: "cx_ltt_h1", fallbackLabel: "Land Transfer Tax Calculator" },
  { href: "/mortgage-insurance-calculator/", labelKey: "cx_ins_h1", fallbackLabel: "Mortgage Insurance Calculator" },
  { href: "/closing-costs-calculator/", labelKey: "cx_closing_h1", fallbackLabel: "Closing Costs Calculator" },
];

export const INSIGHTS_LINKS: NavLink[] = [
  { href: "/knowledge-hub/", labelKey: "common_nav_knowledge_hub", fallbackLabel: "Knowledge Hub" },
  { href: "/mortgage-glossary/", labelKey: "common_mortgage_glossary", fallbackLabel: "Mortgage Glossary" },
  { href: "/events/", labelKey: "nav_events", fallbackLabel: "Events" },
];

export const ABOUT_LINKS: NavLink[] = [
  { href: "/about-us/", labelKey: "common_nav_about_us", fallbackLabel: "About Us" },
  { href: "/about-us/#story", labelKey: "common_nav_our_story", fallbackLabel: "Our Story" },
  { href: "/about-us/#why-rdc", labelKey: "nav_approach", fallbackLabel: "Our Approach" },
  { href: "/careers/", labelKey: "common_nav_careers", fallbackLabel: "Careers" },
  { href: "/contact-us/", labelKey: "common_nav_contact_us", fallbackLabel: "Contact Us" },
];

/** /mortgage-broker/<slug>/ local landing pages — shown in the footer's "Areas We Serve" list. */
export const SERVICE_AREA_LINKS: NavLink[] = [
  { href: "/mortgage-broker/oakville/", labelKey: "common_area_oakville", fallbackLabel: "Oakville" },
  { href: "/mortgage-broker/mississauga/", labelKey: "common_area_mississauga", fallbackLabel: "Mississauga" },
  { href: "/mortgage-broker/burlington/", labelKey: "common_area_burlington", fallbackLabel: "Burlington" },
  { href: "/mortgage-broker/milton/", labelKey: "common_area_milton", fallbackLabel: "Milton" },
  { href: "/mortgage-broker/brampton/", labelKey: "common_area_brampton", fallbackLabel: "Brampton" },
  { href: "/mortgage-broker/hamilton/", labelKey: "common_area_hamilton", fallbackLabel: "Hamilton" },
  { href: "/mortgage-broker/vaughan/", labelKey: "common_area_vaughan", fallbackLabel: "Vaughan" },
  { href: "/mortgage-broker/richmond-hill/", labelKey: "common_area_richmond_hill", fallbackLabel: "Richmond Hill" },
  { href: "/mortgage-broker/markham/", labelKey: "common_area_markham", fallbackLabel: "Markham" },
];

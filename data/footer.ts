import { ABOUT_LINKS, INSIGHTS_LINKS, RATES_TOOLS_LINKS, type NavLink } from "@/data/nav";
import { SERVICES_MENU } from "@/data/servicesMenu";

export interface FooterColumn {
  headingKey: string;
  heading: string;
  links: NavLink[];
}

/** Google business profile with reviews and directions. Every address on the site links here. */
export const GOOGLE_PROFILE_HREF = "https://share.google/jJzih4IxlBG8I22Vy";

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    headingKey: "common_footer_services_heading",
    heading: "Services",
    links: [
      ...SERVICES_MENU.map((group) => ({ href: group.href, labelKey: group.headingKey, fallbackLabel: group.heading })),
      { href: "/full-service-mortgage-solution/", labelKey: "common_nav_mortgages", fallbackLabel: "Mortgage Solutions" },
      { href: "/services/", labelKey: "footer_all_services", fallbackLabel: "All Services" },
    ],
  },
  { headingKey: "footer_rates_heading", heading: "Rates & Calculators", links: RATES_TOOLS_LINKS },
  { headingKey: "footer_resources_heading", heading: "Resources", links: INSIGHTS_LINKS },
  { headingKey: "footer_company_heading", heading: "Company", links: ABOUT_LINKS },
];

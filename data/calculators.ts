export interface CalculatorInfo {
  slug: string;
  titleKey: string;
  title: string;
  leadKey: string;
  lead: string;
  description: string;
  notes: Array<{ titleKey: string; title: string; textKey: string; text: string }>;
}

/* Tax and premium rates in this copy match lib/mortgageMath.ts: update both together. */

export const SCENARIO_CALCULATOR: CalculatorInfo = {
  slug: "mortgage-scenario-planner",
  titleKey: "cx_scenario_h1",
  title: "Mortgage Scenario Planner",
  leadKey: "cx_scenario_lead",
  lead: "Compare three plans side by side. Move a slider and every number updates.",
  description: "Compare three mortgage plans side by side. Change the down payment, interest rate, amortization, and loan amount and see the payment and interest cost.",
  notes: [
    {
      titleKey: "cx_scenario_n1_t",
      title: "Interest Rate",
      textKey: "cx_scenario_n1",
      text: "Interest is compounded twice a year, as for most Canadian fixed-rate mortgages. The plan assumes the same rate for the full amortization."
    },
    {
      titleKey: "cx_scenario_n2_t",
      title: "Amortization",
      textKey: "cx_scenario_n2",
      text: "More years lower the payment but add interest. Fewer years cost more each month and less overall."
    },
    {
      titleKey: "cx_scenario_n3_t",
      title: "Stress-Test Payment",
      textKey: "cx_scenario_n3",
      text: "Lenders generally check that you could afford the payment at your rate plus 2%, or 5.25%, whichever is higher."
    }
  ]
};

export const LTT_CALCULATOR: CalculatorInfo = {
  slug: "land-transfer-tax-calculator",
  titleKey: "cx_ltt_h1",
  title: "Land Transfer Tax Calculator",
  leadKey: "cx_ltt_lead",
  lead: "Estimate the Ontario and Toronto land transfer tax on your purchase, including first-time buyer refunds.",
  description: "Estimate Ontario and City of Toronto land transfer tax on a home purchase, including first-time buyer refunds, with Royal Den Capital.",
  notes: [
    {
      titleKey: "cx_ltt_n1_t",
      title: "Ontario Tax",
      textKey: "cx_ltt_n1",
      text: "Rates rise with the price: 0.5% up to $55,000, 1% to $250,000, 1.5% to $400,000, 2% above that, and 2.5% on the portion over $2 million for homes with one or two residences."
    },
    {
      titleKey: "cx_ltt_n2_t",
      title: "Toronto Tax",
      textKey: "cx_ltt_n2",
      text: "Homes in the City of Toronto also pay a municipal tax. Since April 1, 2026, higher rates apply to the portion of the price above $3 million."
    },
    {
      titleKey: "cx_ltt_n3_t",
      title: "First-Time Buyers",
      textKey: "cx_ltt_n3",
      text: "Eligible first-time buyers can receive up to $4,000 back on the Ontario tax and up to $4,475 on the Toronto tax. Your lawyer can confirm whether you qualify."
    }
  ]
};

export const INS_CALCULATOR: CalculatorInfo = {
  slug: "mortgage-insurance-calculator",
  titleKey: "cx_ins_h1",
  title: "Mortgage Insurance Calculator",
  leadKey: "cx_ins_lead",
  lead: "Estimate your mortgage default insurance premium and the sales tax due at closing.",
  description: "Estimate your mortgage default insurance premium and the Ontario sales tax on it, based on your purchase price and down payment.",
  notes: [
    {
      titleKey: "cx_ins_n1_t",
      title: "When It Is Required",
      textKey: "cx_ins_n1",
      text: "Mortgage default insurance is generally required when you put down less than 20%. It protects the lender, not you. It is not available on homes priced at $1.5 million or more."
    },
    {
      titleKey: "cx_ins_n2_t",
      title: "How the Premium Is Set",
      textKey: "cx_ins_n2",
      text: "The premium is 4.00% of the mortgage with 5% to 9.99% down, 3.10% with 10% to 14.99%, and 2.80% with 15% to 19.99%. An insured 30-year amortization adds 0.20%."
    },
    {
      titleKey: "cx_ins_n3_t",
      title: "Sales Tax at Closing",
      textKey: "cx_ins_n3",
      text: "The premium is added to your mortgage, but Ontario's 8% sales tax on it is paid in cash at closing."
    }
  ]
};

export const CLOSING_CALCULATOR: CalculatorInfo = {
  slug: "closing-costs-calculator",
  titleKey: "cx_closing_h1",
  title: "Closing Costs Calculator",
  leadKey: "cx_closing_lead",
  lead: "Estimate the cash you need on closing day, on top of your down payment.",
  description: "Estimate the cash you need to close on an Ontario home purchase: land transfer tax, legal fees, title insurance, inspection, and more.",
  notes: [
    {
      titleKey: "cx_closing_n1_t",
      title: "Legal Fees",
      textKey: "cx_closing_n1",
      text: "Your lawyer handles title, registration, and funds. Fees vary, so ask for a written quote."
    },
    {
      titleKey: "cx_closing_n2_t",
      title: "Prepaid Tax and Utilities",
      textKey: "cx_closing_n2",
      text: "If the seller prepaid property tax or utilities, you reimburse their share. Your lawyer's statement of adjustments shows the exact amount."
    },
    {
      titleKey: "cx_closing_n3_t",
      title: "Paid in Cash",
      textKey: "cx_closing_n3",
      text: "Closing costs normally come from your own funds, so plan for them separately from your down payment."
    }
  ]
};

export const CALCULATORS: CalculatorInfo[] = [SCENARIO_CALCULATOR, LTT_CALCULATOR, INS_CALCULATOR, CLOSING_CALCULATOR];

/** Full content for one /services/<slug>/ page. Body copy is English only, like the knowledge hub articles. */
export interface ServicePageData {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  title: string;
  leadKey: string;
  lead: string;
  image: { src: string; alt: string };
  intro: string;
  facts: Array<{ label: string; value: string }>;
  advise: string[];
  audience: string[];
  steps: Array<{ title: string; text: string }>;
  lendersReview: string[];
  documents: string[];
  costs: string[];
  goodToKnow: string[];
  faq: Array<{ question: string; answer: string }>;
}

export function serviceHref(slug: string): string {
  return `/services/${slug}/`;
}

export const SERVICES: ServicePageData[] = [
  {
    slug: "home-purchase-financing",
    metaTitle: "Home Purchases | Royal Den Capital",
    metaDescription: "Home purchase financing in Ontario from Royal Den Capital: pre-approval, lender selection, and a mortgage structured around your long-term plans.",
    title: "Home Purchases",
    leadKey: "svl_home_purchase_financing",
    lead: "Purchase financing structured around your budget, timing, and long-term plans.",
    image: {
      src: "/assets/mortgages/first-home-buyers.jpg",
      alt: "Model house and keys on a table"
    },
    intro: "Buying a home is as much a financial decision as a personal one. We help you establish a realistic budget, secure a pre-approval, and structure the mortgage so it supports your wider plans, not just the closing date.",
    facts: [
      {
        label: "Minimum down payment",
        value: "5% on the first $500,000; 10% on the portion up to $1.5M"
      },
      {
        label: "Homes of $1.5M or more",
        value: "20% minimum, uninsured"
      },
      {
        label: "Maximum insured amortization",
        value: "25 years; 30 for first-time buyers and new builds"
      },
      {
        label: "Qualifying rate",
        value: "Greater of contract rate + 2% or 5.25%"
      }
    ],
    advise: [
      "Pre-approval and rate holds before you make an offer",
      "Down payment strategy, including gifted funds and RRSP Home Buyers' Plan",
      "Choosing term, amortization, and fixed or variable rates",
      "Prepayment and portability features that matter later",
      "Coordinating conditions, appraisal, and lender commitment through to closing"
    ],
    audience: [
      "First-time buyers who want a clear, well-structured start",
      "Move-up buyers coordinating a sale and a purchase",
      "Buyers whose income or down payment needs careful presentation"
    ],
    steps: [
      {
        title: "Budget and Pre-Approval",
        text: "We review income, debts, credit, and down payment, then obtain a pre-approval that can hold a rate, typically for 90 to 120 days."
      },
      {
        title: "Offer and Conditions",
        text: "We recommend a financing condition in your offer, commonly five business days, so the lender can approve the property and the file."
      },
      {
        title: "Lender Approval",
        text: "The lender verifies documents and the property, often by appraisal, and issues a commitment with its conditions."
      },
      {
        title: "Closing",
        text: "Your lawyer registers the mortgage, receives the funds, and completes the purchase on the closing date."
      }
    ],
    lendersReview: [
      "Gross debt service (GDS) and total debt service (TDS) ratios; insured limits are 39% and 44%",
      "Credit history and score for every borrower",
      "Source of the down payment, usually with 90 days of account history",
      "Proof of funds for closing costs, commonly about 1.5% of the price",
      "The property: value, condition, location, and intended use"
    ],
    documents: [
      "Government-issued photo ID for every borrower",
      "Employment letter and recent pay stubs, or two years of Notices of Assessment if self-employed",
      "Statements for any existing mortgages, loans, lines of credit, and support obligations",
      "90-day bank statements showing the down payment",
      "A signed gift letter if family is providing funds",
      "Accepted Agreement of Purchase and Sale and the MLS listing"
    ],
    costs: [
      "Mortgage default insurance premium if you put down less than 20%: currently 0.60% to 4.00% of the loan, which can be added to the mortgage",
      "Ontario provincial sales tax on the insurance premium, paid in cash at closing",
      "Ontario land transfer tax, plus Toronto's municipal tax within the city; first-time buyers may qualify for refunds",
      "Legal fees, title insurance, and an appraisal or home inspection where required"
    ],
    goodToKnow: [
      "A pre-approval is not a final approval. The lender still reviews the property and verified documents.",
      "Avoid new credit, job changes, or large purchases between pre-approval and closing.",
      "A longer amortization lowers the payment but increases total interest paid.",
      "First Home Savings Account (FHSA) and RRSP Home Buyers' Plan funds can help with the down payment, subject to CRA rules. Confirm eligibility with your tax professional."
    ],
    faq: [
      {
        question: "When should I speak with you about a purchase?",
        answer: "Ideally before you start viewing homes. A pre-approval confirms your range, holds a rate for a period, and lets you make offers with confidence."
      },
      {
        question: "Do you only work with one lender?",
        answer: "No. We compare options across major banks, credit unions, and alternative lenders, then recommend the structure that best fits your situation."
      },
      {
        question: "Do I need 20% down?",
        answer: "No. For homes under $1.5 million you can put down as little as 5% on the first $500,000 and 10% on the portion above that, with mortgage default insurance. With 20% or more, insurance is not required."
      },
      {
        question: "What is the stress test?",
        answer: "Lenders qualify you at the greater of your contract rate plus 2% or 5.25%, so you can still afford payments if rates rise."
      }
    ]
  },
  {
    slug: "mortgage-transfers",
    metaTitle: "Mortgage Transfers | Royal Den Capital",
    metaDescription: "Mortgage transfers and switches at renewal with Royal Den Capital: compare lenders, review terms, and move your mortgage when it improves your position.",
    title: "Mortgage Transfers",
    leadKey: "svl_mortgage_transfers",
    lead: "Move your mortgage to a new lender at renewal when the terms make sense.",
    image: {
      src: "/assets/mortgages/mortgage-renewal.jpg",
      alt: "Person signing mortgage documents"
    },
    intro: "Renewal is the natural point to reassess your mortgage. A transfer, or switch, moves your existing balance to a new lender, which may offer a different rate or more suitable features. We review the offer on the table and compare it with the wider market before you sign.",
    facts: [
      {
        label: "Best time to start",
        value: "About 120 days before maturity"
      },
      {
        label: "Stress test on a straight switch",
        value: "Not required at federally regulated lenders since Nov. 2024"
      },
      {
        label: "Balance and amortization",
        value: "Stay the same on a straight switch"
      }
    ],
    advise: [
      "Reviewing your lender's renewal offer against the market",
      "Switching lenders at maturity without increasing the balance",
      "Legal, appraisal, and discharge costs, and who covers them",
      "Timelines so the switch completes before your maturity date",
      "Adjusting term, payment frequency, or prepayment features"
    ],
    audience: [
      "Homeowners approaching renewal in the next four to six months",
      "Owners who received a renewal offer and want an independent view",
      "Borrowers looking for features their current lender does not offer"
    ],
    steps: [
      {
        title: "Review Your Renewal Offer",
        text: "We compare your current lender's offer with the wider market on rate, term, and features."
      },
      {
        title: "Rate Hold and Application",
        text: "If a switch makes sense, we secure a rate hold with the new lender and submit your file."
      },
      {
        title: "Approval",
        text: "The new lender verifies income and the property, sometimes with an appraisal."
      },
      {
        title: "Transfer on Maturity",
        text: "The new lender's lawyer or title service pays out your existing lender on the maturity date."
      }
    ],
    lendersReview: [
      "Your payment history on the current mortgage",
      "Current income and credit",
      "The property's value, sometimes by appraisal",
      "Whether the balance or amortization is changing (if it is, it becomes a refinance)"
    ],
    documents: [
      "Your renewal letter or current mortgage statement",
      "Government-issued photo ID",
      "Proof of income",
      "Property tax bill and home insurance details"
    ],
    costs: [
      "Discharge fee from your current lender",
      "Legal or title fees and an appraisal, often covered by the new lender on a straight switch",
      "No prepayment penalty if the switch happens at maturity"
    ],
    goodToKnow: [
      "Switching before maturity usually triggers a prepayment penalty.",
      "Adding funds or extending amortization turns a switch into a refinance, which is assessed differently.",
      "If your renewal date passes without action, some lenders roll you into a short or open term at a higher rate."
    ],
    faq: [
      {
        question: "When should I start reviewing my renewal?",
        answer: "Around four to six months before maturity. Many lenders will hold a rate for that period, which gives time to compare and complete a switch."
      },
      {
        question: "Do I have to pass the stress test to switch lenders?",
        answer: "Since November 2024, federally regulated lenders no longer apply the stress test to a straight switch at renewal, where the balance and amortization stay the same. The new lender still reviews your income, credit, and the property, so start early."
      }
    ]
  },
  {
    slug: "investment-property-financing",
    metaTitle: "Investment Properties | Royal Den Capital",
    metaDescription: "Investment property financing in Ontario: Royal Den Capital structures rental and multi-property mortgages around cash flow, equity, and portfolio growth.",
    title: "Investment Properties",
    leadKey: "svl_investment_property_financing",
    lead: "Financing for rental and investment properties, structured for the portfolio.",
    image: {
      src: "/assets/mortgages/second-home.jpg",
      alt: "Modern townhouse at dusk"
    },
    intro: "Investment property financing is assessed differently from a home you live in. Lenders weigh rental income, down payment, and your existing portfolio. We structure each mortgage so it supports cash flow today and future acquisitions tomorrow.",
    facts: [
      {
        label: "Rental, not owner-occupied",
        value: "20% minimum down payment"
      },
      {
        label: "Owner-occupied 1–2 units",
        value: "From 5% down, with insurance"
      },
      {
        label: "Owner-occupied 3–4 units",
        value: "From 10% down, with insurance"
      },
      {
        label: "Five or more units",
        value: "Commercial lending"
      }
    ],
    advise: [
      "Rental income treatment and debt-service ratios",
      "Down payment sources, including equity from existing properties",
      "Lender selection as a portfolio grows beyond conventional limits",
      "Term and maturity planning across multiple properties",
      "Secondary suites and owner-occupied rental properties"
    ],
    audience: [
      "Investors buying a first rental property",
      "Owners building or refinancing a residential portfolio",
      "Homeowners adding a legal secondary suite"
    ],
    steps: [
      {
        title: "Portfolio Review",
        text: "We look at your existing properties, maturities, and borrowing capacity before the next purchase."
      },
      {
        title: "Structure",
        text: "We decide how rental income will be counted and which lender's policy suits your portfolio."
      },
      {
        title: "Approval",
        text: "The lender reviews leases or market rent, the appraisal, and your global debt position."
      },
      {
        title: "Closing and Planning",
        text: "We note renewal dates across properties so future decisions can be planned, not rushed."
      }
    ],
    lendersReview: [
      "Rental income, using either an add-back or an offset method, depending on lender policy",
      "Your total debts across all properties",
      "Down payment from your own resources; borrowed down payments are restricted",
      "Property type, condition, and rental market"
    ],
    documents: [
      "Government-issued photo ID for every borrower",
      "Employment letter and recent pay stubs, or two years of Notices of Assessment if self-employed",
      "Statements for any existing mortgages, loans, lines of credit, and support obligations",
      "Leases and rent rolls for existing rental properties",
      "Mortgage statements and property tax bills for every property you own",
      "Schedule of real estate owned"
    ],
    costs: [
      "Rates for rental properties can be higher than for owner-occupied homes",
      "Appraisal, legal, and land transfer tax",
      "Insurance premium where the purchase is owner-occupied with less than 20% down"
    ],
    goodToKnow: [
      "Vacancy, maintenance, and rate increases can affect cash flow. Plan for them before you buy.",
      "Some lenders limit how many properties they will finance for one borrower.",
      "The tax treatment of rental income and interest is a question for your accountant."
    ],
    faq: [
      {
        question: "How much down payment does a rental property need?",
        answer: "For a non-owner-occupied rental, lenders typically require at least 20%. Owner-occupied properties with a rental unit can qualify with less."
      },
      {
        question: "Can rental income help me qualify?",
        answer: "Yes. Lenders count part of the rental income, though the method varies. We match the file to lenders whose approach suits your portfolio."
      }
    ]
  },
  {
    slug: "self-employed-financing",
    metaTitle: "Self-Employed Financing | Royal Den Capital",
    metaDescription: "Self-employed mortgage financing from Royal Den Capital: we present business-owner income clearly and match the file to lenders who understand it.",
    title: "Self-Employed Financing",
    leadKey: "svl_self_employed_financing",
    lead: "Mortgages for business owners and professionals with non-traditional income.",
    image: {
      src: "/assets/mortgages/renovation-finance.jpg",
      alt: "Contractor working on plans at a desk"
    },
    intro: "Self-employed income is often stronger than it looks on paper, because tax planning lowers reported income. We present your business and personal finances clearly and match the file to lenders whose criteria fit the way you earn.",
    facts: [
      {
        label: "Typical history required",
        value: "2 years of self-employment"
      },
      {
        label: "Key documents",
        value: "T1 Generals and Notices of Assessment"
      },
      {
        label: "Minimum down payment (insured)",
        value: "Standard rules apply where income is fully documented"
      }
    ],
    advise: [
      "Documenting income from tax returns, notices of assessment, and financial statements",
      "Stated-income and alternative programs for newer businesses",
      "Incorporated owners, dividends, and retained earnings",
      "Working with your accountant on how income is reported to lenders",
      "Preparing well in advance of a purchase or renewal"
    ],
    audience: [
      "Incorporated business owners and sole proprietors",
      "Commissioned professionals and contractors",
      "Owners with fewer than two years in business"
    ],
    steps: [
      {
        title: "Income Review",
        text: "We review how you earn and how it is reported, working alongside your accountant."
      },
      {
        title: "Program Selection",
        text: "We match you with lenders whose income policies fit, from major banks to alternative lenders."
      },
      {
        title: "Presentation",
        text: "We prepare a clear file that explains the business, its stability, and your personal finances."
      },
      {
        title: "Approval and Closing",
        text: "The lender verifies documents and the property, and your lawyer completes the mortgage."
      }
    ],
    lendersReview: [
      "Two years of personal tax returns and Notices of Assessment",
      "Business financial statements, especially for incorporated owners",
      "Industry, time in business, and income stability",
      "Taxes owing to CRA, which must usually be paid or arranged"
    ],
    documents: [
      "Two years of T1 Generals and Notices of Assessment",
      "Two years of business financial statements if incorporated",
      "Articles of incorporation or business registration",
      "Business and personal bank statements",
      "Proof that personal taxes are paid up to date"
    ],
    costs: [
      "Programs using alternative income verification may carry higher rates or fees",
      "Insured stated-income programs, where available, have their own premiums and criteria"
    ],
    goodToKnow: [
      "Income must be supportable and honestly stated. We never inflate income or alter documents, and you should never sign an application that does.",
      "How you pay yourself affects how lenders see your income. Discuss this with your accountant well before you apply."
    ],
    faq: [
      {
        question: "How many years of self-employment do lenders want?",
        answer: "Most conventional lenders look for two years of reported income. Alternative lenders may consider shorter histories with other supporting documents."
      },
      {
        question: "Will low reported income stop me from qualifying?",
        answer: "Not necessarily. Some lenders consider business strength and gross revenue. We find the program that reflects your real position."
      }
    ]
  },
  {
    slug: "alternative-lending",
    metaTitle: "Alternative Lending | Royal Den Capital",
    metaDescription: "Alternative residential lending in Ontario: Royal Den Capital arranges trust company and alternative lender mortgages when bank criteria don't fit, with a clear exit plan.",
    title: "Alternative Lending",
    leadKey: "svl_alternative_lending",
    lead: "Residential options when a file falls outside conventional bank criteria.",
    image: {
      src: "/assets/mortgages/co-equity-homeownership-ourboro.jpg",
      alt: "White detached house with a front lawn"
    },
    intro: "Bank criteria are rigid. Credit events, unusual income, or property types can put a sound borrower outside them. Alternative lenders, such as trust companies and monoline lenders, assess the full picture. We use them deliberately, with a plan to return to conventional financing when it makes sense.",
    facts: [
      {
        label: "Typical term",
        value: "1 to 3 years"
      },
      {
        label: "Typical maximum loan-to-value",
        value: "Around 65% to 80%, depending on lender"
      },
      {
        label: "Lenders",
        value: "Trust companies, credit unions, and alternative lenders"
      }
    ],
    advise: [
      "Bruised credit, consumer proposals, or recent financial setbacks",
      "Non-traditional or recently changed income",
      "Properties outside standard lender guidelines",
      "Rate, fees, and term weighed against the cost of waiting",
      "An exit strategy back to a conventional lender"
    ],
    audience: [
      "Borrowers recovering from a credit event",
      "Owners with complex or variable income",
      "Buyers of unique or rural properties"
    ],
    steps: [
      {
        title: "Understand the Obstacle",
        text: "We identify why bank criteria do not fit and whether that can change."
      },
      {
        title: "Compare Options",
        text: "We compare alternative lenders on rate, fees, term, and prepayment terms."
      },
      {
        title: "Full Disclosure",
        text: "You receive the lender's name, every cost, and the full terms in writing before you commit."
      },
      {
        title: "Exit Plan",
        text: "We set out what needs to happen to move back to conventional financing."
      }
    ],
    lendersReview: [
      "Equity in the property",
      "The reason for the credit event or income issue, and what has changed",
      "Ability to make payments",
      "Property type and location"
    ],
    documents: [
      "Government-issued photo ID for every borrower",
      "Employment letter and recent pay stubs, or two years of Notices of Assessment if self-employed",
      "Statements for any existing mortgages, loans, lines of credit, and support obligations",
      "Explanation of any credit event, and discharge papers if applicable",
      "Mortgage and property tax statements"
    ],
    costs: [
      "Higher interest rates than major banks",
      "Lender fees, often a percentage of the loan",
      "Any brokerage fee, disclosed in writing before you commit"
    ],
    goodToKnow: [
      "Alternative lending is usually a bridge, not a destination. Plan the exit from day one.",
      "Missing payments or letting the term expire without a plan can be costly."
    ],
    faq: [
      {
        question: "Is alternative lending more expensive?",
        answer: "Rates and fees are usually higher than a major bank's. We set out the full cost and a plan to move back to conventional financing when your situation allows."
      },
      {
        question: "Are alternative lenders regulated?",
        answer: "Many are federally or provincially regulated trust companies and banks. We explain exactly who the lender is and how they operate before you proceed."
      }
    ]
  },
  {
    slug: "business-acquisition-financing",
    metaTitle: "Business Acquisitions | Royal Den Capital",
    metaDescription: "Business acquisition financing from Royal Den Capital: structuring senior debt, vendor take-backs, and equity to buy an operating business in Ontario.",
    title: "Business Acquisitions",
    leadKey: "svl_business_acquisition_financing",
    lead: "Capital to acquire an operating business, with or without its real estate.",
    image: {
      src: "/assets/mortgages/new-to-canada-mortgage.jpg",
      alt: "Two people shaking hands"
    },
    intro: "Acquiring a business combines valuation, cash flow, and timing. We help structure the purchase capital, whether senior debt, vendor financing, real estate, or a combination, so the business can service it comfortably after closing.",
    facts: [
      {
        label: "Common structure",
        value: "Senior debt + vendor take-back + buyer equity"
      },
      {
        label: "Key measure",
        value: "Cash flow coverage after the purchase"
      },
      {
        label: "Real estate included?",
        value: "Can be financed separately with a mortgage"
      }
    ],
    advise: [
      "Financing for share or asset purchases",
      "Combining a business loan with a mortgage on the real estate",
      "Vendor take-back and earn-out structures alongside lender debt",
      "Cash flow coverage after the transaction",
      "Coordinating with your accountant and lawyer through closing"
    ],
    audience: [
      "Buyers acquiring an established business",
      "Owners buying out a partner",
      "Operators expanding through acquisition"
    ],
    steps: [
      {
        title: "Review the Deal",
        text: "We review the business's financial statements and the proposed price and structure."
      },
      {
        title: "Model the Debt",
        text: "We estimate what the business's cash flow can support after the purchase."
      },
      {
        title: "Source Capital",
        text: "We approach suitable lenders and coordinate with the vendor on any vendor take-back."
      },
      {
        title: "Close With Your Advisors",
        text: "Your lawyer and accountant handle the purchase agreement, due diligence, and tax structure."
      }
    ],
    lendersReview: [
      "Three years of business financial statements",
      "Historical earnings and cash flow coverage",
      "Buyer's industry experience and equity contribution",
      "Security available, including real estate and equipment"
    ],
    documents: [
      "Letter of intent or purchase agreement",
      "Three years of business financial statements and interim statements",
      "Buyer's resumé, personal net worth statement, and tax returns",
      "Business plan and cash flow projections"
    ],
    costs: [
      "Lender fees and legal costs",
      "Valuation and accounting due diligence",
      "Any brokerage or advisory fee, disclosed and agreed in writing"
    ],
    goodToKnow: [
      "We arrange debt financing only. We do not value businesses, give tax advice, or raise equity from investors.",
      "The structure of the purchase (shares or assets) has major tax and legal consequences. Decide it with your accountant and lawyer."
    ],
    faq: [
      {
        question: "Can the business's own cash flow support the loan?",
        answer: "Often, yes. Lenders look closely at historical earnings and how much debt they can support. We model this before you commit to a price."
      },
      {
        question: "Is vendor financing common?",
        answer: "Yes. A vendor take-back can bridge the gap between lender debt and the purchase price, and signals the seller's confidence in the business."
      }
    ]
  },
  {
    slug: "commercial-refinancing",
    metaTitle: "Commercial Refinancing | Royal Den Capital",
    metaDescription: "Commercial refinancing from Royal Den Capital: restructure debt, release equity for growth, or renegotiate terms on commercial and investment property in Ontario.",
    title: "Commercial Refinancing",
    leadKey: "svl_commercial_refinancing",
    lead: "Restructure commercial debt, release equity, or improve terms at maturity.",
    image: {
      src: "/assets/mortgages/refinance.jpg",
      alt: "Calculator held over financial documents"
    },
    intro: "Commercial loans mature, property values change, and business needs shift. A refinance can release equity for growth, consolidate facilities, or move to terms that better match the asset. We review the existing debt and present the property to lenders on its current strength.",
    facts: [
      {
        label: "Start planning",
        value: "6 to 12 months before maturity"
      },
      {
        label: "Typical loan-to-value",
        value: "65% to 75%"
      },
      {
        label: "Key measure",
        value: "Current debt service coverage"
      }
    ],
    advise: [
      "Equity release for expansion, acquisitions, or capital projects",
      "Consolidating multiple facilities into one structure",
      "Maturity planning well ahead of renewal dates",
      "Covenant, amortization, and prepayment terms",
      "Updated appraisals and property income reporting"
    ],
    audience: [
      "Owners of commercial property with a maturing loan",
      "Investors releasing equity for the next acquisition",
      "Businesses simplifying multiple debts"
    ],
    steps: [
      {
        title: "Review Existing Debt",
        text: "We review your current terms, maturity, prepayment conditions, and covenants."
      },
      {
        title: "Update the Numbers",
        text: "We gather current rent rolls and operating statements to present the asset as it performs today."
      },
      {
        title: "Compare the Market",
        text: "We compare your lender's renewal terms with offers from other lenders."
      },
      {
        title: "Close",
        text: "New reports are completed where required, and the new loan pays out the old one."
      }
    ],
    lendersReview: [
      "Current net operating income and coverage",
      "Updated appraisal",
      "Payment history and covenant compliance",
      "Use of any equity released"
    ],
    documents: [
      "Existing loan agreement and mortgage statement",
      "Current rent roll and two to three years of operating statements",
      "Corporate and guarantor financial statements"
    ],
    costs: [
      "Prepayment penalty or yield maintenance if refinancing before maturity",
      "Appraisal and updated environmental or building reports",
      "Lender and legal fees"
    ],
    goodToKnow: [
      "Higher rates can reduce the loan amount a property supports. Plan for a possible shortfall at maturity.",
      "Releasing equity increases debt service. Make sure the property can carry it."
    ],
    faq: [
      {
        question: "How early should I plan a commercial refinance?",
        answer: "Six to twelve months before maturity is sensible. Appraisals, environmental reports, and lender approvals take time."
      },
      {
        question: "Can I refinance with a different lender?",
        answer: "Yes. We compare your current lender's renewal terms with the wider market before recommending whether to stay or move."
      }
    ]
  },
  {
    slug: "multi-unit-residential-financing",
    metaTitle: "Multi-Unit Residential | Royal Den Capital",
    metaDescription: "Multi-unit residential financing from Royal Den Capital: mortgages for rental buildings in Ontario, including conventional and insured multi-unit programs.",
    title: "Multi-Unit Residential",
    leadKey: "svl_multi_unit_residential_financing",
    lead: "Financing for multi-unit rental buildings, including insured options.",
    image: {
      src: "/assets/hero-toronto-skyline-poster.jpg",
      alt: "Toronto skyline with high-rise buildings"
    },
    intro: "Multi-unit rental buildings sit between residential and commercial lending. Larger properties are underwritten on rental income, and some qualify for insured financing with longer amortizations. We assess which route gives the strongest long-term structure.",
    facts: [
      {
        label: "Commercial threshold",
        value: "Five or more units"
      },
      {
        label: "Insured programs",
        value: "CMHC multi-unit, including MLI Select"
      },
      {
        label: "Key measure",
        value: "Debt service coverage from rental income"
      }
    ],
    advise: [
      "Purchases and refinances of multi-unit rental buildings",
      "Conventional versus insured multi-unit financing",
      "Rent rolls, operating expenses, and debt coverage",
      "Repositioning and value-add plans",
      "Long-term maturity and portfolio planning"
    ],
    audience: [
      "Investors acquiring rental buildings",
      "Owners refinancing to fund improvements or new acquisitions",
      "Developers of purpose-built rental"
    ],
    steps: [
      {
        title: "Assess the Building",
        text: "We review rents, expenses, vacancy, and the building's condition."
      },
      {
        title: "Choose a Route",
        text: "We compare conventional financing with CMHC-insured options where the property qualifies."
      },
      {
        title: "Prepare the Submission",
        text: "Rent rolls, operating statements, and borrower information are assembled for lenders and, where applicable, CMHC."
      },
      {
        title: "Approval and Closing",
        text: "Appraisal and building reports are completed and the loan closes."
      }
    ],
    lendersReview: [
      "Rent roll, operating income, and expenses",
      "Debt service coverage and loan-to-value",
      "Building condition and capital needs",
      "Borrower net worth, liquidity, and experience",
      "For MLI Select: affordability, energy-efficiency, and accessibility commitments"
    ],
    documents: [
      "Current rent roll and leases",
      "Two to three years of operating statements",
      "Building condition assessment and environmental report where required",
      "Borrower and guarantor financial statements"
    ],
    costs: [
      "CMHC application fee and insurance premium on insured loans",
      "Appraisal, environmental, and building condition reports",
      "Lender and legal fees"
    ],
    goodToKnow: [
      "Insured programs can allow longer amortizations, but they carry long-term commitments, such as affordability, that you must keep.",
      "Ontario rent control rules affect how much rents can increase. Factor this into projections."
    ],
    faq: [
      {
        question: "When does a property become commercial rather than residential lending?",
        answer: "Lenders generally treat properties with five or more units as commercial, underwritten mainly on rental income."
      },
      {
        question: "What is insured multi-unit financing?",
        answer: "Mortgage insurance for qualifying rental buildings that can allow longer amortizations, subject to program criteria."
      }
    ]
  },
  {
    slug: "income-producing-property-financing",
    metaTitle: "Income-Producing Properties | Royal Den Capital",
    metaDescription: "Income-producing property financing from Royal Den Capital: mortgages for leased commercial, retail, and mixed-use assets, structured on rental income and lease strength.",
    title: "Income-Producing Properties",
    leadKey: "svl_income_producing_property_financing",
    lead: "Financing underwritten on the income a property produces.",
    image: {
      src: "/assets/mortgages/commercial-mortgages.jpg",
      alt: "Office towers seen from street level"
    },
    intro: "For income-producing property, the lease income is the foundation of the loan. We present tenancy, lease terms, and operating costs clearly so lenders can recognize the asset's strength and offer terms to match.",
    facts: [
      {
        label: "Basis of the loan",
        value: "Net operating income and lease strength"
      },
      {
        label: "Typical debt service coverage",
        value: "1.20x to 1.40x"
      },
      {
        label: "Typical loan-to-value",
        value: "65% to 75%"
      }
    ],
    advise: [
      "Leased retail, office, industrial, and mixed-use assets",
      "Lease terms, tenant quality, and vacancy assumptions",
      "Net operating income and debt service coverage",
      "Single-tenant and multi-tenant properties",
      "Acquisition, refinance, and equity release"
    ],
    audience: [
      "Investors acquiring leased commercial property",
      "Owners refinancing stabilized assets",
      "Partnerships holding income property"
    ],
    steps: [
      {
        title: "Review the Leases",
        text: "We analyse tenants, lease terms, renewals, and recoveries."
      },
      {
        title: "Calculate Income",
        text: "We work out net operating income using lender-style assumptions for vacancy and expenses."
      },
      {
        title: "Approach Lenders",
        text: "We present the asset to lenders suited to its type and size."
      },
      {
        title: "Close",
        text: "Appraisal, environmental, and legal steps are completed."
      }
    ],
    lendersReview: [
      "Tenant quality and remaining lease term",
      "Net operating income and coverage",
      "Vacancy and rollover risk",
      "Property condition and location"
    ],
    documents: [
      "Rent roll and copies of all leases",
      "Operating statements and property tax bills",
      "Estoppel certificates where required",
      "Borrower and guarantor financial information"
    ],
    costs: [
      "Appraisal and environmental reports",
      "Lender commitment and legal fees",
      "Prepayment terms that may include yield maintenance"
    ],
    goodToKnow: [
      "A tenant leaving can affect coverage and lender covenants. Review lease expiries before you commit."
    ],
    faq: [
      {
        question: "How do lenders value an income property?",
        answer: "Largely on its net operating income and the strength and length of its leases, alongside an independent appraisal."
      },
      {
        question: "Does a long-term tenant help?",
        answer: "Yes. Strong tenants on long leases reduce lender risk and can improve both leverage and pricing."
      }
    ]
  },
  {
    slug: "private-lending",
    metaTitle: "Private Lending | Royal Den Capital",
    metaDescription: "Private lending in Ontario arranged by Royal Den Capital: short-term private mortgages for speed and flexibility, with full cost transparency and a clear exit plan.",
    title: "Private Lending",
    leadKey: "svl_private_lending",
    lead: "Short-term private mortgages when speed or flexibility matters most.",
    image: {
      src: "/assets/rate-savings-home.jpg",
      alt: "Large house at dusk"
    },
    intro: "Private mortgages are funded by individuals or private lending companies, not banks. They can close quickly and accommodate situations conventional lenders cannot. We arrange them as short-term solutions, with every cost disclosed and a defined exit.",
    facts: [
      {
        label: "Typical term",
        value: "6 to 24 months"
      },
      {
        label: "Typical maximum loan-to-value",
        value: "Around 65% to 75%"
      },
      {
        label: "Cost disclosure",
        value: "In writing, before you are committed"
      }
    ],
    advise: [
      "Bridge financing between purchase and sale",
      "Time-sensitive purchases and closings",
      "Equity-based lending, with your ability to make payments still assessed",
      "Second mortgages behind an existing first",
      "Exit planning to conventional or alternative financing"
    ],
    audience: [
      "Borrowers who need to close quickly",
      "Owners with strong equity but non-standard circumstances",
      "Investors bridging between transactions"
    ],
    steps: [
      {
        title: "Assess the Need",
        text: "We confirm why private financing is needed and for how long."
      },
      {
        title: "Disclose Costs",
        text: "You receive a written cost of borrowing disclosure showing the rate, every fee, and the annual percentage rate."
      },
      {
        title: "Close",
        text: "Your independent lawyer reviews the documents and registers the mortgage."
      },
      {
        title: "Exit",
        text: "We work toward refinancing or sale before the term ends."
      }
    ],
    lendersReview: [
      "Equity in the property",
      "Property marketability",
      "A realistic exit strategy",
      "Ability to make payments, or prepaid interest"
    ],
    documents: [
      "Government-issued photo ID",
      "Mortgage statements and property tax bill",
      "Explanation of the purpose and exit plan",
      "Proof of income where available"
    ],
    costs: [
      "Interest rates well above bank rates",
      "Lender fee and brokerage fee, often a percentage of the loan",
      "Legal fees for both you and the lender",
      "Renewal fees if the term needs to be extended"
    ],
    goodToKnow: [
      "Private mortgages are expensive and short-term. Use them only with a clear and realistic exit.",
      "Missed payments can lead to significant charges and enforcement against the property.",
      "Always obtain independent legal advice before signing."
    ],
    faq: [
      {
        question: "How long do private mortgages last?",
        answer: "Usually six months to two years. They are designed as a bridge, not a long-term solution, and renewals carry additional fees."
      },
      {
        question: "What does a private mortgage cost?",
        answer: "Rates and lender and brokerage fees are higher than conventional lending. Under Ontario law you receive a written cost of borrowing disclosure, including the annual percentage rate, before you are committed."
      }
    ]
  },
  {
    slug: "alternative-financing",
    metaTitle: "Alternative Financing | Royal Den Capital",
    metaDescription: "Alternative financing from Royal Den Capital: non-bank and specialty lending for investors and businesses whose transactions fall outside conventional bank criteria.",
    title: "Alternative Financing",
    leadKey: "svl_alternative_financing",
    lead: "Non-bank capital for investors and businesses outside conventional criteria.",
    image: {
      src: "/assets/mortgages/equity-takeout.jpg",
      alt: "Plant growing from a jar of coins"
    },
    intro: "Some transactions are sound but do not fit a bank's box: an unusual asset, a fast timeline, or a borrower in transition. Alternative and specialty lenders fill that gap. We identify the right source, negotiate terms, and keep the long-term structure in view.",
    facts: [
      {
        label: "Lenders",
        value: "Trust companies, credit unions, and specialty lenders"
      },
      {
        label: "Typical term",
        value: "1 to 3 years"
      },
      {
        label: "Purpose",
        value: "Transitional financing with a planned exit"
      }
    ],
    advise: [
      "Trust companies, credit unions, and specialty lenders",
      "Unconventional property types and uses",
      "Transitional financing during repositioning or lease-up",
      "Blending alternative and conventional facilities",
      "Refinancing to conventional terms once stabilized"
    ],
    audience: [
      "Investors with value-add or transitional properties",
      "Businesses with strong prospects but limited history",
      "Borrowers who have outgrown standard lending limits"
    ],
    steps: [
      {
        title: "Diagnose",
        text: "We identify why conventional financing does not fit yet."
      },
      {
        title: "Source",
        text: "We compare specialty lenders on cost, flexibility, and term."
      },
      {
        title: "Disclose",
        text: "All costs and the lender's identity are set out in writing before you commit."
      },
      {
        title: "Transition",
        text: "We plan the move to conventional terms once the property or business stabilizes."
      }
    ],
    lendersReview: [
      "Asset value and quality",
      "Business plan or repositioning plan",
      "Borrower track record",
      "Exit strategy"
    ],
    documents: [
      "Financial statements",
      "Property income and expense information",
      "Business or repositioning plan",
      "Existing debt statements"
    ],
    costs: [
      "Higher rates and lender fees than conventional lending",
      "Appraisal and legal costs",
      "Any brokerage fee, disclosed in writing"
    ],
    goodToKnow: [
      "If the plan takes longer than expected, extension fees can apply. Build in a time buffer."
    ],
    faq: [
      {
        question: "How is this different from private lending?",
        answer: "Alternative lenders are usually institutions such as trust companies and credit unions, with longer terms and lower costs than private lenders."
      },
      {
        question: "Is alternative financing meant to be permanent?",
        answer: "Not always. It is often a stage in a longer plan, and we map the route back to conventional financing from the outset."
      }
    ]
  },
  {
    slug: "complex-transactions",
    metaTitle: "Complex Transactions | Royal Den Capital",
    metaDescription: "Complex transaction financing from Royal Den Capital: multi-property, multi-party, and layered financing structured and coordinated end to end in Ontario.",
    title: "Complex Transactions",
    leadKey: "svl_complex_transactions",
    lead: "Multi-party, multi-property, and layered financing handled end to end.",
    image: {
      src: "/assets/mortgages/home-equity-line-credit.jpg",
      alt: "Financial documents and a calculator on a desk"
    },
    intro: "Some transactions involve several properties, borrowers, or lenders at once, or require more than one type of financing to close. We coordinate the structure across every party so each piece supports the whole.",
    facts: [
      {
        label: "Typical features",
        value: "Several properties, borrowers, or lenders"
      },
      {
        label: "Key to success",
        value: "Early coordination of all advisors"
      }
    ],
    advise: [
      "Blanket and cross-collateralized financing",
      "Corporate, trust, and partnership borrowers",
      "Layered first and second mortgage structures",
      "Simultaneous purchases, sales, and refinances",
      "Coordinating lawyers, accountants, and appraisers"
    ],
    audience: [
      "Investors restructuring a portfolio",
      "Families and partners buying together",
      "Business owners combining personal and corporate assets"
    ],
    steps: [
      {
        title: "Map the Transaction",
        text: "We set out every property, party, deadline, and lender involved."
      },
      {
        title: "Design the Structure",
        text: "We decide how the financing pieces fit together and in what order."
      },
      {
        title: "Coordinate",
        text: "We work with your lawyer, accountant, and appraisers so timelines align."
      },
      {
        title: "Close",
        text: "Each closing is sequenced so funds and documents are ready when needed."
      }
    ],
    lendersReview: [
      "Combined loan-to-value across all properties",
      "Ownership structure and guarantors",
      "Cash flow across the portfolio",
      "Timing and dependencies between closings"
    ],
    documents: [
      "Corporate, trust, or partnership documents",
      "Statements for every property and debt involved",
      "Agreements of purchase and sale",
      "Financial statements for all borrowers"
    ],
    costs: [
      "Legal and appraisal fees for each property",
      "Lender fees for each facility",
      "Any brokerage fee, disclosed in writing"
    ],
    goodToKnow: [
      "Cross-collateralized loans tie properties together, which can limit flexibility later.",
      "Ownership and tax structure decisions belong with your lawyer and accountant."
    ],
    faq: [
      {
        question: "What makes a transaction complex?",
        answer: "Multiple properties, borrowers, or lenders; unusual ownership structures; or timelines that must align across several closings."
      },
      {
        question: "Do you work with our accountant and lawyer?",
        answer: "Yes. Complex files go best when advisors are aligned early, and we coordinate with your professional team throughout."
      }
    ]
  },
  {
    slug: "business-financing",
    metaTitle: "Business Financing | Royal Den Capital",
    metaDescription: "Business financing from Royal Den Capital: working capital, equipment, expansion, and real estate-secured financing for Ontario businesses, matched to the right lenders.",
    title: "Business Financing",
    leadKey: "svl_business_financing",
    lead: "Working capital, equipment, and growth financing for operating businesses.",
    image: {
      src: "/assets/about-office.jpg",
      alt: "Two business owners reviewing figures on a laptop"
    },
    intro: "Growing businesses need capital that matches how they operate. We help owners arrange working capital, equipment, expansion, and real estate-secured debt financing, matched to lenders who understand the industry.",
    facts: [
      {
        label: "Common facilities",
        value: "Operating lines, term loans, and equipment financing"
      },
      {
        label: "Typical time in business sought",
        value: "2 years or more"
      }
    ],
    advise: [
      "Working capital and operating lines",
      "Equipment and asset-based financing",
      "Expansion, renovation, and leasehold improvements",
      "Real estate-secured financing for growth",
      "Using business or personal real estate as security"
    ],
    audience: [
      "Established businesses planning growth",
      "Owners investing in equipment or premises",
      "Businesses refinancing existing debt"
    ],
    steps: [
      {
        title: "Understand the Need",
        text: "We clarify how much capital you need, for what, and for how long."
      },
      {
        title: "Match the Product",
        text: "We match the need to the right facility: working capital, equipment, or real estate-secured."
      },
      {
        title: "Present the Business",
        text: "We prepare a clear submission for suitable lenders."
      },
      {
        title: "Close",
        text: "You review terms, security, and covenants with your lawyer before signing."
      }
    ],
    lendersReview: [
      "Financial statements and cash flow",
      "Time in business and industry",
      "Owner's credit and experience",
      "Security offered, including real estate and equipment"
    ],
    documents: [
      "Two to three years of financial statements",
      "Interim statements and aged receivables",
      "Business plan and projections",
      "Owner personal net worth statement"
    ],
    costs: [
      "Interest and lender fees",
      "Legal fees",
      "Any brokerage fee, disclosed in writing"
    ],
    goodToKnow: [
      "Business loans often require personal guarantees. Understand your exposure before you sign.",
      "We arrange debt financing only. We do not raise equity or solicit investors."
    ],
    faq: [
      {
        question: "What do lenders look for in a business loan?",
        answer: "Financial statements, cash flow, time in business, and the owner's credit and experience, along with any security offered."
      },
      {
        question: "Can real estate be used to finance a business?",
        answer: "Yes. Business or personal real estate can secure financing, and the terms may differ from unsecured business credit."
      }
    ]
  },
  {
    slug: "customized-lending-strategies",
    metaTitle: "Customized Lending Strategies | Royal Den Capital",
    metaDescription: "Customized lending strategies from Royal Den Capital: a long-term financing plan across your home, investments, and business, reviewed as your goals change.",
    title: "Customized Lending Strategies",
    leadKey: "svl_customized_lending_strategies",
    lead: "A financing plan built around your long-term objectives, not a single transaction.",
    image: {
      src: "/assets/mortgages/reverse-mortgage.jpg",
      alt: "Family together in a garden"
    },
    intro: "The right decision on one mortgage can be the wrong one for the plan as a whole. We look across your home, investment properties, and business to build a lending strategy with staggered maturities, preserved flexibility, and capacity for what comes next.",
    facts: [
      {
        label: "Scope",
        value: "Home, investment properties, and business borrowing"
      },
      {
        label: "Review cycle",
        value: "At each renewal and major life change"
      }
    ],
    advise: [
      "A complete review of existing debts and maturities",
      "Sequencing purchases, refinances, and renewals",
      "Preserving borrowing capacity for future opportunities",
      "Balancing rate certainty with flexibility",
      "Ongoing review as goals and markets change"
    ],
    audience: [
      "Clients with several properties or lending relationships",
      "Business owners whose personal and corporate finances overlap",
      "Families planning major moves over several years"
    ],
    steps: [
      {
        title: "Full Review",
        text: "We list every debt, rate, maturity, and property you own."
      },
      {
        title: "Objectives",
        text: "We set out your goals over the next three to ten years."
      },
      {
        title: "Plan",
        text: "We sequence purchases, refinances, and renewals to preserve flexibility."
      },
      {
        title: "Review",
        text: "We revisit the plan at each renewal and when your circumstances change."
      }
    ],
    lendersReview: [
      "Global debt service across all borrowing",
      "Equity position across properties",
      "Income stability and growth",
      "Lender concentration and maturity dates"
    ],
    documents: [
      "Statements for every mortgage and loan",
      "Property tax bills and leases",
      "Personal and corporate income documents"
    ],
    costs: [
      "Costs depend on each transaction and are disclosed before you proceed"
    ],
    goodToKnow: [
      "A lending strategy is not investment, tax, or financial planning advice. Coordinate it with your accountant and other advisors."
    ],
    faq: [
      {
        question: "How is a lending strategy different from a single mortgage?",
        answer: "It plans several decisions together, such as which property to refinance and when, so each one supports the next."
      },
      {
        question: "How often should the strategy be reviewed?",
        answer: "At least at each renewal, and whenever a major change in income, property, or goals occurs."
      }
    ]
  }
];

export function getServiceData(slug: string): ServicePageData | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

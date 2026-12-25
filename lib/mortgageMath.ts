/* Mortgage/tax math ported from the static site's public/script.js.
   Tax brackets and insurance premiums have since been updated to the
   published rates. Estimates only; not financial advice. */

export const moneyFormatter = new Intl.NumberFormat("en-CA", {
  style: "currency",
  currency: "CAD",
  maximumFractionDigits: 0,
});

export const percentFormatter = new Intl.NumberFormat("en-CA", {
  style: "percent",
  maximumFractionDigits: 1,
});

export function formatMoney(value: number, maximumFractionDigits = 0): string {
  return new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    maximumFractionDigits,
  }).format(Number.isFinite(value) ? value : 0);
}

export function formatPercentValue(value: number): string {
  return `${(Number.isFinite(value) ? value : 0).toFixed(2).replace(/\.00$/, "")}%`;
}

type TaxBracket = [upTo: number, rate: number];

const SHARED_LTT_BRACKETS: TaxBracket[] = [
  [55000, 0.005],
  [250000, 0.01],
  [400000, 0.015],
  [2000000, 0.02],
];

/** Tax on homes with one or two residences. Source: ontario.ca, checked December 2026. */
const ONTARIO_LTT_BRACKETS: TaxBracket[] = [...SHARED_LTT_BRACKETS, [Infinity, 0.025]];

/** Rates from April 1, 2026. Source: toronto.ca, checked December 2026. */
const TORONTO_LTT_BRACKETS: TaxBracket[] = [
  ...SHARED_LTT_BRACKETS,
  [3000000, 0.025],
  [4000000, 0.044],
  [5000000, 0.0545],
  [10000000, 0.065],
  [20000000, 0.0755],
  [Infinity, 0.086],
];

const ONTARIO_FIRST_BUYER_REFUND = 4000;
const TORONTO_FIRST_BUYER_REFUND = 4475;

function marginalTax(price: number, brackets: TaxBracket[]): number {
  let tax = 0;
  let floor = 0;
  for (const [cap, rate] of brackets) {
    if (price > floor) tax += (Math.min(price, cap) - floor) * rate;
    floor = cap;
  }
  return tax;
}

export function ontarioLandTransferTax(price: number): number {
  return marginalTax(price, ONTARIO_LTT_BRACKETS);
}

export function landTransferTaxBreakdown(price: number, isToronto: boolean, isFirstTimeBuyer: boolean) {
  const ontario = ontarioLandTransferTax(price);
  const toronto = isToronto ? marginalTax(price, TORONTO_LTT_BRACKETS) : 0;
  const refund = isFirstTimeBuyer
    ? Math.min(ontario, ONTARIO_FIRST_BUYER_REFUND) + Math.min(toronto, TORONTO_FIRST_BUYER_REFUND)
    : 0;
  return { ontario, toronto, refund, total: ontario + toronto - refund };
}

/** Homes at or above this price cannot have mortgage default insurance. */
const INSURED_PRICE_LIMIT = 1500000;
/** Added to the premium when an insured mortgage runs longer than 25 years. */
const LONG_AMORTIZATION_SURCHARGE = 0.002;
/** Ontario sales tax on the premium, paid in cash at closing. */
export const ONTARIO_PREMIUM_SALES_TAX = 0.08;

/** Default insurance premium by loan-to-value. Source: cmhc-schl.gc.ca, checked December 2026. */
export function insurancePremiumRate(loanToValuePct: number): number | null {
  if (loanToValuePct <= 65) return 0.006;
  if (loanToValuePct <= 75) return 0.017;
  if (loanToValuePct <= 80) return 0.024;
  if (loanToValuePct <= 85) return 0.028;
  if (loanToValuePct <= 90) return 0.031;
  if (loanToValuePct <= 95) return 0.04;
  return null;
}

/** Rate lenders use to check affordability: the contract rate plus 2%, or 5.25% if higher. */
export function stressTestRate(annualRate: number): number {
  return Math.max(annualRate + 2, 5.25);
}

export interface BasicMortgageSummary {
  monthly: number;
  downPct: number;
  loanToValuePct: number;
  totalInterest: number;
  ltt: number;
  principal: number;
}

/** Homepage's simple calculator: price/down/rate/years -> monthly payment + estimates. */
export function computeBasicMortgageSummary(
  price: number,
  down: number,
  annualRate: number,
  years: number
): BasicMortgageSummary {
  const principal = Math.max(price - down, 0);
  const months = Math.max(years * 12, 1);
  const monthlyRate = annualRate / 100 / 12;

  let monthly = principal / months;
  if (monthlyRate > 0) {
    monthly =
      (principal * (monthlyRate * Math.pow(1 + monthlyRate, months))) /
      (Math.pow(1 + monthlyRate, months) - 1);
  }

  const downPct = price > 0 ? down / price : 0;
  const loanToValuePct = price > 0 ? (principal / price) * 100 : 0;
  const totalInterest = Math.max(monthly * months - principal, 0);
  const ltt = ontarioLandTransferTax(price);

  return { monthly, downPct, loanToValuePct, totalInterest, ltt, principal };
}

export type PaymentFrequency =
  | "monthly"
  | "semi-monthly"
  | "biweekly"
  | "accelerated-biweekly"
  | "weekly"
  | "accelerated-weekly";

export interface FrequencyDetail {
  labelKey: string;
  fallbackLabel: string;
  periods: number;
  payment: number;
}

export function paymentFrequencyDetails(
  frequency: PaymentFrequency | string,
  monthlyPayment: number
): FrequencyDetail {
  const details: Record<PaymentFrequency, FrequencyDetail> = {
    monthly: { labelKey: "calc_freq_monthly", fallbackLabel: "Monthly", periods: 12, payment: monthlyPayment },
    "semi-monthly": {
      labelKey: "calc_freq_semimonthly",
      fallbackLabel: "Semi-Monthly",
      periods: 24,
      payment: monthlyPayment / 2,
    },
    biweekly: {
      labelKey: "calc_freq_biweekly",
      fallbackLabel: "Bi-Weekly",
      periods: 26,
      payment: (monthlyPayment * 12) / 26,
    },
    "accelerated-biweekly": {
      labelKey: "calc_freq_accel_biweekly",
      fallbackLabel: "Accelerated Bi-Weekly",
      periods: 26,
      payment: monthlyPayment / 2,
    },
    weekly: {
      labelKey: "calc_freq_weekly",
      fallbackLabel: "Weekly",
      periods: 52,
      payment: (monthlyPayment * 12) / 52,
    },
    "accelerated-weekly": {
      labelKey: "calc_freq_accel_weekly",
      fallbackLabel: "Accelerated Weekly",
      periods: 52,
      payment: monthlyPayment / 4,
    },
  };
  return details[frequency as PaymentFrequency] ?? details.monthly;
}

export function mortgagePayment(
  principal: number,
  annualRate: number,
  years: number,
  periodsPerYear = 12
): number {
  const totalPayments = Math.max(Math.round(years * periodsPerYear), 1);
  const periodicRate = annualRate / 100 / periodsPerYear;
  if (principal <= 0) return 0;
  if (periodicRate <= 0) return principal / totalPayments;
  return (
    (principal * (periodicRate * Math.pow(1 + periodicRate, totalPayments))) /
    (Math.pow(1 + periodicRate, totalPayments) - 1)
  );
}

/** Monthly payment with interest compounded semi-annually, the standard for Canadian fixed-rate mortgages. */
export function canadianMortgagePayment(principal: number, annualRate: number, years: number): number {
  const monthlyRate = Math.pow(1 + annualRate / 200, 1 / 6) - 1;
  return mortgagePayment(principal, monthlyRate * 1200, years, 12);
}

export function loanPrincipalFromPayment(
  paymentAmount: number,
  annualRate: number,
  years: number,
  periodsPerYear = 12
): number {
  const totalPayments = Math.max(Math.round(years * periodsPerYear), 1);
  const periodicRate = annualRate / 100 / periodsPerYear;
  if (paymentAmount <= 0) return 0;
  if (periodicRate <= 0) return paymentAmount * totalPayments;
  return (paymentAmount * (1 - Math.pow(1 + periodicRate, -totalPayments))) / periodicRate;
}

export function estimateMortgageInsurance(homePrice: number, downPayment: number, longAmortization = false): number {
  const baseLoan = Math.max(homePrice - downPayment, 0);
  const loanToValuePct = homePrice > 0 ? (baseLoan / homePrice) * 100 : 0;
  const downPct = homePrice > 0 ? downPayment / homePrice : 0;
  if (baseLoan <= 0 || downPct >= 0.2 || homePrice >= INSURED_PRICE_LIMIT) return 0;
  const rate = insurancePremiumRate(loanToValuePct);
  return rate === null ? 0 : baseLoan * (rate + (longAmortization ? LONG_AMORTIZATION_SURCHARGE : 0));
}

export function estimateLandTransferTax(price: number, province: string, isToronto: boolean): number {
  if (province !== "ON") return 0;
  return landTransferTaxBreakdown(price, isToronto, false).total;
}

export interface AmortizationYearRow {
  label: string;
  payment: number;
  principal: number;
  interest: number;
  balance: number;
}

export interface AmortizationResult {
  rows: AmortizationYearRow[];
  term: { payment: number; principal: number; interest: number; balance: number };
}

export function buildAmortizationRows(
  principal: number,
  annualRate: number,
  years: number,
  termYears: number,
  frequency: PaymentFrequency | string,
  paymentAmount: number
): AmortizationResult {
  const frequencyInfo = paymentFrequencyDetails(frequency, paymentAmount);
  const periodsPerYear = frequencyInfo.periods;
  const periodicRate = annualRate / 100 / periodsPerYear;
  const totalPayments = Math.max(Math.round(years * periodsPerYear), 1);
  const termPaymentLimit = Math.round(termYears * periodsPerYear);
  const startYear = new Date().getFullYear();
  let balance = principal;
  const yearlyRows: AmortizationYearRow[] = [];
  let yearPayment = 0;
  let yearPrincipal = 0;
  let yearInterest = 0;
  let termPayment = 0;
  let termPrincipal = 0;
  let termInterest = 0;
  let termBalance = principal;

  for (let i = 1; i <= totalPayments && balance > 0.01; i += 1) {
    const interestPaid = balance * periodicRate;
    const principalPaid = Math.min(paymentAmount - interestPaid, balance);
    balance = Math.max(balance - principalPaid, 0);
    yearPayment += principalPaid + interestPaid;
    yearPrincipal += principalPaid;
    yearInterest += interestPaid;
    if (i <= termPaymentLimit) {
      termPayment += principalPaid + interestPaid;
      termPrincipal += principalPaid;
      termInterest += interestPaid;
      termBalance = balance;
    }

    if (i % periodsPerYear === 0 || i === totalPayments || balance <= 0.01) {
      yearlyRows.push({
        label: String(startYear + yearlyRows.length),
        payment: yearPayment,
        principal: yearPrincipal,
        interest: yearInterest,
        balance,
      });
      yearPayment = 0;
      yearPrincipal = 0;
      yearInterest = 0;
    }
  }

  return {
    rows: yearlyRows,
    term: { payment: termPayment, principal: termPrincipal, interest: termInterest, balance: termBalance },
  };
}

/** Down payment tiers: 5% to $500k, 10% on the portion $500k-$1.5M, 20% from $1.5M. */
export function minimumDownPayment(price: number): number {
  if (price <= 500000) return price * 0.05;
  if (price < 1500000) return 25000 + (price - 500000) * 0.1;
  return price * 0.2;
}

/** Binary search for the highest home price affordable at a given max loan + down payment. */
export function homePriceFromAffordableLoan(
  maxLoanWithInsurance: number,
  availableDownPayment: number,
  longAmortization = false
): number {
  let low = 0;
  let high = 3000000;
  for (let i = 0; i < 48; i += 1) {
    const mid = (low + high) / 2;
    const requiredDown = minimumDownPayment(mid);
    if (availableDownPayment < requiredDown) {
      high = mid;
      continue;
    }
    const baseLoan = Math.max(mid - availableDownPayment, 0);
    const insuredLoan = baseLoan + estimateMortgageInsurance(mid, availableDownPayment, longAmortization);
    if (insuredLoan <= maxLoanWithInsurance) {
      low = mid;
    } else {
      high = mid;
    }
  }
  return low;
}

export interface AffordabilityResult {
  maxHomePrice: number;
  maxMonthlyMortgage: number;
  totalMonthlyExpenses: number;
  paymentWithInsurance: number;
  baseLoan: number;
  loanWithInsurance: number;
  housingExpenses: number;
  paymentCount: number;
}

/** GDS 39% / TDS 44% ratio-based affordability calculator. */
export function computeAffordability(input: {
  applicantIncome: number;
  coApplicantIncome: number;
  monthlyDebt: number;
  heating: number;
  amortizationYears: number;
  annualRate: number;
  annualPropertyTax: number;
  condoFees: number;
  downPayment: number;
}): AffordabilityResult {
  const {
    applicantIncome,
    coApplicantIncome,
    monthlyDebt,
    heating,
    amortizationYears,
    annualRate,
    annualPropertyTax,
    condoFees,
    downPayment,
  } = input;
  const propertyTax = annualPropertyTax / 12;
  const grossMonthlyIncome = (applicantIncome + coApplicantIncome) / 12;
  const housingExpenses = propertyTax + heating + condoFees * 0.5;
  const maxByGds = grossMonthlyIncome * 0.39 - housingExpenses;
  const maxByTds = grossMonthlyIncome * 0.44 - monthlyDebt - housingExpenses;
  const maxMonthlyMortgage = Math.max(Math.min(maxByGds, maxByTds), 0);
  const maxLoanWithInsurance = loanPrincipalFromPayment(maxMonthlyMortgage, annualRate, amortizationYears, 12);
  const maxHomePrice = homePriceFromAffordableLoan(maxLoanWithInsurance, downPayment, amortizationYears > 25);
  const baseLoan = Math.max(maxHomePrice - downPayment, 0);
  const insurance = estimateMortgageInsurance(maxHomePrice, downPayment, amortizationYears > 25);
  const loanWithInsurance = baseLoan + insurance;
  const paymentWithInsurance = mortgagePayment(loanWithInsurance, annualRate, amortizationYears, 12);
  const totalMonthlyExpenses = paymentWithInsurance + monthlyDebt + housingExpenses;
  const paymentCount = amortizationYears * 12;

  return {
    maxHomePrice,
    maxMonthlyMortgage,
    totalMonthlyExpenses,
    paymentWithInsurance,
    baseLoan,
    loanWithInsurance,
    housingExpenses,
    paymentCount,
  };
}

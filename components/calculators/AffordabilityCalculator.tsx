"use client";

import { useState } from "react";
import { RangeSlider } from "@/components/ui/RangeSlider";
import { T, useT } from "@/lib/i18n/T";
import { computeAffordability, formatMoney, formatPercentValue } from "@/lib/mortgageMath";

const AMORTIZATION_OPTIONS: Array<{ value: number; key: string; fallback: string }> = [
  { value: 15, key: "ac_15yr", fallback: "15 Years" },
  { value: 20, key: "ac_20yr", fallback: "20 Years" },
  { value: 25, key: "ac_25yr", fallback: "25 Years" },
  { value: 30, key: "ac_30yr", fallback: "30 Years" },
];

/**
 * Ported from the legacy site's affordability calculator (script.js
 * `updateAffordabilityCalculator`). Same inputs/outputs/defaults; the GDS/TDS
 * math lives in lib/mortgageMath.ts's `computeAffordability` (verbatim port)
 * — this component only wires the controlled form state to it and re-derives
 * results every render, the React equivalent of the old input/change listener.
 */
export function AffordabilityCalculator() {
  const t = useT();
  const yearsLabel = (options: Array<{ value: number; key: string; fallback: string }>, years: number) => {
    const option = options.find((item) => item.value === years);
    return option ? t(option.key, option.fallback) : String(years);
  };

  const [applicantIncome, setApplicantIncome] = useState(120000);
  const [coApplicantIncome, setCoApplicantIncome] = useState(60000);
  const [monthlyDebt, setMonthlyDebt] = useState(650);
  const [heating, setHeating] = useState(150);
  const [amortizationYears, setAmortizationYears] = useState(25);
  const [interestRate, setInterestRate] = useState(5);
  const [annualPropertyTax, setAnnualPropertyTax] = useState(4800);
  const [condoFees, setCondoFees] = useState(0);
  const [downPayment, setDownPayment] = useState(80000);

  const result = computeAffordability({
    applicantIncome,
    coApplicantIncome,
    monthlyDebt,
    heating,
    amortizationYears: amortizationYears || 25,
    annualRate: interestRate,
    annualPropertyTax,
    condoFees,
    downPayment,
  });

  const {
    maxHomePrice,
    maxMonthlyMortgage,
    totalMonthlyExpenses,
    paymentWithInsurance,
    baseLoan,
    loanWithInsurance,
    housingExpenses,
    paymentCount,
  } = result;

  return (
    <div className="advanced-calc-layout">
      <form className="calculator-card advanced-calc-form calc-input-card" id="affordabilityCalculatorForm">
        <div className="calc-form-header">
          <h3>
            <T k="ac_income_h3">Annual Incomes</T>
          </h3>
        </div>
        <div className="calc-field-grid">
          <RangeSlider
            id="affordApplicantIncome"
            label={t("ac_applicant", "Applicant*")}
            value={applicantIncome}
            display={formatMoney(applicantIncome)}
            min={0}
            max={500000}
            step={1000}
            onChange={setApplicantIncome}
          />
          <RangeSlider
            id="affordCoApplicantIncome"
            label={t("ac_coapplicant", "Co-Applicant")}
            value={coApplicantIncome}
            display={formatMoney(coApplicantIncome)}
            min={0}
            max={500000}
            step={1000}
            onChange={setCoApplicantIncome}
          />
        </div>

        <h3 className="calc-subhead">
          <T k="ac_expenses_h3">Monthly Expenses</T>
        </h3>
        <div className="calc-field-grid">
          <RangeSlider
            id="affordMonthlyDebt"
            label={t("ac_monthly_debt", "Monthly Debt Payments")}
            value={monthlyDebt}
            display={formatMoney(monthlyDebt)}
            min={0}
            max={5000}
            step={25}
            onChange={setMonthlyDebt}
          />
          <RangeSlider
            id="affordHeating"
            label={t("ac_heating", "Monthly Heating Cost")}
            value={heating}
            display={formatMoney(heating)}
            min={0}
            max={1000}
            step={10}
            onChange={setHeating}
          />
        </div>

        <h3 className="calc-subhead">
          <T k="ac_mortgage_info_h3">Mortgage Info</T>
        </h3>
        <div className="calc-field-grid">
          <RangeSlider
            id="affordAmortization"
            label={t("ac_amortization", "Amortization")}
            value={amortizationYears}
            display={yearsLabel(AMORTIZATION_OPTIONS, amortizationYears)}
            min={15}
            max={30}
            step={5}
            onChange={setAmortizationYears}
          />
          <RangeSlider
            id="affordInterestRate"
            label={t("ac_interest_rate", "Interest Rate*")}
            value={interestRate}
            display={`${interestRate.toFixed(2)}%`}
            min={1}
            max={12}
            step={0.05}
            onChange={setInterestRate}
          />
        </div>

        <h3 className="calc-subhead">
          <T k="ac_addl_h3">Additional Housing Costs</T>
        </h3>
        <div className="calc-field-grid">
          <RangeSlider
            id="affordPropertyTax"
            label={t("ac_property_tax", "Annual Property Tax")}
            value={annualPropertyTax}
            display={formatMoney(annualPropertyTax)}
            min={0}
            max={30000}
            step={100}
            onChange={setAnnualPropertyTax}
          />
          <RangeSlider
            id="affordCondoFees"
            label={t("ac_condo_fees", "Monthly Condo Fees")}
            value={condoFees}
            display={formatMoney(condoFees)}
            min={0}
            max={3000}
            step={25}
            onChange={setCondoFees}
          />
          <RangeSlider
            id="affordDownPayment"
            label={t("ac_avail_down", "Available Down Payment")}
            value={downPayment}
            display={formatMoney(downPayment)}
            min={0}
            max={1500000}
            step={5000}
            className="field-full"
            onChange={setDownPayment}
          />
        </div>
      </form>

      <aside className="calc-summary-card">
        <h2>
          <T k="ac_summary_h2">What Can I Afford?</T>
        </h2>
        <p className="summary-intro" id="affordScenarioText">
          {maxHomePrice > 0 ? (
            <T k="calc_afford_fits">
              Based on the information provided, this scenario should fit within common affordability guidelines.
            </T>
          ) : (
            <T k="calc_afford_short">
              Based on the information provided, the current inputs do not leave enough room for a mortgage payment.
            </T>
          )}
        </p>
        <div className="summary-hero">
          <span>
            <T k="ac_max_home_price">Max. Home Price</T>
          </span>
          <output id="affordMaxHomePrice">{formatMoney(maxHomePrice)}</output>
        </div>
        <div className="summary-pair">
          <div>
            <span>
              <T k="ac_max_monthly_payment">Max Monthly Mortgage Payment</T>
            </span>
            <strong id="affordMaxPayment">{formatMoney(maxMonthlyMortgage)}</strong>
          </div>
          <div>
            <span>
              <T k="ac_total_est_expenses">Total Estimated Monthly Expenses</T>
            </span>
            <strong id="affordTotalExpenses">{formatMoney(totalMonthlyExpenses)}</strong>
          </div>
        </div>
        <dl className="summary-list">
          <div>
            <dt>
              <T k="ac_monthly_mortgage">Monthly Mortgage</T>
            </dt>
            <dd id="affordMonthlyMortgage">{formatMoney(paymentWithInsurance)}</dd>
          </div>
          <div>
            <dt>
              <T k="ac_dt_rate">Interest Rate</T>
            </dt>
            <dd id="affordRate">{formatPercentValue(interestRate)}</dd>
          </div>
          <div>
            <dt>
              <T k="ac_dt_loan_amount">Loan Amount</T>
            </dt>
            <dd id="affordLoanAmount">{formatMoney(baseLoan)}</dd>
          </div>
          <div>
            <dt>
              <T k="ac_dt_term">Mortgage Term</T>
            </dt>
            <dd>
              <T k="ac_dt_term_val">5 Years</T>
            </dd>
          </div>
          <div>
            <dt>
              <T k="ac_dt_freq">Payment Frequency</T>
            </dt>
            <dd>
              <T k="ac_dt_freq_val">Monthly</T>
            </dd>
          </div>
          <div>
            <dt>
              <T k="ac_dt_amort_period">Amortization Period</T>
            </dt>
            <dd id="affordAmortizationOut">
              {amortizationYears || 25} {t("calc_unit_years", "Years")}
            </dd>
          </div>
          <div>
            <dt>
              <T k="ac_dt_num_payments">No. of Payments</T>
            </dt>
            <dd id="affordPaymentCount">{paymentCount}</dd>
          </div>
        </dl>
        <h3>
          <T k="ac_mdi_h3">Mortgage Default Insurance</T>
        </h3>
        <dl className="summary-list">
          <div>
            <dt>
              <T k="ac_max_mortgage_ins">Max Mortgage + Insurance</T>
            </dt>
            <dd id="affordMortgageWithInsurance">{formatMoney(loanWithInsurance)}</dd>
          </div>
          <div>
            <dt>
              <T k="ac_payment_after_ins">Payment After Insurance</T>
            </dt>
            <dd id="affordPaymentWithInsurance">{formatMoney(paymentWithInsurance)}</dd>
          </div>
        </dl>
        <h3>
          <T k="ac_est_expenses_h3">Estimated Monthly Expenses</T>
        </h3>
        <dl className="summary-list">
          <div>
            <dt>
              <T k="ac_exp_mortgage">Monthly Mortgage Payment</T>
            </dt>
            <dd id="affordExpenseMortgage">{formatMoney(paymentWithInsurance)}</dd>
          </div>
          <div>
            <dt>
              <T k="ac_exp_debt">Monthly Debt Payments</T>
            </dt>
            <dd id="affordExpenseDebt">{formatMoney(monthlyDebt)}</dd>
          </div>
          <div>
            <dt>
              <T k="ac_exp_housing">Additional Housing Expenses</T>
            </dt>
            <dd id="affordHousingExpenses">{formatMoney(housingExpenses)}</dd>
          </div>
        </dl>
      </aside>
    </div>
  );
}

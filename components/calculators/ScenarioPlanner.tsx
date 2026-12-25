"use client";

import { useState } from "react";
import { RangeSlider } from "@/components/ui/RangeSlider";
import { useT } from "@/lib/i18n/T";
import {
  canadianMortgagePayment,
  estimateMortgageInsurance,
  formatMoney,
  minimumDownPayment,
  stressTestRate,
} from "@/lib/mortgageMath";

type Mode = "purchase" | "loan";

interface Plan {
  price: number;
  downPercent: number;
  loan: number;
  rate: number;
  years: number;
}

const BASE = { price: 800000, loan: 500000, rate: 4.5 };
const DEFAULT_PLANS: Record<Mode, Plan[]> = {
  purchase: [
    { ...BASE, downPercent: 10, years: 25 },
    { ...BASE, downPercent: 20, years: 25 },
    { ...BASE, downPercent: 20, years: 30 },
  ],
  loan: [20, 25, 30].map((years) => ({ ...BASE, downPercent: 20, years })),
};
const YEARS = [15, 20, 25, 30];

function computePlan(mode: Mode, plan: Plan) {
  const down = Math.round((plan.price * plan.downPercent) / 100);
  const minimumDown = mode === "purchase" ? minimumDownPayment(plan.price) : 0;
  const available = mode === "loan" || down >= minimumDown;
  const insurance = mode === "purchase" ? estimateMortgageInsurance(plan.price, down, plan.years > 25) : 0;
  const mortgage = mode === "purchase" ? plan.price - down + insurance : plan.loan;
  const monthly = canadianMortgagePayment(mortgage, plan.rate, plan.years);
  const monthlyRate = Math.pow(1 + plan.rate / 200, 1 / 6) - 1;
  const growth = Math.pow(1 + monthlyRate, 60);
  const balance = mortgage * growth - (monthly * (growth - 1)) / monthlyRate;
  const stressRate = stressTestRate(plan.rate);
  return {
    down,
    minimumDown,
    available,
    insurance,
    mortgage,
    monthly,
    balance,
    fiveYearInterest: monthly * 60 - (mortgage - balance),
    totalInterest: monthly * plan.years * 12 - mortgage,
    stressRate,
    stressPayment: canadianMortgagePayment(mortgage, stressRate, plan.years),
  };
}

export function ScenarioPlanner() {
  const t = useT();
  const [mode, setMode] = useState<Mode>("purchase");
  const [plans, setPlans] = useState(DEFAULT_PLANS.purchase);
  const results = plans.map((plan) => computePlan(mode, plan));
  const names = [t("cx_plan_a", "Plan A"), t("cx_plan_b", "Plan B"), t("cx_plan_c", "Plan C")];

  const update = (index: number, change: Partial<Plan>) =>
    setPlans((current) => current.map((plan, i) => (i === index ? { ...plan, ...change } : plan)));
  const reset = (next: Mode) => {
    setMode(next);
    setPlans(DEFAULT_PLANS[next]);
  };

  /** Lowest value among the available plans, or null when they all match. */
  const lowest = (pick: (result: (typeof results)[number]) => number) => {
    const values = results.filter((result) => result.available).map((result) => Math.round(pick(result)));
    const best = Math.min(...values);
    return values.some((value) => value !== best) ? best : null;
  };
  const lowestPayment = lowest((result) => result.monthly);
  const lowestInterest = lowest((result) => result.totalInterest);

  const charts = [
    { title: t("cx_monthly", "Monthly Payment"), pick: (result: (typeof results)[number]) => result.monthly },
    { title: t("cx_total_interest_all", "Total Interest Over the Amortization"), pick: (result: (typeof results)[number]) => result.totalInterest },
  ];

  return (
    <div className="scenario">
      <div className="scenario-bar">
        <div className="scenario-options" role="group" aria-label={t("cx_compare_what", "What would you like to compare?")}>
          <button type="button" aria-pressed={mode === "purchase"} onClick={() => reset("purchase")}>
            {t("cx_mode_buy", "Buying a Home")}
          </button>
          <button type="button" aria-pressed={mode === "loan"} onClick={() => reset("loan")}>
            {t("cx_mode_loan", "By Loan Amount")}
          </button>
        </div>
        <button type="button" className="btn btn-outline-primary" onClick={() => reset(mode)}>
          <i className="bi bi-arrow-counterclockwise" aria-hidden="true" /> {t("cx_reset", "Reset")}
        </button>
      </div>
      <div className="scenario-grid">
        {plans.map((plan, index) => {
          const result = results[index];
          const id = `scenario-${index}`;
          return (
            <section className="scenario-card" aria-labelledby={`${id}-name`} key={id}>
              <header>
                <h2 id={`${id}-name`}>{names[index]}</h2>
                {result.available && Math.round(result.monthly) === lowestPayment ? <span>{t("cx_lowest_payment", "Lowest Payment")}</span> : null}
                {result.available && Math.round(result.totalInterest) === lowestInterest ? <span>{t("cx_least_interest", "Least Interest")}</span> : null}
              </header>
              {mode === "purchase" ? (
                <>
                  <RangeSlider id={`${id}-price`} label={t("pe_price", "Home Price")} value={plan.price} display={formatMoney(plan.price)} min={200000} max={3000000} step={10000} onChange={(price) => update(index, { price })} />
                  <RangeSlider id={`${id}-down`} label={t("pe_down", "Down Payment")} value={plan.downPercent} display={`${plan.downPercent}% (${formatMoney(result.down)})`} min={5} max={60} step={1} onChange={(downPercent) => update(index, { downPercent })} />
                </>
              ) : (
                <RangeSlider id={`${id}-loan`} label={t("cx_loan", "Loan Amount")} value={plan.loan} display={formatMoney(plan.loan)} min={50000} max={2500000} step={10000} onChange={(loan) => update(index, { loan })} />
              )}
              <RangeSlider id={`${id}-rate`} label={t("cx_interest_rate", "Interest Rate")} value={plan.rate} display={`${plan.rate.toFixed(2)}%`} min={1} max={12} step={0.05} onChange={(rate) => update(index, { rate })} />
              <p className="scenario-label" id={`${id}-years`}>
                {t("pe_amortization", "Amortization")} ({t("pe_years", "Years")})
              </p>
              <div className="scenario-options" role="group" aria-labelledby={`${id}-years`}>
                {YEARS.map((years) => (
                  <button type="button" key={years} aria-pressed={plan.years === years} onClick={() => update(index, { years })}>
                    {years}
                  </button>
                ))}
              </div>
              {result.insurance > 0 && plan.years > 25 ? (
                <small>{t("pe_30_hint", "With less than 20% down, 30 years is for first-time buyers and new builds only.")}</small>
              ) : null}
              <div className="scenario-result">
                <p>{t("cx_monthly", "Monthly Payment")}</p>
                <strong>{result.available ? formatMoney(result.monthly) : "—"}</strong>
                {result.available ? (
                  <dl>
                    <div>
                      <dt>{t("pe_mortgage", "Mortgage Amount")}</dt>
                      <dd>{formatMoney(result.mortgage)}</dd>
                    </div>
                    {mode === "purchase" ? (
                      <div>
                        <dt>{t("cx_insurance_included", "Insurance Included")}</dt>
                        <dd>{result.insurance > 0 ? formatMoney(result.insurance) : t("cx_none", "None")}</dd>
                      </div>
                    ) : null}
                    <div>
                      <dt>{t("cx_interest_5", "Interest in First 5 Years")}</dt>
                      <dd>{formatMoney(result.fiveYearInterest)}</dd>
                    </div>
                    <div>
                      <dt>{t("cx_balance_5", "Balance After 5 Years")}</dt>
                      <dd>{formatMoney(result.balance)}</dd>
                    </div>
                    <div>
                      <dt>{t("cx_total_interest", "Total Interest")}</dt>
                      <dd>{formatMoney(result.totalInterest)}</dd>
                    </div>
                    <div>
                      <dt>
                        {t("cx_stress", "Stress-Test Payment")} ({result.stressRate.toFixed(2)}%)
                      </dt>
                      <dd>{formatMoney(result.stressPayment)}</dd>
                    </div>
                  </dl>
                ) : (
                  <p>
                    {t("pe_minimum", "Minimum down payment at this price:")} {formatMoney(result.minimumDown)}
                  </p>
                )}
              </div>
            </section>
          );
        })}
      </div>
      <div className="scenario-compare">
        <h2>{t("cx_compare", "Compare at a Glance")}</h2>
        <div>
          {charts.map((chart) => {
            const highest = Math.max(...results.map((result) => (result.available ? chart.pick(result) : 0)), 1);
            return (
              <div key={chart.title}>
                <h3>{chart.title}</h3>
                <ul>
                  {results.map((result, index) => (
                    <li key={names[index]}>
                      <span>{names[index]}</span>
                      <span className="scenario-track" aria-hidden="true">
                        <span style={{ width: `${result.available ? (chart.pick(result) / highest) * 100 : 0}%` }} />
                      </span>
                      <strong>{result.available ? formatMoney(chart.pick(result)) : "—"}</strong>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

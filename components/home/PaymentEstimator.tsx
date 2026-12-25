"use client";

import Link from "next/link";
import { useState } from "react";
import { RangeSlider } from "@/components/ui/RangeSlider";
import { useT } from "@/lib/i18n/T";
import { canadianMortgagePayment, estimateMortgageInsurance, formatMoney, minimumDownPayment } from "@/lib/mortgageMath";

export function PaymentEstimator() {
  const t = useT();
  const [price, setPrice] = useState(800000);
  const [downPercent, setDownPercent] = useState(20);
  const [rate, setRate] = useState(4.5);
  const [years, setYears] = useState(25);

  const down = Math.round((price * downPercent) / 100);
  const minimumDown = minimumDownPayment(price);
  const belowMinimum = down < minimumDown;
  const insured = downPercent < 20;
  const baseLoan = price - down;
  const insurance = estimateMortgageInsurance(price, down, years > 25);
  const mortgage = baseLoan + insurance;
  const payment = canadianMortgagePayment(mortgage, rate, years);

  return (
    <section className="payment-section" aria-labelledby="payment-title">
      <div className="container-xl">
        <div className="services-overview-heading">
          <div>
            <p className="section-kicker">{t("pe_kicker", "Payment Estimator")}</p>
            <h2 id="payment-title">{t("pe_title", "What Would Your Payment Be?")}</h2>
          </div>
          <Link className="services-overview-all" href="/mortgage-affordability-calculator/">
            {t("pe_afford", "How Much Can I Afford?")} <i className="bi bi-arrow-right" aria-hidden="true" />
          </Link>
        </div>
        <div className="payment-card">
          <div className="payment-inputs">
            <RangeSlider id="payment-price" label={t("pe_price", "Home Price")} value={price} display={formatMoney(price)} min={200000} max={3000000} step={10000} onChange={setPrice} />
            <RangeSlider
              id="payment-down"
              label={t("pe_down", "Down Payment")}
              value={downPercent}
              display={`${downPercent}% (${formatMoney(down)})`}
              min={5}
              max={50}
              step={1}
              onChange={setDownPercent}
            />
            <RangeSlider id="payment-rate" label={t("pe_rate", "Interest Rate (your assumption)")} value={rate} display={`${rate.toFixed(2)}%`} min={1} max={10} step={0.05} onChange={setRate} />
            <fieldset className="payment-years">
              <legend>{t("pe_amortization", "Amortization")}</legend>
              <div>
                {[25, 30].map((option) => (
                  <label key={option}>
                    <input type="radio" name="payment-years" value={option} checked={years === option} onChange={() => setYears(option)} />
                    <span>
                      {option} {t("pe_years", "Years")}
                    </span>
                  </label>
                ))}
              </div>
              {insured && years > 25 ? (
                <small>{t("pe_30_hint", "With less than 20% down, 30 years is for first-time buyers and new builds only.")}</small>
              ) : null}
            </fieldset>
          </div>
          <div className="payment-result">
            <div aria-live="polite">
              <p className="payment-result-label">{t("pe_result", "Estimated Monthly Payment")}</p>
              <p className="payment-result-value">{belowMinimum ? "—" : formatMoney(payment)}</p>
              {belowMinimum ? (
                <p className="payment-warning">
                  <i className="bi bi-exclamation-triangle-fill" aria-hidden="true" /> {t("pe_minimum", "Minimum down payment at this price:")} {formatMoney(minimumDown)}
                </p>
              ) : (
                <dl>
                  <div>
                    <dt>{t("pe_mortgage", "Mortgage Amount")}</dt>
                    <dd>{formatMoney(mortgage)}</dd>
                  </div>
                  <div>
                    <dt>{t("pe_insurance", "Mortgage Insurance")}</dt>
                    <dd>{insurance > 0 ? formatMoney(insurance) : t("pe_not_required", "Not required")}</dd>
                  </div>
                </dl>
              )}
            </div>
            <div className="payment-actions">
              <Link className="btn btn-gold" href="/contact-us/">
                {t("pe_quote", "Get a Rate Quote")}
              </Link>
              <Link className="payment-more" href="/mortgage-payment-calculator/">
                {t("pe_full", "Full Calculator")} <i className="bi bi-arrow-right" aria-hidden="true" />
              </Link>
            </div>
            <p className="payment-note">{t("pe_note", "Estimate only. Not a rate offer or a mortgage approval.")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

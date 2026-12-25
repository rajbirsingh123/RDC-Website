"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { RangeSlider } from "@/components/ui/RangeSlider";
import { useT } from "@/lib/i18n/T";
import {
  ONTARIO_PREMIUM_SALES_TAX,
  estimateMortgageInsurance,
  formatMoney,
  formatPercentValue,
  landTransferTaxBreakdown,
  minimumDownPayment,
  percentFormatter,
} from "@/lib/mortgageMath";

interface MoneyFieldProps {
  id: string;
  label: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  full?: boolean;
  onChange: (value: number) => void;
}

function MoneyField({ id, label, value, min = 100000, max = 3000000, step = 5000, full = false, onChange }: MoneyFieldProps) {
  return (
    <RangeSlider
      id={id}
      label={label}
      value={value}
      display={formatMoney(value)}
      min={min}
      max={max}
      step={step}
      className={full ? "field-full" : undefined}
      onChange={onChange}
    />
  );
}

function DownPaymentField({ id, percent, amount, onChange }: { id: string; percent: number; amount: number; onChange: (value: number) => void }) {
  const t = useT();
  return (
    <RangeSlider
      id={id}
      label={t("pe_down", "Down Payment")}
      value={percent}
      display={`${percent}% (${formatMoney(amount)})`}
      min={5}
      max={80}
      step={0.5}
      className="field-full"
      onChange={onChange}
    />
  );
}

function CheckField({ checked, onChange, children }: { checked: boolean; onChange: (value: boolean) => void; children: ReactNode }) {
  return (
    <label className="calc-check field-full">
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />
      <span>{children}</span>
    </label>
  );
}

function MinimumDownWarning({ price, down }: { price: number; down: number }) {
  const t = useT();
  const minimum = minimumDownPayment(price);
  if (down >= minimum) return null;
  return (
    <p className="calc-warning" role="status">
      <i className="bi bi-exclamation-triangle-fill" aria-hidden="true" /> {t("pe_minimum", "Minimum down payment at this price:")}{" "}
      {formatMoney(minimum)}
    </p>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

function Layout({ form, title, label, value, hint, children }: { form: ReactNode; title: string; label: string; value: string; hint: string; children: ReactNode }) {
  const t = useT();
  return (
    <div className="advanced-calc-layout">
      <form className="calculator-card advanced-calc-form calc-input-card" onSubmit={(event) => event.preventDefault()}>
        <div className="calc-form-header">
          <h2>{t("cx_purchase_details", "Purchase Details")}</h2>
        </div>
        {form}
      </form>
      <aside className="calc-summary-card" aria-live="polite">
        <h2>{title}</h2>
        <div className="summary-hero">
          <span>{label}</span>
          <output>{value}</output>
          <small>{hint}</small>
        </div>
        <dl className="summary-list">{children}</dl>
      </aside>
    </div>
  );
}

export function LandTransferTaxCalculator() {
  const t = useT();
  const [price, setPrice] = useState(850000);
  const [toronto, setToronto] = useState(false);
  const [firstTime, setFirstTime] = useState(false);
  const tax = landTransferTaxBreakdown(price, toronto, firstTime);

  return (
    <Layout
      title={t("cx_ltt", "Land Transfer Tax")}
      label={t("cx_payable", "Estimated Amount Payable")}
      value={formatMoney(tax.total)}
      hint={t("cx_due", "Due on closing")}
      form={
        <div className="calc-field-grid">
          <MoneyField id="lttPrice" label={t("cx_price", "Purchase Price")} value={price} full onChange={setPrice} />
          <CheckField checked={toronto} onChange={setToronto}>{t("cx_toronto", "Property is in the City of Toronto")}</CheckField>
          <CheckField checked={firstTime} onChange={setFirstTime}>{t("cx_first_time", "First-Time Home Buyer")}</CheckField>
        </div>
      }
    >
      <Row label={t("cx_ltt_on", "Ontario Land Transfer Tax")} value={formatMoney(tax.ontario)} />
      {toronto ? <Row label={t("cx_ltt_to", "Toronto Land Transfer Tax")} value={formatMoney(tax.toronto)} /> : null}
      {firstTime ? <Row label={t("cx_refund", "First-Time Buyer Refund")} value={`−${formatMoney(tax.refund)}`} /> : null}
      <Row label={t("cx_share", "Share of the Purchase Price")} value={percentFormatter.format(price > 0 ? tax.total / price : 0)} />
    </Layout>
  );
}

export function MortgageInsuranceCalculator() {
  const t = useT();
  const [price, setPrice] = useState(650000);
  const [downPercent, setDownPercent] = useState(10);
  const [longAmortization, setLongAmortization] = useState(false);
  const down = Math.round((price * downPercent) / 100);
  const loan = Math.max(price - down, 0);
  const valid = down >= minimumDownPayment(price);
  const premium = valid ? estimateMortgageInsurance(price, down, longAmortization) : 0;

  return (
    <Layout
      title={t("cx_ins", "Mortgage Default Insurance")}
      label={t("cx_premium", "Estimated Premium")}
      value={valid ? formatMoney(premium) : "—"}
      hint={
        !valid
          ? t("cx_ins_check", "Check the down payment")
          : premium > 0
            ? t("cx_ins_added", "Added to your mortgage")
            : t("cx_ins_none", "Not required with 20% or more down")
      }
      form={
        <>
          <div className="calc-field-grid">
            <MoneyField id="insPrice" label={t("cx_price", "Purchase Price")} value={price} full onChange={setPrice} />
            <DownPaymentField id="insDown" percent={downPercent} amount={down} onChange={setDownPercent} />
            <CheckField checked={longAmortization} onChange={setLongAmortization}>
              {t("cx_30", "30-year amortization (first-time buyers and new builds only)")}
            </CheckField>
          </div>
          <MinimumDownWarning price={price} down={down} />
        </>
      }
    >
      <Row label={t("pe_down", "Down Payment")} value={`${formatMoney(down)} (${percentFormatter.format(price > 0 ? down / price : 0)})`} />
      <Row label={t("cx_before", "Mortgage Before Insurance")} value={formatMoney(loan)} />
      <Row label={t("cx_rate", "Premium Rate")} value={premium > 0 ? formatPercentValue((premium / loan) * 100) : "—"} />
      <Row label={t("cx_total_mortgage", "Total Mortgage")} value={valid ? formatMoney(loan + premium) : "—"} />
      <Row label={t("cx_pst_closing", "Ontario Sales Tax on Premium (8%, Paid at Closing)")} value={valid ? formatMoney(premium * ONTARIO_PREMIUM_SALES_TAX) : "—"} />
    </Layout>
  );
}

const OTHER_COSTS = [
  { id: "legal", key: "cx_legal", label: "Legal Fees", amount: 2000, max: 6000, step: 100 },
  { id: "title", key: "cx_title_ins", label: "Title Insurance", amount: 350, max: 2000, step: 50 },
  { id: "inspection", key: "cx_inspection", label: "Home Inspection", amount: 550, max: 2000, step: 50 },
  { id: "appraisal", key: "cx_appraisal", label: "Appraisal", amount: 400, max: 2000, step: 50 },
  { id: "adjustments", key: "cx_adjustments", label: "Prepaid Tax and Utilities", amount: 1500, max: 10000, step: 100 },
  { id: "moving", key: "cx_moving", label: "Moving Costs", amount: 2000, max: 10000, step: 100 },
];

export function ClosingCostsCalculator() {
  const t = useT();
  const [price, setPrice] = useState(850000);
  const [downPercent, setDownPercent] = useState(20);
  const [toronto, setToronto] = useState(false);
  const [firstTime, setFirstTime] = useState(false);
  const [amounts, setAmounts] = useState(() => OTHER_COSTS.map((cost) => cost.amount));

  const down = Math.round((price * downPercent) / 100);
  const tax = landTransferTaxBreakdown(price, toronto, firstTime).total;
  const salesTax = estimateMortgageInsurance(price, down) * ONTARIO_PREMIUM_SALES_TAX;
  const total = amounts.reduce((sum, amount) => sum + amount, tax + salesTax);

  return (
    <Layout
      title={t("cx_closing", "Closing Costs")}
      label={t("cx_cash", "Estimated Closing Costs")}
      value={formatMoney(total)}
      hint={`${percentFormatter.format(price > 0 ? total / price : 0)} ${t("cx_of_price", "of the purchase price")}`}
      form={
        <>
          <div className="calc-field-grid">
            <MoneyField id="ccPrice" label={t("cx_price", "Purchase Price")} value={price} full onChange={setPrice} />
            <DownPaymentField id="ccDown" percent={downPercent} amount={down} onChange={setDownPercent} />
            <CheckField checked={toronto} onChange={setToronto}>{t("cx_toronto", "Property is in the City of Toronto")}</CheckField>
            <CheckField checked={firstTime} onChange={setFirstTime}>{t("cx_first_time", "First-Time Home Buyer")}</CheckField>
          </div>
          <MinimumDownWarning price={price} down={down} />
          <h3 className="calc-subhead">{t("cx_other", "Other Costs")}</h3>
          <p>{t("cx_other_hint", "These are example amounts. Move each slider to match your own quotes.")}</p>
          <div className="calc-field-grid">
            {OTHER_COSTS.map((cost, index) => (
              <MoneyField
                key={cost.id}
                id={`cc-${cost.id}`}
                label={t(cost.key, cost.label)}
                value={amounts[index]}
                min={0}
                max={cost.max}
                step={cost.step}
                onChange={(value) => setAmounts((current) => current.map((amount, i) => (i === index ? value : amount)))}
              />
            ))}
          </div>
        </>
      }
    >
      <Row label={t("cx_ltt", "Land Transfer Tax")} value={formatMoney(tax)} />
      <Row label={t("cx_pst", "Sales Tax on Insurance Premium")} value={formatMoney(salesTax)} />
      {OTHER_COSTS.map((cost, index) => (
        <Row key={cost.id} label={t(cost.key, cost.label)} value={formatMoney(amounts[index])} />
      ))}
      <Row label={t("cx_plus_down", "Plus Your Down Payment")} value={formatMoney(down)} />
      <Row label={t("cx_total_cash", "Total Cash Needed")} value={formatMoney(total + down)} />
    </Layout>
  );
}

import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { emi, formatINR, formatShort } from "../lib/emi";
import { LOAN_TYPES } from "../lib/loans";
import { EMI_LIMITS, clamp, useEmiInputs } from "../lib/emiInputs";
import { Icon } from "./ui";

const inr = new Intl.NumberFormat("en-IN");

/** Slider + exact-value box for one input. The box accepts typing and clamps to the limits on blur. */
function Field({ label, value, onChange, limits, format, suffix, prefix, decimals = 0, minLabel, maxLabel }) {
  const id = useId();
  const [draft, setDraft] = useState(null); // text while the box is being edited
  const pct = ((value - limits.min) / (limits.max - limits.min)) * 100;
  const commit = () => {
    const n = parseFloat(String(draft).replace(/[^\d.]/g, ""));
    if (!Number.isNaN(n)) onChange(clamp(decimals ? Number(n.toFixed(decimals)) : Math.round(n), limits));
    setDraft(null);
  };
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <label htmlFor={id} className="font-medium">{label}</label>
        <div className="flex min-h-10 items-center rounded-xl border border-line bg-white px-3 focus-within:border-brand-500 focus-within:ring-4 focus-within:ring-brand-100">
          {prefix && <span className="text-muted">{prefix}</span>}
          <input
            id={id}
            inputMode="decimal"
            value={draft ?? format(value)}
            onFocus={() => setDraft(format(value))}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
            className="w-28 bg-transparent px-1 text-right font-display text-lg font-bold text-brand-700 tabular-nums outline-none"
          />
          {suffix && <span className="text-muted">{suffix}</span>}
        </div>
      </div>
      <input
        type="range"
        min={limits.min}
        max={limits.max}
        step={limits.step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={`${label} slider`}
        className="emi-range mt-2 w-full"
        style={{ "--pct": `${pct}%` }}
      />
      <div className="mt-1 flex justify-between text-xs text-muted">
        <span>{minLabel}</span>
        <span>{maxLabel}</span>
      </div>
    </div>
  );
}

/** Loan-type chips that fill in typical values. */
export function EmiPresets({ s, className = "" }) {
  return (
    <div className={`no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 ${className}`} role="radiogroup" aria-label="Start from a loan type">
      <span className="hidden shrink-0 pr-1 text-sm font-semibold lg:inline" aria-hidden="true">Start from:</span>
      {LOAN_TYPES.map((t) => (
        <button key={t.id} type="button" role="radio" aria-checked={s.typeId === t.id} onClick={() => s.preset(t)} className="chip shrink-0">
          <Icon name={t.icon} size={16} /> {t.label}
        </button>
      ))}
    </div>
  );
}

/** Inputs card + result card. */
export function EmiTool({ s }) {
  const { amount, rate, years, type } = s;
  const months = years * 12;
  const monthly = emi(amount, rate, months);
  const total = monthly * months;
  const interest = total - amount;
  const interestPct = Math.round((interest / total) * 100);
  // Search only accepts amounts within the loan type's range, so hand over a valid one.
  const offersHref = `/search?${new URLSearchParams({ type: s.typeId, amount: clamp(amount, type), tenure: years })}`;

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.15fr_1fr]">
      <div className="rounded-3xl border border-line bg-white p-5">
        <h3 className="sr-only">Your loan</h3>
        <div className="grid gap-3">
          <Field label="Loan amount" value={amount} onChange={s.setAmount} limits={EMI_LIMITS.amount} format={(v) => inr.format(v)} prefix="₹" minLabel="₹50,000" maxLabel="₹5 Cr" />
          <Field label="Interest rate (p.a.)" value={rate} onChange={s.setRate} limits={EMI_LIMITS.rate} format={(v) => v.toFixed(2)} suffix="%" decimals={2} minLabel="5%" maxLabel="24%" />
          <Field label="Tenure" value={years} onChange={s.setYears} limits={EMI_LIMITS.years} format={(v) => String(v)} suffix="yrs" minLabel="1 yr" maxLabel="30 yrs" />
        </div>
      </div>

      <div className="flex flex-col rounded-3xl bg-brand-900 p-5 text-white">
        <p className="text-sm text-brand-200">Your monthly EMI</p>
        <p className="mt-1 font-display text-4xl font-extrabold tracking-tight tabular-nums sm:text-5xl" aria-live="polite">{formatINR(monthly)}</p>
        <p className="mt-1 text-sm text-brand-200">for {years} year{years > 1 ? "s" : ""} ({months} payments) at {rate.toFixed(2)}% p.a.</p>

        {/* Principal vs interest: one stacked bar, both parts labelled in text */}
        <div className="mt-5">
          <div className="flex h-4 gap-0.5 overflow-hidden rounded-full" role="img" aria-label={`Of the total payable, principal is ${100 - interestPct}% and interest is ${interestPct}%`}>
            <div className="rounded-l-full bg-brand-300" style={{ width: `${100 - interestPct}%` }} />
            <div className="rounded-r-full bg-flame-400" style={{ width: `${interestPct}%` }} />
          </div>
          <dl className="mt-4 grid grid-cols-3 gap-4 text-sm">
            <div>
              <dt className="flex items-center gap-1.5 text-brand-200"><span className="size-2.5 rounded-full bg-brand-300" />Principal</dt>
              <dd className="mt-1 text-lg font-semibold tabular-nums">{formatShort(amount)}</dd>
              <dd className="text-xs text-brand-200">{100 - interestPct}% of total</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-brand-200"><span className="size-2.5 rounded-full bg-flame-400" />Interest</dt>
              <dd className="mt-1 text-lg font-semibold tabular-nums">{formatShort(interest)}</dd>
              <dd className="text-xs text-brand-200">{interestPct}% of total</dd>
            </div>
            <div>
              <dt className="text-brand-200">Total payable</dt>
              <dd className="mt-1 text-lg font-semibold tabular-nums">{formatShort(total)}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-auto pt-4">
          <Link to={offersHref} className="btn-accent w-full">
            Compare {type.label.toLowerCase()} offers <Icon name="ArrowRight" size={16} />
          </Link>
          <p className="mt-3 text-center text-xs text-brand-200">See real rates from 50+ banks & NBFCs for this amount and tenure.</p>
        </div>
      </div>
    </div>
  );
}

/** Home-page section: the same calculator as /emi-calculator, with a link to the full page. */
export default function EmiCalculator() {
  const s = useEmiInputs();
  return (
    <section id="emi" className="py-10 sm:py-12">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">EMI calculator</p>
            <h2 className="mt-2 text-2xl leading-tight font-extrabold sm:text-3xl">Know your EMI before you apply.</h2>
          </div>
          <Link to="/emi-calculator" className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline">
            Full calculator with year-by-year repayment <Icon name="ArrowRight" size={15} />
          </Link>
        </div>
        <EmiPresets s={s} className="mt-4" />
        <div className="mt-3">
          <EmiTool s={s} />
        </div>
      </div>
    </section>
  );
}

import { useId, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { emi, formatINR, formatShort } from "../lib/emi";
import { LOAN_TYPES } from "../lib/loans";
import { Icon } from "../components/ui";

const LIMITS = {
  amount: { min: 50_000, max: 50_000_000, step: 50_000 },
  rate: { min: 5, max: 24, step: 0.05 },
  years: { min: 1, max: 30, step: 1 },
};
const clamp = (v, { min, max }) => Math.min(max, Math.max(min, v));
const inr = new Intl.NumberFormat("en-IN");

/** Year-by-year split of each EMI into principal and interest (reducing balance). */
function amortize(principal, annualRate, years) {
  const r = annualRate / 12 / 100;
  const pay = emi(principal, annualRate, years * 12);
  let balance = principal;
  const rows = [];
  for (let y = 1; y <= years; y++) {
    let p = 0, i = 0;
    for (let m = 0; m < 12 && balance > 0.005; m++) {
      const int = balance * r;
      const prin = Math.min(pay - int, balance);
      i += int; p += prin; balance -= prin;
    }
    rows.push({ year: y, principal: p, interest: i, balance: Math.max(0, balance) });
  }
  return rows;
}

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

const TIPS = [
  ["Banknote", "Pay a bigger down payment", "Borrow less: a smaller EMI and less interest."],
  ["Clock", "Choose a longer tenure", "Lowers the EMI, but you pay more interest overall."],
  ["Percent", "Improve your credit score", "750+ unlocks lower rates — even 0.5% less adds up."],
  ["RotateCcw", "Prepay when you can", "Extra payments cut principal and future interest."],
];

// Deliberately static: no entrance, scroll or hover motion; numbers update instantly.
export default function EmiPage() {
  const [typeId, setTypeId] = useState("home");
  const [amount, setAmount] = useState(5_000_000);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);
  const [showAll, setShowAll] = useState(false);

  const months = years * 12;
  const monthly = emi(amount, rate, months);
  const total = monthly * months;
  const interest = total - amount;
  const interestPct = Math.round((interest / total) * 100);
  const rows = useMemo(() => amortize(amount, rate, years), [amount, rate, years]);
  const shown = showAll ? rows : rows.slice(0, 5);

  const preset = (t) => {
    setTypeId(t.id);
    setAmount(clamp(t.defaultAmount, LIMITS.amount));
    setRate(t.from);
    setYears(t.defaultTenure);
  };
  const type = LOAN_TYPES.find((t) => t.id === typeId);
  const offersHref = `/search?${new URLSearchParams({ type: typeId, amount, tenure: years })}`;

  return (
    <div className="bg-paper [&_*]:transition-none">
      {/* Header */}
      <section className="border-b border-line bg-brand-50">
        <div className="container-x py-4 lg:py-5">
          <h1 className="text-2xl leading-tight font-extrabold sm:text-3xl">Know your EMI before you apply.</h1>
          <p className="mt-1 text-sm text-muted sm:text-base">See your monthly instalment, total interest and year-by-year repayment. Tap a loan type to fill in its typical values.</p>

          <div className="no-scrollbar mt-3 flex items-center gap-2 overflow-x-auto pb-1" role="radiogroup" aria-label="Start from a loan type">
            <span className="hidden shrink-0 pr-1 text-sm font-semibold lg:inline" aria-hidden="true">Start from:</span>
            {LOAN_TYPES.map((t) => (
              <button key={t.id} role="radio" aria-checked={typeId === t.id} onClick={() => preset(t)} className="chip shrink-0">
                <Icon name={t.icon} size={16} /> {t.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="container-x grid grid-cols-1 gap-5 py-4 lg:grid-cols-[1.15fr_1fr]">
        <div className="rounded-3xl border border-line bg-white p-5">
          <h2 className="sr-only">Your loan</h2>
          <div className="grid gap-3">
            <Field label="Loan amount" value={amount} onChange={setAmount} limits={LIMITS.amount} format={(v) => inr.format(v)} prefix="₹" minLabel="₹50,000" maxLabel="₹5 Cr" />
            <Field label="Interest rate (p.a.)" value={rate} onChange={setRate} limits={LIMITS.rate} format={(v) => v.toFixed(2)} suffix="%" decimals={2} minLabel="5%" maxLabel="24%" />
            <Field label="Tenure" value={years} onChange={setYears} limits={LIMITS.years} format={(v) => String(v)} suffix="yrs" minLabel="1 yr" maxLabel="30 yrs" />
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
      </section>

      {/* Repayment schedule */}
      <section className="container-x pb-5" aria-labelledby="schedule-title">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="schedule-title" className="text-xl font-bold">Year-by-year repayment</h2>
            <p className="text-sm text-muted">How much of each year’s EMIs goes to principal and interest, and what you still owe.</p>
          </div>
        </div>
        <div className="mt-3 overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="bg-brand-50 text-muted">
              <tr>
                {["Year", "Principal paid", "Interest paid", "Total paid", "Balance left"].map((h, i) => (
                  <th key={h} scope="col" className={`px-5 py-2 font-medium ${i ? "text-right" : ""}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {shown.map((r) => (
                <tr key={r.year}>
                  <th scope="row" className="px-5 py-2 font-semibold">Year {r.year}</th>
                  <td className="px-5 py-2 text-right tabular-nums">{formatINR(r.principal)}</td>
                  <td className="px-5 py-2 text-right tabular-nums">{formatINR(r.interest)}</td>
                  <td className="px-5 py-2 text-right tabular-nums">{formatINR(r.principal + r.interest)}</td>
                  <td className="px-5 py-2 text-right font-semibold tabular-nums">{formatINR(r.balance)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {rows.length > 5 && (
          <button onClick={() => setShowAll((v) => !v)} aria-expanded={showAll} className="mt-3 inline-flex min-h-10 items-center rounded-xl border border-line bg-white px-4 text-sm font-semibold hover:border-brand-300">
            {showAll ? "Show first 5 years" : `Show all ${rows.length} years`}
          </button>
        )}
      </section>

      {/* Formula + tips */}
      <section className="container-x grid grid-cols-1 gap-5 pb-8 leading-snug lg:grid-cols-[1fr_1.3fr]">
        <div className="rounded-3xl border border-line bg-white p-5">
          <h2 className="text-xl font-bold">How EMI is calculated</h2>
          <p className="mt-3 rounded-xl bg-brand-50 p-3 text-center font-display text-lg text-brand-900">
            EMI = P × r × (1+r)<sup>n</sup> / ((1+r)<sup>n</sup> − 1)
          </p>
          <dl className="mt-3 grid gap-1 text-sm">
            {[["P", "Loan amount (principal)"], ["r", "Monthly interest rate (annual rate ÷ 12 ÷ 100)"], ["n", "Tenure in months"]].map(([k, v]) => (
              <div key={k} className="flex gap-3"><dt className="w-6 font-display font-bold text-brand-700">{k}</dt><dd className="text-muted">{v}</dd></div>
            ))}
          </dl>
          <p className="mt-3 text-sm text-muted">Early EMIs are mostly interest; as the balance falls, more of each EMI repays principal — you can see this in the table above.</p>
        </div>

        <div className="rounded-3xl border border-line bg-white p-5">
          <h2 className="text-xl font-bold">Ways to lower your EMI</h2>
          <ul className="mt-3 grid gap-x-5 gap-y-4 sm:grid-cols-2">
            {TIPS.map(([icon, t, d]) => (
              <li key={t} className="flex gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-700"><Icon name={icon} size={17} /></span>
                <span>
                  <span className="block font-semibold">{t}</span>
                  <span className="mt-0.5 block text-sm text-muted">{d}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

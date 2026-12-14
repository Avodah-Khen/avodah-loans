import { useMemo, useState } from "react";
import { emi, formatINR } from "../lib/emi";
import { useEmiInputs } from "../lib/emiInputs";
import { EmiPresets, EmiTool } from "../components/EmiCalculator";
import { Icon } from "../components/ui";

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

const TIPS = [
  ["Banknote", "Pay a bigger down payment", "Borrow less: a smaller EMI and less interest."],
  ["Clock", "Choose a longer tenure", "Lowers the EMI, but you pay more interest overall."],
  ["Percent", "Improve your credit score", "750+ unlocks lower rates — even 0.5% less adds up."],
  ["RotateCcw", "Prepay when you can", "Extra payments cut principal and future interest."],
];

// Deliberately static: no entrance, scroll or hover motion; numbers update instantly.
// The calculator itself is shared with the home page (components/EmiCalculator).
export default function EmiPage() {
  const s = useEmiInputs();
  const { amount, rate, years } = s;
  const [showAll, setShowAll] = useState(false);
  const rows = useMemo(() => amortize(amount, rate, years), [amount, rate, years]);
  const shown = showAll ? rows : rows.slice(0, 5);

  return (
    <div className="bg-paper [&_*]:transition-none">
      {/* Header */}
      <section className="border-b border-line bg-brand-50">
        <div className="container-x py-4 lg:py-5">
          <h1 className="text-2xl leading-tight font-extrabold sm:text-3xl">Know your EMI before you apply.</h1>
          <p className="mt-1 text-sm text-muted sm:text-base">See your monthly instalment, total interest and year-by-year repayment. Tap a loan type to fill in its typical values.</p>
          <EmiPresets s={s} className="mt-3" />
        </div>
      </section>

      {/* Calculator */}
      <section className="container-x py-4">
        <h2 className="sr-only">Calculator</h2>
        <EmiTool s={s} />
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

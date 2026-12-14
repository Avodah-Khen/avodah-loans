import { useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { LENDER_KINDS, LOAN_TYPES, loanById, matchesLender, useLenders } from "../lib/loans";
import { formatShort } from "../lib/emi";
import { Icon, LenderLogo } from "../components/ui";

const SORTS = [
  { id: "rate", label: "Lowest rate" },
  { id: "name", label: "Name (A–Z)" },
  { id: "products", label: "Most loan types" },
];

// Deliberately static (no entrance or hover motion), like the EMI and Support pages: a scannable comparison list.
export default function Lenders() {
  // Filters live in this history entry's state (URL stays /lenders), so Back from a lender page restores them.
  const { pathname, state } = useLocation();
  const navigate = useNavigate();
  const f = state?.lenderFilters ?? {};
  const kind = LENDER_KINDS.some((k) => k.id === f.kind) ? f.kind : "all";
  const loan = LOAN_TYPES.some((t) => t.id === f.loan) ? f.loan : "all";
  const sort = SORTS.some((x) => x.id === f.sort) ? f.sort : "rate";
  const setFilters = (next) => navigate(pathname, { replace: true, state: { ...state, lenderFilters: { kind, loan, sort, ...next } } });
  const setKind = (v) => setFilters({ kind: v });
  const setLoan = (v) => setFilters({ loan: v });
  const setSort = (v) => setFilters({ sort: v });
  const [q, setQ] = useState("");
  const { lenders, error, retry } = useLenders();
  const all = useMemo(() => lenders ?? [], [lenders]);

  // With a loan type picked, every number on a row is for that product; otherwise the lender's best/largest.
  const rows = useMemo(() => {
    const out = [];
    for (const l of all) {
      if ((kind !== "all" && l.kind !== kind) || !matchesLender(l, q)) continue;
      const product = loan === "all" ? null : l.products.find((p) => p.type === loan);
      if (loan !== "all" && !product) continue;
      out.push({
        ...l,
        rate: product ? product.rate : l.lowestRate,
        maxAmount: product ? product.maxAmount : Math.max(0, ...l.products.map((p) => p.maxAmount ?? 0)),
      });
    }
    const by = {
      rate: (a, b) => (a.rate ?? Infinity) - (b.rate ?? Infinity) || a.name.localeCompare(b.name),
      name: (a, b) => a.name.localeCompare(b.name),
      products: (a, b) => b.products.length - a.products.length || (a.rate ?? Infinity) - (b.rate ?? Infinity),
    };
    return out.sort(by[sort]);
  }, [all, kind, loan, sort, q]);

  const best = all.reduce((m, l) => (l.lowestRate != null && l.lowestRate < m ? l.lowestRate : m), Infinity);
  const loanLabel = loan === "all" ? null : loanById(loan).label;
  const clear = () => { setFilters({ kind: "all", loan: "all", sort: "rate" }); setQ(""); };

  return (
    <div className="bg-paper [&_*]:transition-none">
      {/* Header */}
      <section className="border-b border-line bg-brand-50">
        <div className="container-x py-4 lg:py-5">
          <h1 className="text-2xl leading-tight font-extrabold sm:text-3xl">Banks & lenders</h1>
          <p className="mt-1 text-sm text-muted sm:text-base">
            {lenders ? <>Compare <strong className="text-ink">{all.length} lending partners</strong>{best !== Infinity && <> · rates from <strong className="text-ink">{best.toFixed(2)}%</strong> p.a.</>} · open any lender for its rates, eligibility and documents.</> : "Compare our lending partners — open any lender for its rates, eligibility and documents."}
          </p>

          {/* Toolbar */}
          <div className="mt-4 grid gap-2 lg:grid-cols-[minmax(0,18rem)_auto_auto] lg:items-center">
            <div className="relative">
              <Icon name="Search" size={17} className="absolute top-1/2 left-3.5 -translate-y-1/2 text-muted" />
              <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a bank or NBFC" aria-label="Search lenders" className="field min-h-11 pl-10 text-sm" />
            </div>
            <label className="relative flex items-center">
              <span className="sr-only">Loan type</span>
              <select value={loan} onChange={(e) => setLoan(e.target.value)} className="field min-h-11 appearance-none pr-9 text-sm font-medium">
                <option value="all">All loan types</option>
                {LOAN_TYPES.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
              </select>
              <Icon name="ChevronDown" size={16} className="pointer-events-none absolute right-3 text-muted" />
            </label>
            <label className="relative flex items-center">
              <span className="sr-only">Sort by</span>
              <Icon name="ArrowUpDown" size={15} className="pointer-events-none absolute left-3 text-muted" />
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="field min-h-11 appearance-none pr-9 pl-9 text-sm font-medium">
                {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
              <Icon name="ChevronDown" size={16} className="pointer-events-none absolute right-3 text-muted" />
            </label>
          </div>
          <div className="no-scrollbar mt-2 flex gap-2 overflow-x-auto pb-1" aria-label="Lender type">
            {[{ id: "all", long: "All lender types" }, ...LENDER_KINDS].map((k) => (
              <button key={k.id} type="button" aria-pressed={kind === k.id} title={k.long} onClick={() => setKind(k.id)} className="chip min-h-9 shrink-0 text-sm">
                {k.id === "all" ? "All" : k.id} <span className="text-xs opacity-70 tabular-nums">{k.id === "all" ? all.length : all.filter((l) => l.kind === k.id).length}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-5">
        {error && (
          <div role="alert" className="rounded-2xl border border-red-200 bg-white p-8 text-center">
            <p className="font-display text-xl font-bold">We couldn’t load the lenders</p>
            <p className="mt-1 text-muted">{error}</p>
            <button onClick={retry} className="btn-primary mt-5"><Icon name="RotateCcw" size={16} /> Try again</button>
          </div>
        )}
        {!lenders && !error && <p role="status" className="py-10 text-center text-muted">Loading lenders…</p>}

        {lenders && (
          <>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm text-muted" aria-live="polite">
                <strong className="text-ink">{rows.length}</strong> lender{rows.length === 1 ? "" : "s"}
                {loanLabel && <> offering <strong className="text-ink">{loanLabel}</strong></>}
                {kind !== "all" && <> · {kind}</>}
              </p>
              {(kind !== "all" || loan !== "all" || q) && (
                <button onClick={clear} className="inline-flex min-h-9 items-center gap-1 text-sm font-semibold text-brand-700 hover:underline">
                  <Icon name="X" size={14} /> Clear filters
                </button>
              )}
            </div>

            {rows.length ? (
              <div className="overflow-hidden rounded-2xl border border-line bg-white">
                {/* Column headings (desktop) */}
                <div aria-hidden="true" className="hidden grid-cols-[minmax(0,2.4fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.7fr)_5rem] gap-4 border-b border-line bg-brand-50 px-5 py-2.5 text-xs font-semibold tracking-wide text-muted uppercase lg:grid">
                  <span>Lender</span>
                  <span>{loanLabel ? `${loanLabel} rate` : "Rates from"}</span>
                  <span>Max loan</span>
                  <span>Loan types</span>
                  <span />
                </div>
                <ul className="divide-y divide-line">
                  {rows.map((l) => (
                    <li key={l.id} className="lender-tile">
                      <Link
                        to={`/lenders/${l.id}`}
                        className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-2 px-4 py-3 hover:bg-brand-50/60 sm:px-5 lg:grid-cols-[minmax(0,2.4fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.7fr)_5rem] lg:gap-4"
                      >
                        {/* Lender */}
                        <span className="col-span-2 flex min-w-0 items-center gap-3 lg:col-span-1">
                          <span className="grid h-11 w-20 shrink-0 place-items-center rounded-lg border border-line bg-white p-1">
                            <LenderLogo logo={l.logo} name={l.name} loading="lazy" className="max-h-full max-w-full object-contain" />
                          </span>
                          <span className="min-w-0 leading-tight">
                            <h2 className="truncate font-sans text-base font-semibold tracking-normal text-ink">{l.name}</h2>
                            <span className="mt-0.5 inline-block rounded bg-paper px-1.5 py-0.5 text-[11px] font-semibold text-muted ring-1 ring-line">{l.kind}</span>
                          </span>
                        </span>

                        {/* Rate */}
                        <span className="leading-tight">
                          <span className="block text-xs text-muted lg:hidden">{loanLabel ? `${loanLabel} rate` : "Rates from"}</span>
                          {l.rate != null ? (
                            <span className="font-display text-lg font-bold text-brand-700 tabular-nums">{l.rate.toFixed(2)}%<span className="ml-0.5 font-sans text-xs font-medium text-muted">p.a.</span></span>
                          ) : (
                            <span className="text-sm text-muted">On request</span>
                          )}
                        </span>

                        {/* Max loan */}
                        <span className="leading-tight">
                          <span className="block text-xs text-muted lg:hidden">Max loan</span>
                          <span className="font-semibold text-ink tabular-nums">{l.maxAmount ? `Up to ${formatShort(l.maxAmount)}` : "—"}</span>
                        </span>

                        {/* Loan types */}
                        <span className="col-span-2 flex flex-wrap items-center gap-1 lg:col-span-1" aria-label={`${l.products.length} loan types`}>
                          {l.products.map((p) => {
                            const t = loanById(p.type);
                            const hit = p.type === loan;
                            return (
                              <span key={p.type} title={p.rate != null ? `${t.label} from ${p.rate.toFixed(2)}%` : t.label} className={`grid size-7 place-items-center rounded-md ${hit ? "bg-brand-700 text-white" : "bg-brand-50 text-brand-700"}`}>
                                <Icon name={t.icon} size={14} />
                                <span className="sr-only">{t.label}</span>
                              </span>
                            );
                          })}
                          <span className="ml-1 text-xs text-muted">{l.products.length}/7</span>
                        </span>

                        {/* Action */}
                        <span className="col-span-2 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 lg:col-span-1 lg:justify-end">
                          View <Icon name="ArrowRight" size={15} />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-brand-200 bg-white p-8 text-center">
                <p className="font-semibold">
                  No lender matches{q.trim() && <> “{q.trim()}”</>}
                  {kind !== "all" && <> in <strong>{kind}</strong></>}
                  {loanLabel && <> offering <strong>{loanLabel}</strong></>}.
                </p>
                <p className="mt-1 text-sm text-muted">Try another name, or widen the filters.</p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {kind !== "all" && <button type="button" onClick={() => setKind("all")} className="btn-primary">Search all lenders</button>}
                  <button type="button" onClick={clear} className="btn-ghost border-line">Clear all filters</button>
                </div>
              </div>
            )}
            <p className="mt-3 text-xs text-muted">Indicative starting rates; your final rate depends on the lender’s assessment of your profile.</p>
          </>
        )}
      </section>
    </div>
  );
}

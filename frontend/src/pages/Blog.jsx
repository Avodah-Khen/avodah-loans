import { useState } from "react";
import { Link } from "react-router-dom";
import { BLOG_CATEGORIES, BLOG_POSTS } from "../lib/blogPosts";
import { useContact } from "../lib/content";
import { useLenders } from "../lib/loans";
import { Icon } from "../components/ui";

// One tint per topic, used for tags and card bands. Text stays in ink colours.
const TINT = {
  "Choosing a loan": { band: "bg-brand-700", tag: "bg-brand-50 text-brand-800 ring-brand-200", icon: "bg-brand-100 text-brand-700" },
  "EMI & repayment": { band: "bg-flame-500", tag: "bg-flame-50 text-flame-600 ring-flame-100", icon: "bg-flame-50 text-flame-600" },
  "Credit score": { band: "bg-success", tag: "bg-green-50 text-success ring-green-200", icon: "bg-green-50 text-success" },
  Applying: { band: "bg-sky-600", tag: "bg-sky-50 text-sky-800 ring-sky-200", icon: "bg-sky-50 text-sky-700" },
};

const TOOLS = [
  { icon: "Calculator", t: "EMI calculator", d: "Monthly EMI and repayment table", to: "/emi-calculator" },
  { icon: "Gauge", t: "Credit score", d: "See what your score unlocks", to: "/credit-score" },
  { icon: "Scale", t: "Compare lenders", d: "Banks & NBFCs side by side", to: "/lenders" },
];

/** Blog index. Deliberately static: no entrance, scroll or hover motion. */
export default function Blog() {
  const [cat, setCat] = useState("All");
  const CONTACT = useContact();
  const nLenders = useLenders().lenders?.length;
  const posts = cat === "All" ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.category === cat);
  const [featured, ...rest] = posts;
  const points = featured?.body.filter((b) => b.h).map((b) => b.h).slice(0, 4) ?? [];

  return (
    <div className="bg-paper pb-10">
      {/* Header */}
      <section className="border-b border-line bg-brand-50">
        <div className="container-x py-3.5 lg:py-4">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <Link to="/" className="hover:text-brand-700">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page" className="font-medium text-ink">Blog</span>
          </nav>
          <div className="mt-1.5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="text-2xl leading-tight font-extrabold sm:text-3xl">The AvodahLoans Blog</h1>
              <p className="mt-0.5 text-sm text-muted">Loan guides, tips and updates — plain-language help to choose, apply for and repay a loan.</p>
            </div>
            <p className="text-sm text-muted"><strong className="text-ink">{BLOG_POSTS.length}</strong> articles</p>
          </div>
          <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter by topic">
            {["All", ...BLOG_CATEGORIES].map((c) => (
              <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className="chip min-h-9 shrink-0 text-sm">
                {c} <span className="text-xs opacity-70 tabular-nums">{c === "All" ? BLOG_POSTS.length : BLOG_POSTS.filter((p) => p.category === c).length}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="container-x mt-4 grid gap-4">
        {/* Featured */}
        {featured && (
          <Link to={`/blog/${featured.slug}`} className="group grid overflow-hidden rounded-3xl border border-line bg-white hover:border-brand-300 lg:grid-cols-[1.2fr_1fr]">
            <div className="relative overflow-hidden bg-brand-900 p-5 text-white sm:p-6">
              <div className="grain-grid pointer-events-none absolute inset-0 opacity-30" />
              <div className="pointer-events-none absolute -right-16 -bottom-20 size-64 rounded-full bg-flame-500/25 blur-3xl" />
              <div className="relative">
                <p className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full bg-flame-400 px-2.5 py-1 font-bold text-ink">Featured</span>
                  <span className="rounded-full bg-white/10 px-2.5 py-1 font-semibold text-brand-100">{featured.category}</span>
                  <span className="flex items-center gap-1 text-brand-200"><Icon name="Clock" size={13} /> {featured.minutes} min read</span>
                </p>
                <span className="mt-4 grid size-11 place-items-center rounded-xl bg-white/10 text-flame-400"><Icon name={featured.icon} size={22} /></span>
                <h2 className="mt-3 text-xl leading-tight font-extrabold sm:text-2xl">{featured.title}</h2>
                <p className="mt-1.5 max-w-lg text-sm text-brand-100 sm:text-base">{featured.excerpt}</p>
                <span className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-brand-800 group-hover:bg-flame-400 group-hover:text-ink">
                  Read article <Icon name="ArrowRight" size={16} />
                </span>
              </div>
            </div>
            <div className="p-5 sm:p-6">
              <p className="text-xs font-semibold tracking-widest text-muted uppercase">In this article</p>
              <ol className="mt-2.5 grid gap-1.5">
                {points.map((h, i) => (
                  <li key={h} className="flex items-center gap-3 rounded-xl bg-paper px-3 py-2 text-sm font-medium ring-1 ring-line">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-700 text-xs font-bold text-white tabular-nums">{i + 1}</span>
                    {h}
                  </li>
                ))}
              </ol>
            </div>
          </Link>
        )}

        {/* Grid */}
        {rest.length > 0 && (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => {
              const tint = TINT[p.category];
              return (
                <li key={p.slug}>
                  <Link to={`/blog/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white hover:border-brand-300">
                    <span aria-hidden="true" className={`h-1.5 ${tint.band}`} />
                    <span className="flex flex-1 flex-col p-4">
                      <span className="flex items-center justify-between gap-2">
                        <span className={`grid size-10 place-items-center rounded-xl ${tint.icon}`}><Icon name={p.icon} size={20} /></span>
                        <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ${tint.tag}`}>{p.category}</span>
                      </span>
                      <h2 className="mt-3 text-base leading-snug font-bold group-hover:text-brand-700 sm:text-lg">{p.title}</h2>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{p.excerpt}</p>
                      <span className="mt-auto flex items-center justify-between pt-3 text-sm">
                        <span className="flex items-center gap-1 text-muted"><Icon name="Clock" size={13} /> {p.minutes} min read</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-brand-700">Read <Icon name="ArrowRight" size={14} /></span>
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
            {/* Fills the empty slot(s) of the last row: shown only where the grid has a gap (2 cols on sm, 3 on lg). */}
            <li className={`${rest.length % 2 === 0 ? "sm:max-lg:hidden" : ""} ${rest.length % 3 === 0 ? "lg:hidden" : rest.length % 3 === 1 ? "lg:col-span-2" : ""}`}>
              <div className="relative flex h-full flex-col overflow-hidden rounded-2xl bg-brand-900 p-5 text-white">
                <div className="grain-grid pointer-events-none absolute inset-0 opacity-25" />
                <div className="pointer-events-none absolute -right-14 -bottom-16 size-48 rounded-full bg-flame-500/30 blur-3xl" />
                <div className="relative flex items-center gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10 text-flame-400 ring-1 ring-white/15"><Icon name="Headphones" size={22} /></span>
                  <div>
                    <p className="text-[11px] font-semibold tracking-widest text-flame-400 uppercase">Still have questions?</p>
                    <h2 className="text-lg leading-tight font-extrabold">Talk to a loan advisor</h2>
                  </div>
                </div>
                <p className="relative mt-2.5 text-sm leading-relaxed text-brand-100">Get honest answers about rates, eligibility and documents — no obligation to apply.</p>
                <ul className="relative mt-2.5 flex flex-wrap gap-2 text-xs">
                  <li className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-brand-100"><Icon name="Clock" size={13} className="text-flame-400" /> {CONTACT.supportHours}</li>
                  <li className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-brand-100"><Icon name="BadgeCheck" size={13} className="text-flame-400" /> 100% free</li>
                </ul>
                <div className="relative mt-auto grid grid-cols-[1.35fr_1fr] gap-2 pt-4">
                  <Link to="/support#callback" className="btn-accent min-h-11 w-full text-sm"><Icon name="PhoneCall" size={16} /> Free callback</Link>
                  <Link to="/support" className="inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-white/10 text-sm font-semibold text-white ring-1 ring-white/20 hover:bg-white/15">
                    Browse answers <Icon name="ArrowRight" size={14} />
                  </Link>
                </div>
              </div>
            </li>
          </ul>
        )}

        {/* Tools strip */}
        <section aria-labelledby="tools-title" className="rounded-2xl border border-line bg-white p-4 sm:p-5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2 id="tools-title" className="text-xl font-bold">Free tools to plan your loan</h2>
            <p className="text-sm text-muted">No login needed.</p>
          </div>
          <ul className="mt-3 grid gap-3 md:grid-cols-3">
            {TOOLS.map((t) => (
              <li key={t.to}>
                <Link to={t.to} className="flex h-full items-center gap-3 rounded-2xl bg-paper px-4 py-3 ring-1 ring-line hover:ring-brand-300">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-700 text-white"><Icon name={t.icon} size={19} /></span>
                  <span className="min-w-0 flex-1 leading-tight">
                    <span className="block font-semibold">{t.t}</span>
                    <span className="text-sm text-muted">{t.to === "/lenders" && nLenders ? `${nLenders} banks & NBFCs side by side` : t.d}</span>
                  </span>
                  <Icon name="ChevronRight" size={18} className="shrink-0 text-brand-300" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

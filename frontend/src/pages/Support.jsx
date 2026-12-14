import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FAQS, telHref, useContact } from "../lib/content";
import { Accordion } from "../components/Faq";
import { CallbackForm } from "../components/Cta";
import { Icon } from "../components/ui";

const EXTRA = [
  { q: "How do I track my loan application?", a: "Log in with your mobile number. Every application you start through AvodahLoans appears with its live status — submitted, under review, sanctioned or disbursed.", cat: "account" },
  { q: "I didn’t receive my OTP. What should I do?", a: "Wait 30 seconds and tap ‘Resend OTP’. Check that the number is correct and that DND/SMS blocking is off. Still stuck? Request a callback below.", cat: "account" },
  { q: "How is my EMI calculated?", a: "EMI = P × r × (1+r)ⁿ / ((1+r)ⁿ − 1), where P is the loan amount, r is the monthly interest rate and n is the number of months. Use our EMI calculator to try different values.", cat: "emi" },
  { q: "Can I change my EMI date?", a: "Most lenders let you choose or change the EMI date once during the loan. Contact your lender or our advisor, who can raise the request for you.", cat: "emi" },
];

const CAT_OF = { 0: "eligibility", 1: "eligibility", 2: "eligibility", 3: "documents", 4: "about", 5: "about", 6: "eligibility", 7: "emi" };
const ALL = [...FAQS.map((f, i) => ({ ...f, cat: CAT_OF[i] })), ...EXTRA];

const CATS = [
  { id: "all", label: "All topics", icon: "Sparkles" },
  { id: "eligibility", label: "Eligibility", icon: "BadgeCheck" },
  { id: "documents", label: "Documents", icon: "FileUp" },
  { id: "emi", label: "EMI & repayment", icon: "Calculator" },
  { id: "account", label: "Account & login", icon: "User" },
  { id: "about", label: "About us", icon: "Info" },
];
const countOf = (id) => (id === "all" ? ALL.length : ALL.filter((f) => f.cat === id).length);

const QUICK = [
  { icon: "FileText", t: "Track my application", d: "See the status of every loan you’ve applied for", to: "/dashboard?tab=applications" },
  { icon: "Calculator", t: "EMI calculator", d: "Work out your monthly instalment", to: "/emi-calculator" },
  { icon: "Gauge", t: "Check credit score", d: "Free, with no impact on your score", to: "/credit-score" },
];

// This page is deliberately static: no entrance, scroll or hover motion. `[&_*]:transition-none` also stops shared
// components (accordion, buttons) from sliding or fading here.
export default function Support() {
  const CONTACT = useContact();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");

  const items = useMemo(() => {
    // Every word must appear, in any order (FSA-18): "home loan documents" finds "What documents are required for a home loan?".
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return ALL.filter((f) => (cat === "all" || f.cat === cat) && words.every((w) => (f.q + " " + f.a).toLowerCase().includes(w)));
  }, [q, cat]);

  const contactRows = [
    { icon: "PhoneCall", label: "Call an advisor", value: CONTACT.phone, href: telHref(CONTACT.phone) },
    { icon: "Mail", label: "Email us · reply within 1 working day", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: "Clock", label: "Support hours", value: CONTACT.supportHours },
  ];

  return (
    <div className="bg-paper [&_*]:transition-none">
      {/* Header: search + direct contact side by side */}
      <section className="border-b border-line bg-brand-50">
        <div className="container-x grid gap-5 py-5 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:py-6">
          <div>
            <h1 className="text-2xl leading-tight font-extrabold sm:text-3xl">How can we help?</h1>
            <p className="mt-1 text-sm text-muted sm:text-base">Search our answers, browse by topic, or talk to a loan advisor — free.</p>
            <div className="relative mt-3 max-w-xl">
              <Icon name="Search" size={20} className="absolute top-1/2 left-4 -translate-y-1/2 text-muted" />
              <label htmlFor="help-search" className="sr-only">Search help articles</label>
              <input
                id="help-search"
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search e.g. ‘documents’, ‘CIBIL’, ‘prepay’"
                className="min-h-12 w-full rounded-xl border border-line bg-white pr-4 pl-12 text-base text-ink outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
              />
            </div>
          </div>

          <aside aria-labelledby="talk-title" className="rounded-2xl border border-line bg-white px-4 py-3">
            <h2 id="talk-title" className="text-base font-bold">Talk to us</h2>
            <ul className="mt-1 divide-y divide-line">
              {contactRows.map((r) => {
                const body = (
                  <>
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-brand-100 text-brand-700"><Icon name={r.icon} size={16} /></span>
                    <span className="min-w-0 leading-tight">
                      <span className="block text-xs text-muted">{r.label}</span>
                      <span className="block font-semibold break-all text-ink">{r.value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={r.label}>
                    {r.href ? (
                      <a href={r.href} className="flex min-h-11 items-center gap-3 rounded-xl py-1.5 hover:text-brand-700 [&:hover_span]:text-brand-700">{body}</a>
                    ) : (
                      <div className="flex min-h-11 items-center gap-3 py-1.5">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </aside>
        </div>
      </section>

      {/* Topics + answers */}
      <section className="container-x grid grid-cols-1 gap-6 py-5 lg:grid-cols-[240px_1fr]">
        {/* Desktop: a full-height panel beside the answers; the topics stay pinned in view while the answers scroll. */}
        <nav aria-label="Help topics" className="lg:rounded-2xl lg:border lg:border-line lg:bg-white lg:p-3">
          <div className="lg:sticky lg:top-24">
          <p className="mb-2 text-xs font-semibold tracking-widest text-muted uppercase">Topics</p>
          <ul className="no-scrollbar flex gap-2 overflow-x-auto lg:grid lg:gap-1">
            {CATS.map((c) => {
              const on = cat === c.id;
              return (
                <li key={c.id} className="shrink-0">
                  <button
                    aria-pressed={on}
                    onClick={() => setCat(c.id)}
                    className={`flex min-h-10 w-full items-center gap-2.5 rounded-xl border px-3 text-left text-sm font-medium ${on ? "border-brand-700 bg-brand-700 text-white" : "border-line bg-white hover:border-brand-300"}`}
                  >
                    <Icon name={c.icon} size={18} />
                    <span className="flex-1 whitespace-nowrap">{c.label}</span>
                    <span className={`rounded-full px-2 text-xs tabular-nums ${on ? "bg-white/20" : "bg-brand-50 text-brand-700"}`}>{countOf(c.id)}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 hidden rounded-xl bg-brand-50 p-3 lg:block">
            <p className="text-sm font-semibold">Can’t find your answer?</p>
            <p className="mt-0.5 text-xs text-muted">A loan advisor can help — it’s free.</p>
            <a href="#callback" className="mt-2 inline-flex min-h-9 items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline">
              <Icon name="PhoneCall" size={15} /> Request a callback
            </a>
          </div>
          </div>
        </nav>

        <div className="min-w-0">
          <h2 className="text-xl font-bold" aria-live="polite">
            {items.length ? `${items.length} answer${items.length > 1 ? "s" : ""}` : "No matching answers"}
            {q && <span className="font-normal text-muted"> for “{q}”</span>}
          </h2>
          {items.length ? (
            <div className="mt-2 rounded-2xl border border-line bg-white px-5">
              <Accordion key={cat + q} items={items} idPrefix="help" />
            </div>
          ) : (
            <div className="mt-2 rounded-2xl border border-dashed border-brand-200 bg-white p-8 text-center">
              <p className="font-semibold">Nothing matched “{q}”.</p>
              <p className="mt-1 text-muted">Try another word, pick a topic, or ask our team using the form below.</p>
              <button onClick={() => { setQ(""); setCat("all"); }} className="btn-ghost mt-4 border-line">Show all answers</button>
            </div>
          )}
        </div>
      </section>

      {/* Quick links */}
      <section className="container-x pb-5" aria-labelledby="quick-title">
        <h2 id="quick-title" className="text-xl font-bold">Do it yourself</h2>
        <ul className="mt-2 grid gap-3 md:grid-cols-3">
          {QUICK.map((x) => (
            <li key={x.t}>
              <Link to={x.to} className="flex h-full items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 hover:border-brand-300">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-100 text-brand-700"><Icon name={x.icon} size={18} /></span>
                <span className="min-w-0 flex-1 leading-tight">
                  <span className="block font-semibold">{x.t}</span>
                  <span className="text-sm text-muted">{x.d}</span>
                </span>
                <Icon name="ChevronRight" size={18} className="shrink-0 text-brand-300" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Callback */}
      <section id="callback" className="scroll-mt-24 px-3 pb-8 sm:px-5">
        <div className="mx-auto max-w-7xl rounded-3xl bg-brand-800 p-5 text-white sm:p-6">
          <div className="grid gap-4 lg:grid-cols-[1fr_1.4fr] lg:items-center">
            <div>
              <h2 className="text-2xl font-bold">Still need help?</h2>
              <p className="mt-1 text-brand-200">Leave your number and a loan advisor will call you back — free.</p>
            </div>
            <CallbackForm />
          </div>
        </div>
      </section>
    </div>
  );
}

import { Link } from "react-router-dom";
import { telHref, useContact } from "../lib/content";
import { LOAN_TYPES, useLenders } from "../lib/loans";
import { Icon, LenderLogo, Logo } from "./ui";

const COLS = [
  { title: "Loans", links: LOAN_TYPES.map((t) => [t.label, `/search?type=${t.id}`]) },
  { title: "Tools", links: [["All banks & lenders", "/lenders"], ["EMI calculator", "/emi-calculator"], ["Credit score", "/credit-score"], ["Search loans", "/search"]] },
  { title: "Company", links: [["About us", "/about"], ["Careers", "/careers"], ["Blog", "/blog"], ["Contact us", "/support"]] },
  { title: "Help", links: [["Support & Help", "/support"], ["Grievance redressal", "/grievance"], ["My dashboard", "/dashboard"], ["Login", "/login"]] },
];
const LEGAL = [["Terms & Conditions", "/terms"], ["Privacy Policy", "/privacy"], ["Disclaimer", "/disclaimer"], ["Grievance Redressal", "/grievance"]];

// Ids must match the lender catalogue (each opens /lenders/<id>).
const PARTNERS = [
  ["sbi", "sbi", "State Bank of India"], ["hdfc", "hdfs", "HDFC Bank"], ["icici", "icic", "ICICI Bank"], ["axis", "axis", "Axis Bank"],
  ["kotak", "Kotak Mahindra", "Kotak Mahindra Bank"], ["bob", "Baroda-bank", "Bank of Baroda"], ["pnb", "pnb", "Punjab National Bank"], ["bajaj", "bajaj", "Bajaj Finance"],
];

const TRUST = [
  ["ShieldCheck", "No impact on your credit score"],
  ["BadgeCheck", "100% free for borrowers"],
  ["Lock", "Secure & encrypted"],
];

/** Site footer. Static: no motion. */
export default function Footer() {
  const CONTACT = useContact();
  const n = useLenders().lenders?.length; // live count, so the copy never goes stale
  return (
    <footer className="relative overflow-hidden bg-brand-950 text-white">
      <div className="pointer-events-none absolute -top-32 right-[-10%] size-[28rem] rounded-full bg-brand-700/30 blur-[120px]" />

      {/* CTA strip */}
      <div className="container-x relative pt-6">
        {/* Stacked (text, then two equal buttons) until there's room for one row at lg. */}
        <div className="flex flex-col gap-4 rounded-2xl bg-gradient-to-r from-brand-800 to-brand-700 px-5 py-5 ring-1 ring-white/10 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <div>
            <p className="font-display text-lg font-extrabold sm:text-xl">Find your best loan in 2 minutes.</p>
            <p className="mt-1 text-sm text-brand-100">Compare offers from {n ? `${n} ` : ""}banks & NBFCs — free, with no impact on your credit score.</p>
          </div>
          <div className="flex flex-wrap gap-2 lg:shrink-0 lg:flex-nowrap">
            <Link to="/search" className="btn-accent min-h-11 flex-1 text-sm whitespace-nowrap sm:flex-none"><Icon name="Search" size={16} /> Search Loan</Link>
            <Link to="/support" className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-white/10 px-5 text-sm font-semibold whitespace-nowrap ring-1 ring-white/20 hover:bg-white/15 sm:flex-none">
              <Icon name="Headphones" size={16} /> Talk to an advisor
            </Link>
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div className="container-x relative grid grid-cols-2 gap-x-6 gap-y-6 py-6 md:grid-cols-4 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-4 lg:col-span-1">
          <Logo tone="light" className="h-7" />
          <p className="mt-2 max-w-xs text-sm text-brand-200">Search, compare and apply for loans from 50+ banks & NBFCs — free, fast and fully digital.</p>
          <ul className="mt-3 grid gap-1.5 text-sm">
            <li>
              <a href={telHref(CONTACT.phone)} className="group inline-flex items-center gap-3 text-brand-100 hover:text-white">
                <span className="grid size-7 place-items-center rounded-lg bg-white/5 text-flame-400 ring-1 ring-white/10"><Icon name="Phone" size={15} /></span>{CONTACT.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className="group inline-flex items-center gap-3 break-all text-brand-100 hover:text-white">
                <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-white/5 text-flame-400 ring-1 ring-white/10"><Icon name="Mail" size={15} /></span>{CONTACT.email}
              </a>
            </li>
            <li className="inline-flex items-center gap-3 text-brand-100">
              <span className="grid size-7 place-items-center rounded-lg bg-white/5 text-flame-400 ring-1 ring-white/10"><Icon name="MapPin" size={15} /></span>{CONTACT.city}
            </li>
          </ul>
          <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Why AvodahLoans">
            {TRUST.map(([icon, t]) => (
              <li key={t} className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-1 text-xs text-brand-100 ring-1 ring-white/10">
                <Icon name={icon} size={12} className="text-flame-400" /> {t}
              </li>
            ))}
          </ul>
        </div>

        {COLS.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2 className="text-sm font-bold text-white">{c.title}</h2>
            <span aria-hidden="true" className="mt-1 block h-0.5 w-6 rounded-full bg-flame-400" />
            <ul className="mt-2 grid text-sm">
              {c.links.map(([label, to]) => (
                <li key={label}><Link to={to} className="inline-flex min-h-7 items-center text-brand-200 hover:text-white">{label}</Link></li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* Lending partners */}
      <div className="container-x relative">
        <div className="flex flex-col gap-2.5 border-t border-white/10 py-3.5 lg:flex-row lg:items-center">
          <p className="shrink-0 text-xs font-semibold tracking-widest text-brand-300 uppercase lg:w-44">Our lending partners</p>
          <ul className="flex flex-wrap items-center gap-2">
            {PARTNERS.map(([id, logo, name]) => (
              <li key={id}>
                <Link to={`/lenders/${id}`} title={name} className="block h-8 w-[4.5rem] overflow-hidden rounded-md bg-white p-1 ring-1 ring-white/10 hover:ring-flame-400">
                  <LenderLogo logo={logo} name={name} alt={name} loading="lazy" className="h-full w-full object-contain" />
                </Link>
              </li>
            ))}
            <li>
              <Link to="/lenders" className="inline-flex min-h-8 items-center gap-1 px-2 text-sm font-semibold text-flame-400 hover:underline">
                View all{n ? ` ${n}` : ""} <Icon name="ArrowRight" size={14} />
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-white/10 bg-black/20">
        <div className="container-x py-3 text-xs text-brand-300">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <p>© {new Date().getFullYear()} AvodahLoans. All rights reserved.</p>
            <nav aria-label="Legal">
              <ul className="flex flex-wrap gap-x-5 gap-y-1">
                {LEGAL.map(([label, to]) => (
                  <li key={to}><Link to={to} className="inline-flex min-h-6 items-center text-brand-200 hover:text-white">{label}</Link></li>
                ))}
              </ul>
            </nav>
          </div>
          <p className="mt-1.5 max-w-4xl leading-relaxed">AvodahLoans is a loan facilitation platform, not a lender. Rates shown are indicative; loans are subject to lender approval.</p>
        </div>
      </div>
    </footer>
  );
}

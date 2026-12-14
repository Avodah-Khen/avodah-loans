import { Link } from "react-router-dom";
import { useContact } from "../lib/content";
import { useLenders } from "../lib/loans";
import { Icon } from "../components/ui";

// Editable copy. The lender count is read live from the lender catalogue.
const FACTS = [
  ["7", "loan types"],
  ["100%", "digital journey"],
];

const VALUES = [
  { icon: "Heart", t: "Customer first", d: "Every decision starts with what helps a borrower choose well." },
  { icon: "ShieldCheck", t: "Radical transparency", d: "Clear numbers, honest labels, no hidden charges — inside and out." },
  { icon: "Target", t: "Ownership", d: "Small teams, real responsibility, and the freedom to ship." },
  { icon: "Lightbulb", t: "Learn fast", d: "We test, measure and improve every week — and share what we learn." },
];

const TEAMS = [
  { icon: "CodeXml", t: "Engineering", d: "Web, backend and data — build the search, offers and dashboard used by borrowers." },
  { icon: "Palette", t: "Product & design", d: "Turn complex loan terms into simple, trustworthy experiences." },
  { icon: "Headphones", t: "Loan advisors & support", d: "Guide customers from search to disbursal, by phone and chat." },
  { icon: "Handshake", t: "Lender partnerships", d: "Grow and manage relationships with banks and NBFCs." },
  { icon: "BadgeCheck", t: "Risk & compliance", d: "Keep the platform safe, fair and aligned with RBI rules." },
  { icon: "Rocket", t: "Growth & marketing", d: "Help more people discover a better way to borrow." },
];

const STEPS = [
  ["Send your CV", "Email us your CV and the team you’d like to join."],
  ["Intro call", "A short conversation about you and the role."],
  ["Skills conversation", "A practical discussion or task related to the work."],
  ["Offer", "Clear feedback and, if it’s a fit, an offer."],
];

/** Careers page. Deliberately static: no entrance, scroll or hover motion. */
export default function Careers() {
  const CONTACT = useContact();
  const n = useLenders().lenders?.length;
  const facts = [[n ? String(n) : "…", "lending partners"], ...FACTS];
  const mail = `mailto:${CONTACT.email}?subject=${encodeURIComponent("Career application — AvodahLoans")}`;

  return (
    <div className="bg-paper pb-10">
      {/* Header */}
      <section className="relative overflow-hidden bg-brand-900 text-white">
        <div className="grain-grid pointer-events-none absolute inset-0 opacity-30" />
        <div className="pointer-events-none absolute -top-24 right-0 size-96 rounded-full bg-brand-500/40 blur-[100px]" />
        <div className="container-x relative grid gap-6 py-7 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:py-9">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm text-brand-200">
              <Link to="/" className="hover:text-white">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page" className="font-medium text-white">Careers</span>
            </nav>
            <h1 className="mt-3 text-3xl leading-tight font-extrabold sm:text-4xl">Help India borrow <span className="text-flame-400">smarter.</span></h1>
            <p className="mt-2 max-w-xl text-brand-100">We’re building the most transparent way to compare and apply for loans. Join a small team doing work that matters to millions of families.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a href={mail} className="btn-accent min-h-11 text-sm"><Icon name="Send" size={16} /> Send your CV</a>
              <a href="#teams" className="btn-ghost min-h-11 border-white/25 text-sm text-white hover:bg-white/10">See our teams</a>
            </div>
          </div>
          <dl className="grid grid-cols-3 gap-3">
            {facts.map(([v, l]) => (
              <div key={l} className="rounded-2xl bg-white/10 p-4 text-center ring-1 ring-white/10">
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-2xl font-extrabold text-flame-400 tabular-nums sm:text-3xl">{v}</dd>
                <dd className="mt-0.5 text-xs text-brand-100">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="container-x mt-6 grid gap-6">
        {/* Values */}
        <section aria-labelledby="values-title">
          <h2 id="values-title" className="text-xl font-bold">Why work with us</h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <li key={v.t} className="rounded-2xl border border-line bg-white p-5">
                <span className="grid size-10 place-items-center rounded-xl bg-brand-700 text-flame-400"><Icon name={v.icon} size={20} /></span>
                <h3 className="mt-3 font-bold">{v.t}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{v.d}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Teams */}
        <section id="teams" aria-labelledby="teams-title" className="scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2 id="teams-title" className="text-xl font-bold">Teams we hire for</h2>
            <p className="text-sm text-muted">No open roles are listed right now — we still welcome applications.</p>
          </div>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TEAMS.map((t) => (
              <li key={t.t} className="flex gap-3 rounded-2xl border border-line bg-white p-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-700"><Icon name={t.icon} size={20} /></span>
                <div>
                  <h3 className="font-bold">{t.t}</h3>
                  <p className="mt-0.5 text-sm leading-relaxed text-muted">{t.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Process + apply */}
        <section className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
          <div className="rounded-3xl border border-line bg-white p-5 sm:p-6">
            <h2 className="text-xl font-bold">How we hire</h2>
            <ol className="mt-4 grid gap-3 sm:grid-cols-2">
              {STEPS.map(([t, d], i) => (
                <li key={t} className="flex gap-3 rounded-2xl bg-paper p-4 ring-1 ring-line">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-700 text-sm font-bold text-white tabular-nums">{i + 1}</span>
                  <span>
                    <span className="block font-semibold">{t}</span>
                    <span className="text-sm text-muted">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-col rounded-3xl bg-brand-50 p-5 ring-1 ring-brand-100 sm:p-6">
            <h2 className="text-xl font-bold">Ready to apply?</h2>
            <p className="mt-1 text-sm text-muted">Send your CV and the team you’d like to join to <strong className="break-all text-ink">{CONTACT.email}</strong>. We read every application and reply if there’s a fit.</p>
            <a href={mail} className="btn-primary mt-4 min-h-11 text-sm"><Icon name="Mail" size={16} /> Email your CV</a>
            <p className="mt-4 flex gap-2 rounded-xl bg-white p-3 text-xs text-muted ring-1 ring-line">
              <Icon name="ShieldCheck" size={16} className="shrink-0 text-success" />
              We never charge candidates any fee. If anyone asks you for money in our name, it’s a scam — please report it to us.
            </p>
            <Link to="/about" className="mt-auto inline-flex min-h-10 items-center gap-1 pt-3 text-sm font-semibold text-brand-700 hover:underline">
              Learn more about us <Icon name="ArrowRight" size={14} />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

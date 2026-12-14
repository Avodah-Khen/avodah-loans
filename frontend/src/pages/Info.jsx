import { Link } from "react-router-dom";
import { useContact } from "../lib/content";
import { SITE_PAGES } from "../lib/sitePages";
import { Icon } from "../components/ui";

const LEGAL_NAV = [["Terms & Conditions", "/terms"], ["Privacy Policy", "/privacy"], ["Disclaimer", "/disclaimer"], ["Grievance Redressal", "/grievance"]];

/** About / Careers / Guides / legal pages. Static (no motion), like the other info pages. */
export default function Info({ slug }) {
  const page = SITE_PAGES[slug];
  const CONTACT = useContact();
  const fill = (t) => t.replaceAll("{email}", CONTACT.email).replaceAll("{phone}", CONTACT.phone).replaceAll("{city}", CONTACT.city);

  return (
    <div className="bg-paper pb-10">
      <section className="border-b border-line bg-brand-50">
        <div className="container-x py-5 lg:py-6">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <Link to="/" className="hover:text-brand-700">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page" className="font-medium text-ink">{page.title}</span>
          </nav>
          <h1 className="mt-2 text-2xl leading-tight font-extrabold sm:text-3xl">{page.title}</h1>
          <p className="mt-1 max-w-3xl text-sm text-muted sm:text-base">{fill(page.intro)}</p>
        </div>
      </section>

      {page.legal && import.meta.env.DEV && (
        <div className="container-x mt-4">
          <p role="note" className="flex items-center gap-2 rounded-xl bg-amber-50 px-4 py-2.5 text-sm text-amber-900 ring-1 ring-amber-200">
            <Icon name="TriangleAlert" size={16} /> Draft text — have this page reviewed by a lawyer before launch. (Shown in development only.)
          </p>
        </div>
      )}

      <div className={`container-x mt-5 grid grid-cols-1 gap-6 ${page.legal ? "lg:grid-cols-[220px_1fr]" : ""}`}>
        {page.legal && (
          <nav aria-label="Legal pages" className="lg:sticky lg:top-24 lg:self-start">
            <ul className="no-scrollbar flex gap-1 overflow-x-auto rounded-2xl border border-line bg-white p-1.5 lg:grid">
              {LEGAL_NAV.map(([label, to]) => (
                <li key={to} className="shrink-0">
                  <Link to={to} aria-current={to === `/${slug}` ? "page" : undefined} className={`flex min-h-10 items-center rounded-lg px-3 text-sm ${to === `/${slug}` ? "bg-brand-50 font-semibold text-brand-800" : "font-medium text-ink/80 hover:bg-paper"}`}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className="min-w-0">
          {page.sections && (
            <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
              {page.sections.map((s) => (
                <section key={s.h} className="border-b border-line py-4 first:pt-0 last:border-0 last:pb-0">
                  <h2 className="text-lg font-bold">{s.h}</h2>
                  {s.p && <p className="mt-1.5 max-w-3xl text-[15px] leading-relaxed text-muted">{fill(s.p)}</p>}
                  {s.list && (
                    <ul className="mt-2 grid max-w-3xl gap-1.5 text-[15px] text-muted">
                      {s.list.map((x) => <li key={x} className="flex gap-2.5"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-flame-500" />{x}</li>)}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          )}

          {page.links && (
            <div className="mt-4 flex flex-wrap gap-2">
              {page.links.map(([label, to]) => (
                <Link key={to} to={to} className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-line bg-white px-4 text-sm font-semibold text-brand-700 hover:border-brand-300">
                  {label} <Icon name="ArrowRight" size={14} />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

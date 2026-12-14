import { Link, Navigate, useParams } from "react-router-dom";
import { BLOG_POSTS, postBySlug } from "../lib/blogPosts";
import { Icon } from "../components/ui";

/** One blog article. Static (no motion), in the same compact style as the info pages. */
export default function BlogPost() {
  const { slug } = useParams();
  const post = postBySlug(slug);
  if (!post) return <Navigate to="/blog" replace />;
  const more = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <div className="bg-paper pb-10">
      <section className="border-b border-line bg-brand-50">
        <div className="container-x py-5 lg:py-6">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <Link to="/" className="hover:text-brand-700">Home</Link> <span aria-hidden="true">/</span>{" "}
            <Link to="/blog" className="hover:text-brand-700">Blog</Link> <span aria-hidden="true">/</span>{" "}
            <span aria-current="page" className="font-medium text-ink">{post.title}</span>
          </nav>
          <div className="mt-3 flex items-start gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-700 text-flame-400"><Icon name={post.icon} size={22} /></span>
            <div>
              <h1 className="text-2xl leading-tight font-extrabold sm:text-3xl">{post.title}</h1>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-muted"><Icon name="Clock" size={14} /> {post.minutes} min read</p>
            </div>
          </div>
        </div>
      </section>

      <div className="container-x mt-5 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_300px]">
        <article className="min-w-0 rounded-2xl border border-line bg-white p-5 sm:p-7">
          {post.body.map((b, i) => (
            <section key={i} className={i ? "mt-5" : ""}>
              {b.h && <h2 className="text-lg font-bold">{b.h}</h2>}
              {b.p && <p className={`${b.h ? "mt-1.5" : ""} max-w-3xl text-[15px] leading-relaxed text-ink/85`}>{b.p}</p>}
              {b.list && (
                <ul className="mt-2 grid max-w-3xl gap-1.5 text-[15px] text-ink/85">
                  {b.list.map((x) => <li key={x} className="flex gap-2.5"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-flame-500" />{x}</li>)}
                </ul>
              )}
            </section>
          ))}
          <p className="mt-6 border-t border-line pt-4 text-xs text-muted">Figures are worked examples for illustration, not loan offers. Your rate and terms depend on the lender’s assessment.</p>
        </article>

        <aside className="grid content-start gap-4 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl bg-brand-900 p-5 text-white">
            <p className="font-display text-lg font-bold">Put it into practice</p>
            <p className="mt-1 text-sm text-brand-200">Use our free tool to work it out for your own loan.</p>
            <Link to={post.tool.to} className="btn-accent mt-4 w-full min-h-11 text-sm">{post.tool.label} <Icon name="ArrowRight" size={15} /></Link>
          </div>
          <div className="rounded-2xl border border-line bg-white p-4">
            <p className="text-sm font-semibold">More articles</p>
            <ul className="mt-2 grid gap-1">
              {more.map((m) => (
                <li key={m.slug}>
                  <Link to={`/blog/${m.slug}`} className="flex min-h-10 items-center gap-2.5 rounded-lg px-2 text-sm font-medium hover:bg-brand-50">
                    <Icon name={m.icon} size={16} className="shrink-0 text-brand-700" /> {m.title}
                  </Link>
                </li>
              ))}
            </ul>
            <Link to="/blog" className="mt-2 inline-flex min-h-9 items-center gap-1 px-2 text-sm font-semibold text-brand-700 hover:underline">All articles <Icon name="ArrowRight" size={14} /></Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

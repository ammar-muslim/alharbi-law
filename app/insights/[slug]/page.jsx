import Link from 'next/link';
import { notFound } from 'next/navigation';
import { articles, articleBySlug } from '../../../lib/articles';
import { principal } from '../../../lib/team';

export function generateStaticParams() {
  return articles.map((x) => ({ slug: x.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const x = articleBySlug(slug);
  if (!x) return { title: 'مقال غير موجود' };
  return { title: x.title, description: x.excerpt };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const x = articleBySlug(slug);
  if (!x) notFound();
  const idx = articles.findIndex((a) => a.slug === x.slug);
  const next = articles[(idx + 1) % articles.length];

  return (
    <>
      <article>
        <header className="border-b-2 border-ink">
          <div className="frame py-10 md:py-14">
            <p className="mono text-ink/45">
              <Link href="/" className="ulink">الرئيسية</Link> / <Link href="/insights" className="ulink">مقالات</Link> / {x.topic}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span className="mono text-accent">{x.topic}</span>
              <span className="mono text-ink/40">{x.date}</span>
              <span className="mono text-ink/40">{x.minutes} دقائق قراءة</span>
            </div>
            <h1 className="d1 mt-5 max-w-4xl !text-[clamp(1.9rem,4.4vw,3.5rem)]">{x.title}</h1>
            <p className="lead mt-6 max-w-2xl">{x.lead}</p>
          </div>
        </header>

        <div className="frame py-12 md:py-16">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-8">
              <div className="max-w-2xl">
                {x.body.map((block, i) => (
                  <section key={block.h} className={i === 0 ? '' : 'mt-10'}>
                    <h2 className="flex items-baseline gap-3 font-display text-[19px] font-extrabold leading-[1.5] md:text-[22px]">
                      <span className="mono shrink-0 text-accent">{String(i + 1).padStart(2, '0')}</span>
                      {block.h}
                    </h2>
                    <div className="prose mt-4">
                      {block.p.map((para) => (
                        <p key={para.slice(0, 24)}>{para}</p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>

              <div className="mt-12 border-2 border-ink p-6">
                <p className="mono text-accent">THE AUTHOR / الكاتب</p>
                <p className="mt-3 font-display text-[18px] font-extrabold">{principal.name}</p>
                <p className="mt-1 text-[12.5px] text-ink/55">{principal.degree} — {principal.role}</p>
                <p className="mt-3 max-w-xl text-[13.5px] leading-[1.95] text-ink/70">
                  يعمل على التحكيم ومنازعات الإنشاءات في الرياض. ما ورد في هذا المقال ملاحظة عملية،
                  ولا يُغني عن قراءة العقد والمستندات في مسألة محددة.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link href="/contact" className="btn btn-solid">اكتب المسألة</Link>
                  <Link href="/insights" className="btn">بقية المقالات</Link>
                </div>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-24">
                <p className="mono mb-3 text-ink/40">مقالات</p>
                <nav className="border-t-2 border-ink" aria-label="المقالات">
                  {articles.map((a2) => (
                    <Link
                      key={a2.slug}
                      href={`/insights/${a2.slug}`}
                      className={`block border-b border-ink/20 py-3 text-[13px] leading-[1.7] no-underline ${
                        a2.slug === x.slug ? 'text-accent' : 'text-ink/70 hover:text-ink'
                      }`}
                    >
                      {a2.title}
                    </Link>
                  ))}
                </nav>
              </div>
            </aside>
          </div>
        </div>
      </article>

      <section className="border-t-2 border-ink">
        <div className="frame flex flex-col items-start justify-between gap-6 py-8 sm:flex-row sm:items-center">
          <div>
            <p className="mono text-ink/40">المقال التالي</p>
            <p className="d3 mt-2 max-w-xl">{next.title}</p>
          </div>
          <Link href={`/insights/${next.slug}`} className="btn">اقرأ ←</Link>
        </div>
      </section>
    </>
  );
}

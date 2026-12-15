import Link from 'next/link';
import { cases } from '../../lib/cases';
import { site } from '../../lib/site';

export const metadata = {
  alternates: { canonical: 'https://ammar-muslim.github.io/alharbi-law/cases/' },
  title: 'مسائل المشاريع',
  description: 'مسائل في تسليم المواقع والأعمال الإضافية ومراجعة عقود المشاريع، مع توضيح عناصر الفحص.',
};

export default function CasesPage() {
  return (
    <>
      <section className="border-b-2 border-ink">
        <div className="frame py-9 md:py-12">
          <p className="mono text-ink/60"><Link href="/" className="ulink">الرئيسية</Link> / مسائل المشاريع</p>
          <p className="mono mt-8 text-accent">PROJECT MATTERS / مسائل المشاريع</p>
          <h1 className="d1 mt-5 max-w-4xl">كيف نقرأ <span className="text-accent">مسائل المشاريع</span>؟</h1>
          <p className="lead mt-6 max-w-2xl">
            توضح هذه المسائل الوقائع والمستندات والأسئلة التي تساعد على تقييم الموقف قبل تحديد المسار المناسب.
          </p>
        </div>
      </section>

      <section className="py-10 md:py-14">
        <div className="frame">
          {cases.map((c, i) => (
            <article key={c.slug} className="border-t-2 border-ink py-7 md:py-9" data-reveal>
              <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-4">
                  <p className="mono text-accent">{String(i + 1).padStart(2, '0')} / {c.sector}</p>
                  <h2 className="d3 mt-4">{c.title}</h2>
                  <p className="mt-4 text-[13.5px] leading-[1.95] text-ink/70">{c.summary}</p>
                </div>
                <div className="lg:col-span-8">
                  <dl className="grid grid-cols-1 gap-4 border-b border-ink/20 pb-5 sm:grid-cols-3">
                    {c.meta.map(([k, v]) => (
                      <div key={k}>
                        <dt className="mono text-ink/58">{k}</dt>
                        <dd className="mt-1 text-[13px] leading-[1.8] text-ink/85">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  {c.body.map((p) => (
                    <p key={p.slice(0, 24)} className="mt-4 text-[14px] leading-[2] text-ink/80">{p}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t-2 border-ink bg-ink text-paper">
        <div className="frame flex flex-col gap-6 py-12 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mono text-paper/60">YOUR MATTER / مسألتك</p>
            <h2 className="d3 mt-3 max-w-xl">كل ملف له وقائعه ومستنداته الخاصة.</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-inverse">اكتب المسألة</Link>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">واتساب</a>
          </div>
        </div>
      </section>
    </>
  );
}

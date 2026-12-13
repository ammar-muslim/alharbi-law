import Link from 'next/link';
import { cases, stats, testimonials } from '../../lib/cases';
import { site } from '../../lib/site';
import Count from '../../components/Count';

export const metadata = {
  title: 'ملفات ونتائج',
  description:
    'ثلاثة ملفات من التحكيم الإنشائي: نوع النزاع، وحجم العقد، ومدة الملف، والنتيجة — بأرقام لا بعبارات عامة.',
};

export default function CasesPage() {
  return (
    <>
      <section className="border-b-2 border-ink">
        <div className="frame py-10 md:py-16">
          <p className="mono text-ink/60">
            <Link href="/" className="ulink">الرئيسية</Link> / ملفات
          </p>
          <h1 className="d1 mt-6 max-w-3xl">
            ثلاثة ملفات، <span className="text-accent">بأرقامها</span>.
          </h1>
          <p className="lead mt-6 max-w-2xl">
            كل ملف هنا مجهول الهوية: القطاع، والحجم، والمدة، والنتيجة. بلا أسماء عملاء وبلا تفاصيل
            تُعرّف بأحد.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="frame">
          <dl className="grid grid-cols-2 border-t-2 border-ink md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.v} className="border-b border-ink/20 py-6 pe-4">
                <dt className="giant !text-[clamp(1.8rem,3vw,2.6rem)]">
                  <Count value={s.n} from={s.from ?? 0} />
                </dt>
                <dd className="mt-2 text-[12.5px] leading-[1.7] text-ink/70">{s.v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-12 md:mt-16">
            {cases.map((c, i) => (
              <article key={c.slug} className="border-t-2 border-ink pt-6 pb-10" data-reveal>
                <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-4">
                    <p className="mono text-accent">
                      {String(i + 1).padStart(2, '0')} / {c.sector}
                    </p>
                    <h2 className="d3 mt-3 text-[clamp(1.15rem,2vw,1.55rem)]">{c.title}</h2>
                  </div>
                  <div className="lg:col-span-8">
                    <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-b border-ink/20 pb-5 md:grid-cols-4">
                      {c.meta.map(([k, v]) => (
                        <div key={k}>
                          <dt className="mono text-ink/58">{k}</dt>
                          <dd className="mt-1 text-[12.5px] leading-[1.75] text-ink/85">{v}</dd>
                        </div>
                      ))}
                    </dl>
                    {c.body.map((p) => (
                      <p key={p.slice(0, 24)} className="mt-4 text-[14px] leading-[2] text-ink/80">
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t-2 border-ink py-12 md:py-16">
        <div className="frame">
          <p className="mono text-ink/58">شهادات / TESTIMONIALS</p>
          <div className="mt-6 grid gap-0 border-t-2 border-ink md:grid-cols-3">
            {testimonials.map((t, i) => (
              <figure
                key={t.role}
                className={`border-b border-ink/20 py-6 md:py-8 ${
                  i > 0 ? 'md:border-s md:border-ink/20 md:ps-6' : 'md:pe-6'
                }`}
              >
                <blockquote className="text-[14.5px] leading-[1.95] text-ink/85">«{t.q}»</blockquote>
                <figcaption className="mono mt-4 text-ink/60">
                  {t.role} — {t.sector}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t-2 border-ink bg-ink text-paper">
        <div className="frame flex flex-col gap-6 py-12 sm:flex-row sm:items-center sm:justify-between md:py-16">
          <p className="d3 max-w-xl">عندك ملف شبيه؟ ابدأ بسطرين.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-inverse">اكتب المسألة</Link>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              واتساب
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

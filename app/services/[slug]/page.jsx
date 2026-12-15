import Link from 'next/link';
import { notFound } from 'next/navigation';
import { services, serviceBySlug } from '../../../lib/services';
import { site, lat } from '../../../lib/site';
import RoleNote from '../../../components/RoleNote';

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) return { title: 'خدمة غير موجودة' };
  const url = `https://ammar-muslim.github.io/alharbi-law/services/${slug}/`;
  return { title: s.title, description: s.excerpt, alternates: { canonical: url } };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) notFound();

  const index = services.findIndex((x) => x.slug === s.slug);
  const next = services[(index + 1) % services.length];

  return (
    <>
      <section className="border-b-2 border-ink">
        <div className="frame py-8 md:py-12">
          <p className="mono text-ink/75">
            <Link href="/" className="ulink">الرئيسية</Link> / <Link href="/services" className="ulink">الخدمات</Link> / {s.short}
          </p>
          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <div className="flex items-start gap-5">
                <span className="giant shrink-0">{lat(s.num)}</span>
                <div className="pt-2">
                  <p className="mono text-accent" dir="ltr">{s.code}</p>
                  <h1 className="d1 mt-3 !text-[clamp(2rem,4.6vw,3.6rem)]">{s.title}</h1>
                </div>
              </div>
              <p className="lead mt-7 max-w-2xl">{s.lead}</p>
            </div>
            <aside className="lg:col-span-4">
              <div className="border-2 border-ink p-5">
                <p className="mono text-ink/58">متى تحتاجه</p>
                <ul className="mt-3 space-y-3">
                  {s.when.map((w) => (
                    <li key={w} className="border-s-2 border-accent ps-3 text-[13px] leading-[1.85] text-ink/80">
                      {w}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="btn btn-solid mt-5 w-full">اكتب المسألة</Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="py-9 md:py-12">
        <div className="frame grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-8">
            <div className="prose max-w-2xl">
              {s.intro.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>

            <div className="mt-12 border-t-2 border-ink pt-8">
              <div className="flex items-baseline gap-4">
                <span className="mono text-accent">01</span>
                <h2 className="d3">{s.what.h}</h2>
              </div>
              <div className="prose mt-5 max-w-2xl">
                {s.what.p.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
              <ul className="mt-6 grid gap-x-8 gap-y-2 border-t border-ink/20 pt-5 sm:grid-cols-2">
                {s.what.list.map((item) => (
                  <li key={item} className="flex items-baseline gap-2.5 text-[13.5px] leading-[1.8] text-ink/80">
                    <span aria-hidden className="mt-2 h-px w-3 shrink-0 bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-12 border-t-2 border-ink pt-8">
              <div className="flex items-baseline gap-4">
                <span className="mono text-accent">02</span>
                <h2 className="d3">{s.how.h}</h2>
              </div>
              <div className="prose mt-5 max-w-2xl">
                {s.how.p.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
              <div className="mt-6 grid gap-0 border-t border-ink/20">
                {s.how.steps.map((st, i) => (
                  <div key={st.t} className="grid grid-cols-12 gap-4 border-b border-ink/20 py-4">
                    <span className="mono col-span-2 text-accent sm:col-span-1">{String(i + 1).padStart(2, '0')}</span>
                    <div className="col-span-10 sm:col-span-11">
                      <p className="text-[14px] font-semibold">{st.t}</p>
                      <p className="mt-1 text-[13px] leading-[1.9] text-ink/70">{st.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 border-t-2 border-ink pt-8">
              <div className="flex items-baseline gap-4">
                <span className="mono text-accent">03</span>
                <h2 className="d3">أسئلة يطرحها العملاء</h2>
              </div>
              <div className="mt-5 divide-y divide-ink/20 border-y border-ink/20">
                {s.qa.map((item) => (
                  <div key={item.q} className="py-5">
                    <h3 className="text-[15px] font-semibold leading-[1.7]">{item.q}</h3>
                    <p className="mt-2 max-w-2xl text-[13.5px] leading-[1.95] text-ink/70">{item.a}</p>
                  </div>
                ))}
              </div>
            </div>

            <RoleNote />
          </div>

          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="mono mb-3 text-ink/58">الخدمات الأربع</p>
              <nav className="border-t-2 border-ink" aria-label="الخدمات">
                {services.map((x) => (
                  <Link
                    key={x.slug}
                    href={`/services/${x.slug}`}
                    className={`flex items-baseline justify-between gap-3 border-b border-ink/20 py-3 no-underline ${
                      x.slug === s.slug ? 'text-accent' : 'text-ink/70 hover:text-ink'
                    }`}
                  >
                    <span className="text-[13px] leading-[1.6]">{x.title}</span>
                    <span className="mono shrink-0">{lat(x.num)}</span>
                  </Link>
                ))}
              </nav>

              <div className="mt-6 border-2 border-ink p-5">
                <p className="mono text-accent">INITIAL ENQUIRY / استفسار أولي</p>
                <p className="mt-3 text-[13px] leading-[1.9] text-ink/75">
                  ابدأ بوصف مختصر للمسألة. بعد مراجعة المعلومات نوضح ما إذا كانت ضمن نطاق العمل وما الخطوة التالية، ثم يُرسل نطاق الخدمة والأتعاب كتابةً قبل البدء.
                </p>
                <Link href="/contact" className="btn btn-solid mt-4 w-full">اكتب المسألة</Link>
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="mono mt-3 block text-center text-ink/65">
                  واتساب ← رسالة جاهزة
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t-2 border-ink">
        <div className="frame flex flex-col items-start justify-between gap-6 py-8 sm:flex-row sm:items-center">
          <div>
            <p className="mono text-ink/58">الخدمة التالية</p>
            <p className="d3 mt-2">{next.title}</p>
          </div>
          <Link href={`/services/${next.slug}`} className="btn">
            اقرأ {next.short} ←
          </Link>
        </div>
      </section>
    </>
  );
}

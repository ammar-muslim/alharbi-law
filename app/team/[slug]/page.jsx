import Link from 'next/link';
import { notFound } from 'next/navigation';
import { team, teamBySlug } from '../../../lib/team';
import { lat } from '../../../lib/site';

export function generateStaticParams() {
  return team.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const m = teamBySlug(slug);
  if (!m) return { title: 'ملف غير موجود' };
  return { title: m.name, description: m.focus };
}

export default async function MemberPage({ params }) {
  const { slug } = await params;
  const m = teamBySlug(slug);
  if (!m) notFound();
  const others = team.filter((t) => t.slug !== m.slug);

  return (
    <>
      <section className="border-b-2 border-ink">
        <div className="frame py-10 md:py-14">
          <p className="mono text-ink/60">
            <Link href="/" className="ulink">الرئيسية</Link> / <Link href="/team" className="ulink">الفريق</Link> / {m.name}
          </p>
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h1 className="d1 !text-[clamp(2.1rem,5vw,3.8rem)]">{m.name}</h1>
              <p className="mt-3 text-[15px] text-ink/60">{m.role}</p>
              <p className="lead mt-6 max-w-2xl">{m.bio}</p>
            </div>
            <aside className="lg:col-span-4">
              <dl className="border-t-2 border-ink">
                <div className="flex items-baseline justify-between gap-4 border-b border-ink/20 py-3">
                  <dt className="mono text-ink/58">درجة الترافع</dt>
                  <dd className="max-w-[60%] text-end text-[13px] leading-[1.7]">{m.degree}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-ink/20 py-3">
                  <dt className="mono text-ink/58">اللغات</dt>
                  <dd className="text-[13px]">{m.langs}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-ink/20 py-3">
                  <dt className="mono text-ink/58">سنوات العمل</dt>
                  <dd className="mono text-[13px]" dir="ltr">{lat(m.years)}</dd>
                </div>
              </dl>
              <p className="mono mt-4 text-ink/58">التخصص</p>
              <p className="mt-2 text-[13.5px] leading-[1.9] text-ink/80">{m.focus}</p>
              {m.prior ? (
                <>
                  <p className="mono mt-6 text-ink/58">خبرة سابقة</p>
                  <ul className="mt-2 space-y-2">
                    {m.prior.map((x) => (
                      <li key={x} className="border-b border-ink/15 pb-2 text-[12.5px] leading-[1.8] text-ink/75">
                        {x}
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}
            </aside>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="frame">
          <p className="mono text-ink/58">بقية الفريق</p>
          <div className="mt-4 grid border-t-2 border-ink sm:grid-cols-3">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/team/${o.slug}`}
                className="group border-b border-ink/20 py-5 no-underline transition-none hover:bg-ink hover:text-paper sm:px-5"
              >
                <p className="font-display text-[18px] font-bold">{o.name}</p>
                <p className="mt-1 text-[12.5px] opacity-65">{o.role}</p>
              </Link>
            ))}
            <Link
              href="/team"
              className="group border-b border-ink/20 py-5 no-underline transition-none hover:bg-ink hover:text-paper sm:px-5"
            >
              <p className="font-display text-[18px] font-bold">كل الفريق ←</p>
              <p className="mt-1 text-[12.5px] opacity-65">الأربعة ودرجات الترافع</p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

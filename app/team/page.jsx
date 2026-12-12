import Link from 'next/link';
import { team, principal } from '../../lib/team';

export const metadata = {
  title: 'الفريق',
  description: 'المؤسس والمتعاونون: محامية للعقود، مستشار فني لتحليل التأخير، ومحامية للمطالبات والتوثيق.',
};

export default function TeamPage() {
  const all = [
    { ...principal, slug: 'faisal-alharbi', role: 'المؤسس — محامٍ ومحكّم', langs: 'العربية، الإنجليزية', href: '/about' },
    ...team.map((t) => ({ ...t, href: `/team/${t.slug}` })),
  ];

  return (
    <>
      <section className="border-b-2 border-ink">
        <div className="frame py-10 md:py-16">
          <p className="mono text-ink/45">
            <Link href="/" className="ulink">الرئيسية</Link> / الفريق
          </p>
          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2">
                <span aria-hidden className="h-2 w-2 bg-accent" />
                <p className="mono text-ink/55">THE TEAM / الفريق</p>
              </div>
              <h1 className="d1 mt-5 !text-[clamp(1.9rem,4.2vw,3.4rem)]">
                أربعة أشخاص،
                <br />
                <span className="text-accent">وحدود واضحة.</span>
              </h1>
            </div>
            <div className="lg:col-span-5 lg:pt-2">
              <p className="lead max-w-md">
                المكتب صغير عن قصد. من يعمل على ملفك معروف بالاسم، ومن يوقّع المذكرة معروف بالاسم،
                ومن يراجع التحليل الفني معروف بالاسم.
              </p>
              <dl className="mt-7 grid grid-cols-3 gap-4 border-t-2 border-ink pt-4">
                {[
                  ['٠١', 'مؤسس'],
                  ['٠٣', 'متعاونون'],
                  ['٠٢', 'لغة عمل'],
                ].map(([k, v]) => (
                  <div key={v}>
                    <dt className="mono text-accent" dir="ltr">{k}</dt>
                    <dd className="mt-1 text-[12.5px] text-ink/70">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="frame">
          <div className="border-t-2 border-ink">
            <div className="mono hidden grid-cols-12 gap-4 border-b border-ink/20 py-3 text-ink/40 md:grid">
              <span className="col-span-1">#</span>
              <span className="col-span-4">الاسم والدور</span>
              <span className="col-span-3">درجة الترافع</span>
              <span className="col-span-2">اللغات</span>
              <span className="col-span-2 text-end">الملف</span>
            </div>

            {all.map((m, i) => (
              <div
                key={m.slug}
                className="grid grid-cols-12 items-baseline gap-x-4 gap-y-2 border-b border-ink/20 py-6 transition-none hover:bg-ink hover:text-paper md:px-3"
                data-reveal
                style={{ '--d': `${i * 60}ms` }}
              >
                <span className="mono col-span-2 text-accent md:col-span-1">{String(i + 1).padStart(2, '0')}</span>
                <div className="col-span-10 flex flex-wrap items-baseline gap-x-3 md:col-span-4">
                  <p className="font-display text-[21px] font-extrabold leading-tight">{m.name}</p>
                  <p className="mono text-[10.5px] tracking-wide opacity-55">{m.role}</p>
                </div>
                <p className="col-span-12 text-[13px] leading-[1.8] opacity-75 md:col-span-3">{m.degree}</p>
                <p className="col-span-8 text-[13px] leading-[1.8] opacity-60 md:col-span-2">{m.langs}</p>
                <div className="col-span-4 flex justify-end md:col-span-2">
                  <Link href={m.href} className="mono no-underline opacity-70 hover:opacity-100">
                    الملف ←
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <p className="mono mt-6 text-ink/40">
            * درجات الترافع مذكورة كما هي، بلا أرقام تراخيص. التراخيص تُقدَّم عند التعاقد.
          </p>

          <div className="mt-14 grid gap-8 border-t-2 border-ink pt-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="mono text-accent">HOW WE SPLIT THE FILE / توزيع العمل</p>
              <h2 className="d2 mt-4 max-w-md">من يقرأ، ومن يكتب، ومن يراجع.</h2>
            </div>
            <div className="lg:col-span-7">
              <div className="grid gap-0">
                {[
                  ['القارئ', 'المؤسس يقرأ العقد والسجلات بنفسه. لا يوجد ملف يبدأ من مساعد لم يقرأ المستند.'],
                  ['الكاتب', 'من يكتب المذكرة هو من قرأ الملف. تُراجع المذكرة داخليًا قبل أن تخرج، وتوقّع باسم كاتبها.'],
                  ['المراجع الفني', 'في ملفات التأخير، التحليل يُراجع من مستشار فني مستقل عن صياغة المذكرة، حتى لا تُكتب الحجة على مقاس التحليل.'],
                ].map(([t, d], i) => (
                  <div key={t} className="grid grid-cols-12 gap-4 border-b border-ink/20 py-5">
                    <span className="mono col-span-2 text-accent md:col-span-1">{`0${i + 1}`}</span>
                    <div className="col-span-10 md:col-span-11">
                      <h3 className="text-[15px] font-semibold">{t}</h3>
                      <p className="mt-2 max-w-xl text-[13.5px] leading-[1.95] text-ink/70">{d}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/contact" className="btn btn-solid mt-6">اكتب المسألة</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

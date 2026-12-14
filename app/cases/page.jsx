import Link from 'next/link';
import { cases, stats } from '../../lib/cases';
import { site } from '../../lib/site';
import Count from '../../components/Count';

export const metadata = {
  title: 'ملفات ونتائج',
  description:
    'نماذج توضيحية لطبيعة ملفات التحكيم الإنشائي ومطالبات التأخير ومراجعة عقود المقاولات.',
};

export default function CasesPage() {
  return (
    <>
      <section className="border-b-2 border-ink">
        <div className="frame py-9 md:py-12">
          <p className="mono text-ink/60">
            <Link href="/" className="ulink">الرئيسية</Link> / ملفات
          </p>
          <h1 className="d1 mt-6 max-w-3xl">
            نماذج ملفات، <span className="text-accent">ومنهج واضح</span>.
          </h1>
          <p className="lead mt-6 max-w-2xl">
            المحتوى التالي أمثلة افتراضية لشرح طريقة قراءة النزاع وبناء الملف، وليس عرضًا لقضايا فعلية أو وعدًا بنتيجة. تُستبدل هذه النماذج بملفات موثقة بعد اعتمادها من المكتب.
          </p>
        </div>
      </section>

      <section className="py-9 md:py-12">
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

import Link from 'next/link';
import { articles } from '../../lib/articles';

export const metadata = {
  alternates: { canonical: 'https://ammar-muslim.github.io/alharbi-law/insights/' },
  title: 'مقالات توعوية',
  description: 'معلومات عامة حول التحكيم الإنشائي ومطالبات التأخير وعقود المقاولات، وما يحتاجه الملف قبل اللجوء إلى التحكيم.',
};

export default function InsightsPage() {
  return (
    <>
      <section className="border-b-2 border-ink">
        <div className="frame py-9 md:py-12">
          <p className="mono text-ink/75"><Link href="/" className="ulink">الرئيسية</Link> / مقالات</p>
          <h1 className="d1 mt-6 max-w-3xl">معلومات <span className="text-accent">تساعدك على الفهم</span>.</h1>
          <p className="lead mt-6 max-w-2xl">
            مقالات توعوية عامة عن مسائل تتكرر في عقود ومشاريع الإنشاءات. لا تعرض هذه المقالات وقائع موكلين، ولا تغني عن مراجعة العقد والأنظمة والوقائع الخاصة بكل حالة.
          </p>
        </div>
      </section>
      <section className="py-9 md:py-12">
        <div className="frame">
          <div className="border-t-2 border-ink">
            {articles.map((x, i) => (
              <Link key={x.slug} href={'/insights/' + x.slug} className="group grid grid-cols-12 gap-x-4 gap-y-3 border-b border-ink/20 py-7 no-underline md:px-4" data-reveal style={{ '--d': (i * 60) + 'ms' }}>
                <span className="giant col-span-2 !text-[clamp(1.3rem,2.2vw,1.8rem)] md:col-span-1">{String(i + 1).padStart(2, '0')}</span>
                <div className="col-span-10 md:col-span-7">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="mono text-accent">{x.topic}</span>
                    <span className="mono opacity-40">{x.date}</span>
                    <span className="mono opacity-40">{x.minutes} دقائق</span>
                  </div>
                  <h2 className="mt-3 font-display text-[21px] font-bold leading-[1.45] md:text-[25px]">{x.title}</h2>
                  <p className="mt-2 max-w-2xl text-[13.5px] leading-[1.95] opacity-70">{x.excerpt}</p>
                </div>
                <div className="col-span-12 flex items-end justify-between md:col-span-4 md:justify-end">
                  <span className="mono opacity-60">اقرأ المقال ←</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

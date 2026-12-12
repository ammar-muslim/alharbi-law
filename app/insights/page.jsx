import Link from 'next/link';
import { articles } from '../../lib/articles';

export const metadata = {
  title: 'مقالات',
  description: 'ملاحظات عملية في التحكيم الإنشائي، ومطالبات التأخير، والغرامات والشرط الجزائي.',
};

export default function InsightsPage() {
  return (
    <>
      <section className="border-b-2 border-ink">
        <div className="frame py-10 md:py-16">
          <p className="mono text-ink/60">
            <Link href="/" className="ulink">الرئيسية</Link> / مقالات
          </p>
          <h1 className="d1 mt-6 max-w-3xl">ملاحظات <span className="text-accent">من الملفات</span>، لا من&nbsp;الكتب.</h1>
          <p className="lead mt-6 max-w-2xl">
            ما أكتبه هنا يخرج من مسائل تكررت: صياغة شرط تحكيم، بناء مطالبة تأخير، أو بند غرامة لم
            يُقرأ قبل التوقيع. بلا تعميم وبلا وعود.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="frame">
          <div className="border-t-2 border-ink">
            {articles.map((x, i) => (
              <Link
                key={x.slug}
                href={`/insights/${x.slug}`}
                className="group grid grid-cols-12 gap-x-4 gap-y-3 border-b border-ink/20 py-7 no-underline transition-none hover:bg-ink hover:text-paper md:px-4"
                data-reveal
                style={{ '--d': `${i * 60}ms` }}
              >
                <span className="giant col-span-2 !text-[clamp(1.3rem,2.2vw,1.8rem)] md:col-span-1">{`0${i + 1}`}</span>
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

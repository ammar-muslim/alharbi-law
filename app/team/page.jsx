import Link from 'next/link';
import { teamStructure } from '../../lib/team';

export const metadata = {
  alternates: { canonical: 'https://ammar-muslim.github.io/alharbi-law/team/' },
  title: 'المسؤوليات المهنية',
  description: 'الأدوار التي قد تشارك في مراجعة ملف قانوني أو نزاع إنشائي بحسب طبيعة المسألة.',
};

export default function TeamPage() {
  return (
    <>
      <section className="border-b-2 border-ink">
        <div className="frame py-9 md:py-12">
          <p className="mono text-ink/75"><Link href="/" className="ulink">الرئيسية</Link> / المسؤوليات المهنية</p>
          <p className="mono mt-8 text-accent">RESPONSIBILITIES / توزيع المسؤوليات</p>
          <h1 className="d1 mt-5 max-w-4xl">تعرف من يتولى <span className="text-accent">كل جزء من الملف</span>.</h1>
          <p className="lead mt-6 max-w-2xl">
            تختلف الأدوار المطلوبة من مسألة إلى أخرى. يظل التواصل القانوني ونطاق التكليف تحت مسؤولية المحامي الذي يتولى الملف، وقد تُطلب مراجعة فنية أو مساعدة بحثية عند الحاجة.
          </p>
        </div>
      </section>

      <section className="py-10 md:py-14">
        <div className="frame">
          <div className="border-t-2 border-ink">
            {teamStructure.map((item) => (
              <article key={item.n} className="grid grid-cols-12 gap-4 border-b border-ink/20 py-7" data-reveal>
                <span className="mono col-span-2 text-accent md:col-span-1">{item.n}</span>
                <div className="col-span-10 md:col-span-11">
                  <h2 className="d3">{item.t}</h2>
                  <p className="mt-3 max-w-2xl text-[14px] leading-[2] text-ink/70">{item.d}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-6 text-[12.5px] leading-[1.9] text-ink/58">
            تُحدد مسؤولية كل دور بحسب طبيعة الملف ونطاق التكليف، ويُوضح للعميل من يتولى التواصل والمراجعة قبل بدء العمل.
          </p>
        </div>
      </section>

      <section className="border-t-2 border-ink py-12">
        <div className="frame flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="d3">هل لديك ملف يحتاج إلى أكثر من تخصص؟</h2>
          <Link href="/contact" className="btn btn-solid">صف المسألة</Link>
        </div>
      </section>
    </>
  );
}

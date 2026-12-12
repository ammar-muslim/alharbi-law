import Link from 'next/link';
import { services } from '../../lib/data';

export const metadata = { title: 'الخدمات' };

export default function Services() {
  return (
    <>
      <section className="border-b border-forest/12">
        <div className="wrap py-14">
          <p className="kicker mb-4">الخدمات</p>
          <h1 className="h1 max-w-2xl mb-5">أربع خدمات، كل واحدة بنطاق مكتوب.</h1>
          <p className="p max-w-xl">لا أقدم «استشارات قانونية عامة». أقدم ما أعرفه جيدًا، وأحيل الباقي.</p>
        </div>
      </section>
      <div className="wrap py-14">
        <div className="grid gap-px bg-forest/12 md:grid-cols-2">
          {services.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="group bg-sand p-7 hover:bg-white/60">
              <p className="kicker mb-3">{s.short}</p>
              <h2 className="mb-2 font-display text-[18px] leading-snug group-hover:text-copper">{s.title}</h2>
              <p className="text-[13px] leading-[1.95] text-forest/70">{s.excerpt}</p>
              <span className="mt-5 inline-block text-[12px] text-copper">التفاصيل ←</span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

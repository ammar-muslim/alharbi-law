import Link from 'next/link';
import { articles } from '../../lib/data';

export const metadata = { title: 'مقالات' };

export default function Insights() {
  return (
    <>
      <section className="border-b border-forest/12">
        <div className="wrap py-14">
          <p className="kicker mb-4">مقالات</p>
          <h1 className="h1 max-w-2xl mb-5">ما أراه في الملفات، مكتوبًا باختصار.</h1>
          <p className="p max-w-xl">محتوى تعريفي عام، وليس استشارة قانونية.</p>
        </div>
      </section>
      <div className="wrap py-14">
        <div className="divide-y divide-forest/12">
          {articles.map((x) => (
            <Link key={x.slug} href={`/insights/${x.slug}`} className="group grid gap-4 py-8 md:grid-cols-12">
              <div className="md:col-span-3"><p className="text-[11.5px] text-sage">{x.date}</p><p className="mt-1 text-[11px] text-forest/40">{x.minutes} دقائق</p></div>
              <div className="md:col-span-9">
                <h2 className="mb-2 font-display text-[19px] leading-[1.7] group-hover:text-copper">{x.title}</h2>
                <p className="max-w-2xl text-[13px] leading-[1.95] text-forest/70">{x.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

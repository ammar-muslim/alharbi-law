import Link from 'next/link';
import { articles, lawyer } from '../../../lib/data';

export const dynamicParams = false;
export function generateStaticParams() { return articles.map((x) => ({ slug: x.slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const x = articles.find((a) => a.slug === slug);
  return { title: x ? x.title : 'مقال' };
}

export default async function Article({ params }) {
  const { slug } = await params;
  const x = articles.find((a) => a.slug === slug);
  const more = articles.filter((a) => a.slug !== slug);
  return (
    <>
      <section className="border-b border-forest/12">
        <div className="wrap py-14">
          <div className="mb-5 flex items-center gap-2 text-[11.5px] text-sage">
            <Link href="/insights" className="hover:text-copper">مقالات</Link><span className="text-forest/20">/</span><span>{x.date}</span>
          </div>
          <h1 className="h1 max-w-3xl mb-5">{x.title}</h1>
          <p className="text-[12px] text-sage">{lawyer.name} · {x.minutes} دقائق قراءة</p>
        </div>
      </section>
      <article className="wrap grid gap-10 py-14 lg:grid-cols-12">
        <div className="lg:col-span-8 lg:col-start-3">
          <p className="mb-9 border-s-2 border-copper ps-5 font-display text-[17px] leading-[1.9] text-forest/85">{x.excerpt}</p>
          <div className="prose">
            {x.body.map((s) => (<div key={s.h}><h2>{s.h}</h2><p>{s.p}</p></div>))}
          </div>
          <p className="mt-10 rounded-xs border border-forest/12 bg-white/50 p-5 text-[12.5px] leading-[2] text-forest/70">
            محتوى تعريفي عام، ولا يُعد استشارة قانونية. الأنظمة تتغير، ويجب التحقق من النص الساري وقت العمل.
          </p>
        </div>
      </article>
      <section className="border-t border-forest/12">
        <div className="wrap py-12">
          <h2 className="h2 mb-6">مقالات أخرى</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {more.map((m) => (
              <Link key={m.slug} href={`/insights/${m.slug}`} className="group border-t border-forest/20 pt-4">
                <h3 className="font-display text-[16px] leading-[1.7] group-hover:text-copper">{m.title}</h3>
                <p className="mt-1 text-[11px] text-sage">{m.date}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

import Link from 'next/link';
import { services, lawyer } from '../../../lib/data';
import { site } from '../../../lib/site';

export const dynamicParams = false;
export function generateStaticParams() { return services.map((s) => ({ slug: s.slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return { title: s ? s.title : 'خدمة' };
}

export default async function Service({ params }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return (
    <>
      <section className="border-b border-forest/12">
        <div className="wrap py-14">
          <div className="mb-5 flex items-center gap-2 text-[11.5px] text-sage">
            <Link href="/services" className="hover:text-copper">الخدمات</Link>
            <span className="text-forest/20">/</span>
            <span>{s.short}</span>
          </div>
          <h1 className="h1 max-w-3xl mb-5">{s.title}</h1>
          <p className="p max-w-2xl">{s.lead}</p>
        </div>
      </section>

      <section className="wrap grid gap-12 py-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="h2 mb-5">ما يشمله العمل</h2>
          <ul className="grid gap-px bg-forest/12 sm:grid-cols-2">
            {s.items.map((it) => (
              <li key={it} className="bg-sand p-5 text-[13.5px] leading-[1.8]">{it}</li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-5">
          <h2 className="h2 mb-5">متى تحتاج هذه الخدمة</h2>
          <ul className="space-y-4">
            {s.when.map((w) => (
              <li key={w} className="flex gap-3 border-t border-forest/12 pt-4 text-[13.5px] leading-[1.95] text-forest/80">
                <span className="mt-1 text-copper" aria-hidden>◆</span><span>{w}</span>
              </li>
            ))}
          </ul>
          <div className="panel mt-8 p-6">
            <p className="kicker mb-2">المسؤول</p>
            <p className="font-display text-[16px]">{lawyer.name}</p>
            <p className="mt-1 text-[12px] text-sage">{lawyer.degree} · {lawyer.langs}</p>
            <a href={site.whatsapp} className="btn-wa mt-5 w-full">اسأل عن هذه الخدمة</a>
          </div>
        </div>
      </section>
    </>
  );
}

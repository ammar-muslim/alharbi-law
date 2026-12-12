import Link from 'next/link';
import { team, lawyer } from '../../../lib/data';
import { site } from '../../../lib/site';

export const dynamicParams = false;
export function generateStaticParams() { return team.map((m) => ({ slug: m.slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const m = team.find((x) => x.slug === slug);
  return { title: m ? m.name : 'الفريق' };
}

export default async function Member({ params }) {
  const { slug } = await params;
  const m = team.find((x) => x.slug === slug);
  const isLead = m.slug === lawyer.slug;
  return (
    <>
      <section className="border-b border-forest/12">
        <div className="wrap grid gap-10 py-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="grid aspect-[4/5] place-items-center rounded-xs border border-forest/12 bg-white/50">
              <span className="font-display text-5xl text-forest/20">{m.initials}</span>
            </div>
          </div>
          <div className="lg:col-span-8">
            <div className="mb-5 flex items-center gap-2 text-[11.5px] text-sage">
              <Link href="/team" className="hover:text-copper">الفريق</Link><span className="text-forest/20">/</span><span>{m.name}</span>
            </div>
            <h1 className="h1 mb-2">{m.name}</h1>
            <p className="mb-6 text-[13.5px] text-copper">{m.role} · {m.focus}</p>
            {isLead ? (
              <>
                <p className="p max-w-2xl mb-4">{lawyer.bio}</p>
                <p className="p max-w-2xl">{lawyer.bio2}</p>
                <div className="mt-8 grid gap-px bg-forest/12 sm:grid-cols-3">
                  <div className="bg-sand p-4"><p className="kicker mb-1.5">درجة الترافع</p><p className="text-[13px]">{lawyer.degree}</p></div>
                  <div className="bg-sand p-4"><p className="kicker mb-1.5">اللغات</p><p className="text-[13px]">{lawyer.langs}</p></div>
                  <div className="bg-sand p-4"><p className="kicker mb-1.5">الموقع</p><p className="text-[13px]">{site.city}</p></div>
                </div>
              </>
            ) : (
              <>
                <p className="p max-w-2xl mb-4">{m.note}</p>
                <div className="mt-6 grid gap-px bg-forest/12 sm:grid-cols-2">
                  <div className="bg-sand p-4"><p className="kicker mb-1.5">الصفة</p><p className="text-[13px]">{m.role}</p></div>
                  <div className="bg-sand p-4"><p className="kicker mb-1.5">درجة الترافع</p><p className="text-[13px]">{m.degree}</p></div>
                </div>
                <p className="small mt-4">يعمل على الملفات تحت مسؤولية المكتب وبإشراف المحامي المسؤول.</p>
              </>
            )}
            <Link href="/contact" className="btn-solid mt-8">تواصل بشأن ملف</Link>
          </div>
        </div>
      </section>
    </>
  );
}

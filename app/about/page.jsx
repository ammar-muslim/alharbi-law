import Link from 'next/link';
import { BASE, site } from '../../lib/site';
import { lawyer } from '../../lib/data';

export const metadata = { title: 'المحامي' };

export default function About() {
  return (
    <>
      <section className="border-b border-forest/12">
        <div className="wrap grid gap-10 py-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="grid aspect-[4/5] place-items-center rounded-xs border border-forest/12 bg-white/50">
              <span className="font-display text-5xl text-forest/40">{lawyer.initials}</span>
            </div>
          </div>
          <div className="lg:col-span-8">
            <p className="kicker mb-4">المحامي</p>
            <h1 className="h1 mb-3">{lawyer.name}</h1>
            <p className="mb-6 text-[13.5px] text-copper">{lawyer.role} · {lawyer.line}</p>
            <p className="p max-w-2xl mb-4">{lawyer.bio}</p>
            <p className="p max-w-2xl">{lawyer.bio2}</p>
            <div className="mt-8 grid gap-px bg-forest/12 sm:grid-cols-3">
              <div className="bg-sand p-4">
                <p className="kicker mb-1.5">درجة الترافع</p>
                <p className="text-[13px]">{lawyer.degree}</p>
              </div>
              <div className="bg-sand p-4">
                <p className="kicker mb-1.5">اللغات</p>
                <p className="text-[13px]">{lawyer.langs}</p>
              </div>
              <div className="bg-sand p-4">
                <p className="kicker mb-1.5">الموقع</p>
                <p className="text-[13px]">{site.city}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap grid gap-10 py-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="h2 mb-5">لماذا مكتب فردي</h2>
          <div className="prose max-w-xl">
            <p>في الملف الإنشائي، القيمة ليست في عدد المحامين، بل في من قرأ المستندات كلها. المكتب الفردي يجعل هذه القراءة ممكنة.</p>
            <p>أقبل عددًا محدودًا من الملفات، وأعلن المدة قبل البدء. لو كان ملفك يحتاج فريقًا كبيرًا أو تخصصًا آخر، أقول ذلك في أول مكالمة.</p>
          </div>
        </div>
        <div className="lg:col-span-6">
          <h2 className="h2 mb-5">العضويات والتأهيل</h2>
          <ul className="divide-y divide-forest/12 border-y border-forest/12">
            {lawyer.memberships.concat(lawyer.education).map((m) => (
              <li key={m} className="py-3 text-[13px] text-forest/80">{m}</li>
            ))}
          </ul>
          <p className="small mt-4">بيانات القيد ورقم الترخيص تُضاف في صفحة التواصل عند التسليم.</p>
          <Link href="/contact" className="btn-solid mt-6">تواصل</Link>
        </div>
      </section>
    </>
  );
}

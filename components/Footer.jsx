import Link from 'next/link';
import { site } from '../lib/site';
import { services } from '../lib/data';

export default function Footer() {
  return (
    <footer className="mt-20 bg-forest text-sand">
      <div className="wrap grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-display text-2xl">{site.full}</p>
          <p className="mt-3 max-w-sm text-[13px] leading-[1.95] text-sand/60">{site.intro}</p>
          <p className="mt-6 text-[12.5px] text-sand/50">{site.city}</p>
        </div>
        <div className="md:col-span-3">
          <p className="mb-4 text-[10px] tracking-[0.24em] text-copper">الخدمات</p>
          <ul className="space-y-2 text-[13px] text-sand/70">
            {services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`} className="hover:text-copper">{s.title}</Link></li>)}
          </ul>
        </div>
        <div className="md:col-span-4">
          <p className="mb-4 text-[10px] tracking-[0.24em] text-copper">تواصل</p>
          <ul className="space-y-2 text-[13px] text-sand/70">
            <li dir="ltr" className="text-right">{site.phone}</li>
            <li>{site.email}</li>
            <li>{site.hours}</li>
          </ul>
          <a href={site.whatsapp} className="btn-wa mt-5">تواصل على واتساب</a>
        </div>
      </div>
      <div className="border-t border-sand/10">
        <div className="wrap flex flex-col gap-2 py-4 text-[11px] text-sand/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© ٢٠٢٦ {site.full}</p>
          <p className="flex items-center gap-2">
            <span className="border border-sand/25 px-2 py-0.5 text-sand/60">نموذج تصميمي</span>
            <span>موقع تجريبي لأغراض العرض، ولا يمثل مكتب محاماة قائمًا.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

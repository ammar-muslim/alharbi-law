import Link from 'next/link';
import { site, nav } from '../lib/site';
import { services } from '../lib/services';
import { Wordmark } from './Logo';

export default function Footer() {
  const year = '٢٠٢٦';
  return (
    <footer className="relative z-10 mt-20 bg-ink text-paper">
      <div className="ruler ruler-paper frame" />
      <div className="frame py-14 md:py-20">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <Wordmark tone="paper" />
            <p className="mt-5 max-w-md text-[14px] leading-[1.95] text-paper/60">
              مكتب فردي متخصص في التحكيم ومنازعات الإنشاءات. ملفات محدودة في الوقت نفسه، وقراءة كاملة لكل ملف.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                واتساب
              </a>
              <Link href="/contact" className="btn btn-inverse">اكتب المسألة</Link>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="mono mb-4 text-paper/62">الخدمات</p>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="ulink text-[13.5px] text-paper/70">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mono mb-4 mt-8 text-paper/62">الصفحات</p>
            <ul className="space-y-2.5">
              {nav.slice(1).map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="ulink text-[13.5px] text-paper/70">{n.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/careers" className="ulink text-[13.5px] text-paper/70">العمل معنا</Link>
              </li>
              <li>
                <Link href="/privacy" className="ulink text-[13.5px] text-paper/70">سياسة الخصوصية</Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="mono mb-4 text-paper/62">المكتب</p>
            <ul className="space-y-3 text-[13.5px] leading-[1.85] text-paper/70">
              <li>{site.address}</li>
              <li>{site.addressLine2}</li>
              <li className="mono pt-1 text-paper/60" dir="ltr">{site.coords}</li>
              <li className="pt-2">{site.hours}</li>
              <li className="text-paper/64">{site.hoursNote}</li>
              <li className="pt-2">
                <a href={`mailto:${site.email}`} className="ulink" dir="ltr">{site.email}</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-paper/15">
        <div className="frame flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="mono text-paper/60">© {year} {site.full}</p>
          <p className="mono text-paper/60" dir="ltr">{site.coords}</p>
        </div>
      </div>
    </footer>
  );
}

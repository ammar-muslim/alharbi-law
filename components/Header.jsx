'use client';
import { useState } from 'react';
import Link from 'next/link';
import { site } from '../lib/site';

const nav = [
  { href: '/', label: 'الرئيسية' },
  { href: '/about', label: 'المحامي' },
  { href: '/services', label: 'الخدمات' },
  { href: '/insights', label: 'مقالات' },
  { href: '/faq', label: 'أسئلة' },
  { href: '/contact', label: 'تواصل' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-forest/12 bg-sand/95 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-full border border-copper/60">
            <span className="font-display text-[11px] text-copper">ف.ح</span>
          </span>
          <span className="leading-[1.6]">
            <span className="block font-display text-[15px]">{site.full}</span>
            <span className="block text-[10px] text-sage">{site.line}</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {nav.map((n) => <Link key={n.href} href={n.href} className="navlink">{n.label}</Link>)}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <a href={site.whatsapp} className="btn-wa px-4 py-2 text-[12px]">واتساب</a>
        </div>
        <button onClick={() => setOpen(!open)} aria-label="القائمة" className="grid h-9 w-9 place-items-center border border-forest/20 md:hidden">
          <span className="space-y-1.5"><span className="block h-px w-4 bg-forest" /><span className="block h-px w-4 bg-forest" /><span className="block h-px w-4 bg-forest" /></span>
        </button>
      </div>
      {open && (
        <div className="border-t border-forest/12 md:hidden">
          <div className="wrap flex flex-col py-2">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b border-forest/5 py-3 text-[13.5px]">{n.label}</Link>
            ))}
            <a href={site.whatsapp} className="btn-wa mt-4 mb-4">تواصل على واتساب</a>
          </div>
        </div>
      )}
    </header>
  );
}

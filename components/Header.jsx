'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { nav, site } from '../lib/site';
import { Wordmark } from './Logo';

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const isActive = (href) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <>
      <div className="relative z-30 border-b border-ink/15">
        <div className="frame flex items-center justify-center gap-4 py-2 sm:justify-between">
          <p className="mono hidden text-ink/65 sm:block" dir="ltr">{site.coords}</p>
          <p className="mono hidden text-ink/65 sm:block">RIYADH — AL SAHAFAH</p>
          <p className="mono text-[9.5px] text-ink/65 sm:text-[10.5px]">{site.hours}</p>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b-2 border-ink bg-paper/95 backdrop-blur-sm">
        <div className="frame flex h-[68px] items-center justify-between gap-6 md:h-[76px]">
          <Link href="/" className="group flex items-center no-underline" aria-label={site.full}>
            <Wordmark />
          </Link>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="القائمة الرئيسية">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                aria-current={isActive(n.href) ? 'page' : undefined}
                className={`text-[13.5px] no-underline transition-none hover:text-accent ${
                  isActive(n.href) ? 'text-accent' : 'text-ink/80'
                }`}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <Link href="/contact" className="btn btn-solid px-4 py-2.5 text-[12.5px]">
              اكتب المسألة
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="flex h-10 items-center gap-2 border-2 border-ink px-3 lg:hidden"
          >
            <span className="mono text-[9.5px] text-ink">{open ? 'إغلاق' : 'القائمة'}</span>
            <span className="flex w-4 flex-col gap-[3px]" aria-hidden="true">
              <span className={`h-[2px] w-full bg-ink transition-transform ${open ? 'translate-y-[5px] rotate-45' : ''}`} />
              <span className={`h-[2px] w-full bg-ink ${open ? 'opacity-0' : ''}`} />
              <span className={`h-[2px] w-full bg-ink transition-transform ${open ? '-translate-y-[5px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </header>

      {open && (
        <div
          id="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label="القائمة الرئيسية"
          className="fixed inset-0 z-50 overflow-y-auto bg-ink text-paper lg:hidden"
        >
          <div className="frame flex h-[68px] items-center justify-between gap-4">
            <Wordmark tone="paper" compact />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="btn btn-ghost shrink-0 px-3 py-2 text-[12px]"
              autoFocus
            >
              إغلاق
            </button>
          </div>
          <div className="ruler ruler-paper frame" />
          <nav className="frame py-6" aria-label="روابط الموقع">
            {nav.map((n, i) => (
              <Link
                key={n.href}
                href={n.href}
                aria-current={isActive(n.href) ? 'page' : undefined}
                className={`flex items-baseline justify-between border-b border-paper/15 py-4 no-underline ${
                  isActive(n.href) ? 'text-accent' : 'text-paper'
                }`}
              >
                <span className="font-display text-[26px] font-extrabold">{n.label}</span>
                <span className="mono text-paper/62">{String(i + 1).padStart(2, '0')}</span>
              </Link>
            ))}
          </nav>
          <div className="frame pb-14">
            <a href={`mailto:${site.email}`} className="mono block py-2 text-paper/70 no-underline" dir="ltr">
              {site.email}
            </a>
            <p className="mono mt-3 text-paper/64">{site.hours}</p>
            <Link href="/contact" className="btn btn-inverse mt-6 w-full">اكتب المسألة</Link>
          </div>
        </div>
      )}
    </>
  );
}

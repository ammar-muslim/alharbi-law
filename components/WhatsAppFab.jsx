'use client';
import { usePathname } from 'next/navigation';
import { site } from '../lib/site';

export default function WhatsAppFab() {
  const pathname = usePathname();
  if (pathname && pathname.startsWith('/contact')) return null;

  return (
    <>
      {/* mobile: full-width bottom bar with a safe area */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-ink bg-paper px-4 py-3 md:hidden">
        <a
          href={site.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-3 border-2 border-ink bg-ink px-4 py-2.5 text-paper no-underline"
        >
          <span className="text-[13px] font-semibold">واتساب — رسالة جاهزة</span>
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M20 11.5a8 8 0 0 1-11.9 7L4 20l1.6-3.9A8 8 0 1 1 20 11.5Z" strokeLinecap="square" />
          </svg>
        </a>
      </div>

      {/* desktop: compact square button, no label to cover content */}
      <a
        href={site.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل على واتساب"
        title="واتساب"
        className="fixed bottom-4 start-4 z-40 hidden h-10 w-10 items-center justify-center border-2 border-ink bg-paper text-ink no-underline hover:bg-ink hover:text-paper md:flex"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M20 11.5a8 8 0 0 1-11.9 7L4 20l1.6-3.9A8 8 0 1 1 20 11.5Z" strokeLinecap="square" />
        </svg>
      </a>
    </>
  );
}

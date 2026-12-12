'use client';
import { usePathname } from 'next/navigation';
import { site } from '../lib/site';

export default function WhatsAppFab() {
  const pathname = usePathname();
  if (pathname && pathname.startsWith('/contact')) return null;
  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل على واتساب"
      className="group fixed bottom-0 start-0 z-40 flex items-center gap-3 border-e-2 border-t-2 border-ink bg-paper px-4 py-3 text-ink no-underline hover:bg-ink hover:text-paper md:bottom-6 md:start-6 md:border-2"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M20 11.5a8 8 0 0 1-11.9 7L4 20l1.6-3.9A8 8 0 1 1 20 11.5Z" strokeLinecap="square" />
        <path d="M8.6 8.7c.2-.5.5-.5.8-.5h.6c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.4.7 1.1 1.4 1.9 1.8.2.1.4.1.5-.1l.5-.6c.2-.2.3-.2.6-.1l1.5.7c.3.1.4.2.4.5v.6c0 .4-.3 1-1 1.2-.7.2-1.5.1-2.6-.4-1.7-.8-3.2-2.3-4-4-.4-1-.4-1.9-.1-2.5Z" fill="currentColor" stroke="none" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-[12.5px] font-semibold">واتساب</span>
        <span className="mono mt-1 text-[8.5px] opacity-60" dir="ltr">DIRECT</span>
      </span>
    </a>
  );
}

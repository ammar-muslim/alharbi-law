import { site } from '../lib/site';

export default function WhatsAppFab() {
  return (
    <a href={site.whatsapp} aria-label="واتساب" className="fixed bottom-5 end-5 z-40 flex items-center gap-2 rounded-full bg-copper px-4 py-3 text-[12.5px] text-white shadow-lg shadow-forest/20 transition hover:bg-copper2">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.1c-.2.6-1.2 1.1-1.7 1.2-.4 0-1 .1-3-.9-2.4-1.2-3.9-3.7-4-3.9-.2-.2-1-1.3-1-2.5 0-1.2.6-1.7.9-2 .2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.4l.8 1.9c.1.2 0 .4-.1.5l-.4.5c-.1.2-.3.3-.1.6.2.3.7 1.1 1.4 1.7.9.8 1.5 1 1.8 1.1.2.1.4 0 .5-.1l.7-.8c.2-.2.4-.2.6-.1l1.8.9c.2.1.4.2.4.3.1.2.1.8-.1 1.4Z" />
      </svg>
      واتساب
    </a>
  );
}

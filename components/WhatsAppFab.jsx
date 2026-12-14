'use client';
import { usePathname } from 'next/navigation';
import { useId, useState } from 'react';
import { site, WA_MESSAGE } from '../lib/site';

function ChatPreview({ id, onClose }) {
  return (
    <div id={id} role="dialog" aria-label="معاينة رسالة واتساب" className="w-[min(340px,calc(100vw-32px))] overflow-hidden rounded-2xl border border-ink/15 bg-[#efe9df] text-[#202b28] shadow-2xl">
      <div className="flex items-center gap-3 bg-[#075e54] px-4 py-3 text-white">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15 text-sm font-bold">ف</span>
        <span className="min-w-0 flex-1">
          <b className="block text-sm">مكتب الفواز</b>
          <small className="block text-[10px] text-white/75">معاينة توضيحية للمحادثة</small>
        </span>
        <button type="button" onClick={onClose} aria-label="إغلاق المعاينة" className="grid h-8 w-8 place-items-center rounded-full text-white/80 hover:bg-white/15">×</button>
      </div>
      <div className="space-y-3 p-3">
        <p className="mx-auto w-fit rounded-full bg-white/75 px-3 py-1 text-[10px] text-[#59645f]">رسالة مقترحة لبدء التواصل</p>
        <div className="ms-auto max-w-[88%] rounded-xl rounded-se-sm bg-[#d9fdd3] px-3 py-2 text-[12px] leading-[1.8] shadow-sm">
          {WA_MESSAGE}
          <span className="mt-1 block text-end text-[9px] text-[#68806f]">معاينة فقط · لم تُرسل بعد</span>
        </div>
        <p className="text-center text-[10px] leading-[1.7] text-[#68716d]">ستنتقل إلى واتساب عند الضغط على الزر التالي، ويمكنك تعديل الرسالة قبل إرسالها.</p>
        <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center justify-center rounded-full bg-[#075e54] px-4 text-[13px] font-bold text-white no-underline transition hover:bg-[#064b44]">
          فتح واتساب ومتابعة الرسالة
        </a>
      </div>
    </div>
  );
}

export default function WhatsAppFab() {
  const pathname = usePathname();
  const desktopId = useId();
  const mobileId = useId();
  const [open, setOpen] = useState(false);
  if (pathname && (pathname.endsWith('/contact') || pathname.endsWith('/contact/'))) return null;

  const closeOnBlur = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
  };

  return (
    <>
      <div className="fixed bottom-5 start-5 z-50 hidden md:block" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)} onFocus={() => setOpen(true)} onBlur={closeOnBlur}>
        <div className={'absolute bottom-full start-0 mb-3 origin-bottom-start transition duration-200 ' + (open ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-2 opacity-0')}>
          <ChatPreview id={desktopId} onClose={() => setOpen(false)} />
        </div>
        <button type="button" aria-haspopup="dialog" aria-expanded={open} aria-controls={desktopId} onClick={() => setOpen(true)} className="flex h-12 w-12 items-center justify-center rounded-full border border-white/70 bg-[#075e54] text-white shadow-xl transition hover:-translate-y-1 hover:bg-[#064b44]" aria-label="معاينة واتساب">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-12 7L4 20l1.5-4A8 8 0 1 1 20 11.5Z"/><path d="M8.5 9.2c.2 2.8 2.1 4.8 4.9 5.3"/></svg>
        </button>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-ink/15 bg-paper/95 p-3 pb-[max(12px,env(safe-area-inset-bottom))] backdrop-blur md:hidden" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)} onFocus={() => setOpen(true)} onBlur={closeOnBlur}>
        <div className={'absolute bottom-full start-4 mb-2 transition duration-200 ' + (open ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-2 opacity-0')}>
          <ChatPreview id={mobileId} onClose={() => setOpen(false)} />
        </div>
        <button type="button" aria-haspopup="dialog" aria-expanded={open} aria-controls={mobileId} onClick={() => setOpen(true)} className="flex min-h-11 w-full items-center justify-between rounded-lg bg-[#075e54] px-4 text-white shadow-lg">
          <span className="text-[13px] font-bold">معاينة واتساب وبدء التواصل</span>
          <span aria-hidden="true">↗</span>
        </button>
      </div>
    </>
  );
}

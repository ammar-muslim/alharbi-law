'use client';
import { useState } from 'react';

export default function FaqAccordion({ items, level = 3 }) {
  const [open, setOpen] = useState(items[0]?.id ?? null);
  const Heading = `h${level}`;

  return (
    <div className="border-t-2 border-ink">
      {items.map((f, i) => {
        const isOpen = open === f.id;
        return (
          <div key={f.id} className="border-b border-ink/20">
            <Heading>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : f.id)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${f.id}`}
                className={`flex w-full items-start gap-4 py-5 text-start transition-none hover:bg-ink/5 md:px-3 ${
                  isOpen ? 'bg-ink/[0.03]' : ''
                }`}
              >
                <span className="mono mt-1 shrink-0 text-accent">{String(i + 1).padStart(2, '0')}</span>
                <span className="flex-1 font-display text-[16px] font-bold leading-[1.65] md:text-[17.5px]">{f.q}</span>
                <span
                  aria-hidden
                  className={`mono mt-1 shrink-0 text-[16px] leading-none ${isOpen ? 'text-accent' : 'text-ink/58'}`}
                >
                  {isOpen ? '−' : '+'}
                </span>
              </button>
            </Heading>
            <div
              id={`faq-panel-${f.id}`}
              className="grid transition-[grid-template-rows,opacity] duration-300 ease-out"
              style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
            >
              <div className="overflow-hidden">
                <p className="max-w-3xl pb-6 ps-9 text-[14px] leading-[2] text-ink/75 md:ps-10">{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

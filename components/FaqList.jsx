'use client';
import { useState } from 'react';

export default function FaqList({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="divide-y divide-forest/12 border-y border-forest/12">
      {items.map((f, i) => (
        <div key={f.q}>
          <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-start justify-between gap-6 py-5 text-start">
            <span className="font-display text-[15.5px] leading-[1.7]">{f.q}</span>
            <span className={`mt-1 text-copper transition ${open === i ? 'rotate-45' : ''}`} aria-hidden>+</span>
          </button>
          {open === i && <p className="pb-6 pe-8 text-[13.5px] leading-[2] text-forest/75">{f.a}</p>}
        </div>
      ))}
    </div>
  );
}

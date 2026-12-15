'use client';
import Link from 'next/link';
import { orderedServices } from '../lib/services';
import { roleById } from '../lib/roles';
import { lat } from '../lib/site';
import { useRole } from './RoleProvider';

export default function RoleServices({ showCode = true }) {
  const { role } = useRole();
  const r = roleById(role);
  const list = orderedServices(r.order);

  return (
    <div key={r.id} className="fawaz-service-flow">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t-2 border-ink pt-3 pb-1">
        <p className="mono text-ink/75" dir="ltr">ORDERED FOR / {r.code}</p>
        <p className="tag-ar">{r.label}</p>
      </div>
      <div>
        {list.map((s) => (
          <Link
            key={s.slug}
            href={`/services/${s.slug}`}
            className="fawaz-service-row group grid grid-cols-12 items-start gap-x-4 border-b border-ink/20 py-7 no-underline transition-none hover:bg-ink hover:text-paper md:px-4"
          >
            <span className="mono col-span-2 pt-2 text-accent group-hover:text-paper md:col-span-1">{lat(s.num)}</span>
            <span className="col-span-10 md:col-span-6">
              <span className="d3 block">{s.title}</span>
              <span className="mt-3 block max-w-xl text-[13.5px] leading-[1.95] text-ink/65 group-hover:text-paper/70">
                {s.excerpt}
              </span>
            </span>
            {showCode ? (
              <span className="mono col-span-8 mt-4 text-ink/62 group-hover:text-paper/64 md:col-span-3 md:mt-2" dir="ltr">
                {s.code}
              </span>
            ) : null}
            <span className="col-span-4 mt-4 flex justify-end md:col-span-2 md:mt-2">
              <span className="mono text-accent group-hover:text-paper">اقرأ ←</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

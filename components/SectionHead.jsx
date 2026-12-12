import Link from 'next/link';
import { lat } from '../lib/site';

export default function SectionHead({ num, label, title, note, href, hrefLabel, dark = false, compact = false }) {
  const tone = dark ? 'text-paper' : 'text-ink';
  return (
    <div className={tone}>
      <div className={dark ? 'border-t-[3px] border-paper' : 'border-t-[3px] border-ink'} />
      {compact ? (
        <div className="pt-4 md:pt-5">
          <p className={`mono ${dark ? 'text-paper/64' : 'text-accent'}`}>{label}</p>
          <span className="giant mt-4">{lat(num)}</span>
        </div>
      ) : (
        <div className="flex items-start justify-between gap-6 pt-4 md:pt-5">
          <span className="giant">{lat(num)}</span>
          <p className={`mono pt-2 ${dark ? 'text-paper/64' : 'text-accent'}`}>{label}</p>
        </div>
      )}
      <h2 className={`d2 mt-6 max-w-3xl ${dark ? 'text-paper' : ''}`}>{title}</h2>
      {note ? (
        <p className={`mt-4 max-w-2xl text-[14.5px] leading-[1.95] ${dark ? 'text-paper/65' : 'text-ink/70'}`}>{note}</p>
      ) : null}
      {href ? (
        <Link href={href} className={`mono mt-5 inline-block ${dark ? 'text-paper/60' : 'text-ink/65'} ulink`}>
          {hrefLabel} ←
        </Link>
      ) : null}
    </div>
  );
}

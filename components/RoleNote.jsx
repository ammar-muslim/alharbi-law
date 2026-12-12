'use client';
import Link from 'next/link';
import { roleById } from '../lib/roles';
import { useRole } from './RoleProvider';

export default function RoleNote() {
  const { role } = useRole();
  const r = roleById(role);
  return (
    <div className="mt-12 border-2 border-ink p-6 md:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <p className="mono text-accent" dir="ltr">READING AS / {r.code}</p>
        <Link href="/" className="mono ulink text-ink/50">تغيير الحالة ←</Link>
      </div>
      <h2 className="d3 mt-4">{r.headline}</h2>
      <p className="mt-3 max-w-2xl text-[14px] leading-[1.95] text-ink/75">{r.body}</p>
      <div className="mt-5 border-t border-ink/20 pt-4">
        <p className="mono text-ink/40">نبدأ من</p>
        <p className="mt-2 text-[13.5px] leading-[1.9] text-ink/85">{r.start}</p>
      </div>
    </div>
  );
}

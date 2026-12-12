import Link from 'next/link';
import { team } from '../../lib/data';

export const metadata = { title: 'الفريق' };

export default function Team() {
  return (
    <>
      <section className="border-b border-forest/12">
        <div className="wrap py-14">
          <p className="kicker mb-4">الفريق</p>
          <h1 className="h1 max-w-2xl mb-5">مكتب صغير، ودائرة متعاونين محددة.</h1>
          <p className="p max-w-xl">لا أوظّف فريقًا كبيرًا لأبدو أكبر. أعمل مع من أحتاجهم في الملف، وأقول لك من يعمل عليه.</p>
        </div>
      </section>
      <div className="wrap py-14">
        <div className="divide-y divide-forest/12 border-y border-forest/12">
          {team.map((m) => (
            <Link key={m.slug} href={`/team/${m.slug}`} className="group flex items-center gap-5 py-6">
              <span className="grid h-14 w-14 place-items-center rounded-full border border-forest/15 bg-white/50 font-display text-sm text-forest/40">{m.initials}</span>
              <div className="flex-1">
                <h2 className="font-display text-[17px] group-hover:text-copper">{m.name}</h2>
                <p className="text-[12.5px] text-sage">{m.role} · {m.focus}</p>
                <p className="mt-1 text-[12.5px] text-forest/60">{m.note}</p>
              </div>
              <span className="text-copper opacity-0 transition group-hover:opacity-100" aria-hidden>←</span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

'use client';
import { faqById, faqs } from '../lib/faq';
import { roleById } from '../lib/roles';
import { useRole } from './RoleProvider';

export default function RoleFaq({ limit = 4 }) {
  const { role } = useRole();
  const r = roleById(role);
  const picked = r.faq.map((id) => faqById(id)).filter(Boolean).slice(0, limit);
  const items = picked.length ? picked : faqs.slice(0, limit);

  return (
    <div key={r.id} className="panel-swap">
      <p className="mono mb-4 text-ink/75">أسئلة يطرحها {r.label}</p>
      <div className="border-t-2 border-ink">
        {items.map((f, i) => (
          <div key={f.id} className="border-b border-ink/20 py-5">
            <div className="flex items-baseline gap-3">
              <span className="mono text-accent">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="text-[15.5px] font-semibold leading-[1.7]">{f.q}</h3>
            </div>
            <p className="mt-2 ps-7 text-[13.5px] leading-[1.95] text-ink/70">{f.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

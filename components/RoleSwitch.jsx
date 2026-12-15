'use client';
import { roles } from '../lib/roles';
import { useRole } from './RoleProvider';

export default function RoleSwitch() {
  const { role, setRole } = useRole();
  const active = roles.find((r) => r.id === role) || roles[0];

  return (
    <div className="fawaz-role-lab">
      <div className="fawaz-role-options grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-0">
        {roles.map((r, i) => {
          const isOn = r.id === active.id;
          return (
            <button
              key={r.id}
              type="button"
              onClick={() => setRole(r.id)}
              aria-pressed={isOn}
              className={`group flex flex-col items-start justify-between gap-6 border-2 border-ink p-5 text-start sm:min-h-[150px] sm:p-6 ${
                i > 0 ? 'sm:-ms-[2px]' : ''
              } ${isOn ? 'bg-ink text-paper' : 'bg-transparent text-ink hover:bg-ink/5'}`}
            >
              <span className={`mono ${isOn ? 'text-paper/62' : 'text-ink/75'}`} dir="ltr">{r.code}</span>
              <span>
                <span className="font-display block text-[26px] font-extrabold leading-none" style={r.id === 'contractor' ? { color: '#8C6744' } : undefined}>{r.label}</span>
                <span className={`mt-2 block text-[12.5px] leading-[1.7] ${isOn ? 'text-paper/65' : 'text-ink/65'}`}>
                  {r.full}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        key={active.id}
        className="fawaz-role-panel panel-swap relative -mt-[2px] border-2 border-ink p-6 md:p-10"
        aria-live="polite"
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="mono text-accent" dir="ltr">{active.code}</p>
            <h3 className="d2 mt-4 max-w-2xl">{active.headline}</h3>
            <p className="lead mt-4 max-w-2xl">{active.body}</p>
            <div className="mt-8 border-s-2 border-accent ps-4">
              <p className="mono text-ink/75">نبدأ من</p>
              <p className="mt-2 max-w-xl text-[15px] leading-[1.95] text-ink/85">{active.start}</p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="border-t-2 border-ink">
              {active.points.map((p, i) => (
                <div key={p.t} className="border-b border-ink/20 py-4">
                  <div className="flex items-baseline gap-3">
                    <span className="mono text-accent">{String(i + 1).padStart(2, '0')}</span>
                    <h4 className="text-[15px] font-semibold leading-tight">{p.t}</h4>
                  </div>
                  <p className="mt-2 ps-7 text-[13px] leading-[1.9] text-ink/70">{p.d}</p>
                </div>
              ))}
            </div>
            <p className="mono mt-4 text-ink/58">↑ الخدمات أدناه أعيد ترتيبها بحسب اختيارك</p>
          </div>
        </div>
      </div>
    </div>
  );
}

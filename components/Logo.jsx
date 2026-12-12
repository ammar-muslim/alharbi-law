export function Mark({ className = 'h-10 w-10', tone = 'ink' }) {
  const bg = tone === 'paper' ? '#FAFAF7' : '#111110';
  const slot = tone === 'paper' ? '#111110' : '#FAFAF7';
  return (
    <svg viewBox="0 0 40 40" className={className} role="img" aria-label="شعار مكتب الحربي للمحاماة">
      <rect x="1" y="1" width="38" height="38" fill={bg} />
      <rect x="1" y="24" width="38" height="4.5" fill={slot} />
      <rect x="25" y="28.5" width="14" height="10.5" fill="#1F5F5B" />
    </svg>
  );
}

export function Wordmark({ tone = 'ink', compact = false }) {
  const main = tone === 'paper' ? 'text-paper' : 'text-ink';
  const sub = tone === 'paper' ? 'text-paper/64' : 'text-ink/60';
  return (
    <span className={`flex items-center gap-3 ${main}`}>
      <Mark className={compact ? 'h-9 w-9' : 'h-10 w-10 md:h-11 md:w-11'} tone={tone} />
      <span className="flex flex-col leading-none">
        <span className={`font-display font-extrabold ${compact ? 'text-[19px]' : 'text-[21px] md:text-[24px]'}`}>
          الحربي
        </span>
        <span className={`mono mt-1 ${sub}`} dir="ltr">LAW OFFICE</span>
      </span>
    </span>
  );
}

export function Mark({ className = 'h-9 w-9', tone = 'ink' }) {
  const stroke = tone === 'paper' ? '#FAFAF7' : '#111110';
  return (
    <svg viewBox="0 0 40 40" className={className} role="img" aria-label="شعار مكتب فيصل الحربي">
      <rect x="1.5" y="1.5" width="37" height="37" fill="none" stroke={stroke} strokeWidth="3" />
      <line x1="15" y1="1.5" x2="15" y2="38.5" stroke={stroke} strokeWidth="3" />
      <line x1="1.5" y1="25" x2="38.5" y2="25" stroke={stroke} strokeWidth="3" />
      <rect x="15" y="25" width="23.5" height="13.5" fill="#1F5F5B" />
    </svg>
  );
}

export function Wordmark({ tone = 'ink', compact = false }) {
  const main = tone === 'paper' ? 'text-paper' : 'text-ink';
  const sub = tone === 'paper' ? 'text-paper/50' : 'text-ink/45';
  return (
    <span className={`flex items-center gap-3 ${main}`}>
      <Mark className={compact ? 'h-8 w-8' : 'h-9 w-9 md:h-10 md:w-10'} tone={tone} />
      <span className="flex flex-col leading-none">
        <span className={`font-display font-extrabold ${compact ? 'text-[19px]' : 'text-[20px] md:text-[23px]'}`}>
          الحربي
        </span>
        <span className={`mono mt-1 ${sub}`} dir="ltr">LAW OFFICE</span>
      </span>
    </span>
  );
}

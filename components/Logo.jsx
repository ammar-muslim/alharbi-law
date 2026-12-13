export function Mark({ className = 'h-10 w-10', tone = 'ink' }) {
  const bg = tone === 'paper' ? '#FBFAF6' : '#16263B';
  const fg = tone === 'paper' ? '#16263B' : '#A9884B';
  return (
    <svg viewBox="0 0 40 40" className={className} role="img" aria-label="شعار مكتب الفواز للمحاماة">
      <rect x="0" y="0" width="40" height="40" rx="10" fill={bg} />
      <text
        x="20"
        y="28"
        textAnchor="middle"
        fontFamily="Amiri, 'Times New Roman', serif"
        fontSize="24"
        fontWeight="700"
        fill={fg}
      >
        ف
      </text>
    </svg>
  );
}

export function Wordmark({ tone = 'ink', compact = false }) {
  const main = tone === 'paper' ? 'text-paper' : 'text-ink';
  const sub = tone === 'paper' ? 'text-paper/60' : 'text-ink/60';
  const rule = tone === 'paper' ? 'bg-accent' : 'bg-accent';
  return (
    <span className={`flex flex-col items-start leading-none ${main}`}>
      <span className={`font-display font-bold ${compact ? 'text-[22px]' : 'text-[25px] md:text-[28px]'}`}>
        الفواز
      </span>
      <span className="mt-1.5 flex items-center gap-2">
        <span className={`h-px ${compact ? 'w-5' : 'w-7'} ${rule}`} aria-hidden="true" />
        <span className={`mono text-[9.5px] ${sub}`} dir="ltr">LAW OFFICE</span>
      </span>
    </span>
  );
}

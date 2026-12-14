export function Mark({ className = 'h-10 w-10', tone = 'ink' }) {
  const bg = tone === 'paper' ? '#F6F4EE' : '#263A38';
  const fg = tone === 'paper' ? '#263A38' : '#E4B18E';
  return (
    <svg viewBox="0 0 40 40" className={className} role="img" aria-label="شعار مكتب الفواز للمحاماة">
      <rect x="1" y="1" width="38" height="38" rx="11" fill={bg} /><path d="M8 31V13Q8 7 14 7H26Q32 7 32 13V31" fill="none" stroke={fg} strokeWidth="1.1" opacity=".7" />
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
    <span className={`fawaz-wordmark ${main}`}>
      <Mark className="fawaz-mark" tone={tone} />
      <span className="wordmark-copy">
      <span className={`font-display font-bold ${compact ? 'text-[22px]' : 'text-[25px] md:text-[28px]'}`}>
        الفواز
      </span>
      <span className="mt-1.5 flex items-center gap-2">
        <span className={`h-px ${compact ? 'w-5' : 'w-7'} ${rule}`} aria-hidden="true" />
        <span className={`mono text-[9.5px] ${sub}`} dir="ltr">LAW OFFICE</span>
      </span>
      </span>
    </span>
  );
}

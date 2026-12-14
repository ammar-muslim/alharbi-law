export function Mark({ className = 'h-10 w-10', tone = 'ink' }) {
  const dark = tone === 'paper';
  const bg = dark ? '#F7F4ED' : '#203544';
  const fg = dark ? '#203544' : '#E8C99D';
  return (
    <svg viewBox="0 0 52 52" className={className} role="img" aria-label="شعار مكتب الفواز للمحاماة">
      <rect x="1" y="1" width="50" height="50" rx="15" fill={bg} />
      <path d="M11 39V17.5C11 13.9 13.9 11 17.5 11H34.5C38.1 11 41 13.9 41 17.5V39" fill="none" stroke={fg} strokeWidth="1.35" opacity=".65"/>
      <path d="M17 34.5H35M26 11V39M17 17.5H35" fill="none" stroke={fg} strokeWidth="1" opacity=".34"/>
      <text x="26" y="34" textAnchor="middle" fontFamily="El Messiri, serif" fontSize="25" fontWeight="700" fill={fg}>ف</text>
      <circle cx="26" cy="7" r="2" fill="#B58A54"/>
    </svg>
  );
}

export function Wordmark({ tone = 'ink', compact = false }) {
  const main = tone === 'paper' ? 'text-paper' : 'text-ink';
  const sub = tone === 'paper' ? 'text-paper/65' : 'text-ink/60';
  return (
    <span className="fawaz-wordmark">
      <Mark className="fawaz-mark" tone={tone} />
      <span className="wordmark-copy">
        <span className={`font-display font-bold ${compact ? 'text-[22px]' : 'text-[25px] md:text-[28px]'} ${main}`}>الفواز</span>
        <span className="mt-1 flex items-center gap-2">
          <span className={`h-px ${compact ? 'w-5' : 'w-7'} bg-accent`} aria-hidden="true" />
          <small className={sub} dir="ltr">LAW OFFICE · RIYADH</small>
        </span>
      </span>
    </span>
  );
}

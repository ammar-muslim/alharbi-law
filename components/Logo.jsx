export function Mark({ className = 'h-10 w-10', tone = 'ink' }) {
  const dark = tone === 'paper';
  const bg = dark ? '#F6F3EB' : '#173B3B';
  const fg = dark ? '#173B3B' : '#E8C99D';
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="شعار مكتب الفواز للمحاماة">
      <rect x="1" y="1" width="62" height="62" rx="18" fill={bg}/>
      <path d="M12 52V23.5C12 16.6 17.6 11 24.5 11h15C46.4 11 52 16.6 52 23.5V52" fill="none" stroke={fg} strokeWidth="1.3" opacity=".72"/>
      <path d="M18 45h28M18 19h28M32 11v41" fill="none" stroke={fg} strokeWidth="1" opacity=".25"/>
      <path d="M22 39.5c0-8.4 4.1-15.1 10-15.1s10 6.7 10 15.1" fill="none" stroke={fg} strokeWidth="1.15" opacity=".55"/>
      <text x="32" y="43" textAnchor="middle" fontFamily="El Messiri,serif" fontSize="31" fontWeight="700" fill={fg}>ف</text>
      <circle cx="32" cy="6.5" r="2.3" fill="#B58A54"/>
    </svg>
  );
}
export function Wordmark({ tone = 'ink', compact = false }) {
  const main = tone === 'paper' ? 'text-paper' : 'text-ink';
  const sub = tone === 'paper' ? 'text-paper/65' : 'text-ink/60';
  return (
    <span className="fawaz-wordmark">
      <Mark className="fawaz-mark" tone={tone}/>
      <span className="wordmark-copy">
        <span className={`font-display font-bold ${compact ? 'text-[22px]' : 'text-[25px] md:text-[28px]'} ${main}`}>الفواز</span>
        <span className="mt-1 flex items-center gap-2">
          <span className={`h-px ${compact ? 'w-5' : 'w-7'} bg-accent`} aria-hidden="true"/>
          <small className={sub} dir="ltr">LAW OFFICE · RIYADH</small>
        </span>
      </span>
    </span>
  );
}

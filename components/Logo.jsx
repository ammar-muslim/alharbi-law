export function Mark({ className = 'h-10 w-10', tone = 'ink' }) {
  const paper = tone === 'paper';
  const stroke = paper ? '#F5F1E8' : '#17332F';
  const accent = paper ? '#E5C49A' : '#B98758';
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="الشعار الهندسي لمكتب الفواز">
      <path d="M11 54V30.5C11 18.1 20.8 8 33 8h.5C45.4 8 54 17.2 54 29v25" fill="none" stroke={stroke} strokeWidth="2.1" strokeLinecap="square"/>
      <path d="M19 54V33.5c0-7.2 5.8-13 13-13h5.5c6.5 0 11.5 4.8 11.5 11.2 0 6.6-5 11.3-12.1 11.3H20" fill="none" stroke={accent} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M19 54h31M32 44v10" fill="none" stroke={stroke} strokeWidth="1.5" opacity=".72"/>
      <circle cx="43.5" cy="11.5" r="3.2" fill={accent}/>
      <path d="M8 58h48" stroke={stroke} strokeWidth="1" opacity=".25"/>
    </svg>
  );
}

export function Wordmark({ tone = 'ink', compact = false }) {
  const main = tone === 'paper' ? 'text-paper' : 'text-ink';
  const sub = tone === 'paper' ? 'text-paper/65' : 'text-ink/75';
  return (
    <span className="fawaz-wordmark">
      <Mark className="fawaz-mark" tone={tone} />
      <span className="wordmark-copy">
        <span className={'font-display font-bold ' + (compact ? 'text-[22px]' : 'text-[25px] md:text-[28px]') + ' ' + main}>الفواز</span>
        <span className="mt-1 flex items-center gap-2">
          <span className={'h-px ' + (compact ? 'w-5' : 'w-7') + ' bg-accent'} aria-hidden="true"/>
          <small className={sub} dir="ltr">CONSTRUCTION LAW · RIYADH</small>
        </span>
      </span>
    </span>
  );
}

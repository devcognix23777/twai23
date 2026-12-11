export function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden focusable="false" className="shrink-0 text-fg">
      <path d="M16 2.5l11.7 6.75v13.5L16 29.5 4.3 22.75V9.25z" fill="currentColor" />
      <path
        d="M8.5 18.5l3.2-4.2 3.1 3.2 3.6-6.4 2.4 3.4 2.7-2"
        fill="none"
        stroke="rgb(var(--bg))"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="23.5" cy="11.5" r="1.9" fill="rgb(var(--brand-violet))" />
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className="flex items-baseline gap-1 text-[15px] font-semibold tracking-[-0.03em] text-fg">
      TradingWave{" "}
      <span className="serif-em text-[17px] font-normal text-brand-violet-text">AI</span>
    </span>
  );
}

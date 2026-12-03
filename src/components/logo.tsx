type LogoProps = {
  compact?: boolean;
  light?: boolean;
  className?: string;
};

export default function Logo({ compact = false, light = false, className = "" }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 64 64"
        className="h-11 w-11 shrink-0 drop-shadow-sm sm:h-12 sm:w-12"
        role="img"
        aria-label="WUSA shield logo"
      >
        <defs>
          <linearGradient id="wusa-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F5C542" />
            <stop offset="1" stopColor="#D9A928" />
          </linearGradient>
        </defs>
        <path
          d="M32 3.8 57 17.2v20.2c0 12.9-9.1 21-25 25.1-15.9-4.1-25-12.2-25-25.1V17.2L32 3.8Z"
          fill={light ? "rgba(3,59,39,0.42)" : "#064E32"}
          stroke="url(#wusa-gold)"
          strokeWidth="2.4"
        />
        <path
          d="M32 10.5 51 20.7v16.6c0 10.2-7.2 16.7-19 20.2-11.8-3.5-19-10-19-20.2V20.7L32 10.5Z"
          fill="none"
          stroke={light ? "rgba(245,197,66,0.42)" : "rgba(245,197,66,0.5)"}
          strokeWidth="1"
        />
        <path
          d="M17.5 41.7c5.7-7.1 10.6-10.8 14.5-11.7 3.9.9 8.8 4.6 14.5 11.7"
          fill="none"
          stroke="#F5C542"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="32" cy="23.2" r="5.3" fill="url(#wusa-gold)" />
        <path
          d="M25 49.4h14"
          stroke="url(#wusa-gold)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={`font-display text-[1.05rem] font-black tracking-[0.13em] ${
            light ? "text-white" : "text-forest-deep"
          }`}
        >
          WUSA
        </span>
        {!compact ? (
          <span
            className={`mt-1.5 max-w-[10.5rem] text-[0.48rem] font-bold uppercase leading-[1.45] tracking-[0.16em] ${
              light ? "text-ivory/65" : "text-forest/60"
            }`}
          >
            Western Kenya University
            <br />
            Students Association
          </span>
        ) : null}
      </span>
    </span>
  );
}

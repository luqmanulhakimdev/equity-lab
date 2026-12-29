interface EquityLabLogoProps {
  id?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark';
  showTagline?: boolean;
  tagline?: string;
}

export function EquityLabLogo({
  id = 'equity-lab-brand-logo',
  size = 'md',
  variant = 'light',
  showTagline = false,
  tagline,
}: EquityLabLogoProps) {
  const iconDim = size === 'lg' ? 52 : size === 'sm' ? 30 : 38;
  const wordSize = size === 'lg' ? 30 : size === 'sm' ? 17 : 20;
  const isDark = variant === 'dark';

  return (
    <div id={id} className={`eq-logo eq-logo--${size} eq-logo--${variant}`}>
      <svg
        width={iconDim}
        height={iconDim}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="eq-logo__mark"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`eq-bg-${id}`} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4F46E5" />
            <stop offset="55%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
          <linearGradient id={`eq-arrow-${id}`} x1="16" y1="48" x2="50" y2="20" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A5F3FC" />
            <stop offset="100%" stopColor="#6EE7B7" />
          </linearGradient>
        </defs>

        {/* Rounded app emblem */}
        <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#eq-bg-${id})`} />
        <rect
          x="2.75"
          y="2.75"
          width="58.5"
          height="58.5"
          rx="15.25"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.5"
        />

        {/* Lab flask outline */}
        <path
          d="M25 14H39M27.5 14V24.5L16.8 43.2C15.5 45.5 17.1 48.5 19.8 48.5H44.2C46.9 48.5 48.5 45.5 47.2 43.2L36.5 24.5V14"
          stroke="#FFFFFF"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Mini rising chart bars inside flask */}
        <rect x="23" y="39" width="4.2" height="5.5" rx="1.4" fill="rgba(255,255,255,0.75)" />
        <rect x="29.8" y="35" width="4.2" height="9.5" rx="1.4" fill="rgba(255,255,255,0.9)" />
        <rect x="36.6" y="30.5" width="4.2" height="14" rx="1.4" fill="#6EE7B7" />

        {/* Rising bullish trend arrow */}
        <path
          d="M19 44.5C27 42.5 34.5 36.5 45.5 23.5"
          stroke={`url(#eq-arrow-${id})`}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M39.5 23H46V29.5"
          stroke="#6EE7B7"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="eq-logo__text">
        <span
          className="eq-logo__wordmark"
          style={{
            fontSize: `${wordSize}px`,
            color: isDark ? '#FFFFFF' : '#0F172A',
          }}
        >
          equity<span className="eq-logo__accent">-lab</span>
        </span>
        {showTagline && tagline && (
          <span
            className="eq-logo__tagline"
            style={{ color: isDark ? '#CBD5E1' : '#64748B' }}
          >
            {tagline}
          </span>
        )}
      </div>
    </div>
  );
}

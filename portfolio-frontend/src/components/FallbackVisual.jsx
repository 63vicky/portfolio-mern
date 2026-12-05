const FallbackVisual = ({ title = 'Project', stack, className = '' }) => {
  const label = (title || 'Project').slice(0, 28);

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-surface-subtle flex items-center justify-center select-none ${className}`}
    >
      <svg
        viewBox="0 0 640 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="arch-fallback-grid"
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.08"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="640" height="360" fill="url(#arch-fallback-grid)" className="text-ink-primary" />
        <circle
          cx="510"
          cy="86"
          r="110"
          stroke="currentColor"
          strokeOpacity="0.14"
          strokeWidth="1"
          className="text-accent"
        />
        <circle
          cx="510"
          cy="86"
          r="64"
          stroke="currentColor"
          strokeOpacity="0.22"
          strokeDasharray="4 4"
          strokeWidth="1"
          className="text-accent"
        />
        <rect
          x="56"
          y="56"
          width="140"
          height="140"
          rx="4"
          stroke="currentColor"
          strokeOpacity="0.12"
          strokeWidth="1"
          className="text-ink-primary"
        />
        <line
          x1="0"
          y1="270"
          x2="640"
          y2="270"
          stroke="currentColor"
          strokeOpacity="0.1"
          strokeWidth="1"
          className="text-ink-primary"
        />
      </svg>

      <div className="relative z-10 px-6 text-center max-w-xs">
        {stack && (
          <span className="inline-block font-mono text-[11px] uppercase tracking-[0.18em] text-accent mb-2">
            {stack}
          </span>
        )}
        <p className="font-display text-lg font-semibold text-ink-primary tracking-tight truncate">
          {label}
        </p>
      </div>
    </div>
  );
};

export default FallbackVisual;

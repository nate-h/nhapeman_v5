interface SpaceshipProps {
  index: number;
  reducedMotion?: boolean;
}

export default function Spaceship({ index, reducedMotion = false }: SpaceshipProps) {
  const hullGrad = `spaceshipGradient${index + 1}`;
  const outerFlameGrad = `flameOuter${index + 1}`;
  const innerFlameGrad = `flameInner${index + 1}`;
  const glowFilter = `flameGlow${index + 1}`;

  return (
    <div className="relative opacity-50">
      <svg
        width="64"
        height="40"
        viewBox="-12 0 64 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[0_0_4px_rgba(34,211,238,0.25)] overflow-visible"
      >
        <defs>
          <linearGradient id={hullGrad} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#064e3b" />
            <stop offset="100%" stopColor="#0f766e" />
          </linearGradient>

          <linearGradient id={outerFlameGrad} x1="100%" y1="50%" x2="0%" y2="50%">
            <stop offset="0%" stopColor="#fb923c" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#ea580c" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#dc2626" stopOpacity="0" />
          </linearGradient>

          <linearGradient id={innerFlameGrad} x1="100%" y1="50%" x2="0%" y2="50%">
            <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.7" />
            <stop offset="55%" stopColor="#fbbf24" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#fb923c" stopOpacity="0" />
          </linearGradient>

          <filter id={glowFilter} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Subtle jet propulsion plume behind thruster (x <= 10) */}
        <g filter={`url(#${glowFilter})`}>
          <path d="M10 17.2 L-6 20 L10 22.8 Z" fill={`url(#${outerFlameGrad})`}>
            {!reducedMotion && (
              <animate
                attributeName="d"
                values="M10 17.2 L-6 20 L10 22.8 Z;M10 16.8 L-10 19.7 L10 23.2 Z;M10 17.5 L-4 20.3 L10 22.5 Z;M10 17 L-9 20 L10 23 Z;M10 17.2 L-6 20 L10 22.8 Z"
                dur="0.34s"
                repeatCount="indefinite"
              />
            )}
          </path>

          <path d="M10 18.4 L1 20 L10 21.6 Z" fill={`url(#${innerFlameGrad})`}>
            {!reducedMotion && (
              <animate
                attributeName="d"
                values="M10 18.4 L1 20 L10 21.6 Z;M10 18.1 L-2 20 L10 21.9 Z;M10 18.6 L3 20 L10 21.4 Z;M10 18.4 L1 20 L10 21.6 Z"
                dur="0.26s"
                repeatCount="indefinite"
              />
            )}
          </path>
        </g>

        {/* Faint trailing exhaust sparks */}
        {!reducedMotion && (
          <>
            <circle cx="8" cy="20" r="0.8" fill="#fde68a">
              <animate attributeName="cx" values="8;-12" dur="0.55s" repeatCount="indefinite" />
              <animate
                attributeName="cy"
                values="20;19;20.8"
                dur="0.55s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0.5;0"
                dur="0.55s"
                repeatCount="indefinite"
              />
              <animate attributeName="r" values="0.9;0.2" dur="0.55s" repeatCount="indefinite" />
            </circle>
            <circle cx="8" cy="20" r="0.7" fill="#fb923c">
              <animate
                attributeName="cx"
                values="8;-15"
                dur="0.65s"
                begin="0.28s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="cy"
                values="20;21.2;19.6"
                dur="0.65s"
                begin="0.28s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0.45;0"
                dur="0.65s"
                begin="0.28s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="r"
                values="0.8;0.2"
                dur="0.65s"
                begin="0.28s"
                repeatCount="indefinite"
              />
            </circle>
          </>
        )}

        {/* Spaceship hull & fins */}
        <path
          d="M30 20 L10 15 L10 25 Z"
          fill={`url(#${hullGrad})`}
          stroke="#0d9488"
          strokeWidth="0.5"
        />
        <path d="M15 15 L8 10 L10 15 Z" fill="#064e3b" stroke="#047857" strokeWidth="0.5" />
        <path d="M15 25 L8 30 L10 25 Z" fill="#064e3b" stroke="#047857" strokeWidth="0.5" />
        <circle cx="18" cy="20" r="3" fill="#0d9488" opacity="0.6" />
        <circle cx="10" cy="20" r="1.8" fill="#fed7aa" opacity="0.55">
          {!reducedMotion && (
            <animate
              attributeName="opacity"
              values="0.35;0.65;0.4;0.6;0.35"
              dur="0.3s"
              repeatCount="indefinite"
            />
          )}
        </circle>
      </svg>
    </div>
  );
}

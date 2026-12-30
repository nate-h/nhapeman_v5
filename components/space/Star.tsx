interface StarProps {
  nx: number;
  ny: number;
  size: number;
  animationDuration: number;
  animationDelay: number;
  reducedMotion?: boolean;
}

export default function Star({
  nx,
  ny,
  size,
  animationDuration,
  animationDelay,
  reducedMotion = false,
}: StarProps) {
  return (
    <div
      className="absolute"
      style={{
        left: `${nx * 100}%`,
        top: `${ny * 100}%`,
      }}
    >
      <svg
        width={size * 2}
        height={size * 2}
        viewBox={`0 0 ${size * 2} ${size * 2}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx={size} cy={size} r={size * 0.5} fill="white" opacity={reducedMotion ? 0.7 : 1}>
          {!reducedMotion && (
            <animate
              attributeName="opacity"
              values="0.3;1;0.3"
              dur={`${animationDuration}s`}
              begin={`${animationDelay}s`}
              repeatCount="indefinite"
            />
          )}
        </circle>
        <circle cx={size} cy={size} r={size} fill="white" opacity="0.25">
          {!reducedMotion && (
            <animate
              attributeName="opacity"
              values="0;0.3;0"
              dur={`${animationDuration}s`}
              begin={`${animationDelay}s`}
              repeatCount="indefinite"
            />
          )}
        </circle>
      </svg>
    </div>
  );
}

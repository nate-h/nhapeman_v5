interface AsteroidProps {
  id: number;
  size: number;
  shape: number;
}

interface Crater {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  rotate?: number;
}

interface AsteroidVariant {
  outline: string;
  litFacet: string;
  shadowFacet: string;
  ridge: string;
  craters: Crater[];
}

const VARIANTS: AsteroidVariant[] = [
  // 0: Chunky angular space boulder
  {
    outline:
      "M 34 10 L 62 7 L 83 20 L 92 43 L 86 68 L 69 86 L 44 92 L 22 82 L 10 61 L 12 35 L 22 18 Z",
    litFacet: "M 34 10 L 62 7 L 56 32 L 30 38 L 12 35 L 22 18 Z",
    shadowFacet: "M 56 32 L 83 20 L 92 43 L 86 68 L 69 86 L 44 92 L 50 62 Z",
    ridge: "M 30 38 L 56 32 L 50 62 L 22 82",
    craters: [
      { cx: 38, cy: 28, rx: 8, ry: 6, rotate: -18 },
      { cx: 64, cy: 56, rx: 10, ry: 8, rotate: 22 },
      { cx: 34, cy: 64, rx: 6, ry: 5, rotate: 10 },
      { cx: 70, cy: 32, rx: 4.5, ry: 4, rotate: -10 },
    ],
  },
  // 1: Elongated tumbled asteroid
  {
    outline: "M 18 28 L 42 14 L 74 18 L 93 36 L 88 58 L 71 74 L 46 82 L 20 75 L 8 54 Z",
    litFacet: "M 18 28 L 42 14 L 74 18 L 54 40 L 26 46 L 8 54 Z",
    shadowFacet: "M 54 40 L 93 36 L 88 58 L 71 74 L 46 82 L 20 75 L 44 60 Z",
    ridge: "M 26 46 L 54 40 L 44 60",
    craters: [
      { cx: 34, cy: 33, rx: 7, ry: 5, rotate: -25 },
      { cx: 68, cy: 48, rx: 9, ry: 6.5, rotate: 15 },
      { cx: 48, cy: 66, rx: 5.5, ry: 4, rotate: -8 },
      { cx: 24, cy: 58, rx: 4.5, ry: 4, rotate: 30 },
    ],
  },
  // 2: Jagged rocky shard
  {
    outline: "M 46 6 L 72 16 L 89 39 L 82 66 L 62 91 L 34 86 L 16 68 L 11 40 L 25 18 Z",
    litFacet: "M 46 6 L 72 16 L 52 38 L 28 42 L 11 40 L 25 18 Z",
    shadowFacet: "M 52 38 L 89 39 L 82 66 L 62 91 L 34 86 L 46 64 Z",
    ridge: "M 28 42 L 52 38 L 46 64 L 62 91",
    craters: [
      { cx: 44, cy: 26, rx: 7.5, ry: 5.5, rotate: -12 },
      { cx: 66, cy: 54, rx: 8.5, ry: 7, rotate: 28 },
      { cx: 32, cy: 62, rx: 6, ry: 5, rotate: -20 },
      { cx: 52, cy: 76, rx: 4, ry: 3.5, rotate: 12 },
    ],
  },
  // 3: Notched monolith rock
  {
    outline:
      "M 28 14 L 54 9 L 78 19 L 91 40 L 80 56 L 84 74 L 60 89 L 32 88 L 14 70 L 9 46 L 18 28 Z",
    litFacet: "M 28 14 L 54 9 L 78 19 L 50 38 L 26 44 L 9 46 L 18 28 Z",
    shadowFacet: "M 50 38 L 91 40 L 80 56 L 84 74 L 60 89 L 32 88 L 46 62 Z",
    ridge: "M 26 44 L 50 38 L 46 62 L 32 88",
    craters: [
      { cx: 36, cy: 30, rx: 7, ry: 5.5, rotate: -14 },
      { cx: 64, cy: 36, rx: 6.5, ry: 5, rotate: 18 },
      { cx: 58, cy: 68, rx: 9, ry: 6.5, rotate: -10 },
      { cx: 26, cy: 62, rx: 5, ry: 4.5, rotate: 20 },
    ],
  },
];

export default function Asteroid({ id, size, shape }: AsteroidProps) {
  const variant = VARIANTS[shape % VARIANTS.length];
  const baseGrad = `asteroidBase-${id}`;
  const clipId = `asteroidClip-${id}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="opacity-50 drop-shadow-[0_2px_4px_rgba(2,6,23,0.6)]"
    >
      <defs>
        {/* Warm rocky brown gradient lit from upper-left to deep shadow at lower-right */}
        <linearGradient id={baseGrad} x1="12%" y1="10%" x2="88%" y2="90%">
          <stop offset="0%" stopColor="#a8896c" />
          <stop offset="42%" stopColor="#6e523d" />
          <stop offset="82%" stopColor="#3d2b1f" />
          <stop offset="100%" stopColor="#1c130d" />
        </linearGradient>

        <clipPath id={clipId}>
          <path d={variant.outline} />
        </clipPath>
      </defs>

      {/* Main rocky body */}
      <path d={variant.outline} fill={`url(#${baseGrad})`} />

      {/* Faceted planes, ridges, and recessed impact craters clipped cleanly to silhouette */}
      <g clipPath={`url(#${clipId})`}>
        <path d={variant.litFacet} fill="#d6bda5" opacity="0.16" />
        <path d={variant.shadowFacet} fill="#0e0906" opacity="0.38" />
        <path
          d={variant.ridge}
          stroke="#d6bda5"
          strokeWidth="1.2"
          strokeOpacity="0.18"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {variant.craters.map((crater, idx) => (
          <g
            key={idx}
            transform={
              crater.rotate ? `rotate(${crater.rotate} ${crater.cx} ${crater.cy})` : undefined
            }
          >
            {/* Crater rim highlight on lower-right catching top-left light */}
            <ellipse
              cx={crater.cx + 0.9}
              cy={crater.cy + 0.9}
              rx={crater.rx}
              ry={crater.ry}
              fill="none"
              stroke="#c2a68a"
              strokeWidth="1.3"
              strokeOpacity="0.28"
            />
            {/* Recessed crater floor */}
            <ellipse
              cx={crater.cx}
              cy={crater.cy}
              rx={crater.rx}
              ry={crater.ry}
              fill="#1f140d"
              opacity="0.6"
            />
            {/* Deeper inner shadow on upper-left wall */}
            <ellipse
              cx={crater.cx - crater.rx * 0.18}
              cy={crater.cy - crater.ry * 0.18}
              rx={crater.rx * 0.72}
              ry={crater.ry * 0.72}
              fill="#0e0906"
              opacity="0.45"
            />
          </g>
        ))}
      </g>

      {/* Subtle rocky outline */}
      <path
        d={variant.outline}
        stroke="#a8896c"
        strokeOpacity="0.35"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

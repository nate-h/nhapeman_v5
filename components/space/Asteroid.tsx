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

interface AsteroidPalette {
  lit: string;
  mid: string;
  dark: string;
  deep: string;
  rimHighlight: string;
  outline: string;
}

interface AsteroidVariant {
  outline: string;
  litFacet: string;
  shadowBand: string;
  cracks: string[];
  craters: Crater[];
  palette: AsteroidPalette;
}

// Weathered basalt-grey and muted iron-umber rock palettes (inspired by classic illustrated space rocks)
const PALETTES: Record<"slate" | "umber" | "granite" | "basalt", AsteroidPalette> = {
  slate: {
    lit: "#8c95a3",
    mid: "#5c6472",
    dark: "#363c46",
    deep: "#1b1f26",
    rimHighlight: "#b6c0cf",
    outline: "#131720",
  },
  umber: {
    lit: "#99654d",
    mid: "#6b4332",
    dark: "#42271c",
    deep: "#22130d",
    rimHighlight: "#c28b70",
    outline: "#1a0f0a",
  },
  granite: {
    lit: "#857d76",
    mid: "#59524c",
    dark: "#36312d",
    deep: "#1c1917",
    rimHighlight: "#aba29a",
    outline: "#151311",
  },
  basalt: {
    lit: "#73828c",
    mid: "#4a5760",
    dark: "#2c353c",
    deep: "#151b20",
    rimHighlight: "#9bb0bd",
    outline: "#0f151a",
  },
};

const VARIANTS: AsteroidVariant[] = [
  // 0: Irregular notched basalt rock (deep upper-right chip, flat bottom ridge)
  {
    outline:
      "M 28 14 L 54 8 L 71 19 L 68 31 L 88 37 L 94 58 L 81 79 L 62 88 L 41 85 L 27 91 L 11 73 L 7 49 L 17 34 L 14 21 Z",
    litFacet: "M 28 14 L 54 8 L 71 19 L 55 34 L 32 39 L 17 34 L 14 21 Z",
    shadowBand:
      "M 88 37 L 94 58 L 81 79 L 62 88 L 41 85 L 27 91 L 11 73 L 28 73 L 52 74 L 73 63 L 80 44 Z",
    cracks: ["M 71 19 L 57 33 L 51 45", "M 17 34 L 32 39 L 38 50"],
    craters: [
      { cx: 43, cy: 32, rx: 12, ry: 9, rotate: -18 },
      { cx: 69, cy: 56, rx: 9.5, ry: 7.5, rotate: 24 },
      { cx: 28, cy: 62, rx: 6, ry: 5, rotate: 12 },
    ],
    palette: PALETTES.slate,
  },
  // 1: Angular iron-umber asteroid chunk (jagged faceted silhouette)
  {
    outline:
      "M 17 32 L 35 12 L 62 11 L 84 25 L 93 48 L 80 65 L 84 78 L 57 89 L 33 82 L 22 86 L 9 64 L 14 48 Z",
    litFacet: "M 17 32 L 35 12 L 62 11 L 52 34 L 28 43 L 14 48 Z",
    shadowBand: "M 84 25 L 93 48 L 80 65 L 84 78 L 57 89 L 33 82 L 48 68 L 71 57 L 78 38 Z",
    cracks: ["M 62 11 L 52 34 L 64 44", "M 80 65 L 66 61 L 57 71"],
    craters: [
      { cx: 62, cy: 36, rx: 11, ry: 8.5, rotate: 20 },
      { cx: 34, cy: 58, rx: 9, ry: 7, rotate: -22 },
      { cx: 56, cy: 72, rx: 5.5, ry: 4.5, rotate: 10 },
    ],
    palette: PALETTES.umber,
  },
  // 2: Elongated jagged space shard (distinctly non-circular)
  {
    outline:
      "M 10 56 L 19 31 L 43 18 L 64 23 L 78 15 L 94 34 L 87 57 L 69 75 L 44 82 L 25 76 L 14 79 Z",
    litFacet: "M 10 56 L 19 31 L 43 18 L 64 23 L 49 42 L 25 47 Z",
    shadowBand: "M 94 34 L 87 57 L 69 75 L 44 82 L 25 76 L 38 64 L 64 59 L 81 43 Z",
    cracks: ["M 64 23 L 54 38 L 61 50", "M 25 76 L 34 62"],
    craters: [
      { cx: 40, cy: 42, rx: 10.5, ry: 7.5, rotate: -26 },
      { cx: 70, cy: 43, rx: 8, ry: 6.5, rotate: 18 },
      { cx: 52, cy: 65, rx: 5.5, ry: 4, rotate: -10 },
    ],
    palette: PALETTES.granite,
  },
  // 3: Deeply pitted angular rock (sharp notches, strong 3D crater pockets)
  {
    outline:
      "M 38 8 L 66 13 L 86 30 L 82 47 L 92 64 L 72 88 L 46 92 L 24 81 L 10 59 L 17 37 L 26 24 Z",
    litFacet: "M 38 8 L 66 13 L 54 34 L 31 39 L 17 37 L 26 24 Z",
    shadowBand: "M 86 30 L 82 47 L 92 64 L 72 88 L 46 92 L 24 81 L 44 76 L 68 67 L 75 45 Z",
    cracks: ["M 82 47 L 68 45 L 59 54", "M 26 24 L 37 33"],
    craters: [
      { cx: 42, cy: 29, rx: 10, ry: 7.5, rotate: -14 },
      { cx: 61, cy: 62, rx: 11.5, ry: 8.5, rotate: 28 },
      { cx: 28, cy: 58, rx: 6.5, ry: 5, rotate: -20 },
    ],
    palette: PALETTES.basalt,
  },
];

export default function Asteroid({ id, size, shape }: AsteroidProps) {
  const variant = VARIANTS[shape % VARIANTS.length];
  const { palette } = variant;
  const baseGrad = `asteroidBase-${id}`;
  const clipId = `asteroidClip-${id}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="opacity-55 drop-shadow-[0_2px_5px_rgba(2,6,23,0.75)]"
    >
      <defs>
        <linearGradient id={baseGrad} x1="12%" y1="8%" x2="88%" y2="92%">
          <stop offset="0%" stopColor={palette.lit} />
          <stop offset="48%" stopColor={palette.mid} />
          <stop offset="85%" stopColor={palette.dark} />
          <stop offset="100%" stopColor={palette.deep} />
        </linearGradient>

        <clipPath id={clipId}>
          <path d={variant.outline} />
        </clipPath>

        {variant.craters.map((crater, idx) => (
          <clipPath key={idx} id={`craterClip-${id}-${idx}`}>
            <ellipse cx={crater.cx} cy={crater.cy} rx={crater.rx} ry={crater.ry} />
          </clipPath>
        ))}
      </defs>

      {/* Main rocky body */}
      <path d={variant.outline} fill={`url(#${baseGrad})`} />

      {/* Faceted planes, cel-shaded shadow band, rock cracks, and recessed crescent craters */}
      <g clipPath={`url(#${clipId})`}>
        <path d={variant.litFacet} fill={palette.rimHighlight} opacity="0.22" />
        <path d={variant.shadowBand} fill={palette.deep} opacity="0.58" />

        {variant.cracks.map((d, idx) => (
          <path
            key={idx}
            d={d}
            stroke={palette.outline}
            strokeWidth="1.6"
            strokeOpacity="0.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}

        {variant.craters.map((crater, idx) => (
          <g
            key={idx}
            transform={
              crater.rotate ? `rotate(${crater.rotate} ${crater.cx} ${crater.cy})` : undefined
            }
          >
            {/* Outer sunlit bottom-right rim highlight */}
            <ellipse
              cx={crater.cx + 1.1}
              cy={crater.cy + 1.1}
              rx={crater.rx}
              ry={crater.ry}
              fill="none"
              stroke={palette.rimHighlight}
              strokeWidth="1.6"
              strokeOpacity="0.32"
            />
            {/* Recessed crater basin (mid-dark stone, not a flat black dot) */}
            <ellipse
              cx={crater.cx}
              cy={crater.cy}
              rx={crater.rx}
              ry={crater.ry}
              fill={palette.dark}
            />
            {/* Crescent upper-left inner wall shadow clipped to crater interior */}
            <g clipPath={`url(#craterClip-${id}-${idx})`}>
              <ellipse
                cx={crater.cx}
                cy={crater.cy}
                rx={crater.rx}
                ry={crater.ry}
                fill={palette.deep}
                opacity="0.85"
              />
              <ellipse
                cx={crater.cx + crater.rx * 0.28}
                cy={crater.cy + crater.ry * 0.3}
                rx={crater.rx * 0.92}
                ry={crater.ry * 0.92}
                fill={palette.mid}
                opacity="0.72"
              />
            </g>
            {/* Crisp crater edge stroke */}
            <ellipse
              cx={crater.cx}
              cy={crater.cy}
              rx={crater.rx}
              ry={crater.ry}
              fill="none"
              stroke={palette.outline}
              strokeWidth="1.4"
              strokeOpacity="0.65"
            />
          </g>
        ))}
      </g>

      {/* Crisp dark rocky outline */}
      <path d={variant.outline} stroke={palette.outline} strokeWidth="2.6" strokeLinejoin="round" />
    </svg>
  );
}

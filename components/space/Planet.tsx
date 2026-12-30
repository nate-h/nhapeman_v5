export default function Planet() {
  return (
    <svg
      width="300"
      height="220"
      viewBox="0 0 300 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="opacity-20"
    >
      <defs>
        {/* Planet body gradient: soft teal-cyan sunlit crescent into deep space shadow */}
        <radialGradient id="planetBody" cx="32%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#5eead4" stopOpacity="0.9" />
          <stop offset="32%" stopColor="#0f766e" stopOpacity="0.85" />
          <stop offset="68%" stopColor="#0f172a" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#020617" stopOpacity="1" />
        </radialGradient>

        {/* Subtle atmospheric limb glow */}
        <radialGradient id="planetAtmosphere" cx="50%" cy="50%" r="50%">
          <stop offset="72%" stopColor="#2dd4bf" stopOpacity="0" />
          <stop offset="92%" stopColor="#2dd4bf" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0" />
        </radialGradient>

        {/* Ring gradient */}
        <linearGradient id="planetRing" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.1" />
          <stop offset="28%" stopColor="#5eead4" stopOpacity="0.55" />
          <stop offset="55%" stopColor="#cbd5e1" stopOpacity="0.45" />
          <stop offset="80%" stopColor="#2dd4bf" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.08" />
        </linearGradient>

        <clipPath id="planetDiscClip">
          <circle cx="150" cy="110" r="64" />
        </clipPath>
      </defs>

      {/* Atmospheric outer halo */}
      <circle cx="150" cy="110" r="76" fill="url(#planetAtmosphere)" />

      {/* Back half of tilted rings (behind planet) */}
      <g transform="rotate(-18 150 110)">
        <path
          d="M 28 110 A 122 30 0 0 1 272 110"
          stroke="url(#planetRing)"
          strokeWidth="12"
          strokeLinecap="round"
          opacity="0.6"
        />
        <path
          d="M 44 110 A 106 25 0 0 1 256 110"
          stroke="#cbd5e1"
          strokeWidth="2"
          strokeOpacity="0.25"
        />
      </g>

      {/* Planet sphere */}
      <circle cx="150" cy="110" r="64" fill="url(#planetBody)" />

      {/* Subtle cloud bands clipped to sphere */}
      <g clipPath="url(#planetDiscClip)" opacity="0.18">
        <ellipse cx="144" cy="84" rx="74" ry="8" fill="#99f6e4" transform="rotate(-18 150 110)" />
        <ellipse cx="152" cy="106" rx="76" ry="6" fill="#5eead4" transform="rotate(-18 150 110)" />
        <ellipse cx="156" cy="126" rx="72" ry="7" fill="#0d9488" transform="rotate(-18 150 110)" />
      </g>

      {/* Front half of tilted rings (in front of planet) */}
      <g transform="rotate(-18 150 110)">
        <path
          d="M 272 110 A 122 30 0 0 1 28 110"
          stroke="url(#planetRing)"
          strokeWidth="12"
          strokeLinecap="round"
          opacity="0.8"
        />
        <path
          d="M 256 110 A 106 25 0 0 1 44 110"
          stroke="#e2e8f0"
          strokeWidth="1.5"
          strokeOpacity="0.3"
        />
      </g>
    </svg>
  );
}

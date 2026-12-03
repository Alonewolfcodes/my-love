// A Blue Morpho butterfly, seen from above.
// Each wing is its own layer so it can fold in 3D around the body.
// fluttering = fast flapping (flying); otherwise slow resting movement.

// Left half of the butterfly, body edge at x = 100 (viewBox 0 0 100 140).
// Real proportions: the wings are about as tall as they are wide per side.
const FOREWING =
  "M98 56 C92 34 70 10 40 4 C26 1 14 4 10 14 C6 30 10 52 20 70 C44 74 74 74 97 68 Z";
const HINDWING =
  "M97 70 C78 72 50 76 34 86 Q26 92 26 100 Q20 106 24 113 Q22 121 29 125 Q31 134 40 134 Q48 140 55 132 Q63 131 66 124 C76 112 86 98 92 86 C95 80 97 75 97 70 Z";

// Veins radiating from where the wings join the body
const VEINS = [
  "M97 58 C86 38 66 18 40 8",
  "M97 61 C80 46 54 30 20 18",
  "M97 64 C74 56 44 48 12 40",
  "M97 67 C72 70 44 70 20 68",
  "M97 74 C82 84 64 98 44 116",
  "M97 76 C86 92 72 110 58 128",
  "M97 78 C90 94 82 108 70 120",
];

// White spots along the dark edge
const SPOTS = [
  [17, 11, 1.8], [11, 22, 1.6], [9, 34, 1.5], [11, 46, 1.4], [15, 58, 1.3],
  [29, 104, 1.5], [28, 118, 1.4], [37, 128, 1.4], [50, 130, 1.3],
];

function Wing({ side }: { side: "left" | "right" }) {
  const g = `morpho-${side}`;
  const t = `scales-${side}`;

  return (
    <svg
      viewBox="0 0 100 140"
      className="bfWingSvg"
      style={side === "right" ? { transform: "scaleX(-1)" } : undefined}
    >
      <defs>
        {/* Bright, glowing morpho blue fading into a dark outer edge */}
        <radialGradient id={g} gradientUnits="userSpaceOnUse" cx="100" cy="70" r="112">
          <stop offset="0%" stopColor="#06244d" />
          <stop offset="16%" stopColor="#0f63c4" />
          <stop offset="38%" stopColor="#3fbcff" />
          <stop offset="55%" stopColor="#2a9cf2" />
          <stop offset="66%" stopColor="#1160c8" />
          <stop offset="76%" stopColor="#0a2550" />
          <stop offset="84%" stopColor="#040b18" />
        </radialGradient>
        {/* Fine powdery wing-scale texture */}
        <filter id={t} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" seed="7" result="noise" />
          <feColorMatrix in="noise" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.16 0" result="grain" />
          <feComposite in="grain" in2="SourceAlpha" operator="in" result="grainIn" />
          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="grainIn" />
          </feMerge>
        </filter>
      </defs>

      <g filter={`url(#${t})`}>
        <path d={HINDWING} fill={`url(#${g})`} />
        <path d={FOREWING} fill={`url(#${g})`} />

        {/* Veins */}
        <g stroke="#020a18" strokeWidth="0.7" fill="none" opacity="0.55" strokeLinecap="round">
          {VEINS.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>

        {/* Thin dark edge where forewing overlaps hindwing */}
        <path d="M20 70 C44 74 74 74 97 68" stroke="#020a18" strokeWidth="1" fill="none" opacity="0.6" />

        {/* Sheen along the leading edge of the forewing */}
        <path d="M95 54 C88 32 68 12 40 7" stroke="#bfeaff" strokeWidth="2.2" fill="none" opacity="0.28" strokeLinecap="round" />

        {/* White spots along the dark edge */}
        <g fill="#ffffff" opacity="0.85">
          {SPOTS.map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} />
          ))}
        </g>
      </g>
    </svg>
  );
}

export default function Butterfly({ fluttering }: { fluttering: boolean }) {
  return (
    <div className={`bfInner ${fluttering ? "fluttering" : ""}`}>
      <div className="bfWing bfWingLeft">
        <Wing side="left" />
      </div>
      <div className="bfWing bfWingRight">
        <Wing side="right" />
      </div>

      {/* Body: head, fuzzy thorax, segmented abdomen, antennae */}
      <svg viewBox="0 0 20 100" className="bfBody">
        <defs>
          <linearGradient id="bfBodyGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0d0d0d" />
            <stop offset="45%" stopColor="#4a3a2a" />
            <stop offset="100%" stopColor="#0d0d0d" />
          </linearGradient>
        </defs>

        <g className="bfAntennae" stroke="#141414" strokeWidth="0.7" fill="none" strokeLinecap="round">
          <path d="M9 27 C7 18 4 10 1.5 2" />
          <path d="M11 27 C13 18 16 10 18.5 2" />
        </g>
        <ellipse cx="1.6" cy="2.3" rx="1.1" ry="1.6" fill="#141414" />
        <ellipse cx="18.4" cy="2.3" rx="1.1" ry="1.6" fill="#141414" />

        {/* Head with eyes */}
        <circle cx="10" cy="30" r="3.4" fill="#1a1a1a" />
        <circle cx="8.2" cy="29.4" r="1.2" fill="#3a2f22" />
        <circle cx="11.8" cy="29.4" r="1.2" fill="#3a2f22" />

        {/* Fuzzy thorax */}
        <ellipse cx="10" cy="44" rx="4.4" ry="10" fill="url(#bfBodyGrad)" />
        <ellipse cx="10" cy="44" rx="4.4" ry="10" fill="none" stroke="#6b5844" strokeWidth="1" strokeDasharray="0.6 1.1" opacity="0.7" />

        {/* Abdomen with segments */}
        <ellipse cx="10" cy="72" rx="3" ry="19" fill="url(#bfBodyGrad)" />
        <g stroke="#000" strokeWidth="0.5" opacity="0.6">
          <path d="M7.3 60 Q10 61.5 12.7 60" />
          <path d="M7.1 66 Q10 67.5 12.9 66" />
          <path d="M7.1 72 Q10 73.5 12.9 72" />
          <path d="M7.2 78 Q10 79.5 12.8 78" />
          <path d="M7.6 84 Q10 85.3 12.4 84" />
        </g>
      </svg>
    </div>
  );
}

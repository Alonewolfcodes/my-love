// A blue morpho-style butterfly.
// Each wing is its own layer so it can fold in 3D around the body.
// fluttering = fast flapping (flying); otherwise slow resting movement.

function Wing({ side }: { side: "left" | "right" }) {
  const id = `wingGrad-${side}`;

  return (
    <svg
      viewBox="0 0 50 60"
      className="bfWingSvg"
      style={side === "right" ? { transform: "scaleX(-1)" } : undefined}
    >
      <defs>
        <radialGradient id={id} cx="95%" cy="50%" r="95%">
          <stop offset="0%" stopColor="#9be7ff" />
          <stop offset="35%" stopColor="#38b6ff" />
          <stop offset="70%" stopColor="#1565c0" />
          <stop offset="100%" stopColor="#0b1f3a" />
        </radialGradient>
      </defs>

      {/* Hind wing */}
      <path
        d="M48 31 C36 32 18 36 14 48 C16 58 30 60 38 54 C44 48 47 40 48 34 Z"
        fill={`url(#${id})`}
        stroke="#0b1f3a"
        strokeWidth="1.6"
      />
      {/* Fore wing */}
      <path
        d="M48 26 C38 10 18 0 5 4 C0 12 4 24 12 30 C24 32 38 31 48 30 Z"
        fill={`url(#${id})`}
        stroke="#0b1f3a"
        strokeWidth="1.6"
      />

      {/* Veins */}
      <g stroke="#0b1f3a" strokeWidth="0.5" opacity="0.45" fill="none">
        <path d="M47 27 Q30 14 10 7" />
        <path d="M47 28 Q28 22 8 20" />
        <path d="M47 33 Q32 40 20 50" />
        <path d="M47 35 Q38 46 32 55" />
      </g>

      {/* White spots along the dark edge */}
      <g fill="#fff" opacity="0.85">
        <circle cx="8" cy="8" r="1.1" />
        <circle cx="5.5" cy="14" r="1" />
        <circle cx="6.5" cy="21" r="0.9" />
        <circle cx="17" cy="50" r="1" />
        <circle cx="24" cy="56" r="0.9" />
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

      {/* Body + antennae */}
      <svg viewBox="0 0 14 60" className="bfBody">
        <g className="bfAntennae" stroke="#1a1a1a" strokeWidth="0.8" fill="none" strokeLinecap="round">
          <path d="M6 15 Q3 8 1.5 2" />
          <path d="M8 15 Q11 8 12.5 2" />
        </g>
        <circle cx="1.5" cy="2" r="1" fill="#1a1a1a" />
        <circle cx="12.5" cy="2" r="1" fill="#1a1a1a" />
        <circle cx="7" cy="17" r="2.8" fill="#1f1f1f" />
        <ellipse cx="7" cy="33" rx="2.4" ry="13" fill="#262626" />
        <ellipse cx="6.3" cy="28" rx="0.8" ry="6" fill="#4a4a4a" opacity="0.6" />
      </svg>
    </div>
  );
}

import React from 'react';

/**
 * RobotFigure
 * A lightweight schematic of the "unit": line-art robot head on a blueprint
 * stage, with an animated scanline and blinking LED eyes.
 */
export default function RobotFigure() {
  const signal = 'var(--signal)';
  const line = 'var(--line-strong)';
  const faint = 'var(--line)';
  const mono = 'var(--font-mono)';

  return (
    <svg
      viewBox="0 0 400 330"
      role="img"
      aria-label="Schematic illustration of a robot head with blinking eyes and a scanline"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="unitGlow" cx="50%" cy="46%" r="52%">
          <stop offset="0%" stopColor={signal} stopOpacity="0.16" />
          <stop offset="100%" stopColor={signal} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="scanFade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={signal} stopOpacity="0" />
          <stop offset="50%" stopColor={signal} stopOpacity="0.5" />
          <stop offset="100%" stopColor={signal} stopOpacity="0" />
        </linearGradient>
        <linearGradient id="headFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={signal} stopOpacity="0.09" />
          <stop offset="100%" stopColor={signal} stopOpacity="0.01" />
        </linearGradient>
      </defs>

      {/* Stage grid + glow */}
      <rect x="0" y="0" width="400" height="330" fill="url(#unitGlow)" />
      <g stroke={faint} strokeWidth="1">
        <line x1="200" y1="20" x2="200" y2="310" strokeDasharray="2 6" />
        <line x1="40" y1="170" x2="360" y2="170" strokeDasharray="2 6" />
        <circle cx="200" cy="168" r="132" fill="none" />
        <circle cx="200" cy="168" r="104" fill="none" strokeDasharray="1 7" />
      </g>

      {/* Corner ticks */}
      <g stroke={faint} strokeWidth="1.4">
        <path d="M18 30v-12h12" />
        <path d="M382 30v-12h-12" />
        <path d="M18 300v12h12" />
        <path d="M382 300v12h-12" />
      </g>

      <g className="robot-float">
        {/* Antenna */}
        <line x1="200" y1="86" x2="200" y2="56" stroke={line} strokeWidth="1.6" />
        <circle
          className="robot-antenna-pulse"
          cx="200"
          cy="50"
          r="5"
          fill={signal}
        />
        <circle cx="200" cy="50" r="9" fill="none" stroke={faint} />

        {/* Ears */}
        <rect x="96" y="138" width="16" height="56" rx="5" stroke={line} strokeWidth="1.6" fill="none" />
        <rect x="288" y="138" width="16" height="56" rx="5" stroke={line} strokeWidth="1.6" fill="none" />
        <line x1="104" y1="150" x2="104" y2="182" stroke={faint} />
        <line x1="296" y1="150" x2="296" y2="182" stroke={faint} />

        {/* Head */}
        <rect
          x="112"
          y="92"
          width="176"
          height="152"
          rx="28"
          fill="url(#headFill)"
          stroke={line}
          strokeWidth="1.6"
        />
        <rect x="124" y="104" width="152" height="128" rx="20" fill="none" stroke={faint} />

        {/* Eyes */}
        <g>
          <rect className="robot-eye" x="152" y="138" width="34" height="34" rx="9" fill={signal} opacity="0.92" />
          <rect className="robot-eye" x="214" y="138" width="34" height="34" rx="9" fill={signal} opacity="0.92" />
          <rect x="160" y="147" width="10" height="10" rx="3" fill="var(--signal-ink)" opacity="0.5" />
          <rect x="222" y="147" width="10" height="10" rx="3" fill="var(--signal-ink)" opacity="0.5" />
        </g>

        {/* Mouth grille */}
        <g stroke={line} strokeWidth="1.4">
          <line x1="172" y1="198" x2="172" y2="214" />
          <line x1="186" y1="198" x2="186" y2="214" />
          <line x1="200" y1="198" x2="200" y2="214" />
          <line x1="214" y1="198" x2="214" y2="214" />
          <line x1="228" y1="198" x2="228" y2="214" />
        </g>

        {/* Neck + base */}
        <line x1="200" y1="244" x2="200" y2="264" stroke={line} strokeWidth="1.6" />
        <rect x="172" y="264" width="56" height="7" rx="3.5" fill={faint} stroke={line} />

        {/* Shoulders */}
        <path d="M120 300c6-18 26-28 46-28h68c20 0 40 10 46 28" fill="none" stroke={faint} strokeWidth="1.4" />
      </g>

      {/* Scanline */}
      <g className="robot-scan" aria-hidden="true">
        <rect x="112" y="100" width="176" height="18" fill="url(#scanFade)" opacity="0.6" />
      </g>

      {/* HUD labels */}
      <g fill={signal} style={{ fontFamily: mono }} fontSize="7.5" letterSpacing="1.6">
        <text x="20" y="58">UNIT T-001</text>
        <text x="20" y="70" fill={line}>HUMANOID // R&amp;D</text>
        <text x="308" y="288">VISION: ON</text>
      </g>
      <g fill={line} style={{ fontFamily: mono }} fontSize="7" letterSpacing="1.2">
        <text x="308" y="58">X 042.6</text>
        <text x="308" y="70">Y 118.2</text>
        <text x="20" y="288">DOF 12</text>
      </g>
    </svg>
  );
}

/* @jsx React.createElement */
// Line-art editorial illustrations. No fills except the teal accent disc.
// All single-stroke 1.25px on hairline color, with one teal accent per piece.

const HeroBavariaLake = () => (
  <svg viewBox="0 0 560 440" aria-hidden="true" style={{overflow: "visible"}}>
    <defs>
      <clipPath id="waterClip">
        <path d="M60 260 Q 130 246 210 252 T 380 260 T 520 252 L 520 400 L 60 400 Z" />
      </clipPath>
    </defs>

    {/* Sky — hairline latitude marks */}
    <g stroke="var(--divider)" strokeWidth="1" opacity="0.65">
      <line x1="60" y1="90" x2="520" y2="90" strokeDasharray="1 5" />
      <line x1="60" y1="140" x2="520" y2="140" strokeDasharray="1 5" />
      <line x1="60" y1="190" x2="520" y2="190" strokeDasharray="1 5" />
    </g>

    {/* Distant alpine range — layered peaks */}
    <g fill="none" stroke="var(--paper-40)" strokeWidth="1.1" strokeLinejoin="round">
      <path d="M60 250 L 120 200 L 155 222 L 205 175 L 250 215 L 300 180 L 340 220 L 400 170 L 450 220 L 495 195 L 520 230 L 520 260 L 60 260 Z" />
    </g>
    <g fill="none" stroke="var(--fg-2)" strokeWidth="1.1" strokeLinejoin="round">
      <path d="M60 260 L 110 230 L 155 250 L 205 215 L 260 250 L 315 220 L 365 250 L 420 215 L 470 248 L 520 232 L 520 262 L 60 262 Z" />
      {/* little cabin/church spire cluster near the lake shore */}
      <path d="M210 258 l 0 -8 l 2 -3 l 2 3 l 0 8" />
      <path d="M214 258 l 6 -5 l 6 5" />
    </g>

    {/* Lake plane */}
    <rect x="60" y="260" width="460" height="140" fill="var(--bg-raised)" stroke="var(--hairline)" strokeWidth="1" />

    {/* Ripple lines inside lake (the brand motif) */}
    <g clipPath="url(#waterClip)" stroke="var(--paper-40)" fill="none" strokeWidth="1" strokeLinecap="round">
      <path d="M80 285 q 20 -6 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0" />
      <path d="M70 310 q 24 -7 48 0 t 48 0 t 48 0 t 48 0 t 48 0 t 48 0 t 48 0 t 48 0 t 48 0" opacity="0.7"/>
      <path d="M90 335 q 20 -5 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0" opacity="0.5"/>
      <path d="M60 362 q 26 -6 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0 t 52 0" opacity="0.35"/>
    </g>

    {/* Single teal disc — sun / brand mark — honoring "ripple glyph is only decorative mark allowed, in the disc" */}
    <g>
      <circle cx="410" cy="150" r="30" fill="var(--accent)" />
      <path d="M395 148 q 5 -5 10 0 t 10 0 t 10 0" stroke="var(--accent-ink)" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      <path d="M395 154 q 5 -5 10 0 t 10 0 t 10 0" stroke="var(--accent-ink)" strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.7"/>
    </g>

    {/* Coordinate tick — editorial mark, lower left */}
    <g fontFamily="var(--font-mono)" fontSize="10" fill="var(--fg-3)" letterSpacing="0.04em">
      <text x="60" y="420">47.58° N · 11.12° E</text>
    </g>

    {/* Shore reed — two thin strokes at right edge for rhythm */}
    <g stroke="var(--paper-40)" strokeWidth="1" strokeLinecap="round" fill="none">
      <path d="M495 260 q 2 -18 -2 -36" />
      <path d="M502 260 q 0 -22 3 -42" />
      <path d="M488 260 q 0 -14 4 -26" />
    </g>
  </svg>
);

const BavariaMap = () => (
  // Simplified outline of Bavaria (Freistaat Bayern). Not geographically exact,
  // but recognizable — roughly: narrow north, wide south, SE bulge into Alps.
  <svg viewBox="0 0 160 180" aria-hidden="true">
    <path
      d="M55 10
         Q 78 4 95 14
         L 108 8
         Q 126 14 122 28
         L 134 36
         Q 140 50 128 60
         L 138 72
         Q 144 88 132 98
         L 146 112
         Q 150 130 136 140
         L 120 158
         Q 100 170 82 166
         L 58 158
         Q 38 150 32 132
         L 18 114
         Q 8 98 18 82
         L 12 66
         Q 10 50 26 42
         L 28 26
         Q 38 14 55 10 Z"
      fill="none"
      stroke="var(--fg-2)"
      strokeWidth="1.25"
      strokeLinejoin="round"
    />
    {/* Munich pin */}
    <circle cx="84" cy="118" r="3" fill="var(--accent)" />
    <text x="92" y="122" fontFamily="var(--font-mono)" fontSize="9" fill="var(--fg-3)" letterSpacing="0.04em">MÜNCHEN</text>
    {/* Lake dot — Starnberg area */}
    <circle cx="74" cy="130" r="1.4" fill="var(--fg-3)" />
    <circle cx="92" cy="138" r="1" fill="var(--fg-3)" />
  </svg>
);

const ClockMark = () => (
  <svg viewBox="0 0 120 120" aria-hidden="true">
    <circle cx="60" cy="60" r="50" fill="none" stroke="var(--fg-2)" strokeWidth="1.25" />
    {/* hour ticks */}
    {Array.from({length: 12}).map((_, i) => {
      const a = (i * 30 - 90) * Math.PI / 180;
      const x1 = 60 + Math.cos(a) * 46;
      const y1 = 60 + Math.sin(a) * 46;
      const x2 = 60 + Math.cos(a) * (i % 3 === 0 ? 40 : 43);
      const y2 = 60 + Math.sin(a) * (i % 3 === 0 ? 40 : 43);
      return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--fg-3)" strokeWidth={i % 3 === 0 ? 1.5 : 1} strokeLinecap="round"/>;
    })}
    {/* 60 min wedge in teal */}
    <path d="M60 60 L 60 14 A 46 46 0 0 1 103 76 Z" fill="var(--accent)" opacity="0.18" stroke="var(--accent)" strokeWidth="1.2"/>
    <circle cx="60" cy="60" r="2" fill="var(--fg)" />
  </svg>
);

// Editorial crest — not the real LfL seal, a typographic placeholder that reads "official source".
const SourceCrest = () => (
  <svg viewBox="0 0 160 180" aria-hidden="true">
    {/* outer shield */}
    <path
      d="M20 20 L 140 20 L 140 100 Q 140 140 80 168 Q 20 140 20 100 Z"
      fill="none"
      stroke="var(--fg-2)"
      strokeWidth="1.25"
    />
    {/* inner frame */}
    <path
      d="M30 30 L 130 30 L 130 98 Q 130 134 80 158 Q 30 134 30 98 Z"
      fill="none"
      stroke="var(--divider)"
      strokeWidth="1"
    />
    {/* Bavarian lozenges band */}
    <g transform="translate(40, 54)">
      {Array.from({length: 4}).map((_, i) => (
        <g key={i} transform={`translate(${i * 20}, 0)`}>
          <path d="M10 0 L 20 10 L 10 20 L 0 10 Z" fill={i % 2 === 0 ? "var(--fg-2)" : "var(--accent)"} opacity={i % 2 === 0 ? "1" : "0.9"} />
        </g>
      ))}
    </g>
    {/* ripple glyph — brand motif inside the crest */}
    <g transform="translate(52, 96)" stroke="var(--fg-2)" strokeWidth="1.25" fill="none" strokeLinecap="round">
      <path d="M0 10 q 7 -7 14 0 t 14 0 t 14 0"/>
      <path d="M0 18 q 7 -7 14 0 t 14 0 t 14 0" opacity="0.6"/>
    </g>
    {/* bottom mono label */}
    <text x="80" y="148" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8" fill="var(--fg-2)" letterSpacing="0.08em">LfL · IFI</text>
    <text x="80" y="158" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8" fill="var(--fg-3)" letterSpacing="0.08em">BAYERN · 2026</text>
  </svg>
);

const Logomark = ({size = 28}) => (
  <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true">
    <circle cx="20" cy="20" r="20" fill="var(--accent)" />
    <path d="M10 20 q 5 -5 10 0 t 10 0" stroke="var(--accent-ink)" strokeWidth="2.4" fill="none" strokeLinecap="round"/>
    <path d="M10 25 q 5 -5 10 0 t 10 0" stroke="var(--accent-ink)" strokeWidth="2.4" fill="none" strokeLinecap="round" opacity="0.7"/>
  </svg>
);

Object.assign(window, { HeroBavariaLake, BavariaMap, ClockMark, SourceCrest, Logomark });

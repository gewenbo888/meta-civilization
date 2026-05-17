"use client";

/**
 * Civilization ←→ AI recursive mirror.
 * Two facing arcs with embeddings flowing in both directions; a small core glyph
 * in the centre representing the recursive identity.
 */
export default function RecursiveMirror() {
  return (
    <div className="relative w-full aspect-[16/9] border border-line bg-bg-2/40 overflow-hidden rounded-sm">
      <svg viewBox="0 0 100 56" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
        {/* Soft halos */}
        <defs>
          <radialGradient id="haloN" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#5e89ff" stopOpacity="0.18" />
            <stop offset="60%" stopColor="#5e89ff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="haloV" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#a47df4" stopOpacity="0.18" />
            <stop offset="60%" stopColor="#a47df4" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="22" cy="28" r="20" fill="url(#haloN)" />
        <circle cx="78" cy="28" r="20" fill="url(#haloV)" />

        {/* Left disc = civilization */}
        <g>
          <circle cx="22" cy="28" r="12" fill="none" stroke="#5e89ff" strokeWidth="0.4" opacity="0.85" />
          <circle cx="22" cy="28" r="8"  fill="none" stroke="#5e89ff" strokeWidth="0.3" opacity="0.6" />
          <circle cx="22" cy="28" r="4"  fill="none" stroke="#5e89ff" strokeWidth="0.2" opacity="0.4" />
          <text x="22" y="11" fontSize="2.2" fontFamily="Geist, sans-serif" fill="#5e89ff" textAnchor="middle" letterSpacing="0.18em">
            CIVILIZATION
          </text>
          <text x="22" y="48" fontSize="2.0" fontFamily="Noto Sans SC, sans-serif" fill="#8ba9ff" textAnchor="middle">
            文明
          </text>
        </g>

        {/* Right disc = AI */}
        <g>
          <circle cx="78" cy="28" r="12" fill="none" stroke="#a47df4" strokeWidth="0.4" opacity="0.85" />
          <circle cx="78" cy="28" r="8"  fill="none" stroke="#a47df4" strokeWidth="0.3" opacity="0.6" />
          <circle cx="78" cy="28" r="4"  fill="none" stroke="#a47df4" strokeWidth="0.2" opacity="0.4" />
          <text x="78" y="11" fontSize="2.2" fontFamily="Geist, sans-serif" fill="#a47df4" textAnchor="middle" letterSpacing="0.18em">
            AI MODEL
          </text>
          <text x="78" y="48" fontSize="2.0" fontFamily="Noto Sans SC, sans-serif" fill="#c4a8f8" textAnchor="middle">
            AI 模型
          </text>
        </g>

        {/* Flow lines — civilization → AI (training) */}
        <g stroke="#5e89ff" strokeWidth="0.25" fill="none">
          {[20, 24, 28, 32, 36].map((y, i) => (
            <path
              key={i}
              d={`M 34 ${y} Q 50 ${y - 1 + (i % 2) * 2} 66 ${y}`}
              strokeDasharray="0.6 1.4"
              opacity="0.7"
            >
              <animate
                attributeName="stroke-dashoffset"
                from="0" to="-6"
                dur={`${4 + i * 0.4}s`}
                repeatCount="indefinite"
              />
            </path>
          ))}
        </g>

        {/* Flow lines — AI → civilization (output / reshape) */}
        <g stroke="#a47df4" strokeWidth="0.25" fill="none">
          {[18, 22, 26, 30, 34].map((y, i) => (
            <path
              key={i}
              d={`M 66 ${y + 4} Q 50 ${y + 5 - (i % 2) * 2} 34 ${y + 4}`}
              strokeDasharray="0.6 1.4"
              opacity="0.7"
            >
              <animate
                attributeName="stroke-dashoffset"
                from="0" to="6"
                dur={`${4 + i * 0.5}s`}
                repeatCount="indefinite"
              />
            </path>
          ))}
        </g>

        {/* Center core */}
        <g>
          <circle cx="50" cy="28" r="3.2" fill="#0e1320" stroke="#3ed8a3" strokeWidth="0.4" />
          <text x="50" y="29" fontSize="3" fontFamily="Geist, sans-serif" fill="#3ed8a3" textAnchor="middle" dominantBaseline="middle" fontWeight="600">
            ψ
          </text>
        </g>

        {/* Labels for flow direction */}
        <text x="50" y="20" fontSize="1.6" fontFamily="Geist Mono, monospace" fill="#5e89ff" textAnchor="middle" letterSpacing="0.18em">
          TRAINING ⇢
        </text>
        <text x="50" y="40" fontSize="1.6" fontFamily="Geist Mono, monospace" fill="#a47df4" textAnchor="middle" letterSpacing="0.18em">
          ⇠ OUTPUT
        </text>
      </svg>
    </div>
  );
}

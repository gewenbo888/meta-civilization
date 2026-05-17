"use client";

const POINTS = [
  { x: 22, y: 36 }, { x: 30, y: 28 }, { x: 36, y: 42 }, { x: 44, y: 33 },
  { x: 52, y: 44 }, { x: 60, y: 30 }, { x: 67, y: 38 }, { x: 73, y: 27 },
  { x: 81, y: 41 }, { x: 88, y: 34 }, { x: 28, y: 56 }, { x: 38, y: 62 },
  { x: 48, y: 58 }, { x: 55, y: 68 }, { x: 64, y: 60 }, { x: 73, y: 66 },
  { x: 78, y: 56 }, { x: 18, y: 52 }, { x: 90, y: 48 },
];

export default function SensoryGlobe() {
  return (
    <div className="relative w-full aspect-[16/9] border border-line bg-bg-2/40 overflow-hidden rounded-sm">
      <svg viewBox="0 0 100 60" preserveAspectRatio="xMidYMid meet" className="w-full h-full">
        {/* Earth outline */}
        <g stroke="#1c2336" strokeWidth="0.2" fill="none">
          <ellipse cx="50" cy="30" rx="40" ry="22" />
          <ellipse cx="50" cy="30" rx="40" ry="12" />
          <line x1="10" y1="30" x2="90" y2="30" />
          <line x1="50" y1="8"  x2="50" y2="52" />
        </g>

        {/* Stylized landmass hints */}
        <g fill="#0e1320" opacity=".9">
          <path d="M 18 28 Q 28 24 36 30 Q 42 36 38 42 Q 28 44 22 38 Z" />
          <path d="M 44 22 Q 56 18 66 24 Q 72 30 66 38 Q 56 42 50 36 Q 44 30 44 22 Z" />
          <path d="M 70 26 Q 82 22 88 28 Q 90 36 84 42 Q 76 42 72 36 Z" />
          <path d="M 30 48 Q 42 46 48 54 Q 42 58 32 54 Z" />
          <path d="M 60 48 Q 74 46 80 52 Q 76 58 64 56 Z" />
        </g>

        {/* Graticule grid */}
        <g stroke="rgba(94,137,255,0.08)" strokeWidth="0.1">
          {[10, 20, 30, 40, 50].map((y) => (
            <line key={y} x1="6" y1={y * 0.9 + 8} x2="94" y2={y * 0.9 + 8} />
          ))}
          {[20, 35, 50, 65, 80].map((x) => (
            <line key={x} x1={x} y1="6" x2={x} y2="54" />
          ))}
        </g>

        {/* Sensor nodes with pulse */}
        <g>
          {POINTS.map((p, i) => {
            const color = i % 3 === 0 ? "#5e89ff" : i % 3 === 1 ? "#3ed8a3" : "#a47df4";
            return (
              <g key={i}>
                <circle cx={p.x} cy={p.y * 0.9 + 4} r="0.7" fill={color}>
                  <animate
                    attributeName="opacity"
                    values="0.5;1;0.5"
                    dur={`${2.5 + (i % 4) * 0.6}s`}
                    repeatCount="indefinite"
                  />
                </circle>
                <circle cx={p.x} cy={p.y * 0.9 + 4} r="2.5" fill="none" stroke={color} strokeWidth="0.12" opacity="0.4">
                  <animate
                    attributeName="r"
                    values="0.7;3.2;0.7"
                    dur={`${3 + (i % 5) * 0.8}s`}
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.6;0;0.6"
                    dur={`${3 + (i % 5) * 0.8}s`}
                    repeatCount="indefinite"
                  />
                </circle>
              </g>
            );
          })}
        </g>

        {/* Data-stream lines connecting random points */}
        <g stroke="#5e89ff" strokeWidth="0.15" opacity="0.45" fill="none">
          {POINTS.slice(0, 12).map((p, i) => {
            const target = POINTS[(i + 5) % POINTS.length];
            return (
              <line
                key={`l-${i}`}
                x1={p.x} y1={p.y * 0.9 + 4}
                x2={target.x} y2={target.y * 0.9 + 4}
                strokeDasharray="0.8 1.5"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  from="0" to="-15"
                  dur={`${6 + (i % 4) * 1.2}s`}
                  repeatCount="indefinite"
                />
              </line>
            );
          })}
        </g>
      </svg>
    </div>
  );
}

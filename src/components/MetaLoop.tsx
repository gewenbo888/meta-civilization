"use client";
import { useLang } from "@/lib/i18n";

/**
 * Six-step recursive loop placed on a circle. Each node has a label and arrow
 * pointing to the next. The whole thing slowly rotates to imply iteration.
 */
const NODES = [
  { en: "Civilization",          zh: "文明",         color: "#5e89ff" },
  { en: "Creates AI",            zh: "造出 AI",       color: "#5e89ff" },
  { en: "AI models civilization", zh: "AI 为文明建模", color: "#a47df4" },
  { en: "Civilization optimizes itself", zh: "文明优化自身", color: "#3ed8a3" },
  { en: "More powerful AI",      zh: "更强的 AI",     color: "#a47df4" },
  { en: "Deeper modeling",       zh: "更深的建模",    color: "#a47df4" },
];

export default function MetaLoop({ size = 560 }: { size?: number }) {
  const { t, lang } = useLang();
  const cx = size / 2;
  const cy = size / 2;
  const r  = size * 0.35;
  const positions = NODES.map((_, i) => {
    const angle = (Math.PI * 2 * i) / NODES.length - Math.PI / 2;
    return { x: cx + Math.cos(angle) * r, y: cy + Math.sin(angle) * r, angle };
  });

  // Convert each adjacent pair into a curved arc
  const arcs = positions.map((p, i) => {
    const next = positions[(i + 1) % positions.length];
    const mx = (p.x + next.x) / 2;
    const my = (p.y + next.y) / 2;
    // perpendicular bulge so arcs go outward of the circle
    const dx = next.x - p.x;
    const dy = next.y - p.y;
    const len = Math.hypot(dx, dy) || 1;
    const px = dy / len;
    const py = -dx / len;
    const bulge = size * 0.05;
    return {
      d: `M ${p.x} ${p.y} Q ${mx + px * bulge} ${my + py * bulge} ${next.x} ${next.y}`,
      color: NODES[i].color,
    };
  });

  return (
    <div className="relative mx-auto" style={{ width: size, height: size }}>
      {/* Halo */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{ background: "radial-gradient(circle at center, rgba(94,137,255,0.16), transparent 70%)" }}
      />

      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="w-full h-full"
      >
        {/* Background spinning rings */}
        <g style={{ transformOrigin: `${cx}px ${cy}px` }} className="animate-spin-slow">
          <circle cx={cx} cy={cy} r={r + 30} fill="none" stroke="rgba(94,137,255,0.16)" strokeWidth="0.5" strokeDasharray="4 8" />
        </g>
        <g style={{ transformOrigin: `${cx}px ${cy}px` }} className="animate-spin-rev">
          <circle cx={cx} cy={cy} r={r + 56} fill="none" stroke="rgba(164,125,244,0.14)" strokeWidth="0.4" strokeDasharray="2 10" />
        </g>

        {/* Arrows on the cycle */}
        <defs>
          {arcs.map((_, i) => (
            <marker
              key={i}
              id={`arr-${i}`}
              viewBox="0 0 10 10"
              refX="6" refY="5"
              markerWidth="6" markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill={arcs[i].color} opacity="0.85" />
            </marker>
          ))}
        </defs>
        {arcs.map((a, i) => (
          <path
            key={i}
            d={a.d}
            stroke={a.color}
            strokeWidth="2"
            fill="none"
            markerEnd={`url(#arr-${i})`}
            opacity="0.7"
          />
        ))}

        {/* Center core */}
        <g>
          <circle cx={cx} cy={cy} r="34" fill="#0a0d14" stroke="#3ed8a3" strokeWidth="1" />
          <circle cx={cx} cy={cy} r="22" fill="none" stroke="#3ed8a3" strokeWidth="0.6" opacity="0.55" />
          <text
            x={cx} y={cy - 4}
            fontSize="11" fontFamily="Geist, sans-serif"
            fill="#3ed8a3" textAnchor="middle" fontWeight="600" letterSpacing="0.06em"
          >
            META-CIVILIZATION
          </text>
          <text
            x={cx} y={cy + 12}
            fontSize="10" fontFamily="Noto Sans SC, sans-serif"
            fill="#7ce6c2" textAnchor="middle" letterSpacing="0.04em"
          >
            元文明
          </text>
        </g>

        {/* Nodes */}
        {positions.map((p, i) => {
          const n = NODES[i];
          return (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r="9" fill="#0e1320" stroke={n.color} strokeWidth="1.4" />
              <circle cx={p.x} cy={p.y} r="3.2" fill={n.color} opacity="0.85" />
              <text
                x={p.x} y={p.y + 22}
                fontSize="11" fontFamily="Geist, sans-serif"
                fill="#e8edf4" textAnchor="middle" fontWeight="500"
                style={{ pointerEvents: "none" }}
              >
                {t({ en: `${i+1}. ${n.en}`, zh: `${i+1}. ${n.zh}` })}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

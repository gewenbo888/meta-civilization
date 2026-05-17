"use client";
import { useLang } from "@/lib/i18n";
import { LAYERS } from "@/data/layers";

const COLOR: Record<string, string> = {
  amber:   "#ffb547",
  coral:   "#ff7a6b",
  cyan:    "#5fdde9",
  neural:  "#5e89ff",
  emerald: "#3ed8a3",
  violet:  "#a47df4",
};

export default function LayerStack() {
  const { t } = useLang();

  return (
    <div className="space-y-1">
      {[...LAYERS].reverse().map((l, idx) => {
        const c = COLOR[l.accent];
        return (
          <div
            key={l.num}
            className="grid grid-cols-[90px_220px_1fr] gap-5 items-start panel p-4 md:p-5 transition-colors hover:bg-surface/80"
            style={{ borderLeft: `3px solid ${c}` }}
          >
            <div className="font-mono text-[10.5px] uppercase tracking-[0.22em]" style={{ color: c }}>
              L{l.num}
            </div>
            <div className="monumental text-xl text-text leading-tight">
              {t(l.name)}
            </div>
            <p className="text-text-2 text-[14.5px] leading-relaxed max-w-3xl">{t(l.blurb)}</p>
          </div>
        );
      })}
    </div>
  );
}

"use client";
import { useLang } from "@/lib/i18n";
import type { SectionNode } from "@/lib/types";
import Reveal from "./Reveal";

const COLOR: Record<string, { hex: string; glow: string; text: string }> = {
  neural:  { hex: "#5e89ff", glow: "neural-glow",  text: "text-neural"  },
  emerald: { hex: "#3ed8a3", glow: "emerald-glow", text: "text-emerald" },
  violet:  { hex: "#a47df4", glow: "violet-glow",  text: "text-violet"  },
  cyan:    { hex: "#5fdde9", glow: "neural-glow",  text: "text-cyan"    },
  coral:   { hex: "#ff7a6b", glow: "violet-glow",  text: "text-coral"   },
  amber:   { hex: "#ffb547", glow: "emerald-glow", text: "text-amber"   },
};

export default function Section({ section, children }: { section: SectionNode; children?: React.ReactNode }) {
  const { t } = useLang();
  const c = COLOR[section.accent];

  return (
    <section id={`section-${section.num}`} className="border-b border-line/70 relative">
      <div className="mx-auto max-w-[1500px] px-6 py-20 md:py-28">
        <Reveal>
          <div className="flex items-baseline gap-4 mb-6">
            <span className={`font-mono text-[11px] uppercase tracking-[0.22em] ${c.text}`}>
              § {section.num}
            </span>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-dim">
              {t(section.eyebrow)}
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className={`monumental ${c.glow} text-[clamp(36px,6vw,84px)] leading-[0.98] tracking-monumental text-text text-balance max-w-5xl`}>
            {t(section.headline)}
          </h2>
        </Reveal>

        <Reveal delay={0.16}>
          <blockquote className="mt-8 border-l-2 pl-5 max-w-3xl" style={{ borderColor: c.hex }}>
            <p className="font-display italic text-[20px] md:text-[24px] leading-snug text-text-2 text-pretty">
              "{t(section.pull)}"
            </p>
          </blockquote>
        </Reveal>

        <div className="mt-10 grid md:grid-cols-[1fr_280px] gap-10">
          <div className="space-y-6 max-w-3xl">
            {section.body.map((p, i) => (
              <Reveal key={i} delay={0.2 + i * 0.05}>
                <p className="text-[16.5px] leading-[1.8] text-text-2">{t(p)}</p>
              </Reveal>
            ))}
            {section.closing && (
              <Reveal delay={0.35}>
                <p className="font-display italic text-[19px] md:text-[21px] text-text mt-4 border-t border-line/60 pt-5">
                  {t(section.closing)}
                </p>
              </Reveal>
            )}
          </div>
          {section.bullets && (
            <Reveal delay={0.25}>
              <aside className="panel p-5 self-start">
                <div className={`micro mb-3 ${c.text}`}>{t({ en: "Anchors", zh: "锚点" })}</div>
                <ul className="space-y-2">
                  {section.bullets.map((b, i) => (
                    <li key={i} className="flex items-baseline gap-2 text-[13.5px]">
                      <span className="inline-block w-1.5 h-1.5 mt-1.5 rounded-full" style={{ background: c.hex }} />
                      <span className="text-text-2">{t(b)}</span>
                    </li>
                  ))}
                </ul>
              </aside>
            </Reveal>
          )}
        </div>

        {children && (
          <Reveal delay={0.3}>
            <div className="mt-12">{children}</div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

"use client";
import { useLang } from "@/lib/i18n";
import { RISKS } from "@/data/risks";
import Reveal from "@/components/Reveal";

const SEVERITY_COLOR: Record<string, string> = {
  extreme: "#ff7a6b",
  high: "#ffb547",
  structural: "#a47df4",
};

export default function RisksPage() {
  const { t } = useLang();
  return (
    <section className="mx-auto max-w-[1500px] px-6 py-12 md:py-16">
      <div className="mb-10">
        <div className="micro text-coral mb-2 flex items-center gap-2">
          <span className="inline-block w-2 h-2 bg-coral animate-pulse-slow" />
          § {t({ en: "Failure modes", zh: "失效模式" })}
        </div>
        <h1 className="monumental violet-glow text-[clamp(40px,7vw,96px)] leading-[0.97] tracking-monumental text-text text-balance max-w-5xl">
          {t({
            en: "What if civilization misunderstands itself?",
            zh: "如果文明错误理解自身，会怎样？",
          })}
        </h1>
        <p className="font-display italic text-[20px] md:text-[24px] text-muted leading-snug max-w-3xl mt-5">
          {t({
            en: "Eight failure modes the recursive turn produces. Each is structurally new — older civilizations could not produce these, because they lacked the closed loop. Each is already operational today.",
            zh: "递归转向所产出的八种失效模式。每一种在结构上都是新的——旧式文明产生不了它们，因为它们没有闭环。每一种今日都已在运作中。",
          })}
        </p>
      </div>

      <div className="space-y-4">
        {RISKS.map((r, i) => {
          const sev = SEVERITY_COLOR[r.severity];
          return (
            <Reveal key={r.slug} delay={Math.min(i * 0.04, 0.32)}>
              <div id={r.slug} className="panel p-6 grid md:grid-cols-[120px_1fr_auto] gap-5 items-start scroll-mt-24"
                   style={{ borderLeft: `2px solid ${sev}` }}>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] mb-1" style={{ color: sev }}>
                    ⚠ {r.severity}
                  </div>
                  <div className="micro text-dim">#{String(i + 1).padStart(2, "0")}</div>
                </div>
                <div>
                  <h2 className="monumental text-xl md:text-2xl text-text leading-tight mb-2">{t(r.title)}</h2>
                  <p className="text-text-2 text-[15px] leading-relaxed max-w-3xl">{t(r.body)}</p>
                </div>
                <div className="hidden md:block font-mono text-[10.5px] text-dim self-start">{r.slug}</div>
              </div>
            </Reveal>
          );
        })}
      </div>

      <div className="mt-14 panel p-6 max-w-3xl">
        <div className="micro text-coral mb-3">{t({ en: "The honest reading", zh: "诚实的读法" })}</div>
        <p className="text-text-2 text-[15.5px] leading-relaxed">
          {t({
            en: "Meta-civilization is not a single new thing to be welcomed or refused. It is a new regime in which the question \"is the model right?\" stops being academic and becomes operational. Every governance question of the next thirty years is, structurally, a version of this question.",
            zh: "元文明不是\"一件可被欢迎或拒绝的全新事物\"。它是一种新的体制——在其中，\"模型对吗？\" 这一问题不再是学术问题，而成为运营问题。未来三十年的每一个治理问题，在结构上都是该问题的一个版本。",
          })}
        </p>
      </div>
    </section>
  );
}

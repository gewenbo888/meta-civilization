"use client";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import OpeningSequence from "@/components/OpeningSequence";
import Section from "@/components/Section";
import SensoryGlobe from "@/components/SensoryGlobe";
import MemoryPipeline from "@/components/MemoryPipeline";
import RecursiveMirror from "@/components/RecursiveMirror";
import MetaLoop from "@/components/MetaLoop";
import LayerStack from "@/components/LayerStack";
import Reveal from "@/components/Reveal";
import { SECTIONS } from "@/data/sections";
import { RISKS } from "@/data/risks";

export default function HomePage() {
  const { t } = useLang();

  const byNum = (n: string) => SECTIONS.find((s) => s.num === n)!;

  return (
    <>
      {/* ─────────── OPENING ─────────── */}
      <OpeningSequence />

      <div id="sections" />

      {/* §01 — What is meta-civilization */}
      <Section section={byNum("01")} />

      {/* §02 — Planetary senses */}
      <Section section={byNum("02")}>
        <SensoryGlobe />
      </Section>

      {/* §03 — Externalized memory */}
      <Section section={byNum("03")}>
        <MemoryPipeline />
      </Section>

      {/* §04 — Collective thinking */}
      <Section section={byNum("04")}>
        <div className="border border-line bg-bg-2/40 p-6 rounded-sm">
          <div className="micro text-neural mb-4">{t({ en: "The cognitive flow", zh: "认知流" })}</div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-px bg-line">
            {[
              { en: "Question", zh: "提问" },
              { en: "Search", zh: "搜索" },
              { en: "AI synthesis", zh: "AI 综合" },
              { en: "Coordination", zh: "协调" },
              { en: "Action", zh: "行动" },
            ].map((step, i) => (
              <div key={i} className="bg-bg p-5 text-center">
                <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-neural mb-1">step {i + 1}</div>
                <div className="monumental text-lg md:text-xl text-text leading-tight">{t(step)}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* §05 — Simulation */}
      <Section section={byNum("05")}>
        <div className="grid md:grid-cols-3 gap-3">
          {[
            { en: "Digital twin of Earth", zh: "地球数字孪生", note: { en: "NASA, ECMWF, NVIDIA Earth-2 — ~10⁵× faster than 1995", zh: "NASA · ECMWF · NVIDIA Earth-2，比 1995 年快约 10⁵ 倍" } },
            { en: "Multi-agent economy",  zh: "多智能体经济", note: { en: "Synthetic firms, synthetic consumers, synthetic shocks", zh: "合成企业、合成消费者、合成冲击" } },
            { en: "Generative wargame",   zh: "生成式兵棋",  note: { en: "Geopolitical scenarios at machine speed", zh: "以机器速度生成的地缘情景" } },
            { en: "Protein-fold sim",      zh: "蛋白折叠模拟", note: { en: "AlphaFold-class — year → seconds", zh: "AlphaFold 级——一年 → 几秒" } },
            { en: "Macroeconomic twin",    zh: "宏观经济孪生", note: { en: "Central-bank counterfactuals as a service",  zh: "央行反事实即服务" } },
            { en: "Synthetic society",     zh: "合成社会",     note: { en: "LLM agents standing in for population panels", zh: "用 LLM 智能体替代人口面板" } },
          ].map((card, i) => (
            <div key={i} className="panel p-5">
              <div className="micro text-violet mb-2">{i.toString().padStart(2, "0")}</div>
              <div className="monumental text-lg text-text leading-tight mb-1">{t(card)}</div>
              <p className="text-muted text-[13px] leading-relaxed">{t(card.note)}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* §06 — Mirror */}
      <Section section={byNum("06")}>
        <RecursiveMirror />
      </Section>

      {/* §07 — Recursive loop */}
      <Section section={byNum("07")}>
        <div className="flex justify-center">
          <div className="max-w-[600px] w-full">
            <MetaLoop size={560} />
          </div>
        </div>
        <div className="flex justify-center mt-6">
          <Link href="/loop" className="font-mono text-[11px] uppercase tracking-[0.18em] text-violet hover:text-violet-2 transition-colors">
            {t({ en: "Open the loop ↗", zh: "打开循环 ↗" })}
          </Link>
        </div>
      </Section>

      {/* §08 — Risks */}
      <Section section={byNum("08")}>
        <div className="grid md:grid-cols-2 gap-3">
          {RISKS.slice(0, 6).map((r) => (
            <Link
              key={r.slug}
              href={`/risks#${r.slug}`}
              className="block panel p-5 hover:border-coral/40 transition-colors group"
              style={{ borderLeft: "2px solid rgba(255,122,107,0.7)" }}
            >
              <div className="flex items-baseline justify-between mb-2">
                <span className="micro text-coral">⚠ {r.severity}</span>
                <span className="micro text-dim">#{r.slug}</span>
              </div>
              <div className="monumental text-lg text-text group-hover:text-coral transition-colors leading-tight mb-1">
                {t(r.title)}
              </div>
              <p className="text-text-2 text-[13.5px] leading-relaxed line-clamp-3">{t(r.body)}</p>
            </Link>
          ))}
        </div>
        <div className="flex justify-center mt-6">
          <Link href="/risks" className="font-mono text-[11px] uppercase tracking-[0.18em] text-coral hover:opacity-80 transition-opacity">
            {t({ en: "All failure modes ↗", zh: "全部失效模式 ↗" })}
          </Link>
        </div>
      </Section>

      {/* §09 — Civilization OS */}
      <Section section={byNum("09")}>
        <LayerStack />
        <div className="flex justify-center mt-6">
          <Link href="/layers" className="font-mono text-[11px] uppercase tracking-[0.18em] text-emerald hover:text-emerald-2 transition-colors">
            {t({ en: "Inspect the kernel ↗", zh: "查看内核 ↗" })}
          </Link>
        </div>
      </Section>

      {/* ─────────── FINAL SEQUENCE ─────────── */}
      <section className="relative overflow-hidden border-b border-line/70">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <div
            className="absolute bottom-[-300px] left-1/2 -translate-x-1/2 w-[1200px] h-[1200px] rounded-full opacity-30"
            style={{ background: "radial-gradient(closest-side, rgba(62,216,163,0.32), transparent 70%)" }}
          />
        </div>
        <div className="mx-auto max-w-[1500px] px-6 pt-24 md:pt-36 pb-28 md:pb-44 relative space-y-12 md:space-y-16">
          <Reveal>
            <div className="monumental text-text text-[clamp(32px,5vw,68px)] leading-[1.1] max-w-4xl text-balance">
              {t({ en: "For the first time in history…", zh: "历史上第一次……" })}
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="monumental emerald-glow text-text text-[clamp(40px,7vw,96px)] leading-[1.05] max-w-5xl tracking-monumental text-balance">
              {t({ en: "Civilization can see itself.", zh: "文明能够看见自己。" })}
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="monumental text-text text-[clamp(32px,5vw,68px)] leading-[1.1] max-w-4xl text-balance">
              {t({ en: "And once civilization understands itself…", zh: "而当文明理解自身之后……" })}
            </div>
          </Reveal>
          <Reveal delay={0.45}>
            <div className="monumental violet-glow text-text text-[clamp(40px,7vw,96px)] leading-[1.05] max-w-5xl tracking-monumental text-balance">
              {t({ en: "It may begin redesigning itself.", zh: "它可能开始重构自身。" })}
            </div>
          </Reveal>

          <Reveal delay={0.6}>
            <div className="pt-16 border-t border-line/60">
              <div className="micro text-neural mb-3">{t({ en: "Status", zh: "状态" })}</div>
              <h2 className="monumental neural-glow text-[clamp(48px,10vw,160px)] leading-[0.94] tracking-monumental text-text text-balance">
                {t({
                  en: "META-CIVILIZATION HAS BEGUN.",
                  zh: "元文明时代已经开始。",
                })}
              </h2>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

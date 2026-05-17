"use client";
import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";

const BEATS: { lead: { en: string; zh: string }; trail?: { en: string; zh: string } }[] = [
  { lead: { en: "For thousands of years…", zh: "数千年来……" } },
  { lead: { en: "Fire. Agriculture. Empires. Writing. Religion. Industry. Electricity. Computers. AI.", zh: "火。农业。帝国。文字。宗教。工业。电力。计算机。AI。" } },
  { lead: { en: "Civilization evolved.", zh: "文明不断演化。" } },
  { lead: { en: "But civilization did not understand itself.", zh: "但文明并不真正理解自己。" } },
  { lead: { en: "Now it begins to model itself.", zh: "现在，它开始建模自身。" } },
];

export default function OpeningSequence() {
  const { t } = useLang();

  return (
    <section className="relative overflow-hidden border-b border-line/70">
      {/* Radial halo */}
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-[-300px] left-1/2 -translate-x-1/2 w-[1100px] h-[1100px] rounded-full opacity-25"
          style={{ background: "radial-gradient(closest-side, rgba(94,137,255,0.45), transparent 70%)" }}
        />
      </div>

      <div className="mx-auto max-w-[1500px] px-6 pt-24 md:pt-36 pb-24 md:pb-36 relative">
        <div className="space-y-10 md:space-y-14">
          {BEATS.map((beat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30%" }}
              transition={{ duration: 0.9, delay: i * 0.06, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="monumental text-text text-balance text-[clamp(28px,4vw,52px)] leading-[1.1] max-w-4xl"
            >
              {t(beat.lead)}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 1.4, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mt-20 md:mt-28"
        >
          <div className="micro text-neural mb-4">{t({ en: "And so —", zh: "于是——" })}</div>
          <h1 className="monumental neural-glow text-[clamp(56px,11vw,180px)] leading-[0.92] tracking-monumental text-text">
            {t({ en: "META-", zh: "元" })}
          </h1>
          <h1 className="monumental neural-glow text-[clamp(56px,11vw,180px)] leading-[0.92] tracking-monumental text-text">
            {t({ en: "CIVILIZATION", zh: "文明" })}
          </h1>
          <div className="mt-10 max-w-3xl">
            <p className="font-display italic text-[20px] md:text-[26px] text-muted leading-snug text-pretty">
              {t({
                en: "Civilization has begun to study itself.",
                zh: "文明第一次开始研究自己。",
              })}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

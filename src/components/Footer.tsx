"use client";
import Link from "next/link";
import { useLang } from "@/lib/i18n";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="border-t border-line/70 mt-20 relative">
      <div className="mx-auto max-w-[1500px] px-6 py-14 grid grid-cols-2 md:grid-cols-5 gap-8 text-sm">
        <div className="col-span-2 md:col-span-2 space-y-3">
          <div className="monumental text-xl text-text">{t({ en: "META-CIVILIZATION", zh: "元文明" })}</div>
          <p className="text-muted leading-relaxed max-w-md text-[14px]">
            {t({
              en: "Civilization has begun to study itself. A bilingual planetary-scale archive of the recursive moment when AI, computation, simulation, and global networks let civilization model and redesign itself.",
              zh: "文明第一次开始研究自己。一份双语行星级档案——AI、计算、模拟与全球网络让文明开始为自身建模并重构自身的那一时刻。",
            })}
          </p>
        </div>
        <div className="space-y-2">
          <h5 className="micro text-dim">{t({ en: "Atlas", zh: "图册" })}</h5>
          <ul className="space-y-1">
            <li><Link href="/layers" className="text-text hover:text-emerald transition-colors">{t({ en: "Civilization OS layers", zh: "文明操作系统层级" })}</Link></li>
            <li><Link href="/loop"   className="text-text hover:text-violet transition-colors">{t({ en: "The recursive loop", zh: "递归循环" })}</Link></li>
            <li><Link href="/risks"  className="text-text hover:text-coral transition-colors">{t({ en: "Failure modes", zh: "失效模式" })}</Link></li>
          </ul>
        </div>
        <div className="space-y-2">
          <h5 className="micro text-dim">{t({ en: "Index", zh: "目录" })}</h5>
          <ul className="space-y-1">
            <li><Link href="/#section-01" className="text-text hover:text-neural transition-colors">{t({ en: "What is meta-civilization", zh: "什么是元文明" })}</Link></li>
            <li><Link href="/#section-02" className="text-text hover:text-neural transition-colors">{t({ en: "Planetary senses", zh: "行星感知" })}</Link></li>
            <li><Link href="/#section-03" className="text-text hover:text-neural transition-colors">{t({ en: "Externalized memory", zh: "外化记忆" })}</Link></li>
            <li><Link href="/#section-09" className="text-text hover:text-neural transition-colors">{t({ en: "Civilization as software", zh: "文明软件化" })}</Link></li>
          </ul>
        </div>
        <div className="space-y-2">
          <h5 className="micro text-dim">{t({ en: "Series", zh: "系列" })}</h5>
          <ul className="space-y-1">
            <li><a href="https://psyverse.fun" className="text-text hover:text-neural transition-colors">psyverse.fun</a></li>
            <li><a href="https://psyverse.fun/atlas.html" className="text-text hover:text-neural transition-colors">{t({ en: "Atlas", zh: "图册" })}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line/70">
        <div className="mx-auto max-w-[1500px] px-6 py-5 flex flex-wrap items-center justify-between gap-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-dim">
          <span>{t({ en: "v01 · 2026", zh: "v01 · 2026" })}</span>
          <span>{t({ en: "9 sections · planetary mirror", zh: "九章 · 行星之镜" })}</span>
          <span>{t({ en: "Bilingual EN · 中文", zh: "双语 EN · 中文" })}</span>
        </div>
      </div>
    </footer>
  );
}

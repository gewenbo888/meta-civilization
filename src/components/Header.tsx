"use client";
import Link from "next/link";
import LangToggle from "./LangToggle";
import { useLang } from "@/lib/i18n";

export default function Header() {
  const { t } = useLang();
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1500px] items-center justify-between px-6 py-3 md:py-4">
        <Link href="/" className="flex items-center gap-3 group">
          <span className="relative inline-flex h-8 w-8 items-center justify-center">
            <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
              <g fill="none" stroke="currentColor" strokeWidth="0.7" className="text-neural" opacity=".85">
                <circle cx="16" cy="16" r="11" className="animate-spin-slow" style={{ transformOrigin: "16px 16px" }}/>
                <circle cx="16" cy="16" r="7"/>
                <circle cx="16" cy="16" r="3"/>
              </g>
              <circle cx="16" cy="16" r="1.6" fill="currentColor" className="text-emerald animate-pulse-slow"/>
              <g fill="currentColor" className="text-violet" opacity=".85">
                <circle cx="16" cy="5"  r="0.9"/>
                <circle cx="27" cy="16" r="0.9"/>
                <circle cx="16" cy="27" r="0.9"/>
                <circle cx="5"  cy="16" r="0.9"/>
              </g>
            </svg>
          </span>
          <div className="leading-tight">
            <div className="monumental text-[18px] md:text-[20px] tracking-tightest text-text">
              {t({ en: "META-CIVILIZATION", zh: "元文明" })}
            </div>
            <div className="micro text-dim">
              {t({ en: "Civilization studying itself · bilingual archive", zh: "文明研究自己 · 双语档案" })}
            </div>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          <Link href="/#sections" className="hover:text-neural transition-colors">{t({ en: "Sections", zh: "章节" })}</Link>
          <Link href="/layers"    className="hover:text-emerald transition-colors">{t({ en: "Civ-OS Layers", zh: "文明OS层级" })}</Link>
          <Link href="/loop"      className="hover:text-violet transition-colors">{t({ en: "The Loop", zh: "递归循环" })}</Link>
          <Link href="/risks"     className="hover:text-coral transition-colors">{t({ en: "Failure Modes", zh: "失效模式" })}</Link>
        </nav>
        <LangToggle />
      </div>
    </header>
  );
}

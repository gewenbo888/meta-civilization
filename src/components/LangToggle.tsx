"use client";
import { useLang } from "@/lib/i18n";

export default function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div className="flex items-center border border-line/80 rounded-sm overflow-hidden font-mono text-[11px] tracking-[0.14em] uppercase">
      <button
        onClick={() => setLang("en")}
        className={`px-2.5 py-1 transition-colors ${
          lang === "en" ? "bg-neural text-bg" : "text-muted hover:text-text"
        }`}
      >EN</button>
      <button
        onClick={() => setLang("zh")}
        className={`px-2.5 py-1 transition-colors ${
          lang === "zh" ? "bg-neural text-bg" : "text-muted hover:text-text"
        }`}
      >中文</button>
    </div>
  );
}

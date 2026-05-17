"use client";
import { useLang } from "@/lib/i18n";

const STAGES: { num: string; label: { en: string; zh: string }; sub: { en: string; zh: string }; color: string }[] = [
  { num: "01", color: "#5e89ff", label: { en: "Oral tradition", zh: "口传" },         sub: { en: "~50,000 BCE", zh: "约公元前 5 万年" } },
  { num: "02", color: "#5e89ff", label: { en: "Writing", zh: "文字" },                 sub: { en: "−3500", zh: "前 3500" } },
  { num: "03", color: "#5e89ff", label: { en: "Libraries", zh: "图书馆" },             sub: { en: "−330", zh: "前 330" } },
  { num: "04", color: "#3ed8a3", label: { en: "Printing press", zh: "印刷术" },       sub: { en: "1450", zh: "1450" } },
  { num: "05", color: "#3ed8a3", label: { en: "Databases", zh: "数据库" },             sub: { en: "1970s", zh: "1970 年代" } },
  { num: "06", color: "#3ed8a3", label: { en: "Cloud storage", zh: "云存储" },         sub: { en: "2006", zh: "2006" } },
  { num: "07", color: "#a47df4", label: { en: "Vector embeddings", zh: "嵌入向量" },   sub: { en: "2013", zh: "2013" } },
  { num: "08", color: "#a47df4", label: { en: "Foundation models", zh: "基础模型" },   sub: { en: "2020 →", zh: "2020 →" } },
];

export default function MemoryPipeline() {
  const { t } = useLang();
  return (
    <div className="border border-line bg-bg-2/40 p-6 md:p-8 rounded-sm">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-line">
        {STAGES.map((s) => (
          <div key={s.num} className="bg-bg p-4" style={{ borderTop: `2px solid ${s.color}` }}>
            <div className="font-mono text-[10.5px] uppercase tracking-[0.2em]" style={{ color: s.color }}>
              {s.num} · {t(s.sub)}
            </div>
            <div className="monumental text-[18px] md:text-[20px] text-text mt-1 leading-tight">{t(s.label)}</div>
          </div>
        ))}
      </div>
      <div className="micro text-dim mt-4 font-mono">
        {t({
          en: "Each step compresses the previous one by ≥10×. Foundation models compress the open-web corpus by ~10⁵.",
          zh: "每一步都把上一步压缩 ≥10 倍。基础模型把公开网络语料压缩约 10⁵ 倍。",
        })}
      </div>
    </div>
  );
}

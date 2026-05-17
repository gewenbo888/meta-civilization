import type { Bi } from "./i18n";

export type SectionNode = {
  num: string;            // "00" – "09" / "F"
  slug: string;
  accent: "neural" | "emerald" | "violet" | "cyan" | "coral" | "amber";
  eyebrow: Bi;
  headline: Bi;
  pull: Bi;               // big quote
  body: Bi[];             // 1-3 bilingual paragraphs
  bullets?: Bi[];         // accompanying short list
  closing?: Bi;           // optional final pulled line
};

export type LayerNode = {
  num: string;
  name: Bi;
  blurb: Bi;
  accent: "neural" | "emerald" | "violet" | "cyan" | "coral" | "amber";
};

export type RiskNode = {
  slug: string;
  title: Bi;
  body: Bi;
  severity: "high" | "extreme" | "structural";
};

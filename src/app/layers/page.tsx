"use client";
import { useLang } from "@/lib/i18n";
import LayerStack from "@/components/LayerStack";

export default function LayersPage() {
  const { t } = useLang();
  return (
    <section className="mx-auto max-w-[1500px] px-6 py-12 md:py-16">
      <div className="mb-10">
        <div className="micro text-emerald mb-2">§ {t({ en: "Civilization OS", zh: "文明操作系统" })}</div>
        <h1 className="monumental emerald-glow text-[clamp(40px,7vw,96px)] leading-[0.97] tracking-monumental text-text text-balance max-w-5xl">
          {t({ en: "The kernel of civilization.", zh: "文明的内核。" })}
        </h1>
        <p className="font-display italic text-[20px] md:text-[24px] text-muted leading-snug max-w-3xl mt-5">
          {t({
            en: "Nine layers, from atoms to recursion. Each layer's design choices propagate upward and constrain everything above it. The Civilization OS framing is not a metaphor — it is a kernel architecture.",
            zh: "九层，从原子到递归。每一层的设计选择都会向上传导，约束其上的一切。\"文明操作系统\" 不是比喻——它是一份内核架构。",
          })}
        </p>
      </div>

      <LayerStack />

      <div className="mt-14 panel p-6 max-w-3xl">
        <div className="micro text-emerald mb-3">{t({ en: "Why this framing matters", zh: "为何这一框架重要" })}</div>
        <p className="text-text-2 text-[15.5px] leading-relaxed">
          {t({
            en: "Older civilizations could optimize a few high-friction surfaces — laws, taxes, infrastructure. The Civilization OS framing exposes more layers and lower-level abstractions. You can change the protocol stack. You can rewrite the coordination layer. You can swap the cognitive substrate. The cost is high; the abstraction is correct. There is no production rollback button.",
            zh: "旧式文明只能优化少数几处高摩擦表面——法律、税收、基础设施。文明操作系统的框架，暴露出更多层、更低级的抽象。你可以改写协议栈。你可以重写协调层。你可以换掉认知基底。代价很高；抽象是对的。生产环境里，没有回滚按钮。",
          })}
        </p>
      </div>
    </section>
  );
}

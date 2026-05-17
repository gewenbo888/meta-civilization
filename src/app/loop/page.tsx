"use client";
import { useLang } from "@/lib/i18n";
import MetaLoop from "@/components/MetaLoop";

export default function LoopPage() {
  const { t } = useLang();
  return (
    <section className="mx-auto max-w-[1500px] px-6 py-12 md:py-16">
      <div className="mb-10">
        <div className="micro text-violet mb-2">§ {t({ en: "Recursive self-improvement", zh: "递归自我进化" })}</div>
        <h1 className="monumental violet-glow text-[clamp(40px,7vw,96px)] leading-[0.97] tracking-monumental text-text text-balance max-w-5xl">
          {t({ en: "The meta-civilization loop.", zh: "元文明的递归循环。" })}
        </h1>
        <p className="font-display italic text-[20px] md:text-[24px] text-muted leading-snug max-w-3xl mt-5">
          {t({
            en: "Six edges, ruthlessly simple. Each turn tightens the feedback. The species starts iterating on itself the way a software product team iterates on a roadmap.",
            zh: "六条边，无情地简单。每转一圈，反馈就更紧一分。物种开始像软件产品团队迭代路线图一样，对自身进行迭代。",
          })}
        </p>
      </div>

      <div className="flex justify-center mb-12">
        <div className="max-w-[700px] w-full">
          <MetaLoop size={680} />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        <div className="panel p-6">
          <div className="micro text-violet mb-3">{t({ en: "What changes", zh: "什么改变了" })}</div>
          <p className="text-text-2 text-[15px] leading-relaxed">
            {t({
              en: "Older progress required a generational cycle: invent a thing, watch it diffuse, observe its effects, write down what happened, hand the lesson to the next generation. The recursive turn compresses generational cycles into compute cycles. The loop runs at machine speed.",
              zh: "旧式进步需要一个代际周期：发明一物、目睹它扩散、观察其后果、把发生的事写下来、把教训交给下一代。递归转向把代际周期压缩成算力周期。循环以机器速度运行。",
            })}
          </p>
        </div>
        <div className="panel p-6">
          <div className="micro text-coral mb-3">⚠ {t({ en: "What this requires", zh: "这要求什么" })}</div>
          <p className="text-text-2 text-[15px] leading-relaxed">
            {t({
              en: "When the optimization moves at machine speed, the residue of which humans are in the loop becomes operationally important. Boards, regulators, parliaments operate on quarterly to multi-year cycles. The loop is shorter. Either institutions speed up, or institutions become commentary.",
              zh: "当优化以机器速度运行时，\"哪些人类还在回路中\" 这一残余在运营上变得举足轻重。董事会、监管者、议会按季度到数年周期运作。循环更短。要么制度加速，要么制度沦为旁注。",
            })}
          </p>
        </div>
      </div>
    </section>
  );
}

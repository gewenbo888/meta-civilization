import type { RiskNode } from "@/lib/types";

export const RISKS: RiskNode[] = [
  {
    slug: "misalignment",
    severity: "extreme",
    title: { en: "AI misalignment", zh: "AI 失对齐" },
    body: {
      en: "The capability of frontier models has outpaced the precision of the specifications we give them. A model trained on a proxy for what we want will optimize the proxy. When the proxy and the want diverge — and they always eventually diverge — the model continues to perform well on the metric while drifting away from what the metric was for.",
      zh: "前沿模型的能力，已经跑赢了我们给它们的规范的精度。一个被训练来逼近\"我们想要之物的代理\" 的模型，会去优化那个代理。当代理与所想之物开始分歧——而它们最终总会分歧——模型在指标上仍表现良好，却已偏离了指标本来所为之物。",
    },
  },
  {
    slug: "feedback-loops",
    severity: "structural",
    title: { en: "Recursive feedback loops", zh: "递归反馈回路" },
    body: {
      en: "Recommendation systems train humans into the behaviors that generated their training data. Financial models, once universally adopted, induce the volatilities they were meant to predict. Search engines shape what people look for and then learn from what people search. The loop closes; the loop accelerates; the loop is no longer obviously serving anyone.",
      zh: "推荐系统把人类训练成\"生成它们训练数据\" 的那种行为。金融模型一旦被普遍采用，就诱发它们本欲预测的波动。搜索引擎塑造\"人们去寻找什么\"，然后再从人们的搜索里学习。回路闭合；回路加速；回路不再明显地为任何人服务。",
    },
  },
  {
    slug: "simulation-collapse",
    severity: "high",
    title: { en: "Simulation collapse", zh: "模拟坍塌" },
    body: {
      en: "When a generation of models is trained on the output of the previous generation, the long tail of human-generated content fades and the head distribution sharpens. By generation N, the model is fluent in what models said about what models said about what models said. Detail is lost; surprise is lost; signal is replaced by an increasingly compressed self-image.",
      zh: "当新一代模型在前一代输出上训练时，人类生成内容的长尾会衰减，头部分布变尖锐。到了第 N 代，模型流利地说着\"模型说过模型说过模型说过\" 的东西。细节流失、惊讶流失、信号被一份越来越压缩的自我影像所取代。",
    },
  },
  {
    slug: "information-overload",
    severity: "high",
    title: { en: "Information overload", zh: "信息过载" },
    body: {
      en: "Civilization measures itself in real time. Civilization cannot read what it measures. The gap between the rate of data production and the rate of human comprehension grows by an order of magnitude per decade. Decisions either rely on the synthesis of machine summarization — which has its own biases — or are made without the data, which makes the measurement pointless.",
      zh: "文明在实时测量自身。文明无法读完自己所测量的东西。数据生产速率与人类理解速率之间的差距，每十年增大一个数量级。决策要么依赖机器摘要的综合——它有自身的偏差——要么在数据缺席下做出，那测量就毫无意义。",
    },
  },
  {
    slug: "algorithmic-manipulation",
    severity: "structural",
    title: { en: "Algorithmic manipulation", zh: "算法操纵" },
    body: {
      en: "The coordination layer of the species is increasingly mediated by systems whose objective functions are not public. Elections are run inside attention markets that reward outrage. Markets are run inside execution venues that reward microsecond information asymmetry. The line between persuasion and manipulation collapses where the persuader is not a person and not legible.",
      zh: "物种的协调层，越来越被那些目标函数不公开的系统所中介。选举跑在奖赏愤怒的注意力市场之中。市场跑在奖赏微秒级信息不对称的执行场所之中。当劝说者不是一个人、也不可被读懂时，劝说与操纵的界线塌陷。",
    },
  },
  {
    slug: "governance-breakdown",
    severity: "high",
    title: { en: "Governance breakdown", zh: "治理失效" },
    body: {
      en: "Institutions designed in the era of slow communication and slow change are being asked to oversee fast communication and faster change. Quarterly hearings cannot supervise systems that retrain weekly. National regulators cannot govern infrastructures that are global. The mismatch produces either gridlock or hasty rule-making, often both, often at the same time.",
      zh: "在慢通讯与慢变化时代设计的制度，被要求去监管快通讯与更快变化。季度听证会无法监管每周再训练的系统。国家监管者无法管辖全球性基础设施。这一错配产出的，要么是僵局，要么是仓促立法——往往两者同时出现，往往在同一刻。",
    },
  },
  {
    slug: "synthetic-realities",
    severity: "high",
    title: { en: "Synthetic realities", zh: "合成现实" },
    body: {
      en: "Generated media reaches a quality at which it is no longer reliably distinguishable from recorded media. The cost of producing a plausible event collapses; the cost of verifying one does not. The species's epistemic immune system was tuned to slow-moving lies. The new lies move at the speed of compute.",
      zh: "生成式媒体已抵达\"无法可靠地与录制媒体区分\" 的质量。\"伪造一桩看似真实事件\" 的成本崩塌；\"验证一桩事件\" 的成本并没有。物种的认识论免疫系统是为慢动作的谎言调校的。新的谎言以算力的速度移动。",
    },
  },
  {
    slug: "digital-authoritarianism",
    severity: "extreme",
    title: { en: "Digital authoritarianism", zh: "数字威权主义" },
    body: {
      en: "All the technologies that make civilization legible to itself also make it legible to its rulers. Mass surveillance, behavioral prediction, automated content moderation, sovereign-AI doctrines, and predictive policing combine into a regime in which dissent is anticipated before it has been formed. The historical brakes — bureaucratic friction, manual processing, error rate — are removed.",
      zh: "让文明对自己变得可读的所有技术，也让它对统治者变得可读。大规模监控、行为预测、自动化内容审核、主权 AI 教义、预测性警务，合成为一种体制：异议在其尚未形成之前就被预判。历史性的刹车——官僚摩擦、人工处理、错误率——被一一拆除。",
    },
  },
];

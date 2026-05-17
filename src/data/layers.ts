import type { LayerNode } from "@/lib/types";

export const LAYERS: LayerNode[] = [
  {
    num: "01",
    accent: "amber",
    name: { en: "Physical layer",   zh: "物理层" },
    blurb: {
      en: "Atoms. Land, water, minerals, bodies. The substrate every layer above is computing on top of. Climate is this layer's slow-time variable; agriculture and resource extraction are its fast-time variables.",
      zh: "原子。土地、水、矿物、身体。其上每一层都依其计算。气候是这一层的慢变量；农业与资源开采是它的快变量。",
    },
  },
  {
    num: "02",
    accent: "coral",
    name: { en: "Energy layer",     zh: "能源层" },
    blurb: {
      en: "The exergy flow available to the rest of the stack. Carbon, fission, fusion, solar, wind, grid. Every higher layer pays an energy tax — datacenters now eat 1.5 percent of global electricity, and the curve is steep.",
      zh: "可供其上各层使用的㶲流。碳、裂变、聚变、太阳、风、电网。其上每一层都要交一份能源税——数据中心如今吃掉全球用电的 1.5%，曲线陡峭。",
    },
  },
  {
    num: "03",
    accent: "cyan",
    name: { en: "Compute layer",    zh: "算力层" },
    blurb: {
      en: "GPU clusters, ASICs, TPU pods, quantum prototypes. The arithmetic substrate. Where the species's strategic high ground has migrated in the past decade and where the contest for it is loudest.",
      zh: "GPU 集群、ASIC、TPU、量子原型机。算术基底。过去十年，物种的战略高地迁徙至此，而对其的争夺也最为响亮。",
    },
  },
  {
    num: "04",
    accent: "neural",
    name: { en: "Network layer",    zh: "网络层" },
    blurb: {
      en: "Fiber, submarine cable, satellites, last-mile radio. The transport over which information moves between compute. Bandwidth growth has outpaced compute growth two-to-one for forty years and shows no sign of saturating.",
      zh: "光纤、海缆、卫星、末端无线。信息在算力之间流动所凭借的运输层。带宽增长四十年来以二比一的比例胜过算力增长，且看不到饱和迹象。",
    },
  },
  {
    num: "05",
    accent: "emerald",
    name: { en: "Information layer", zh: "信息层" },
    blurb: {
      en: "Files, databases, knowledge graphs, embeddings, the public web, private corpora. The civilization's externalized memory considered as a queryable structure rather than as a substance. Where institutions store what they remember.",
      zh: "文件、数据库、知识图谱、嵌入、公网、私有语料。文明被外化的记忆，作为\"可查询结构\" 而非作为\"物质\" 来看待。机构记忆所储之处。",
    },
  },
  {
    num: "06",
    accent: "violet",
    name: { en: "Intelligence layer", zh: "智能层" },
    blurb: {
      en: "Foundation models, agentic systems, classical optimization, the human cognitive substrate. The layer at which information becomes inference. The contested layer of the 2020s.",
      zh: "基础模型、智能体系统、经典优化、人类认知基底。在这一层，信息变成推理。2020 年代被争夺最烈的一层。",
    },
  },
  {
    num: "07",
    accent: "violet",
    name: { en: "Simulation layer", zh: "模拟层" },
    blurb: {
      en: "Digital twins, world models, synthetic societies, agent-based economies. Where actions are rehearsed before they touch reality. The strategic high ground above intelligence, because owning the model of the world is owning the option set.",
      zh: "数字孪生、世界模型、合成社会、智能体经济。行动在触达现实之前被排练之处。位于智能层之上的战略高地——因为拥有\"对世界的模型\"，就是拥有期权集。",
    },
  },
  {
    num: "08",
    accent: "neural",
    name: { en: "Coordination layer", zh: "协调层" },
    blurb: {
      en: "Markets, governments, contracts, social protocols, governance APIs. Where decisions get aggregated across humans and machines. Most of civilization's known failure modes — bubbles, wars, regulatory captures — live in this layer.",
      zh: "市场、政府、合约、社会协议、治理 API。决策在人与机器之间被聚合之处。文明已知的失效模式——泡沫、战争、监管俘获——大多住在这一层。",
    },
  },
  {
    num: "09",
    accent: "neural",
    name: { en: "Meta-civilization layer", zh: "元文明层" },
    blurb: {
      en: "The recursive layer. Where civilization observes the eight layers below it, models them, and steers them. It is the youngest layer, the most fragile, and the one with the highest leverage on the rest of the stack.",
      zh: "递归层。文明在此观察其下八层、对它们建模、对它们操舵。它是最年轻的一层、最脆的一层，也是对栈中其余部分杠杆最高的一层。",
    },
  },
];

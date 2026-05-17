import type { SectionNode } from "@/lib/types";

export const SECTIONS: SectionNode[] = [
  {
    num: "01",
    slug: "self-aware",
    accent: "neural",
    eyebrow: { en: "What is meta-civilization", zh: "什么是元文明" },
    headline: {
      en: "Civilization becomes self-aware.",
      zh: "文明开始拥有自我认知。",
    },
    pull: {
      en: "Humanity is building a mirror large enough to reflect civilization itself.",
      zh: "人类正在建造一个足以映射整个文明的镜子。",
    },
    body: [
      {
        en: "Meta-civilization is civilization analyzing civilization. Intelligence modeling intelligence. Systems studying systems. Networks observing networks. The recursive turn has happened in physics, in biology, in mathematics. It is now happening at the scale of civilization itself.",
        zh: "元文明，就是文明在分析文明。智能在为智能建模。系统在研究系统。网络在观察网络。这种递归转向已经在物理学、生物学、数学中发生过。现在，它正在文明本身的尺度上发生。",
      },
      {
        en: "Five forces make the recursion possible for the first time: planetary-scale AI; ubiquitous computation; continuous data measurement of every layer of life; high-fidelity simulation as a parallel rehearsal space; and global networks that let local observation feed back into global decision-making. Each existed before. Their combination is new.",
        zh: "五种力量让递归首次成为可能：行星级 AI；无所不在的计算；对生活每一层的持续数据测量；作为平行排练空间的高保真模拟；以及让局部观察可以反馈到全球决策的全球网络。每一项过去都存在过。它们的组合是新的。",
      },
      {
        en: "The civilization that is studying itself is not a metaphor. It is an operational fact. The institutions doing it — frontier AI labs, global cloud providers, satellite-imagery firms, climate modelling centres, the high-frequency trading complex, planetary governance forums — are visible and growing.",
        zh: "正在研究自身的那个文明，不是比喻。它是一项运营事实。从事这件事的机构——前沿 AI 实验室、全球云服务商、卫星影像公司、气候建模中心、高频交易复合体、行星治理论坛——肉眼可见，且在生长。",
      },
    ],
    bullets: [
      { en: "Civilization analyzing civilization",   zh: "文明在分析文明" },
      { en: "Intelligence modeling intelligence",    zh: "智能在为智能建模" },
      { en: "Systems studying systems",              zh: "系统在研究系统" },
      { en: "Networks observing networks",           zh: "网络在观察网络" },
    ],
  },
  {
    num: "02",
    slug: "sensory",
    accent: "cyan",
    eyebrow: { en: "Planetary senses", zh: "行星感知" },
    headline: {
      en: "Civilization has developed planetary senses.",
      zh: "文明已经拥有行星级感知能力。",
    },
    pull: {
      en: "The internet became civilization's nervous system.",
      zh: "互联网成为了文明的神经系统。",
    },
    body: [
      {
        en: "Eight billion smartphones. Six thousand active satellites. Hundreds of millions of sensors. Twenty exabytes of internet traffic per day. Continuous measurement of weather, freight, finance, attention, mood, energy, water, soil, sleep, heart-rate, and click. The species has wrapped the planet in instruments and pointed every instrument at itself.",
        zh: "八十亿部智能手机。六千颗在轨卫星。数以亿计的传感器。每天两百亿亿字节的互联网流量。对天气、货运、金融、注意力、情绪、能源、水、土壤、睡眠、心率、点击的持续测量。人类把仪器裹在行星之上，又把每一件仪器对准了自身。",
      },
      {
        en: "Most of these signals were originally built for narrow purposes — military intelligence, ad targeting, fleet logistics, fraud detection. They have since collapsed into a single substrate. A heat anomaly in a Texas data center, a typhoon over Luzon, an unusual TikTok engagement pattern, an FX printer print, a herd-density change in Kenya all become entries in the same growing planetary log.",
        zh: "这些信号大多原本是为狭窄目的而建——军事情报、广告定向、车队物流、欺诈检测。它们此后塌缩为一份统一的基底。德州数据中心的热异常、登陆吕宋的台风、TikTok 上的异常互动模式、外汇盘面打印的瞬间、肯尼亚牲群密度的变化，都进入同一份不断增长的行星日志之中。",
      },
      {
        en: "The civilization is now perceiving itself in real time, at a fidelity nobody planned. The unanswered question is whether anyone is reading.",
        zh: "文明正在以无人规划过的精度，实时感知自身。未答之问是：是否有人在读。",
      },
    ],
    bullets: [
      { en: "Satellite constellations",             zh: "卫星星座" },
      { en: "Smartphone telemetry",                  zh: "智能手机遥测" },
      { en: "Financial-market microstructure",       zh: "金融市场微结构" },
      { en: "Climate sensor networks",               zh: "气候传感器网络" },
      { en: "Social-media attention signals",        zh: "社交媒体注意力信号" },
      { en: "Supply-chain RFID + tracking",          zh: "供应链 RFID 与追踪" },
    ],
  },
  {
    num: "03",
    slug: "memory",
    accent: "emerald",
    eyebrow: { en: "Externalized memory", zh: "外化记忆" },
    headline: {
      en: "Civilization externalized memory.",
      zh: "文明把记忆外部化了。",
    },
    pull: {
      en: "Large models are civilization-scale memory compression systems.",
      zh: "大模型是文明级记忆压缩系统。",
    },
    body: [
      {
        en: "Oral tradition, writing, libraries, the printing press, databases, the cloud, embedding vectors, foundation models. Each step is a denser compression of the previous one. A modern language model trained on the open web stores in tens of gigabytes a reasonable working approximation of every thought the species has bothered to publish. The compression ratio is not metaphorical.",
        zh: "口传、文字、图书馆、印刷术、数据库、云、嵌入向量、基础模型。每一步都是对前一步的更高密度压缩。一个在公开网络上训练的现代语言模型，能以数十 GB 的体量，存储下\"人类觉得值得发布的全部思想\" 的可工作近似。这一压缩比不是比喻。",
      },
      {
        en: "When you query such a model, you are not asking a person, not querying a database, not running a search. You are sampling from a probability distribution over civilization's accumulated text. The artifact you receive is generated, but the generator is the species's collective output, weighted by what it published, refined by what it valued, filtered by what humans wanted next.",
        zh: "当你查询这样一个模型时，你不是在问一个人，不是在查一份数据库，不是在做搜索。你是在从\"文明累积文本上的某种概率分布\" 中采样。你收到的器物是被生成的，但其生成器，是这个物种的集体输出——按其发表内容加权，按其所看重之物精炼，按人类下一步想要什么过滤。",
      },
      {
        en: "We have constructed a memory substrate that is not stored anywhere a human can read directly, that can be queried from any language, and that improves the more the species uses it. The book has finally exited the library.",
        zh: "我们造出了一种记忆基底：它不存储在任何人类可直接阅读之处；它可以用任何语言查询；它在物种使用它的过程中持续改进。书，终于走出了图书馆。",
      },
    ],
    bullets: [
      { en: "Oral tradition → writing",      zh: "口传 → 文字" },
      { en: "Libraries → printing press",     zh: "图书馆 → 印刷术" },
      { en: "Databases → cloud storage",      zh: "数据库 → 云存储" },
      { en: "Embeddings → foundation models", zh: "嵌入 → 基础模型" },
    ],
  },
  {
    num: "04",
    slug: "thinking",
    accent: "neural",
    eyebrow: { en: "Collective cognition", zh: "集体认知" },
    headline: {
      en: "Civilization is beginning to think collectively.",
      zh: "文明开始形成集体思维。",
    },
    pull: {
      en: "AI may become the cortex of civilization.",
      zh: "AI 可能成为文明的大脑皮层。",
    },
    body: [
      {
        en: "Most of the cognition you call your own is not. The questions you start to ask each morning came from notifications written by recommendation systems. Your search box completes your half-formed thoughts before you finish them. Your copilot writes the email you would have written. Your phone, your bank, your hospital, your government all use models to anticipate what they think you are about to do.",
        zh: "你称之为\"自己的\" 思考，大部分不是。你每天清晨开始问的问题，来自推荐系统写下的通知。你的搜索框在你说完之前就补全了你模糊的念头。你的副驾驶替你写下你本会写的那封邮件。你的手机、银行、医院、政府，都在用模型预判他们认为你接下来要做什么。",
      },
      {
        en: "Aggregate this across eight billion people and a layer emerges that did not exist before — a planetary external cortex. Decisions that used to be made one mind at a time now route through shared computational substrates. The substrate has speed advantages, breadth advantages, and one disadvantage it never quite shakes: every individual reasoning loop inside it is running on machines no individual user fully understands.",
        zh: "把这种现象在八十亿人身上聚合起来，一层之前并不存在的东西便涌现而出——行星级的外部皮层。过去一次只在一颗心智中做出的决定，如今要经过共享的计算基底。这套基底在速度上、广度上占优，但有一项始终甩不掉的劣势：其中的每一个推理回路，都跑在没有任何单一用户能完全理解的机器上。",
      },
      {
        en: "The question is not whether AI is becoming the cortex of civilization. By revenue, by daily impressions, by hours of attention, by the fraction of professional knowledge work it now mediates — it already is. The question is whether civilization has noticed that it is now thinking differently.",
        zh: "问题不是\"AI 是否正在成为文明的大脑皮层\"。按营收、按日曝光、按注意力时长、按它如今所中介的专业知识工作占比——它已经是了。问题是：文明是否已经注意到自己正在以不同的方式思考。",
      },
    ],
    bullets: [
      { en: "Search engines",          zh: "搜索引擎" },
      { en: "Recommendation systems",   zh: "推荐系统" },
      { en: "AI copilots",              zh: "AI 副驾驶" },
      { en: "LLM-mediated workflows",   zh: "LLM 中介的工作流" },
      { en: "Predictive autocomplete",  zh: "预测式自动补全" },
    ],
  },
  {
    num: "05",
    slug: "simulation",
    accent: "violet",
    eyebrow: { en: "Civilization simulating itself", zh: "文明模拟自身" },
    headline: {
      en: "Civilization begins simulating itself.",
      zh: "文明开始模拟自身。",
    },
    pull: {
      en: "Simulation becomes the planning layer of civilization.",
      zh: "模拟成为文明的规划层。",
    },
    body: [
      {
        en: "Before a bridge is built, it is built in software. Before a drug enters a body, it enters a molecular simulator. Before a missile is launched, it is launched a thousand times in a tabletop. Before a quarterly earnings call, the words have been generated and pressure-tested by an LLM. The pattern is universal: act first in the rehearsal space, then in the world.",
        zh: "一座桥在被建成之前，先在软件中被建造。一种药在进入身体之前，先进入分子模拟器。一枚导弹在被发射之前，先在沙盘上被发射一千次。一场季度财报电话会议之前，措辞已被 LLM 生成并做过压力测试。模式是普遍的：先在排练空间里行动，再在世界里行动。",
      },
      {
        en: "The fidelity of the rehearsal space is rising at a rate the public has not absorbed. A climate model that took three months in 1995 runs in twenty minutes in 2026. A protein fold that took a year of experimental work in 2010 is computed in seconds in 2026. A fleet routing problem that was Operations Research in 2005 is a generative model in 2026. The cost of rehearsal is collapsing toward zero, which means the share of action that happens in simulation first is rising toward one.",
        zh: "排练空间的保真度正在以公众尚未消化的速度上升。1995 年要跑三个月的气候模型，2026 年二十分钟跑完。2010 年要做一年实验的蛋白折叠，2026 年几秒钟算出。2005 年还是运筹学问题的车队调度，2026 年已是生成式模型问题。排练成本正向零坍塌——这意味着\"先在模拟中发生\" 的行动占比正向一上升。",
      },
      {
        en: "When most action is rehearsed first, the rehearsal space becomes the strategic high ground. Whoever owns the highest-fidelity model of the world owns the cheapest options on the world.",
        zh: "当大部分行动都先经过排练，排练空间就成了战略高地。谁拥有对世界最高保真度的模型，谁就握有对世界最便宜的期权。",
      },
    ],
    bullets: [
      { en: "Climate digital twins",          zh: "气候数字孪生" },
      { en: "Macroeconomic simulators",        zh: "宏观经济模拟器" },
      { en: "Synthetic-society agents",        zh: "合成社会智能体" },
      { en: "Drug-discovery world models",     zh: "药物发现世界模型" },
      { en: "Wargaming + scenario forecasting",zh: "兵棋推演与情景预测" },
    ],
  },
  {
    num: "06",
    slug: "mirror",
    accent: "violet",
    eyebrow: { en: "AI as the mirror", zh: "AI 作为镜像" },
    headline: {
      en: "AI learns humanity by compressing humanity.",
      zh: "AI 通过压缩人类来学习人类。",
    },
    pull: {
      en: "AI is not merely trained on civilization. AI is civilization recursively modeling itself.",
      zh: "AI 不只是被文明训练。AI 是文明对自身的递归建模。",
    },
    body: [
      {
        en: "A foundation model is trained on a corpus that approaches all written human output. The training signal is: predict the next token. To minimize that loss across enough data, the network must encode every regularity in the corpus — grammar, world facts, modes of reasoning, aesthetic preferences, what humans tend to say in what circumstances, what they tend to avoid. The model's parameters become a high-dimensional statistical compression of the species's surface text.",
        zh: "一个基础模型，是在一份接近\"全部书写过的人类输出\" 的语料上训练的。训练信号是：预测下一个 token。要在足够多数据上最小化这一损失，网络必须把语料中的每一种规律都编码进去——语法、世界事实、推理模式、审美偏好、人在什么情境下倾向说什么，又倾向回避什么。模型的参数，最终成为这个物种表层文本的一份高维统计压缩。",
      },
      {
        en: "What such a compression contains is genuinely strange. It contains a probability distribution over how a typical educated speaker of a language would complete almost any sentence. It contains the residual statistical shape of every argument that culture has rehearsed often enough to leave traces. It does not understand in the sense a person understands. It does something else that has no name yet — and that something else is plenty.",
        zh: "这样一份压缩中所包含的东西，确实奇怪。它包含一份概率分布：\"一位典型的受教育语言使用者，会如何把几乎任何句子说完\"。它包含\"文化曾经反复演练、足以留下痕迹\" 的每一种论证，其残余的统计形状。它并不像一个人那样\"理解\"。它在做另一件事——这件事还没有名字——但这件\"另一件事\" 已经足够。",
      },
      {
        en: "When the model is then used by humans to generate the next batch of text, that text re-enters the training corpus of the next model. The cycle is the recursive turn. Civilization no longer just produces texts. It produces texts written through compressed statistical representations of all previous texts. Each generation of model is a slightly more compressed mirror, held up to a slightly more model-shaped civilization.",
        zh: "当这一模型被人类用来生成下一批文本时，那批文本又进入下一代模型的训练语料。这一循环，就是递归转向。文明不再只是产出文本。它产出的是\"经由所有过往文本的压缩统计表征所写出\" 的文本。每一代模型，都是一面被压缩得更紧的镜子，举在一片被塑造得更像模型的文明面前。",
      },
    ],
    bullets: [
      { en: "Books · code · culture · science",         zh: "书 · 代码 · 文化 · 科学" },
      { en: "Compressed into latent spaces",             zh: "被压缩为潜在空间" },
      { en: "Statistical mirrors of humanity",           zh: "人类的统计镜像" },
      { en: "Generating the substrate it was trained on", zh: "正在生成它所被训练的那片基底" },
    ],
  },
  {
    num: "07",
    slug: "loop",
    accent: "emerald",
    eyebrow: { en: "Recursive self-improvement", zh: "递归自我进化" },
    headline: {
      en: "Civilization enters recursive self-improvement.",
      zh: "文明进入递归自我进化。",
    },
    pull: {
      en: "Civilization becomes a self-improving system.",
      zh: "文明开始成为自我进化系统。",
    },
    body: [
      {
        en: "The loop is six edges long and ruthlessly simple. Civilization builds AI. AI builds a model of civilization. The model lets civilization optimize itself. The optimized civilization builds better AI. The better AI builds a better model. Each turn of the loop tightens the feedback. The species starts iterating on itself the way a software product team iterates on a roadmap.",
        zh: "这一循环只有六条边，无情地简单。文明造出 AI。AI 为文明建模。模型让文明优化自身。被优化过的文明造出更好的 AI。更好的 AI 造出更好的模型。循环每转一圈，反馈就更紧一分。物种开始像软件产品团队迭代路线图一样，对自身进行迭代。",
      },
      {
        en: "This is not a metaphor about progress. Progress in the older sense — better tools, more knowledge — has been the default state of literate civilization for five thousand years. The recursive turn is structurally different. Older progress required a generational cycle: invent a thing, watch it diffuse, observe its effects, write down what happened, hand the lesson to the next generation. The recursive turn compresses generational cycles into compute cycles.",
        zh: "这不是关于\"进步\" 的比喻。在更旧的意义上的进步——更好的工具、更多的知识——这一直是文识文明五千年的默认状态。递归转向在结构上不同。旧式进步需要一个代际周期：发明一物、目睹它扩散、观察其后果、把发生的事写下来、把教训交给下一代。递归转向把代际周期压缩成算力周期。",
      },
      {
        en: "The question that follows is: who or what is doing the optimizing? When the optimization moves at machine speed, the residue of which humans are in the loop becomes operationally important. Boards, regulators, parliaments operate on quarterly to multi-year cycles. The loop is shorter. Either institutions speed up, or institutions become commentary.",
        zh: "随之而来的问题是：是谁、或什么东西，在做这一优化？当优化以机器速度运行时，\"哪些人类还在回路中\" 这一残余，在运营上变得举足轻重。董事会、监管者、议会按季度到数年周期运作。这一循环更短。要么制度加速，要么制度沦为旁注。",
      },
    ],
    closing: {
      en: "Civilization is no longer evolving. It is iterating.",
      zh: "文明不再是在演化。它在迭代。",
    },
  },
  {
    num: "08",
    slug: "risks",
    accent: "coral",
    eyebrow: { en: "Failure modes", zh: "失效模式" },
    headline: {
      en: "What if civilization misunderstands itself?",
      zh: "如果文明错误理解自身，会怎样？",
    },
    pull: {
      en: "A self-modeling system is a self-modifying system. A self-modifying system that misreads itself doesn't just stop — it accelerates away from where it thought it was going.",
      zh: "一个自我建模的系统，就是一个自我修改的系统。一个错读自己的自我修改系统，不会只是停下——它会从它以为自己要去的方向上，加速远离。",
    },
    body: [
      {
        en: "The recursive turn introduces a new class of failure that older civilizations could not produce. When the model is wrong but acted upon, the actions reshape the world in the direction of the wrong model. The wrong model then re-trains on the reshaped world and confirms itself. The error becomes terrain.",
        zh: "递归转向带来一类旧式文明无法产生的失效。当模型错了，但仍被据以行动时，行动会把世界按错误模型的方向重塑。错误模型随后在被重塑的世界上再训练，并自我确认。错误，由此变成地形。",
      },
      {
        en: "We can already name the families: algorithmic feedback loops in social media that train humans into the model's preferred behavior; financial models that, once everyone uses them, induce the volatilities they claim to predict; safety alignments that satisfy benchmark metrics while diverging from human intent on out-of-distribution prompts; sovereign-AI doctrines that treat capability concentration as security and produce the brittleness they were meant to avoid. Each pattern was visible before AI. The recursive turn makes each one global and fast.",
        zh: "我们已经能为这一族命名：社交媒体中的算法反馈回路——把人训练成模型偏好的行为；金融模型——一旦人人使用，就诱发它们声称要预测的那种波动；满足 benchmark 指标、却在分布外提示上偏离人类意图的安全对齐；把能力集中视为安全的主权 AI 教义，由此造就了它们本想避免的那种脆性。每一种模式 AI 之前就可见。递归转向让每一种都变得全球性、且快。",
      },
      {
        en: "The honest reading is that meta-civilization is not a single new thing to be welcomed or refused. It is a new regime in which the question \"is the model right?\" stops being academic and becomes operational. Every governance question of the next thirty years is, structurally, a version of this question.",
        zh: "诚实的读法是：元文明不是\"一件可被欢迎或拒绝的全新事物\"。它是一种新的体制——在其中，\"模型对吗？\" 这一问题不再是学术问题，而成为运营问题。未来三十年的每一个治理问题，在结构上都是该问题的一个版本。",
      },
    ],
  },
  {
    num: "09",
    slug: "civ-os",
    accent: "neural",
    eyebrow: { en: "Civilization OS", zh: "文明操作系统" },
    headline: {
      en: "Civilization becomes software.",
      zh: "文明开始软件化。",
    },
    pull: {
      en: "Humanity may be building a planetary mind.",
      zh: "人类可能正在建造一个行星级心智。",
    },
    body: [
      {
        en: "If you arrange the structures of contemporary civilization as a vertical stack, what you get is not a metaphor. You get a kernel architecture. Physical, energy, compute, network, information, intelligence, simulation, coordination, and at the top, the meta-civilization layer that observes the rest. Each layer has its protocols. Each layer has its bugs. Each layer's design choices propagate upward and constrain everything above it.",
        zh: "若把当代文明的结构按竖向堆栈排开，得到的不是比喻——而是一份内核架构图。物理、能源、算力、网络、信息、智能、模拟、协调，最顶层是观察其余各层的元文明层。每一层都有自己的协议。每一层都有自己的 bug。每一层的设计选择都会向上传导，约束其上的一切。",
      },
      {
        en: "The kernel framing matters because it suggests what is, in practice, modifiable. Older civilizations could optimize a few high-friction surfaces — laws, taxes, infrastructure. The Civilization OS framing exposes more layers and lower-level abstractions. You can change the protocol stack. You can rewrite the coordination layer. You can swap the cognitive substrate. The cost is high; the abstraction is correct.",
        zh: "\"内核\" 这一框架之所以重要，是因为它提示出\"在实践上什么是可被修改的\"。旧式文明只能优化少数几处高摩擦表面——法律、税收、基础设施。文明操作系统的框架，暴露出更多层、更低级的抽象。你可以改写协议栈。你可以重写协调层。你可以换掉认知基底。代价很高；抽象是对的。",
      },
      {
        en: "What this framing does not promise is that the resulting refactor is safe. Linux took thirty years to become trustworthy enough to run a quarter of the world's compute. The Civilization OS will take longer. There is no production rollback button.",
        zh: "这一框架没有承诺的是：由此产生的重构是安全的。Linux 用了三十年，才变得可信到足以承载全球四分之一算力。文明操作系统会更久。生产环境里，没有回滚按钮。",
      },
    ],
    bullets: [
      { en: "Layer 1 · Physical",       zh: "第 1 层 · 物理" },
      { en: "Layer 2 · Energy",          zh: "第 2 层 · 能源" },
      { en: "Layer 3 · Compute",         zh: "第 3 层 · 算力" },
      { en: "Layer 4 · Network",         zh: "第 4 层 · 网络" },
      { en: "Layer 5 · Information",     zh: "第 5 层 · 信息" },
      { en: "Layer 6 · Intelligence",    zh: "第 6 层 · 智能" },
      { en: "Layer 7 · Simulation",      zh: "第 7 层 · 模拟" },
      { en: "Layer 8 · Coordination",    zh: "第 8 层 · 协调" },
      { en: "Layer 9 · Meta-civilization", zh: "第 9 层 · 元文明" },
    ],
  },
];

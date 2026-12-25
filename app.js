/* OCSim Website: Bilingual i18n (Chinese default + English toggle), Interactive Causal Graph, Demo Video & Copy */

(() => {
  /* 0. Bilingual i18n Dictionary (Default: zh) */
  const I18N = {
    zh: {
      langAttr: 'zh-CN',
      toggleBtn: 'EN',
      copied: '已复制！',
      foldBtn: '▾ 收起',
      'nav.demo': '演示视频',
      'nav.abstract': '研究动机',
      'nav.graph': '因果图',
      'nav.operators': '算子代数',
      'nav.arch': '系统架构',
      'nav.results': '实证案例',
      'nav.bibtex': '引用',
      'hero.pill': '开源研究框架 & gem5 交互式工作台 · MIT 开源协议',
      'hero.subtitle': '面向处理器微架构的对象因果仿真框架',
      'hero.affil': 'BenchCouncil · 中国科学院计算技术研究所',
      'hero.ctaDemo': '观看演示',
      'hero.ctaCode': '代码仓库 (GitHub)',
      'hero.ctaGraph': '交互式因果图',
      'hero.ctaBibtex': '引用 / BibTeX',
      'hero.tldr': '<strong>TL;DR</strong> —— gem5 是社区广泛使用的处理器设计验证仿真平台，但现代乱序处理器各部件紧密耦合，单一位置的性能损失会沿流水线与存储层次传播并相互交织；传统的端到端与单次观测分析（如 Top-Down）难以追踪跨部件传播，容易导致根因误判。我们提出基于 gem5 的对象因果仿真框架 <strong>OCSim</strong>，将黑盒仿真转化为受控的因果推断：构建经源码核验的多层次对象因果模型（OCM，从粗粒度 <code>.cc</code> 流水级按需下钻至模块内部），替代冗杂的计数器变量图；定义四类可执行因果算子（<code>replace</code>、<code>exist</code>、<code>control</code>、<code>isolate</code>）自动识别并控制混杂对象；依托三层架构（<code>Model Frontend</code>、<code>Interface Layer</code>、<code>Simulation Backend</code>）将干预编译为配对的 SimPoint 仿真、配置核验与因果归因。',
      'demo.eyebrow': '08 · 功能演示',
      'demo.title': '交互式工作台与演示视频',
      'demo.sub': '从拖拽层次化 O3CPU 与缓存因果图，到编排多切片 SimPoint gem5 实验与实时因果归因。',
      'demo.status': '演示视频 · 录制准备中',
      'demo.cardTitle': 'OCSim 端到端流程演示',
      'demo.cardDesc': '即将上线完整配音演示视频，涵盖 L0–L3 因果图逐层下钻、声明式约束一键修复、SimPoint 切片权重筛选与 gem5 实时运行归因。',
      'demo.ch1': '00:00 · L0–L3 因果图',
      'demo.ch2': '00:35 · OCM 算子与约束',
      'demo.ch3': '01:10 · SimPoint 切片选择',
      'demo.ch4': '01:45 · gem5 实时归因',
      'abstract.eyebrow': '01 · 摘要与研究动机',
      'abstract.title': '为什么传统微架构剖析容易出现瓶颈遮蔽与根因误判',
      'abstract.p1': '现代乱序处理器中，分支预测、取指译码前端、乱序后端与多级缓存紧密耦合，某一位置的性能损失会沿流水线与存储层次传播，同时改变其他部件的执行行为与可观测输出。传统的 <strong>Top-Down / CPI Stack</strong> 方法依赖单次执行的观测式周期/槽位分解，无法追踪性能影响在耦合部件间的传播：表观停顿占比高的位置未必是真正的性能根因，甚至改动某一部件还会让未改动模块的统计项发生漂移；而常规<strong>端到端对照（OFAT）</strong>仅汇总全局 IPC/CPI 差值，难以区分“部件本身收益有限”与“收益被其他瓶颈遮蔽”。',
      'abstract.p2': '为此，我们提出基于源自<em>评价学（Evaluatology）</em>的<em>对象因果模型（OCM）</em>的 gem5 仿真框架 <strong>OCSim</strong>。OCSim 将处理器结构化为经源码核验的层次化可替换对象因果图（L0–L3），显式区分评价对象（EO）、混杂对象（COs）与系统指标（AO），在单次实验内部自动识别并严格控制全部活跃 COs 与实验条件（EC），并通过四类可执行因果算子（<code>replace</code>、<code>exist</code>、<code>control</code>、<code>isolate</code>）自动构造受控对照与隔离实验。在 SPEC CPU2017 三个基准（<code>541.leela_r</code>、<code>523.xalancbmk_r</code>、<code>505.mcf_r</code>，共 62 个完整 SimPoint 切片）上与 Top-Down 的正面对比表明，OCSim 有效纠正了瓶颈排序失真、粗粒度归因混叠与跨部件归因漂移三类典型误差。',
      'cmp.c1Tag': '传统方法 1',
      'cmp.c1Title': 'Top-Down / CPI Stack 单次观测剖析',
      'cmp.c1Li1': '依赖未改动基线的单次观测式周期/槽位记账，无法追踪跨部件性能传播。',
      'cmp.c1Li2': '容易出现瓶颈排序失真与粗粒度归因混叠（如将 L1D 与核心队列全归入 Backend Bound）。',
      'cmp.c1Li3': '改动某一部件常导致未改动模块计数偏移，产生跨部件归因漂移。',
      'cmp.c2Tag': '传统方法 2',
      'cmp.c2Title': '常规端到端对照（OFAT）',
      'cmp.c2Li1': '仅汇总端到端 IPC / CPI 差值，难以定位性能损失的传播路径。',
      'cmp.c2Li2': '无法分辨部件真实收益与其他瓶颈遮蔽或重叠造成的影响。',
      'cmp.c2Li3': '缺少自动化的混杂对象识别与控制，手工脚本易引入隐性配置漂移。',
      'cmp.c3Tag': '本文方法 · OCSim',
      'cmp.c3Title': '对象因果仿真（OCM）',
      'cmp.c3Li1': '显式 L0–L3 层次化可替换对象因果图，清晰界定 EO 与 COs。',
      'cmp.c3Li2': '自动识别并控制全部活跃 COs 与实验条件（EC），消除隐性混杂干扰。',
      'cmp.c3Li3': '结合 <code>ist(C)</code> 受控隔离解除瓶颈遮蔽，实现更准确的根因归因。',
      'graph.eyebrow': '02 · 交互体验',
      'graph.title': '层次化对象因果图（L0 → L3）',
      'graph.sub': '点击任意模块上的展开/收起徽章（<code>▸</code> / <code>▾</code>）或下方预设，即可从系统粗粒度视图（L1）逐层下钻到 O3CPU 流水级（L2）与缓存/BPU 子对象（L3）。所有双向因果关系均拆分为独立单向箭头。',
      'graph.pL1': 'L1 · 系统总览',
      'graph.pL2': 'L2 · 处理器核与缓存',
      'graph.pCpu': 'L2/L3 · 完整 O3 流水线',
      'graph.pAll': 'L3 · 全部展开',
      'graph.legEo': '评价对象 (EO)',
      'graph.legCo': '混杂对象 (COs)',
      'graph.legAo': '系统指标 (AO)',
      'ops.eyebrow': '03 · 形式化模型',
      'ops.title': 'OCM 算子代数与声明式约束原语',
      'ops.sub': 'OCSim 中的每一项微架构实验都表示为处理器对象目录上可组合、经合法性校验的算子干预。',
      'ops.repTitle': '替换实现',
      'ops.repDesc': '替换对象的微架构实现槽位（例如 <code>TournamentBP → TAGE_SC_L_64KB</code>，或缓存替换/预取策略）。',
      'ops.ctlTitle': '控制参数',
      'ops.ctlDesc': '精确调节 29+ 项带类型校验的 O3CPU 流水线参数（Fetch/Decode/Rename/IQ/EX-WB/LSQ/ROB）与各级缓存几何参数。',
      'ops.existTitle': '存在性引入与移除',
      'ops.existDesc': '启用（<code>ext</code>）或移除（<code>uext</code>）可选部件（如 L3 Cache、硬件预取器），自动级联子对象并重连旁路边（如 <code>L2 ⇄ DRAM</code>）。',
      'ops.istTitle': '隔离混杂瓶颈',
      'ops.istDesc': '对疑似混杂对象 <code>C</code> 施加资源扩容或理想化隔离（如扩容 L1D/MSHR 或 ROB/IQ/LSQ），定量检验 EO 收益是否被遮蔽或重叠。',
      'ops.conTitle': '声明式约束原语与一键修复',
      'ops.conDesc': '在启动 gem5 前统一校验核心部件必需存在性（禁止 <code>uext</code> 必需流水级）、跨层共变依赖（Studio 支持一键补齐）、跨级参数硬件不变量与负载指令数边界。',
      'arch.eyebrow': '04 · 系统设计',
      'arch.title': '三层解耦系统架构',
      'arch.sub': '清晰的单向依赖让因果代数与具体仿真器解耦，同时保证 gem5 执行结果的严格可复现与可核验。',
      'arch.l1Num': '第 1 层',
      'arch.l1Title': 'Model Frontend（模型前端）',
      'arch.l1Li1': '纯 Python 对象目录、强类型参数域、逻辑流水级子对象与合法性校验器。',
      'arch.l1Li2': '声明式约束原语、显式按层次 EO 作用域与活跃 COs 因果图遍历。',
      'arch.l1Li3': 'CLI、YAML 与 Web Studio 共用同一套实验配置构造与校验规则。',
      'arch.l2Num': '第 2 层',
      'arch.l2Title': 'Interface Layer（接口与调度层）',
      'arch.l2Li1': '内容寻址的 <code>ResultStore</code>，按配置指纹自动去重与断点续跑。',
      'arch.l2Li2': '隔离检查点工作目录安全边界、强制 <code>nice -n 10</code> 优先级与安全进程组终止。',
      'arch.l2Li3': '严格同切片交集对齐与完整性元数据，杜绝错位切片直接对比。',
      'arch.l3Num': '第 3 层',
      'arch.l3Title': 'Simulation Backend（仿真后端）',
      'arch.l3Li1': '自适应 gem5 v23/v24/v26 降级生成与运行后 <code>config.json</code> 自动核验。',
      'arch.l3Li2': '零依赖 ES Modules Web Studio，支持画布拖拽缩放、SimPoint Top-N 切片选择与重启任务恢复。',
      'arch.l3Li3': '自动输出 SVG / Mermaid 因果路径图与 Markdown 归因报告。',
      'res.eyebrow': '05 · 实证案例',
      'res.title': 'Top-Down vs. OCSim：SPEC CPU2017 三负载正面对比（62 个满切片）',
      'res.sub': '同批已核验 gem5 O3CPU 数据（<code>skylake5120t</code>，每切片 50M 预热 + 100M 测量），对比 Yasin (ISPASS\'14) Top-Down Level-1 基线分解与 OCSim 受控干预/隔离（EO = BPU：<code>TournamentBP → TAGE_SC_L_64KB</code>）。',
      'res.thBench': '负载（满切片）',
      'res.thTd': 'Top-Down 基线分解',
      'res.thEnv': 'OCSim 干预环境',
      'res.thTour': 'Tournament',
      'res.thTage': 'TAGE 64KB',
      'res.thSaved': 'BPU 省周期 (/1k)',
      'res.thExtra': '隔离额外节省 Δ',
      'res.envOrig': '原系统',
      'res.s541': '19/19 片 · 排序失真',
      'res.s523': '18/18 片 · 归因混叠',
      'res.s505': '25/25 片 · 归因漂移',
      'res.td541': 'Backend <strong>43.2%</strong><br /><small>Bad Spec 18.9%<br />Frontend 20.2%</small>',
      'res.td523': 'Backend <strong>50.7%</strong><br /><small>Bad Spec 14.4%<br />Frontend 16.5%</small>',
      'res.td505': 'Backend <strong>41.7%</strong><br /><small>Bad Spec 21.1%<br />Frontend 20.7%</small>',
      'res.e505Be': '+1.69（LOO 全正）',
      'res.e505L1d': '−2.10（LOO 全负）',
      'res.i1Title': '541：纠正 Top-Down 瓶颈排序失真',
      'res.i1Desc': 'Top-Down 报 <code>Backend Bound</code> 达 43.2%（Bad Spec 的 2.3 倍），但 OCSim 实测 <code>ist(Backend)</code> 仅降 0.21%，<code>rep(BPU)</code> 降 5.71%（<strong>27.8 倍</strong>），且换 TAGE 后 Top-Down 的 Backend 占比反涨至 45.8%。',
      'res.i2Title': '523：拆解粗粒度归因混叠与分母假象',
      'res.i2Desc': 'Top-Down 将核心队列与 L1D 全塞入 50.7% Backend Bound；OCSim 实测 <code>ist(L1D)</code>（−8.26%）收益是 <code>ist(Backend)</code>（−0.75%）的 <strong>11 倍</strong>，同时戳穿 BPU 相对降幅因分母变小虚涨（−2.66%→−2.89%，绝对节省 36.32→36.17 恒定）的假象。',
      'res.i3Title': '505：纠正跨部件归因漂移并拆出双向交互',
      'res.i3Desc': '不动 BPU 仅扩后端，Top-Down 的 Bad Spec 凭空涨 +0.0165 CPI；仅扩 L1D 反而降 −0.0163 CPI。OCSim 隔离对照将两者准确拆分为后端遮蔽（<strong>+1.69</strong>，LOO 全正）与 L1D 错误路径重叠（<strong>−2.10</strong>，LOO 全负）。',
      'studio.eyebrow': '06 · 可视化工作台',
      'studio.title': 'OCSim gem5 Studio 与快速开始',
      'studio.sub': '零外部前端依赖的 Web 工作台，作为 <code>ocm-framework</code> 的可选 <code>[gui]</code> 扩展打包发布。',
      'studio.cap1': '<strong>浅色工作台主界面</strong> —— 支持双侧栏独立收起、按层次指定/取消 EO、L3 缺失自动重连（<code>L2 ⇄ DRAM</code>）与实时约束校验。',
      'studio.cap2': '<strong>O3CPU 全流水级下钻</strong> —— 自适应包围盒容器覆盖 BPU（Cond/BTB/RAS）、Fetch/Decode 以及 5 级独立 O3 Backend 逻辑子对象（Rename/IQ/EX-WB/LSQ/ROB）。',
      'studio.qsHead': '快速开始',
      'common.copy': '复制',
      'bib.eyebrow': '07 · 论文引用',
      'bib.copy': '复制 BibTeX',
      'footer.main': '<strong>OCSim</strong> · 基于 <a href="LICENSE">MIT 许可证</a> 开源 · 代码托管于 <a href="https://github.com/BenchCouncil/ocm-framework" target="_blank" rel="noopener">BenchCouncil/ocm-framework</a>。',
      'footer.note': '纯静态学术项目主页 —— 放入 <code>assets/demo.mp4</code> 即可自动启用内嵌演示视频播放器。',
      captions: {
        l1: 'L1 系统总览：展示 Workload、O3CPU、Cache Hierarchy、DRAM 与系统指标（wCPI）之间的粗粒度因果拓扑。',
        l2: 'L2 微架构视图：O3CPU 展开为 BPU（EO）、Fetch/Decode 与 O3 Backend；Cache 展开为 L1I、L1D、L2 与 L3。',
        cpu: '完整 O3 流水线：下钻展示 Cond Pred / BTB / RAS、Fetch / Decode 以及 5 级后端逻辑子对象（Rename、Dispatch/IQ、Execute/WB、LSQ、ROB/Commit）。',
        all: 'L3 全展开视图：完整呈现微架构因果图，包含 L2 Array、L2 Prefetcher（双向交互）与 L2 Replacement。',
      },
    },
    en: {
      langAttr: 'en',
      toggleBtn: '中文',
      copied: 'Copied!',
      foldBtn: '▾ Fold',
      'nav.demo': 'Demo',
      'nav.abstract': 'Motivation',
      'nav.graph': 'Causal Graph',
      'nav.operators': 'Algebra',
      'nav.arch': 'Architecture',
      'nav.results': 'Case Study',
      'nav.bibtex': 'BibTeX',
      'hero.pill': 'Research Framework & Interactive gem5 Studio · Open Source (MIT)',
      'hero.subtitle': '',
      'hero.affil': 'BenchCouncil · Institute of Computing Technology, CAS',
      'hero.ctaDemo': 'Watch Demo',
      'hero.ctaCode': 'Code (GitHub)',
      'hero.ctaGraph': 'Interactive Causal Graph',
      'hero.ctaBibtex': 'Cite / BibTeX',
      'hero.tldr': '<strong>TL;DR</strong> — While gem5 is widely used for processor design verification and simulation, tight coupling in modern out-of-order processors causes performance loss to propagate across pipeline stages and memory hierarchies, leading conventional end-to-end or observational analyses (e.g., Top-Down) to misattribute root causes. We present <strong>OCSim</strong>, an object-causal simulation framework on gem5 that turns black-box simulation into confounder-controlled causal inference: rather than building unwieldy variable-level graphs over thousands of counters, OCSim constructs a source-verified, multilevel Object Causal Model (OCM)—spanning coarse <code>.cc</code> stages to on-demand intra-module granularity—defines four executable causal operators (<code>replace</code>, <code>exist</code>, <code>control</code>, and <code>isolate</code>) to automatically identify and control confounding objects, and compiles each intervention through a three-layer architecture (<code>Model Frontend</code>, <code>Interface Layer</code>, and <code>Simulation Backend</code>) into paired SimPoint runs with post-run verification and attribution.',
      'demo.eyebrow': '08 · Walkthrough',
      'demo.title': 'Interactive Studio & Demo Video',
      'demo.sub': 'From dragging hierarchical O3CPU & Cache causal graphs to orchestrating multi-slice SimPoint gem5 runs with real-time attribution.',
      'demo.status': 'Demo Video · Recording in Progress',
      'demo.cardTitle': 'OCSim End-to-End Walkthrough',
      'demo.cardDesc': 'A narrated walkthrough of OCSim Studio (L0–L3 causal drill-down, declarative constraint quick-fixes, SimPoint slice weighting, and live gem5 execution) will be embedded here shortly.',
      'demo.ch1': '00:00 · L0–L3 Causal Graph',
      'demo.ch2': '00:35 · OCM Operators & Constraints',
      'demo.ch3': '01:10 · SimPoint Slice Selection',
      'demo.ch4': '01:45 · Live gem5 Attribution',
      'abstract.eyebrow': '01 · Abstract & Motivation',
      'abstract.title': 'Why Conventional Profiling Suffers from Bottleneck Obscuring & Misattribution',
      'abstract.p1': 'In modern out-of-order processors, branch prediction, front-end delivery, backend queues, and cache hierarchies are tightly coupled, allowing performance loss at one component to propagate across stages and alter both execution behavior and measurable outputs elsewhere. Conventional <strong>Top-Down / CPI Stack</strong> profiling relies on single-run observational cycle/slot accounting and cannot trace cross-component propagation: a large apparent stall bucket is not necessarily the root cause, and changing one component often shifts counters attributed to untouched stages. Meanwhile, standard <strong>end-to-end comparisons (OFAT)</strong> only aggregate IPC/CPI deltas without distinguishing limited component gain from bottleneck obscuring.',
      'abstract.p2': 'To bridge this gap, we present <strong>OCSim</strong>, a gem5 simulation framework based on the <em>Object Causal Model (OCM)</em> stemming from <em>Evaluatology</em>. OCSim structures the processor into a source-verified, hierarchical object causal graph (L0–L3), explicitly separates Evaluation Objects (EO), Confounding Objects (COs), and System Metrics (AO), automatically identifies and controls all active COs and Evaluation Conditions (EC) within each study, and automates controlled comparison and isolation experiments via four executable causal operators (<code>replace</code>, <code>exist</code>, <code>control</code>, and <code>isolate</code>). Head-to-head comparisons against Top-Down across three SPEC CPU2017 benchmarks (<code>541.leela_r</code>, <code>523.xalancbmk_r</code>, <code>505.mcf_r</code>; 62 full SimPoint slices) show that OCSim resolves bottleneck misranking, coarse-grained attribution conflation, and cross-component attribution drift.',
      'cmp.c1Tag': 'Conventional Method 1',
      'cmp.c1Title': 'Top-Down / CPI Stack Profiling',
      'cmp.c1Li1': 'Single-run observational cycle/slot accounting without cross-component propagation tracing.',
      'cmp.c1Li2': 'Prone to bottleneck misranking and coarse-grained conflation (e.g., lumping L1D and core queues into Backend Bound).',
      'cmp.c1Li3': 'Modifying one stage causes counter shifts in untouched stages (cross-component attribution drift).',
      'cmp.c2Tag': 'Conventional Method 2',
      'cmp.c2Title': 'End-to-End Comparison (OFAT)',
      'cmp.c2Li1': 'Aggregates only end-to-end IPC / CPI deltas without tracing internal propagation paths.',
      'cmp.c2Li2': 'Cannot distinguish intrinsic component gain from bottleneck obscuring or overlap.',
      'cmp.c2Li3': 'Lacks automated confounder identification and control, risking silent configuration drift.',
      'cmp.c3Tag': 'Our Approach · OCSim',
      'cmp.c3Title': 'Object-Causal Simulation (OCM)',
      'cmp.c3Li1': 'Hierarchical, replaceable L0–L3 object causal graph separating EO and COs.',
      'cmp.c3Li2': 'Automatically identifies and controls all active COs and Evaluation Conditions (EC) to eliminate confounding.',
      'cmp.c3Li3': 'Controlled <code>ist(C)</code> isolation removes bottleneck obscuring for accurate root-cause attribution.',
      'graph.eyebrow': '02 · Interactive Explorer',
      'graph.title': 'Hierarchical Object-Causal Graph (L0 → L3)',
      'graph.sub': 'Click any module badge (<code>▸</code> / <code>▾</code>) or preset below to drill down from coarse system blocks (L1) to O3CPU pipeline stages (L2) and cache/BPU sub-objects (L3). Every bidirectional relationship is separated into distinct unidirectional arrows.',
      'graph.pL1': 'L1 · System Overview',
      'graph.pL2': 'L2 · Core & Caches',
      'graph.pCpu': 'L2/L3 · Full O3 Pipeline',
      'graph.pAll': 'L3 · Expand All',
      'graph.legEo': 'Evaluation Object (EO)',
      'graph.legCo': 'Confounding Objects (COs)',
      'graph.legAo': 'System Metric (AO)',
      'ops.eyebrow': '03 · Formal Model',
      'ops.title': 'OCM Operator Algebra & Declarative Constraints',
      'ops.sub': 'Every experiment in OCSim is expressed as a composable, legality-checked intervention over the processor object catalog.',
      'ops.repTitle': 'Replace Implementation',
      'ops.repDesc': 'Swaps an object\'s microarchitectural mechanism slot (e.g., <code>TournamentBP → TAGE_SC_L_64KB</code>, or cache replacement/prefetcher policies).',
      'ops.ctlTitle': 'Control Parameters',
      'ops.ctlDesc': 'Tunes typed numeric/enum knobs across 29+ O3CPU pipeline parameters (Fetch/Decode/Rename/IQ/EX-WB/LSQ/ROB) and cache geometry knobs.',
      'ops.existTitle': 'Introduce / Remove Object',
      'ops.existDesc': 'Instantiates (<code>ext</code>) or removes (<code>uext</code>) optional components (e.g., L3 Cache, prefetchers) with automatic child cascading and causal bypass (<code>L2 ⇄ DRAM</code>).',
      'ops.istTitle': 'Isolate Confounding Bottleneck',
      'ops.istDesc': 'Relieves a suspected confounding object <code>C</code> (e.g., widening L1D/MSHR or ROB/IQ/LSQ) to measure whether EO gains are obscured or overlapped.',
      'ops.conTitle': 'Declarative Constraint Primitives & Quick-Fix',
      'ops.conDesc': 'Enforces essential-component invariants (forbidding <code>uext</code> on core stages), cross-layer co-change rules with one-click quick-fixes, cross-stage hardware parameter invariants, and workload bounds before any gem5 process launches.',
      'arch.eyebrow': '04 · System Design',
      'arch.title': 'Three-Layer Decoupled Architecture',
      'arch.sub': 'Clean unidirectional dependencies keep the causal algebra simulator-agnostic while guaranteeing verified execution on gem5.',
      'arch.l1Num': 'Layer 1',
      'arch.l1Title': 'Model Frontend',
      'arch.l1Li1': 'Pure-Python object registry, typed knob domains, logical pipeline sub-objects, and legality checker.',
      'arch.l1Li2': 'Declarative constraint primitives, hierarchical EO scoping, and active COs graph traversal.',
      'arch.l1Li3': 'Unified config builder shared by CLI, YAML, and Web Studio.',
      'arch.l2Num': 'Layer 2',
      'arch.l2Title': 'Interface Layer',
      'arch.l2Li1': 'Content-addressed <code>ResultStore</code> with configuration fingerprinting and resume.',
      'arch.l2Li2': 'Isolated checkpoint workdir protection, mandatory <code>nice -n 10</code> priority, and clean process-group teardown.',
      'arch.l2Li3': 'Strict common-slice SimPoint alignment preventing mismatched subset comparisons.',
      'arch.l3Num': 'Layer 3',
      'arch.l3Title': 'Simulation Backend',
      'arch.l3Li1': 'Version-adaptive gem5 v23/v24/v26 lowering with automated <code>config.json</code> post-run verification.',
      'arch.l3Li2': 'Zero-dependency ES Modules Web Studio with drag/zoom canvas, SimPoint Top-N selector, and persisted job recovery.',
      'arch.l3Li3': 'Automated SVG/Mermaid causal path and Markdown report generation.',
      'res.eyebrow': '05 · Empirical Case Study',
      'res.title': 'Top-Down vs. OCSim: Three SPEC CPU2017 Benchmarks (62 Full SimPoint Slices)',
      'res.sub': 'Direct comparison on verified gem5 O3CPU runs (<code>skylake5120t</code>, 50M warmup + 100M measure per slice) between Yasin (ISPASS\'14) Top-Down Level-1 baseline profiling and OCSim controlled isolation (EO = BPU: <code>TournamentBP → TAGE_SC_L_64KB</code>).',
      'res.thBench': 'Benchmark (Slices)',
      'res.thTd': 'Top-Down Baseline',
      'res.thEnv': 'OCSim Environment',
      'res.thTour': 'Tournament',
      'res.thTage': 'TAGE 64KB',
      'res.thSaved': 'BPU Saved (/1k)',
      'res.thExtra': 'Isolation Extra Δ',
      'res.envOrig': 'Original System',
      'res.s541': '19/19 · Misranking',
      'res.s523': '18/18 · Conflation',
      'res.s505': '25/25 · Attribution Drift',
      'res.td541': 'Backend <strong>43.2%</strong><br /><small>Bad Spec 18.9%<br />Frontend 20.2%</small>',
      'res.td523': 'Backend <strong>50.7%</strong><br /><small>Bad Spec 14.4%<br />Frontend 16.5%</small>',
      'res.td505': 'Backend <strong>41.7%</strong><br /><small>Bad Spec 21.1%<br />Frontend 20.7%</small>',
      'res.e505Be': '+1.69 (all LOO > 0)',
      'res.e505L1d': '−2.10 (all LOO < 0)',
      'res.i1Title': '541: Correcting Bottleneck Misranking',
      'res.i1Desc': 'Top-Down flags <code>Backend Bound</code> at 43.2% (2.3× Bad Spec), yet OCSim shows <code>ist(Backend)</code> cuts wCPI by only 0.21% vs. 5.71% for <code>rep(BPU)</code> (<strong>27.8×</strong>), while Top-Down Backend share rises to 45.8% after TAGE.',
      'res.i2Title': '523: Resolving Attribution Conflation & Denominator Artifacts',
      'res.i2Desc': 'Top-Down lumps core queues and L1D into 50.7% Backend Bound; OCSim reveals <code>ist(L1D)</code> (−8.26%) is <strong>11×</strong> larger than <code>ist(Backend)</code> (−0.75%), and exposes the denominator artifact behind −2.66%→−2.89% (flat 36.32→36.17 cyc/kinst).',
      'res.i3Title': '505: Resolving Cross-Component Attribution Drift',
      'res.i3Desc': 'Without touching BPU, <code>ist(Backend)</code> inflates Top-Down Bad Spec by +0.0165 CPI while <code>ist(L1D)</code> drops it by −0.0163 CPI. OCSim separates backend obscuring (<strong>+1.69</strong>, all LOO > 0) from L1D wrong-path overlap (<strong>−2.10</strong>, all LOO < 0).',
      'studio.eyebrow': '06 · Visual Workbench',
      'studio.title': 'OCSim gem5 Studio & Quick Start',
      'studio.sub': 'Zero-dependency web studio packaged directly as an optional <code>[gui]</code> extra of <code>ocm-framework</code>.',
      'studio.cap1': '<strong>Light Studio Workspace</strong> — Collapsible panels, hierarchical EO toggle, automatic L3-absent bypass (<code>L2 ⇄ DRAM</code>), and live constraint validation.',
      'studio.cap2': '<strong>Full O3CPU Drill-Down</strong> — Auto-bounding-box containers spanning BPU (Cond/BTB/RAS), Fetch/Decode, and 5 independent O3 Backend logical sub-objects (Rename/IQ/EX-WB/LSQ/ROB).',
      'studio.qsHead': 'Quick Start',
      'common.copy': 'Copy',
      'bib.eyebrow': '07 · Citation',
      'bib.copy': 'Copy BibTeX',
      'footer.main': '<strong>OCSim</strong> · Open-sourced under the <a href="LICENSE">MIT License</a> · Built on <a href="https://github.com/BenchCouncil/ocm-framework" target="_blank" rel="noopener">BenchCouncil/ocm-framework</a>.',
      'footer.note': 'Static academic project page — drop <code>assets/demo.mp4</code> to enable the embedded walkthrough video player automatically.',
      captions: {
        l1: 'L1 Overview: Coarse causal topology across Workload, O3CPU, Cache Hierarchy, DRAM, and System Metric (wCPI).',
        l2: 'L2 Microarchitecture: O3CPU expands into BPU (EO), Fetch/Decode, and O3 Backend; Cache Hierarchy expands into L1I, L1D, L2, and L3.',
        cpu: 'Full O3 Pipeline: Drill-down into Cond Pred / BTB / RAS, Fetch / Decode, and 5-stage Backend logical sub-objects (Rename, Dispatch/IQ, Execute/WB, LSQ, ROB/Commit).',
        all: 'L3 Complete View: Full microarchitectural causal graph including L2 Array, L2 Prefetcher (bidirectional), and L2 Replacement.',
      },
    },
  };

  let currentLang = 'zh';
  try {
    const saved = localStorage.getItem('ocsim_lang');
    if (saved === 'en' || saved === 'zh') currentLang = saved;
  } catch { /* ignore storage errors */ }

  let activePreset = 'l2';

  function applyLang(lang) {
    currentLang = lang === 'en' ? 'en' : 'zh';
    const dict = I18N[currentLang];
    document.documentElement.lang = dict.langAttr;
    try { localStorage.setItem('ocsim_lang', currentLang); } catch { /* ignore */ }

    const toggleBtn = document.getElementById('lang-toggle');
    if (toggleBtn) toggleBtn.textContent = dict.toggleBtn;

    const sub = document.getElementById('paper-subtitle');
    if (sub) sub.style.display = dict['hero.subtitle'] ? '' : 'none';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const k = el.dataset.i18nHtml;
      if (dict[k] !== undefined) el.innerHTML = dict[k];
    });

    const cap = document.getElementById('graph-caption');
    if (cap && dict.captions[activePreset]) cap.textContent = dict.captions[activePreset];
    renderGraph();
  }

  const langBtn = document.getElementById('lang-toggle');
  if (langBtn) {
    langBtn.addEventListener('click', () => applyLang(currentLang === 'zh' ? 'en' : 'zh'));
  }

  /* 1. Auto-detect assets/demo.mp4 when added in the future */
  const videoEl = document.getElementById('demo-video');
  const placeholderEl = document.getElementById('video-placeholder');
  if (videoEl && placeholderEl) {
    fetch('assets/demo.mp4', { method: 'HEAD' })
      .then((res) => {
        if (res.ok) {
          placeholderEl.hidden = true;
          videoEl.hidden = false;
        }
      })
      .catch(() => {
        /* Keep clean coming-soon stage when demo.mp4 is not yet present or opened via file:// */
      });
  }

  /* 2. Copy-to-clipboard buttons */
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const targetId = btn.dataset.copyTarget;
      const el = document.getElementById(targetId);
      if (!el) return;
      const text = el.innerText.trim();
      try {
        await navigator.clipboard.writeText(text);
        const origKey = btn.dataset.i18n;
        btn.textContent = I18N[currentLang].copied;
        setTimeout(() => {
          btn.textContent = origKey ? I18N[currentLang][origKey] : I18N[currentLang]['common.copy'];
        }, 1600);
      } catch {
        const range = document.createRange();
        range.selectNodeContents(el);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
    });
  });

  /* 3. Interactive L0-L3 Hierarchical Object-Causal Graph (Separated Bidirectional Arrows) */
  const state = { cpu: false, cache: false, bpu: false, fetch: false, backend: false, l2: false };

  function anchorPts(a, b) {
    const sx = a.x + a.w / 2, sy = a.y + a.h / 2;
    const dx = b.x + b.w / 2, dy = b.y + b.h / 2;
    const vx = dx - sx, vy = dy - sy;
    const edgePt = (box, ux, uy) => {
      const cx = box.x + box.w / 2, cy = box.y + box.h / 2;
      const t = Math.min(ux ? (box.w / 2) / Math.abs(ux) : 1e9, uy ? (box.h / 2) / Math.abs(uy) : 1e9);
      return [cx + ux * t, cy + uy * t];
    };
    return [...edgePt(a, vx, vy), ...edgePt(b, -vx, -vy)];
  }

  function uniPath(x1, y1, x2, y2, bend, sep) {
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len;
    const sx1 = x1 + nx * sep, sy1 = y1 + ny * sep;
    const sx2 = x2 + nx * sep, sy2 = y2 + ny * sep;
    const cx = (sx1 + sx2) / 2 + nx * bend, cy = (sy1 + sy2) / 2 + ny * bend;
    return `M ${sx1.toFixed(1)} ${sy1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${sx2.toFixed(1)} ${sy2.toFixed(1)}`;
  }

  function renderGraph() {
    const stage = document.getElementById('causal-stage');
    if (!stage) return;
    const foldLbl = I18N[currentLang].foldBtn;

    const nodes = {
      workload: { x: 22, y: 196, w: 132, h: 64, t: 'Workload', s: 'L0 · Input', f: '#F8FAFC', st: '#475569' },
      system:   { x: 1096, y: 190, w: 196, h: 74, t: 'System wCPI', s: 'AO · Evaluation Metric', f: '#ECFDF5', st: '#059669', pill: true },
      mem:      { x: 1106, y: 520, w: 182, h: 64, t: 'DRAM / Mem', s: 'L1 · Main Memory', f: '#F8FAFC', st: '#475569' },
    };
    const groups = [];

    if (!state.cpu) {
      nodes.cpu = { x: 460, y: 170, w: 280, h: 112, t: 'O3CPU', s: 'L1 · Out-of-Order Core', f: '#EFF6FF', st: '#1D4ED8', toggle: 'cpu', lbl: '▸ L2' };
    } else {
      groups.push({ x: 184, y: 20, w: 882, h: 354, t: 'O3CPU  ·  L1', toggle: 'cpu', f: '#F8FAFC', st: '#94A3B8', bar: '#E2E8F0', tc: '#1E293B' });
      if (!state.bpu) {
        nodes.bpu = { x: 204, y: 68, w: 182, h: 68, t: 'BPU (EO)', s: 'L2 · Branch Predictor', f: '#FEF3C7', st: '#D97706', toggle: 'bpu', lbl: '▸ L3' };
      } else {
        groups.push({ x: 198, y: 46, w: 172, h: 184, t: 'BPU · L2', toggle: 'bpu', f: '#FFFBEB', st: '#D97706', bar: '#FEF3C7', tc: '#92400E' });
        nodes.bpu_cond = { x: 210, y: 74,  w: 148, h: 42, t: 'Cond Pred', s: 'L3 · EO', f: '#FEF3C7', st: '#D97706' };
        nodes.bpu_btb  = { x: 210, y: 124, w: 148, h: 42, t: 'BTB',       s: 'L3 · Target', f: '#FFFFFF', st: '#64748B' };
        nodes.bpu_ras  = { x: 210, y: 174, w: 148, h: 42, t: 'RAS',       s: 'L3 · Return', f: '#FFFFFF', st: '#64748B' };
      }

      if (!state.fetch) {
        nodes.fetch = { x: 204, y: 266, w: 182, h: 68, t: 'Fetch / Decode', s: 'L1.5 · Front-End', f: '#EFF6FF', st: '#2563EB', toggle: 'fetch', lbl: '▸ L2' };
      } else {
        groups.push({ x: 198, y: 244, w: 298, h: 112, t: 'Fetch / Decode · L1.5', toggle: 'fetch', f: '#FFFFFF', st: '#3B82F6', bar: '#DBEAFE', tc: '#1E40AF' });
        nodes.fetch_st  = { x: 210, y: 278, w: 118, h: 62, t: 'Fetch',  s: 'L2 · Stage', f: '#EFF6FF', st: '#2563EB' };
        nodes.decode_st = { x: 364, y: 278, w: 118, h: 62, t: 'Decode', s: 'L2 · Stage', f: '#EFF6FF', st: '#2563EB' };
      }

      if (!state.backend) {
        nodes.backend = { x: 706, y: 158, w: 236, h: 86, t: 'O3 Backend', s: 'Rename · IQ · EX/WB · LSQ · ROB', f: '#EFF6FF', st: '#2563EB', toggle: 'backend', lbl: '▸ L2' };
      } else {
        groups.push({ x: 526, y: 46, w: 526, h: 312, t: 'O3 Backend · L1.5', toggle: 'backend', f: '#FFFFFF', st: '#3B82F6', bar: '#DBEAFE', tc: '#1E40AF' });
        nodes.be_ren = { x: 542, y: 190, w: 130, h: 58, t: 'Rename / RF',   s: 'L2 · Stage', f: '#EFF6FF', st: '#2563EB' };
        nodes.be_iq  = { x: 710, y: 190, w: 130, h: 58, t: 'Dispatch / IQ', s: 'L2 · Stage', f: '#EFF6FF', st: '#2563EB' };
        nodes.be_ex  = { x: 882, y: 190, w: 152, h: 58, t: 'Execute / WB',  s: 'L2 · FU Pool', f: '#EFF6FF', st: '#2563EB' };
        nodes.be_rob = { x: 882, y: 74,  w: 152, h: 80, t: 'ROB / Commit',  s: 'L2 · Retire', f: '#EFF6FF', st: '#2563EB' };
        nodes.be_lsq = { x: 710, y: 282, w: 146, h: 58, t: 'LSQ (LQ/SQ)',   s: 'L2 · Memory', f: '#EFF6FF', st: '#2563EB' };
      }
    }

    if (!state.cache) {
      nodes.cache = { x: 460, y: 492, w: 280, h: 108, t: 'Cache Hierarchy', s: 'L1 · L1I / L1D / L2 / L3', f: '#F0FDFA', st: '#0F766E', toggle: 'cache', lbl: '▸ L2' };
    } else {
      groups.push({ x: 184, y: 396, w: 882, h: 284, t: 'Cache Hierarchy  ·  L1', toggle: 'cache', f: '#F0FDFA', st: '#0F766E', bar: '#CCFBF1', tc: '#115E59' });
      nodes.l1i = { x: 204, y: 438, w: 164, h: 62, t: 'L1I Cache', s: 'L2 · 32 KiB', f: '#FFFFFF', st: '#0F766E' };
      nodes.l1d = { x: 462, y: 438, w: 164, h: 62, t: 'L1D Cache', s: 'L2 · 32 KiB / MSHR', f: '#FFFFFF', st: '#0F766E' };
      nodes.l3  = { x: 878, y: 598, w: 168, h: 60, t: 'L3 Cache',  s: 'L2 · 22 MiB', f: '#FFFFFF', st: '#0F766E' };
      if (!state.l2) {
        nodes.l2 = { x: 878, y: 438, w: 168, h: 62, t: 'L2 Cache', s: 'L2 · 1 MiB', f: '#FFFFFF', st: '#0F766E', toggle: 'l2', lbl: '▸ L3' };
      } else {
        groups.push({ x: 706, y: 416, w: 344, h: 166, t: 'L2 Cache · L2', toggle: 'l2', f: '#FFFFFF', st: '#0F766E', bar: '#CCFBF1', tc: '#115E59' });
        nodes.l2_arr = { x: 720, y: 448, w: 122, h: 46, t: 'L2 Array',       s: 'L3', f: '#F0FDFA', st: '#0F766E' };
        nodes.l2_pf  = { x: 904, y: 448, w: 132, h: 46, t: 'L2 Prefetcher',  s: 'L3', f: '#F0FDFA', st: '#0F766E' };
        nodes.l2_rep = { x: 720, y: 526, w: 148, h: 40, t: 'L2 Replacement', s: 'L3', f: '#F0FDFA', st: '#0F766E' };
      }
    }

    const fIn  = !state.cpu ? 'cpu' : (state.fetch ? 'fetch_st' : 'fetch');
    const fOut = !state.cpu ? 'cpu' : (state.fetch ? 'decode_st' : 'fetch');
    const bpus = !state.cpu ? [] : (state.bpu ? ['bpu_cond', 'bpu_btb', 'bpu_ras'] : ['bpu']);
    const beC  = !state.cpu ? 'cpu' : (state.backend ? 'be_rob' : 'backend');
    const beM  = !state.cpu ? 'cpu' : (state.backend ? 'be_lsq' : 'backend');
    const l1iN = state.cache ? 'l1i' : 'cache';
    const l1dN = state.cache ? 'l1d' : 'cache';
    const l2N  = state.cache ? (state.l2 ? 'l2_arr' : 'l2') : 'cache';

    const edges = [['workload', fIn, 'forward', 0]];
    if (!state.cpu) {
      edges.push(['cpu', 'system', 'forward', 0]);
      if (!state.cache) edges.push(['cpu', 'cache', 'mutual', 0]);
      else edges.push(['cpu', 'l1i', 'mutual', -20], ['cpu', 'l1d', 'mutual', 20]);
    } else {
      bpus.forEach((bn) => {
        edges.push([bn, fIn, 'forward', !state.bpu || bn === 'bpu_ras' ? 0 : (bn === 'bpu_btb' ? -24 : -46)]);
        edges.push([bn, beC, 'mutual', 0]);
      });
      if (state.fetch) edges.push(['fetch_st', 'decode_st', 'mutual', 0]);
      if (!state.backend) {
        edges.push([fOut, 'backend', 'mutual', 8]);
      } else {
        edges.push(
          [fOut, 'be_ren', 'mutual', 0],
          ['be_ren', 'be_iq', 'mutual', 0],
          ['be_ren', 'be_rob', 'mutual', -26],
          ['be_ren', 'be_lsq', 'mutual', 18],
          ['be_iq', 'be_ex', 'mutual', 0],
          ['be_ex', 'be_rob', 'mutual', 0],
          ['be_ex', 'be_lsq', 'mutual', 0],
        );
      }
      edges.push([beC, 'system', 'forward', 0], [fIn, l1iN, 'mutual', 0], [beM, l1dN, 'mutual', 0]);
    }
    if (!state.cache) {
      edges.push(['cache', 'mem', 'mutual', 0]);
    } else {
      edges.push(['l1i', l2N, 'mutual', 80], ['l1d', l2N, 'mutual', 0], [l2N, 'l3', 'mutual', 0], ['l3', 'mem', 'mutual', 0]);
      if (state.l2) edges.push(['l2_pf', 'l2_arr', 'mutual', 0], ['l2_rep', 'l2_arr', 'forward', 0]);
    }

    const robPorts = { bpu: 0.34, bpu_cond: 0.18, bpu_btb: 0.38, bpu_ras: 0.58, be_ren: 0.78 };
    let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1316 700">
      <defs>
        <marker id="ocsim-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#334155" />
        </marker>
      </defs>`;

    groups.forEach((g) => {
      svg += `<g class="clickable" data-toggle="${g.toggle}">
        <rect class="box-main" x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" rx="12" fill="${g.f}" stroke="${g.st}" stroke-width="1.6" />
        <rect x="${g.x}" y="${g.y}" width="${g.w}" height="24" rx="10" fill="${g.bar}" />
        <text x="${g.x + 12}" y="${g.y + 16}" font-size="12" font-weight="700" fill="${g.tc}">${g.t}</text>
        <rect x="${g.x + g.w - 58}" y="${g.y + 4}" width="50" height="16" rx="7" fill="#FFFFFF" stroke="${g.st}" stroke-width="1" />
        <text x="${g.x + g.w - 33}" y="${g.y + 12}" text-anchor="middle" dominant-baseline="central" font-size="10" font-weight="700" fill="${g.tc}">${foldLbl}</text>
      </g>`;
    });

    edges.forEach(([s, d, kind, bend]) => {
      const a = nodes[s], b = nodes[d];
      if (!a || !b) return;
      if (s === 'l1i' && (d === 'l2' || d === 'l2_arr')) {
        const x1 = a.x + a.w * 0.58, y1 = a.y + a.h;
        const x2 = b.x, y2 = b.y + b.h * 0.75;
        svg += `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} Q 550 598 ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="#334155" stroke-width="1.65" marker-end="url(#ocsim-arr)" />`;
        svg += `<path d="M ${x2.toFixed(1)} ${(y2 + 9).toFixed(1)} Q 550 614 ${(x1 - 8).toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="#334155" stroke-width="1.65" marker-end="url(#ocsim-arr)" />`;
        return;
      }
      let [x1, y1, x2, y2] = anchorPts(a, b);
      if (d === 'be_rob' && robPorts[s] !== undefined) {
        x2 = b.x;
        y2 = b.y + b.h * robPorts[s];
        if (s.startsWith('bpu')) {
          x1 = a.x + a.w;
          y1 = a.y + a.h * 0.5;
        }
      }
      if (kind === 'mutual') {
        const isBpuRob = d === 'be_rob' && s.startsWith('bpu');
        const sep = isBpuRob ? 4.2 : 5.2;
        const b1 = isBpuRob ? 2.5 : (bend + 5);
        const b2 = isBpuRob ? 2.5 : (-bend + 5);
        svg += `<path d="${uniPath(x1, y1, x2, y2, b1, sep)}" fill="none" stroke="#334155" stroke-width="1.55" marker-end="url(#ocsim-arr)" />`;
        svg += `<path d="${uniPath(x2, y2, x1, y1, b2, sep)}" fill="none" stroke="#334155" stroke-width="1.55" marker-end="url(#ocsim-arr)" />`;
      } else {
        svg += `<path d="${uniPath(x1, y1, x2, y2, bend, 0)}" fill="none" stroke="#334155" stroke-width="1.8" marker-end="url(#ocsim-arr)" />`;
      }
    });

    Object.entries(nodes).forEach(([, n]) => {
      const cls = n.toggle ? ` class="clickable" data-toggle="${n.toggle}"` : '';
      const rx = n.pill ? 28 : 10;
      svg += `<g${cls}>
        <rect class="box-main" x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="${rx}" fill="${n.f}" stroke="${n.st}" stroke-width="2" />
        <text x="${n.x + n.w / 2}" y="${n.y + n.h * 0.45}" text-anchor="middle" font-size="14" font-weight="700" fill="#0F172A">${n.t}</text>
        <text x="${n.x + n.w / 2}" y="${n.y + n.h * 0.76}" text-anchor="middle" font-size="11" fill="#475569">${n.s}</text>`;
      if (n.lbl) {
        svg += `<rect x="${n.x + n.w - 46}" y="${n.y + 5}" width="40" height="16" rx="7" fill="#FFFFFF" stroke="${n.st}" stroke-width="1" />
          <text x="${n.x + n.w - 26}" y="${n.y + 13}" text-anchor="middle" dominant-baseline="central" font-size="9.5" font-weight="700" fill="${n.st}">${n.lbl}</text>`;
      }
      svg += `</g>`;
    });

    svg += `</svg>`;
    stage.innerHTML = svg;
  }

  function applyPreset(p) {
    activePreset = p;
    if (p === 'l1') Object.assign(state, { cpu: false, cache: false, bpu: false, fetch: false, backend: false, l2: false });
    else if (p === 'l2') Object.assign(state, { cpu: true, cache: true, bpu: false, fetch: false, backend: false, l2: false });
    else if (p === 'cpu') Object.assign(state, { cpu: true, cache: true, bpu: true, fetch: true, backend: true, l2: false });
    else Object.assign(state, { cpu: true, cache: true, bpu: true, fetch: true, backend: true, l2: true });

    document.querySelectorAll('.pill-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.preset === p);
    });
    const cap = document.getElementById('graph-caption');
    if (cap && I18N[currentLang].captions[p]) cap.textContent = I18N[currentLang].captions[p];
    renderGraph();
  }

  document.querySelectorAll('.pill-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyPreset(btn.dataset.preset));
  });

  const stageEl = document.getElementById('causal-stage');
  if (stageEl) {
    stageEl.addEventListener('click', (e) => {
      const target = e.target.closest('[data-toggle]');
      if (!target) return;
      const key = target.dataset.toggle;
      state[key] = !state[key];
      if (key === 'cpu' && !state.cpu) state.bpu = state.fetch = state.backend = false;
      if (key === 'cache' && !state.cache) state.l2 = false;
      document.querySelectorAll('.pill-btn').forEach((b) => b.classList.remove('active'));
      renderGraph();
    });
  }

  applyPreset('l2');
  applyLang(currentLang);
})();

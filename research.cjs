'use strict';
// Public descriptions of work in progress. Do not include anonymous titles or review venues.
exports.studies = [
  [
    ['Authorization checks','授权检查',
      'I compared interpretations of access policies with the functions reviewers cited. Across five applications, checking who made a request, what came back and what changed in storage uncovered errors that HTTP status codes missed.',
      '我逐一比对访问策略的解读和评审引用的源函数。在五个应用中，我们检查请求者身份、返回值和存储变化，发现了仅看 HTTP 状态码会遗漏的授权错误。'],
    ['Regression tests','回归测试',
      'A CSV round trip replaced a tab with seven spaces. I helped test two ways of repairing the regression suite. A new input exposed the bug only when the test compared values. A test that counted fields needed a new assertion too. All 24 repairs in the evaluation behaved as predicted.',
      '一段 CSV 读写程序把制表符变成了七个空格。我参与比较了两种修复测试的方法：对比字段值的测试只需加入新输入，而只检查字段数的测试还要改断言。评测中 24 个修复方案的结果均符合预测。'],
    ['Crash recovery','崩溃恢复',
      'I wrote a SQLite test that holds a snapshot open while storage is reclaimed. We then interrupted the process to see whether recovery could still choose a state that needed the old data. Our model matched SQLite’s behavior after 456 interruptions and 20 normal completions across 20 scenarios.',
      '我为 SQLite 编写了一个在回收存储时仍保留旧快照的测试。我们中断进程，检查恢复时是否还会选中依赖旧数据的状态。在 20 种维护场景中，模型与 SQLite 在 456 次中断及 20 次正常结束后的恢复行为一致。']
  ],[
    ['API upgrades','API 升级',
      'I implemented a rule that merges two upgrade states only when they allow exactly the same remaining paths. Independent solvers agreed with the planner on all 65,792 queries.',
      '我实现了一条合并规则：只有后续可行路径完全相同，两个升级状态才能合并。独立求解器在 65,792 次查询中都与规划器给出相同结果。'],
    ['Code provenance','代码溯源',
      'Formatting erased 335 of 11,162 detectable signals on one benchmark. We changed how the watermarking method groups operands and recovered all 335 on that benchmark.',
      '在一个基准上，仅格式化就让 11,162 个可检测信号中的 335 个消失。调整操作数的识别和分组方式后，在同一基准上这 335 个信号全部保留。'],
    ['Anomaly monitoring','异常监测',
      'We ranked sensors against their peers to separate local faults from network-wide shifts. Calibrating for unreliable peers raised detection power from 42.76% to 60.64% across 405 simulated settings. Mean detection delay fell from 58.5 to 47.7 time steps.',
      '我们比较传感器在同类设备中的排名，以区分局部故障和全网变化。在 405 种模拟设置下，校正不可靠参照后，检验功效从 42.76% 提升到 60.64%，平均检测延迟从 58.5 个时间步降至 47.7 个。']
  ],[
    ['Watermark evaluation','水印评测',
      'I added a test that distinguishes a failed tool from a valid negative result. In one comparison, reusing only matching test records cut suite executions from 429 to 146 while preserving all 18 rankings.',
      '我加入了一个测试，区分工具运行失败和有效的阴性结果。在一项对比中，只复用条件匹配的记录就把测试套件执行次数从 429 降至 146，且保留全部 18 个排序结果。'],
    ['Execution records','执行记录',
      'We built a checker that traces a detector’s verdict back to the execution behind it. It caught all 18 deliberately mismatched records. In one experiment, inserting an earlier request changed six verdicts even though the code stayed byte-for-byte identical.',
      '我们构建了从检测器结论回溯到实际执行的检查器。检查器识别了全部 18 处刻意制造的记录错配。在一次实验中，代码逐字节相同，仅在此前插入一次请求就改变了六次判定。'],
    ['Repair evidence','修复证据',
      'I wrote regression tests for reloading evidence from earlier repair checks. A request to confirm a failure often needs less evidence than a request to reconstruct the full decision. Across 780 requests, we reduced local computations from 39.28 million to 5.31 million without changing a decision.',
      '我编写回归测试，检验怎样重新载入此前的修复证据。确认一次失败通常比重建整个决定需要更少证据。在 780 次请求中，我们将本地计算次数从 3,928 万降至 531 万，所有结论保持不变。']
  ],[
    ['Decision models','决策模型',
      'I prepared training data, ran training jobs and tuned the JEV and GEV models. JEV-35B scores up to 256 options in one pass. JEV-27B-VL takes text and images together. GEV-26B-Decide can reason further when its first prediction is uncertain.',
      '我负责准备数据、运行训练任务并为 JEV 和 GEV 系列调参。JEV-35B 一次可为最多 256 个选项评分，JEV-27B-VL 同时处理图文，GEV-26B-Decide 可在首次预测置信度低时追加推理。'],
    ['Python tracing','Python 追踪',
      'In SpanLife, we checked trace boundaries against independent records of when asynchronous operations actually finished.',
      '在 SpanLife 中，我们用独立记录核对异步操作的实际结束时刻和追踪区间的边界。'],
    ['Multilingual releases','多语言发布',
      'Two unrelated pages can point to each other as translations. Checking content IDs caught all six such cases in our test. Incremental and full checks agreed across 321 releases.',
      '无关页面也可能互相标记为译文。我们用内容标识核对链接，识别了测试中的全部六处错配。在 321 个发布快照上，增量和完整检查结果一致。'],
    ['Web forms','网页表单',
      'We followed input entered before React or Vue took control. In 28 of 172 failing traces, the right value stayed on screen but never reached the server.',
      '我们追踪了 React 或 Vue 接管表单前的输入。在 172 条失败记录中，有 28 条在屏幕上仍显示正确的值，但服务器没有收到。'],
    ['Event streams','事件流',
      'I compared the events clients received when the same stream was split at different points. Deferring parser and decoder changes until event boundaries preserved delivery across 524,288 partitions.',
      '我比较了同一事件流在不同位置分块时客户端收到的事件。把解析器和解码器的变更推迟到事件边界后，524,288 种分块下的交付结果一致。'],
    ['Time zones','时区变化',
      'I added input checks to scheduler tests. Across 2,080 upgrades, changing the code and the time-zone data separately showed which fixes belonged to each: 84 cases needed only code changes and 12 only data changes.',
      '我在调度测试中增加了输入检查。在 2,080 种升级场景中分开更新代码和时区数据后，我们发现 84 个案例只需改代码，另有 12 个只需更新数据。'],
    ['Retries','重试机制',
      'We traced client requests to individual retry attempts during dependency upgrades. Across 1,068 operations we classified all 1,056 retry decisions. Without the client events, 780 of 1,056 decisions could no longer be explained.',
      '我们在依赖升级时把客户端请求追溯到每次重试。在 1,068 次操作中，我们判明了全部 1,056 次重试决策。去掉客户端事件后，1,056 次决策中有 780 次无法判明。']
  ]
];
exports.interests = [
  ['Software engineering','软件工程','Automated repair, regression testing and release validation','自动修复、回归测试与发布验证'],
  ['AI for code and language','代码与语言智能','Code generation, coding agents, evaluation and grammar learning','代码生成、编程智能体、评测与语法学习'],
  ['Security and privacy','安全与隐私','Code provenance, access control and compliance testing','代码溯源、访问控制与合规测试'],
  ['Systems and architecture','系统与体系结构','API compatibility, crash recovery and cache isolation','API 兼容、崩溃恢复与缓存隔离'],
  ['Programming languages','程序语言','Semantics, static analysis and checkable certificates','程序语义、静态分析与可验证证书'],
  ['Optimization and statistics','优化与统计','Robust optimization, uncertainty quantification and statistical audits','鲁棒优化、不确定性量化与统计审计']
];
exports.ongoing = [
  ['Statistical audits','统计审计','How much information do pairwise disagreements discard? In this independent project I derived the minimum worst-case error for estimating a bit from noisy disagreements. I proved that, on a connected comparison graph, saving a single original binary response makes the whole record recoverable.','只保留两两回答是否相同，会损失多少信息？这项独立研究中，我推导了从含噪的分歧记录估计一个比特时的最小最坏情形误差。我证明，当比较图连通时，只需保留一个原始二元回答就能恢复整份记录。'],
  ['Program analysis','程序分析','We study which facts must cross a procedure boundary to reuse a vulnerability analysis. We retained 47.8% fewer fields than a syntax-based baseline. Across 120 generated programs, an independent checker validated all 940 certificates and 785,251 proof obligations.','我们研究跨过程复用漏洞分析所必需的边界信息。与基于语法的基线相比，我们少保留了 47.8% 的字段。独立检查器在 120 个生成程序上核验了全部 940 份证书和 785,251 项证明义务。'],
  ['Telemetry privacy','遥测隐私','Can a schema change reveal a distinction that a privacy policy protects? We look for a pair of records that exposes the change, then compare compliant repairs. Independent checks agreed on all 24,440 comparisons and 880 repair cases.','遥测格式变更是否会泄露隐私策略保护的差异？我们寻找能够揭示变化的一对记录，再比较合规修复方案。独立检查在 24,440 次比较和 880 个修复案例中均得到一致结果。'],
  ['Traffic prediction','交通预测','For long-range forecasts, we compared nearby sensors with sensors that share similar traffic patterns. In isolation, similarity predicted flow better than distance. Relative to the best baseline, our model reduced mean absolute error by 6.4% on PEMS04 and 5.3% on PEMS08.','在长期流量预测中，我们比较地理相邻和车流模式相近的传感器。单独测试时，模式相似度比距离更能预测流量。与最佳基线相比，我们的模型在 PEMS04 和 PEMS08 上分别降低了 6.4% 和 5.3% 的平均绝对误差。'],
  ['Distributed access control','分布式访问控制','We study how a disconnected service can enforce a revocation deadline. The answer depends on which signers the issuing and revoking groups share, lease durations and clock error.','我们研究离线服务如何确保按时撤权。关键在于签发与撤销两组共有的签名者、租约时长以及时钟误差。'],
  ['Private data release','隐私数据发布','When analysts combine reports from multiple sites, we allocate privacy noise using both the queries they run and the sites one person’s data can affect. In six next-day evaluations across eight sites, this reduced the worst-case noise scale by 4.7% to 10.0% relative to the stronger baseline.','分析人员合并多个站点的报告时，我们依据实际查询以及单个个体的数据可能影响的站点分配隐私噪声。在覆盖八个站点的六次次日评测中，最坏情况下的噪声尺度比更强的基线低 4.7% 至 10.0%。']
];

// These are collaborators, not lists of institutional appointments.
exports.teams = [
  {
    id: 'ntu', people: ['Yang Liu','Huaijin Ran','Jiongchi Yu','Yuqiang Sun'],
    focus: ['When a test passes, what did it actually check? We compare access decisions, stored values and recovery states against independent evidence.',
      '测试通过，究竟证明了什么？我们用独立记录核对权限判断、数据写入和崩溃恢复后的状态。'],
  },
  {
    id: 'zju', people: ['Ziming Zhao','Huaijin Ran','Fanqi Kong','Yuqiang Sun','Jiongchi Yu'],
    focus: ['We study which changes matter during an API upgrade, a code rewrite or a shift in sensor readings.',
      '我们研究如何在接口升级、代码改写和传感器读数变化中，识别真正影响结果的改动。'],
  },
  {
    id: 'dgist', people: ['Kisub Kim','Huaijin Ran','Xunzhu Tang'],
    focus: ['We trace watermark and repair decisions back to the program, the test and the execution that produced them.',
      '我们把水印检测和程序修复的结论追溯到具体的程序版本、测试和执行记录。'],
  },
  {
    id: 'collaboration', people: ['Xunzhu Tang','Huaijin Ran'],
    focus: ['I work with Xunzhu Tang on training decision models. With Tang and Huaijin Ran, I also test how software behaves during upgrades and releases.',
      '我与 Xunzhu Tang 合作训练决策模型，也和他及 Huaijin Ran 一起测试软件在升级与发布时的行为。'],
  },
];
exports.people = [
  ['Huaijin Ran','From Python tracing to exact bounds','从 Python 追踪到精确上界',
    'Huaijin and I work on checking the evidence behind a result. In SpanLife we compared traces with actual execution. In our work on paths and probabilities, we designed certificates that an independent checker can verify.',
    '我和 Huaijin Ran 一起研究什么证据足以支持一个结论。在 SpanLife 中，我们把追踪记录和实际执行过程对照；在路径和概率推断问题中，我们设计了能由独立检查器核验的证书。',
    [['spanlife','SpanLife'],['credal-ratio','Credal ratios','条件概率上界'],['robust-path','Robust paths','鲁棒路径'],['eacl-code-before-curriculum','Grammar learning','语法学习'],['sentryline','SentryLine'],['racecert','RaceCert'],['msesta','MSESTA']]],
  ['Kisub Kim · Xunzhu (Daniel) Tang · Huaijin Ran','Code provenance and repair','代码来源与程序修复',
    'Our two FSE essays look at provenance from opposite directions: how to recognize the tool that produced a patch, and why recognizing its source tells us so little about whether it is safe.',
    '我们在 FSE 的两篇文章从两个角度讨论代码溯源：怎样识别生成补丁的工具，以及为什么知道来源仍不足以判断代码是否安全。',
    [['patch','Who Wrote This Patch?'],['watermark','The Watermark Paradox']]],
  ['Tianfeng Liang · Md Maruf Hasan · Huaijin Ran · Xunzhu Tang','Program analysis across three platforms','跨平台的程序分析',
    'We studied smart contracts, C programs and WebAssembly. Each platform called for different evidence, from inferred specifications to traces of runtime failures.',
    '我们分别研究了智能合约、C 程序和 WebAssembly。不同平台需要的证据各不相同，包括从代码推断的规约和运行时出错的记录。',
    [['spectra','SPECTRA'],['constantguard','ConstantGuard'],['wasmcert','WasmCert']]],
  ['Huaijin Ran · Xunzhu Tang','Privacy checks for Android','Android 隐私合规检测',
    'We separate the task of finding the relevant code from the task of deciding which provision applies. Our benchmarks let readers examine results at the file, module and line levels.',
    '我们把查找相关代码和判断适用法条分开评测。读者可以分别查看文件、模块和代码行三个层次的结果。',
    [['android-icse','ICSE Companion'],['gdpr-bench','GDPR-Bench-Android'],['android-compliance','CompliBench'],['agents-slr','Software agents review','软件智能体综述']]],
  ['Yiyong Xiao · Kai Shu · Baohua Yin · Wai Seng Cheang · Haoyang Wang · Jiechao Gao','Generating gestures from speech','语音驱动的手势生成',
    'Yiyong Xiao, Kai Shu and I contributed equally to EGGesture. We studied why a model that learns from speech often overlooks rare but expressive gestures.',
    '我与 Yiyong Xiao、Kai Shu 同等贡献完成了 EGGesture。我们研究了为什么语音驱动的模型容易忽略少见却富有表现力的手势。',
    [['eggesture','EGGesture']]],
];

exports.projectCredits = [
  ['Independent research','独立研究'],
  ['With Huaijin Ran','与 Huaijin Ran 合作'],
  ['With Huaijin Ran · Equal contribution','与 Huaijin Ran 同等贡献'],
  ['With Siqi Yang and Huaijin Ran','与 Siqi Yang、Huaijin Ran 合作'],
  ['With Huaijin Ran','与 Huaijin Ran 合作'],
  ['With Huaijin Ran','与 Huaijin Ran 合作'],
];

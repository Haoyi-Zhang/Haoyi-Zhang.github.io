'use strict';
// Public descriptions of work in progress. Do not include anonymous titles or review venues.
exports.studies = [
  [
    ['Authorization checks','授权检查',
      'I compared interpretations of access policies with the functions reviewers cited. Across five applications, checking who made a request, what came back and what changed in storage uncovered errors that HTTP status codes missed.',
      '我逐一比对访问策略的解读和评审引用的源函数。在五个应用中，我们检查请求者身份、返回值和存储变化，发现了仅看 HTTP 状态码会遗漏的授权错误。'],
    ['Regression tests','回归测试',
      'A CSV round trip replaced a tab with seven spaces. I helped test two ways of repairing the regression suite. A new input exposed the bug only when the test compared values. A test that counted fields needed a new assertion too.',
      '一段 CSV 读写程序把制表符变成了七个空格。我参与比较了两种修复测试的方法：对比字段值的测试只需加入新输入，而只检查字段数的测试还要改断言。'],
    ['Crash recovery','崩溃恢复',
      'I wrote a SQLite test that holds a snapshot open while storage is reclaimed. We then interrupted the process to see whether recovery could still choose a state that needed the old data.',
      '我为 SQLite 编写了一个在回收存储时仍保留旧快照的测试。我们中断进程，检查恢复时是否还会选中依赖旧数据的状态。']
  ],[
    ['API upgrades','API 升级',
      'I implemented a rule that merges two upgrade states only when they allow exactly the same remaining paths. Independent solvers agreed with the planner on all 65,792 queries.',
      '我实现了一条合并规则：只有后续可行路径完全相同，两个升级状态才能合并。独立求解器在 65,792 次查询中都与规划器给出相同结果。'],
    ['Code provenance','代码溯源',
      'Formatting erased 335 of 11,162 detectable signals on one benchmark. We changed how the watermarking method groups operands and recovered all 335 on that benchmark.',
      '在一个基准上，仅格式化就让 11,162 个可检测信号中的 335 个消失。调整操作数的识别和分组方式后，在同一基准上这 335 个信号全部保留。'],
    ['Anomaly monitoring','异常监测',
      'We ranked sensors against their peers to separate local faults from network-wide shifts. Calibrating for unreliable peers raised detection power from 42.76% to 60.64% across 405 simulated settings.',
      '我们比较传感器在同类设备中的排名，以区分局部故障和全网变化。在 405 种模拟设置下，校正不可靠参照后，检验功效从 42.76% 提升到 60.64%。']
  ],[
    ['Watermark evaluation','水印评测',
      'I added a test that distinguishes a failed tool from a valid negative result. In one comparison, reusing only matching test records cut suite executions from 429 to 146 while preserving all 18 rankings.',
      '我加入了一个测试，区分工具运行失败和有效的阴性结果。在一项对比中，只复用条件匹配的记录就把测试套件执行次数从 429 降至 146，且保留全部 18 个排序结果。'],
    ['Execution records','执行记录',
      'We built a checker that traces a detector’s verdict back to the execution behind it. In one experiment, inserting an earlier request changed six verdicts even though the code stayed byte-for-byte identical.',
      '我们构建了从检测器结论回溯到实际执行的检查器。在一次实验中，代码逐字节相同，仅在此前插入一次请求就改变了六次判定。'],
    ['Repair evidence','修复证据',
      'I tested how we reload prior checks. A request to confirm a failure often needs less evidence than a request to reconstruct the full decision. Across 780 requests, we reduced local computations from 39.28 million to 5.31 million without changing a decision.',
      '我测试了如何重新载入历史检查结果。确认一次失败通常比重建整个决定需要更少证据。在 780 次请求中，我们将本地计算次数从 3,928 万降至 531 万，所有结论保持不变。']
  ],[
    ['Decision models','决策模型',
      'I prepared training data, ran training jobs and tuned the JEV and GEV models. JEV-35B scores up to 256 options in one pass. JEV-27B-VL takes text and images together. GEV-26B-Decide can reason further when its first prediction is uncertain.',
      '我负责准备数据、运行训练任务并为 JEV 和 GEV 系列调参。JEV-35B 一次可为最多 256 个选项评分，JEV-27B-VL 同时处理图文，GEV-26B-Decide 可在首次预测置信度低时追加推理。'],
    ['Python tracing','Python 追踪',
      'In SpanLife, we checked trace boundaries against independent records of when asynchronous operations actually finished.',
      '在 SpanLife 中，我们用独立记录核对异步操作的实际结束时刻和追踪区间的边界。'],
    ['Multilingual releases','多语言发布',
      'Two unrelated pages can point to each other as translations. We checked links against content IDs. Incremental and full checks agreed across 321 releases.',
      '无关页面也可能互相标记为译文。我们用内容标识核对链接，在 321 个发布快照上，增量和完整检查结果一致。'],
    ['Web forms','网页表单',
      'We followed input entered before React or Vue took control. In 28 of 172 failing traces, the right value stayed on screen but never reached the server.',
      '我们追踪了 React 或 Vue 接管表单前的输入。在 172 条失败记录中，有 28 条在屏幕上仍显示正确的值，但服务器没有收到。'],
    ['Event streams','事件流',
      'I compared the events clients received when the same stream was split at different points. Deferring parser and decoder changes until event boundaries preserved delivery across 524,288 partitions.',
      '我比较了同一事件流在不同位置分块时客户端收到的事件。把解析器和解码器的变更推迟到事件边界后，524,288 种分块下的交付结果一致。'],
    ['Time zones','时区变化',
      'I added input checks to scheduler tests. Changing the code and the time-zone data separately showed which fixes belonged to each: 84 cases needed only code changes and 12 only data changes.',
      '我在调度测试中增加了输入检查。分开更新代码和时区数据后，我们发现 84 个案例只需改代码，另有 12 个只需更新数据。'],
    ['Retries','重试机制',
      'We traced client requests to individual retry attempts during dependency upgrades. Without the client events, 780 of 1,056 decisions could no longer be explained.',
      '我们在依赖升级时把客户端请求追溯到每次重试。去掉客户端事件后，1,056 次决策中有 780 次无法判明。']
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
  ['Statistical audits','统计审计','How much information do pairwise disagreements discard? I proved that, on a connected comparison graph, saving a single original binary response makes the whole record recoverable.','只保留两两回答是否相同，会损失多少信息？我证明，当比较图连通时，只需保留一个原始二元回答就能恢复整份记录。'],
  ['Program analysis','程序分析','We study which facts must cross a procedure boundary to reuse a vulnerability analysis. An independent checker validated 940 certificates across 120 generated programs.','我们研究跨过程复用漏洞分析所必需的边界信息。独立检查器在 120 个生成程序上验证了 940 份证书。'],
  ['Telemetry privacy','遥测隐私','Can a schema change reveal a distinction that a privacy policy protects? We look for a pair of records that exposes the change, then compare compliant repairs.','遥测格式变更是否会泄露隐私策略保护的差异？我们寻找能够揭示变化的一对记录，再比较合规修复方案。'],
  ['Traffic prediction','交通预测','For long-range forecasts, we compared nearby sensors with sensors that share similar traffic patterns. In isolation, similarity predicted flow better than distance.','在长期流量预测中，我们比较地理相邻和车流模式相近的传感器。单独测试时，模式相似度比距离更能预测流量。'],
  ['Distributed access control','分布式访问控制','We study how a disconnected service can enforce a revocation deadline. The answer depends on which signers the issuing and revoking groups share, lease durations and clock error.','我们研究离线服务如何确保按时撤权。关键在于签发与撤销两组共有的签名者、租约时长以及时钟误差。'],
  ['Private data release','隐私数据发布','When analysts combine reports from multiple sites, we allocate privacy noise using both the queries they run and the sites one person’s data can affect.','分析人员合并多个站点的报告时，我们依据实际查询以及单个个体的数据可能影响的站点分配隐私噪声。']
];

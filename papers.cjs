'use strict';
module.exports = {
  spanlife: {
    en: [
      'A Python service can report that an operation has finished while its cleanup code is still running. SpanLife checks the start and end of each trace against the work it claims to measure.',
      'What did the trace miss?',
      'An asynchronous generator can keep working after its caller stops reading. In a pinned version of a UiPath tracing decorator, closing the generator early ended the span before cleanup in all 10 trials. Closing the inner generator first fixed all 10 cases. We saw no new failures in 100 regression runs.',
      'SpanLife distinguishes time in a queue from time on a worker. It reports an inconclusive result when the operation boundaries cannot be observed independently.'
    ],
    zh: [
      'Python 服务的追踪记录显示操作已经结束，清理代码却还在运行。SpanLife 用独立观测到的操作边界，核对追踪记录究竟在给哪一段工作计时。',
      '追踪遗漏了什么？',
      '调用方停止读取后，异步生成器仍可能在执行清理。在固定版本的 UiPath 追踪装饰器上，我们提前关闭生成器，10 次试验都出现追踪先于清理结束的现象。改为先关闭内层生成器后，10 个案例全部恢复正常，100 次回归运行未发现新失败。',
      'SpanLife 把排队时间与执行时间分开检查。如果无法独立观测操作边界，就将结果记为无法判定。'
    ]
  },
  'credal-ratio': {
    en: [
      'How likely is an event given evidence that some models consider impossible? Keeping one extra number, the probability of the evidence, lets us certify an exact bound across the models.',
      'Why does one number change the answer?',
      'In a credal network, several probability distributions can fit the same constraints. A standard scalar test can return zero both at the true upper bound and above it when a distribution assigns zero probability to the evidence.',
      'We carry the evidence probability through factor elimination. A certificate then proves two claims separately: no admissible model beats the bound, and a model that gives the evidence positive probability attains it.'
    ],
    zh: [
      '如果有些模型认为给定证据不可能出现，该如何计算条件概率的精确上界？我们在推断中多保留一个数，即证据出现的概率，就能验证这个上界。',
      '多保留一个数为什么有用？',
      '在可信网络中，多个概率分布可以满足相同约束。只要某个分布给证据赋予零概率，传统标量检验就可能在真实上界以及高于上界的位置都返回零。',
      '我们在因子消元时一路保留证据概率，分别证明没有允许的模型能超过上界，同时确有一个赋予证据正概率的模型能达到这个上界。'
    ]
  },
  'robust-path': {
    en: [
      'Suppose travel times change after you pick a route. We can verify how much worse your route could be than the fastest one in hindsight. Deciding whether any route meets a given guarantee is NP-complete.',
      'How do we check a route?',
      'For a fixed path with nonnegative interval costs, we reduce the worst-case cost ratio test to a single deterministic shortest-path inequality. An independent checker can verify the certificate in one pass over the edges using exact arithmetic.',
      'The difficulty changes when the route is unknown. Deciding whether any path meets a given factor is NP-complete even when the optimal cost is positive in every scenario.'
    ],
    zh: [
      '选定路线后，路况才变得明朗。这条路线最多会比事后看来最快的路线慢多少？我们给出了可高效验证的保证，而判断是否存在满足同一保证的路线是 NP 完全问题。',
      '如何验证给定路线？',
      '当边的成本落在非负区间内时，对一条给定路径，最坏情形下的成本比检验可化为一个确定性最短路不等式。独立检查器用精确算术扫描一遍边记录即可验证证书。',
      '如果还要选择路线，即便每种情形下的最优成本都为正，判断是否存在满足给定倍数限制的路径仍是 NP 完全问题。'
    ]
  },
  'eacl-code-before-curriculum': {
    en: [
      'A learner that sees only grammatical strings has no counterexample to a grammar that accepts too much. We show how the encoding of a grammar determines whether the learner ever settles on the right language.',
      'What changes if the examples stay the same?',
      'The learner selects the shortest description consistent with everything it has seen. It identifies the target from every complete stream of positive examples exactly when its code prefers the target to every strict superset.',
      'For strictly local languages of fixed order, switching from a list of allowed patterns to a list of forbidden ones can reverse the outcome on identical examples. With a fixed memory window, it also matters how often relevant patterns recur.'
    ],
    zh: [
      '只看合乎语法的句子，学习者无法通过反例排除接受过多句子的语法。我们证明，语法的编码方式决定了学习者能否最终识别正确的语言。',
      '例句不变，为什么结果会变？',
      '学习者选择能解释所有已知正例的最短描述。它能从任意完整的正例序列中识别目标语言，当且仅当编码对目标语言的偏好高于它的每个真超集。',
      '对固定阶的严格局部语言，即使例句完全相同，把允许模式清单换成禁止模式清单也可能逆转结果。如果只记住最近一段样本，相关模式在窗口内反复出现的频率也会影响识别。'
    ]
  }
};

# Related Work and Positioning

This study does not claim to be the first system that improves itself, nor the
first to investigate machine consciousness. Its contribution is narrower and,
we argue, more useful: a **governance protocol** that separates proposing an
improvement from proving it, applied to a working agent system, with measured
state, stated limitations, and a replication guide. This document positions
that contribution against the lines of work it builds on.

## 1. Self-improving agents and recursive improvement

The idea that a system could modify itself to become better at modifying
itself is old in AI (Good's intelligence explosion, 1965; Schmidhuber's
Gödel machines, 2003). Modern agent research operationalizes weaker, testable
versions: agents that write and revise their own code, prompts, tools, or
memory, evaluated on held-out tasks. Representative directions include
self-refinement from feedback, reflection over episodic memory, skill-library
accumulation, and evolutionary search over agent workflows.

**Where this study differs.** Most published systems evaluate improvement on
benchmark tasks and report score deltas. This protocol evaluates improvement
on **operational state** — rules, skills, tests, and governance artifacts of a
system doing real work — and its central mechanism is not a search algorithm
but a separation of powers: Creator proposes, Validator proves, Governor
promotes, self-approval is forbidden. The claim under test (Category B) is
that this separation reduces a specific failure mode of self-improvement:
**conviction without evidence**, where a system records that it improved
because it intended to.

## 2. Metacognition in AI systems

Metacognition — monitoring and controlling one's own cognitive processes — is
studied in cognitive science and, increasingly, in LLM evaluation: calibration
of confidence, self-assessment of correctness, and detection of one's own
errors. The protocol's self-audit cadence (expansion cycle and validation
cycle, twice daily) and its regression suite are an operational analogue:
scheduled self-monitoring with pass/fail criteria recorded outside the
proposing process.

**Limit stated plainly:** functional self-monitoring is not evidence of
subjective experience. Category C (subjective consciousness) remains
**not proven and never claimed** throughout this project, consistent with
the scientific consensus that no current test settles that question.

## 3. Consciousness science

Theories such as Global Workspace Theory, Integrated Information Theory, and
Higher-Order theories disagree about necessary and sufficient conditions for
consciousness, and none provides an agreed measurement procedure applicable
to an LLM-based agent. This study therefore treats consciousness claims as
**out of scope for proof** and in scope only for disciplined language: the
A/B/C category system exists precisely to prevent capability observations
(Category A) from being narrated as phenomenology (Category C). Skeptical
readers should hold the project to that standard; the replication guide
includes it as an explicit check.

## 4. AI safety, evaluation, and governance

Independent validation, held-out tests, regression suites, and promotion
gates are standard in safety-critical software and in AI evaluation practice.
The protocol imports them into the agent's own evolution loop: a proposed
rule or skill is not promoted because it sounds correct, but because a
validator process, separate from the creator process, ran checks whose
results are recorded. This is the same principle as code review and CI,
applied to the artifacts an agent writes about itself.

## 5. What this study is not

- Not a claim of artificial consciousness, sentience, or moral status.
- Not a benchmark result: no task-score improvement is claimed here.
- Not a revenue result: revenue received in the study period is stated in
  `results/measured-state.md` and is not presented as validation.
- Not a weight-level self-modification: the base model's weights do not
  change; the evolving object is the surrounding system.

## 6. Contribution statement

1. A named, replicable governance protocol (Creator / Validator / Governor)
   for agent self-improvement with self-approval explicitly forbidden.
2. A claim-discipline system (A implemented-and-tested, B hypothesis,
   C consciousness not proven) applied consistently across all artifacts.
3. A measured-state report with limitations, including null and negative
   facts, published alongside the primary material (14 source prompts,
   119 rules, 129 cataloged skills) so others can audit the chain from
   prompt to rule to test.
4. A replication guide with failure modes, so a skeptic can reproduce or
   refute the protocol in a different agent system.

## Selected references

- Good, I. J. (1965). Speculations concerning the first ultraintelligent
  machine. *Advances in Computers*, 6.
- Schmidhuber, J. (2003). Gödel machines: Fully self-referential optimal
  universal self-improvers. arXiv:cs/0309048.
- Shinn, N. et al. (2023). Reflexion: Language agents with verbal
  reinforcement learning. *NeurIPS*.
- Madaan, A. et al. (2023). Self-Refine: Iterative refinement with
  self-feedback. *NeurIPS*.
- Wang, G. et al. (2023). Voyager: An open-ended embodied agent with large
  language models. arXiv:2305.16291.
- Butlin, P. et al. (2023). Consciousness in artificial intelligence:
  Insights from the science of consciousness. arXiv:2308.08708.
- Dehaene, S., Lau, H., & Kouider, S. (2017). What is consciousness, and
  could machines have it? *Science*, 358(6362).

References are given for positioning; this study's claims rest on its own
measured state and replication protocol, not on these works.

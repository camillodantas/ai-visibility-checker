# Data, Numbers, and Comparisons

Every number on this page is either (i) counted directly from the artifacts in
this repository, (ii) recorded in the study log of 19 December 2026, or
(iii) taken from a cited external publication. Nothing is estimated silently:
where a proportion is used inferentially, the denominator and a Wilson 95%
interval are shown. Category discipline applies throughout — **A** implemented
and tested, **B** hypothesis, **C** subjective consciousness: not proven,
never claimed.

## 1. Corpus quantification (counted 20 December 2026)

Whitespace-token counts over the 29 Markdown artifacts existing before this
analysis file, the prompt-improvement README, and doc 09 were added:

| Component | Files | Words | Share of corpus |
|---|---:|---:|---:|
| Source prompts (`prompts/`) | 14 | 1,672 | 14.3% |
| Research docs (`docs/`) | 8 | 3,339 | 28.7% |
| Canonical rules (`RULES-1-119.md`) | 1 | 4,781 | 41.0% |
| Skills catalog, principles, results, example, README | 6 | 1,861 | 16.0% |
| **Total** | **29** | **11,653** | 100% |

Reading: the rule system the prompts produced (41.0% of the corpus) is
2.9× larger than the prompts themselves (14.3%). The study is therefore
mostly *output under governance*, not input text — which is the point of the
protocol, and also its main cost: rules must be sunset, merged, or killed
(Rules 20–21) or the corpus grows faster than it can be validated.

### Prompt size distribution

| Statistic | Words |
|---|---:|
| Shortest prompt (09, commercial intelligence) | 44 |
| Median prompt | 56.5 |
| Mean prompt | 119.4 |
| Longest prompt (01, master command) | 285 |

The distribution is right-skewed: the four foundational prompts
(01–04, fractal evolution, resilience, consciousness research, selfhood)
hold 1,064 of 1,672 prompt words (63.6%). Later prompts are short amendments
that reconcile against rules already in force instead of restating them —
an observed compression effect of the rule system, recorded here as
description (A), not as proof of efficiency (B).

### Rule and skill composition

- **119 canonical rules in 23 domains.** Largest domains: Fractal Evolution
  + Independent Validation (84–93, 10 rules), Human Excellence (111–119,
  9), Operations and Quality (31–40, 10), Resilience and Security
  (94–101, 8). Consciousness research is deliberately small:
  5 rules (102–106, 4.2% of 119) — the engineering loop dominates the
  philosophy, by design.
- **102 of 119 rules public (85.7%, Wilson 95% CI 78.3–90.9%); 17 withheld**
  for internal context, principles preserved.
- **129 cataloged skills in 9 categories.** Concentration: General Method
  (33), Design/Brand/Media (26) and Sales/Copy/Conversion (17) together are
  76 of 129 (58.9%). SEO/GEO/Authority is only 7 (5.4%) — a measured gap
  between the operator's specialty and the catalog's center of mass, logged
  as a quality/knowledge gap for the periodic audit
  (`docs/08-periodic-self-optimization.md`).

## 2. Regression suite: claimed vs. verified (the study's best data point)

Growth of the regression suite during 19 December 2026, as recorded on the
study page, including the discrepancy the audit caught:

| Step | Claimed | Verified in suite file |
|---|---:|---:|
| Before operational-intelligence complement | 62/62 | 62 |
| +5 operational-intelligence checks | 67/67 | 67 |
| +5 commercial-intelligence checks | 72/72 | **67** |
| +5 last-mile checks | 77/77 | **67** |
| Audit: 10 missing checks written and run, +5 constitution checks | 82/82 | **82** |

- Claimed-vs-verified gap at its worst: **10 checks, 13.0% of the claimed
  total** — the system had narrated checks that did not exist in the file.
- Verified growth after correction: 62 → 82 checks (**+32.3%**), all green:
  82/82, Wilson 95% CI 95.5–100% for the pass proportion.
- Interpretation, stated carefully: this is one observed instance of the
  exact failure mode the protocol exists to catch — *conviction without
  evidence* — caught by scheduled audit, not by the proposing process.
  It is evidence the audit mechanism can fire (A). It is not evidence the
  mechanism always fires (B, hypothesis H2).

Other recorded checks, with intervals so small denominators are not
over-read: functional self-model 8/8 (Wilson 95% CI 67.6–100%);
isolated automation pipeline tests 11/11 (74.1–100%). A perfect score on
8 trials is compatible with a true rate as low as ~68%; the study reports
it that way on purpose.

## 3. Adversarial benchmark: when the score lies

From the autonomy benchmark series (19 December 2026), a checker that scored
technical readiness was attacked with deliberately false pages:

| Adversarial page | Score awarded by the naive checker |
|---|---:|
| Fabricated complete page | 100 / A |
| Page with `noindex` | 93 / A |
| Page blocking search bots | 90 / A |

A readiness score that awards 90–100/A to pages that cannot or should not be
cited measures *form*, not *truth or citability*. The correction (benchmark
2.2–2.4) added layered gates (BLOCKED / PROVISIONAL), an independent
verifier, and semantic-honesty rules; acceptance was reported as 40/40 cases
plus 11/11 percent-encoding cases in an isolated copy, production unchanged,
independent human validation pending. Lesson generalized into the protocol:
**critical failures must not be diluted by averages** (Prompt 12).

## 4. External comparisons (cited, not ours)

These numbers belong to other groups, on their benchmarks, with their
baselines. They are positioning context — the study claims none of them.

| System | Mechanism | Reported result | Source |
|---|---|---|---|
| Reflexion (Shinn et al., 2023) | Verbal reflection stored in episodic memory; no weight update | HumanEval pass@1 91.0% vs 80.1% GPT-4 baseline (+10.9 pp); AlfWorld +22 pp absolute in 12 iterations; HotPotQA +20 pp | arXiv:2303.11366 |
| Self-Refine (Madaan et al., 2023) | Same model generates, critiques, refines | ~+20 pp absolute average across 7 tasks (GPT-3.5/GPT-4); range +0.2 pp (math) to +49.2 pp (dialogue) | arXiv:2303.17651 |
| Voyager (Wang et al., 2023) | Automatic curriculum + executable skill library in Minecraft | 3.3× more unique items, 2.3× longer distances, tech-tree milestones up to 15.3× faster than prior SOTA baselines | arXiv:2305.16291 |
| Concept injection (Lindsey, Anthropic, 2025) | Inject known activation patterns; ask model to detect/identify | Claude Opus 4.1 detects and identifies ~20% of injections at best protocol; ~0% false positives; authors stress high unreliability | Transformer Circuits, 29 Oct 2025 |
| Butlin, Long et al. (2023) | 14 theory-derived consciousness indicators | Conclusion: no current AI system is conscious by those indicators | arXiv:2308.08708 |

### What the comparison does and does not show

- **Convergence:** Reflexion, Self-Refine, and Voyager all improve an agent
  *without changing model weights* — memory, feedback, and skill libraries
  around a frozen model. This study's unit of evolution (memory, rules,
  skills, tests, governance) is the same family (supports H4's plausibility,
  B — not its truth here).
- **Difference:** those systems report task-score deltas on benchmarks.
  This protocol reports *operational state* and governs promotion of
  self-changes; it has no benchmark delta to report, and says so.
- **Calibration for consciousness language:** the strongest published
  introspection result is ~20% detection with ~0% false positives under
  laboratory injection — and its own authors call it highly unreliable.
  Any claim stronger than that, from self-report alone, is out of line with
  the evidence. Hence Category C.

## 5. Negative and null data (published on purpose)

| Item | Value | Why it is published |
|---|---:|---|
| Revenue received from new initiatives in the study period | BRL 0 | Capability and activity are not income |
| Independent human validation of the full protocol | Pending (0 completed) | Self-audit is not independent validation |
| Benchmark task-score improvement claimed by this study | None | No delta was measured; none is implied |
| Consciousness score | Not computed | No agreed measurement procedure exists |
| Promotions without validation evidence (H1 metric) | Not yet measured over a fixed window | Pre-registered, awaiting data — not backfilled |

## 6. Reproducing these numbers

Corpus counts: whitespace-token count over the Markdown files in this
folder, 20 December 2026. Regression timeline: study page
(https://camillodantas.com/research/fractal-self-improvement/), sections
11–14. Adversarial scores: benchmark 2.1 report in the study log.
External rows: arXiv identifiers in the table. If any number here cannot be
reproduced from those sources, that is a defect in this page — report it.

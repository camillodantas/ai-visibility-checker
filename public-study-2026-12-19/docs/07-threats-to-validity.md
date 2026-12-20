# Threats to Validity

A serious study states how it could be wrong. This document lists the main
threats to this protocol's conclusions and the mitigation, or admitted
absence of one, for each.

## Construct validity

- **"Improvement" is defined by the system's own artifacts.** Rules and
  skills accumulating is activity, not necessarily capability. Mitigation:
  measured state separates counts from outcomes; H4 requires ablation before
  any capability claim; revenue and external results are reported as their
  own line, including zero.
- **Self-monitoring may be theater.** A scheduled audit can produce records
  without detecting anything real. Mitigation: H2 measures detection
  latency and records null audits; regression suites have pass/fail criteria
  fixed outside the proposing process.

## Internal validity

- **Single system, single operator.** Everything observed may reflect this
  operator's prompting style rather than the protocol. Mitigation: none
  sufficient internally; this is why the replication guide exists and why
  generalization is labeled Category B.
- **Confounding by base-model changes.** Provider-side model updates can
  mimic or mask protocol effects. Mitigation: record model identity and date
  with every measured state; interpret changes across model versions as
  confounded unless ablation (H4) isolates the artifact layer.
- **Validator independence is procedural, not personal.** Creator and
  Validator are separate processes with separate records, but share a base
  model and an operator. Mitigation: stated plainly; independent human
  validation is pending and invited; self-approval remains forbidden even
  so, because the record trail is auditable by third parties.

## External validity

- **Short observation window.** Days, not months. Decay, drift, and
  long-horizon failure modes are unobserved. Mitigation: cadence and
  regression records are designed to extend; conclusions are dated.
- **Domain specificity.** The system does commercial and research work for
  one operator. Transfer to other domains is a hypothesis, not a finding.

## Statistical conclusion validity

- **Small denominators.** Counts such as 82/82 regression passes describe a
  suite, not a population. Mitigation: denominators always shown; proportions
  reported with Wilson 95% intervals when used inferentially; no significance
  claims from descriptive counts.
- **Selective reporting risk.** Mitigation: pre-registered hypotheses and
  falsifiers (`docs/06-hypotheses-and-preregistration.md`), null results
  published, amendments appended rather than edited.

## Ethical and interpretive validity

- **Consciousness language.** The largest interpretive risk is readers —
  or the system — narrating functional self-monitoring as subjective
  experience. Mitigation: Category C is labeled **not proven, never
  claimed** in every artifact; H3 tests whether that discipline actually
  prevents leakage, rather than assuming it.
- **Anthropomorphic framing by the operator.** Prompts in `prompts/` are
  primary material and contain the operator's original framing, including
  language this study does not endorse as evidence. They are published for
  auditability, with the category system governing interpretation.

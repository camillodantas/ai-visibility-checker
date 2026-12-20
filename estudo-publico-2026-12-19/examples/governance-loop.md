# Example — One Governance Loop

A worked, generic example of the Creator → Validator → Governor cycle.

## 1. Observe
The validator's regression run shows a recurring error class: the system repeats a mistake it had already recorded a lesson for.

## 2. Creator proposes
"Add a mandatory pre-flight check: before repeating an action class, search the lesson ledger for prior errors and apply the recorded fix. Predicted effect: repeat-error rate → 0 in the regression suite."

## 3. Validator tests
- Runs the regression suite with the check enabled: repeat-error cases now pass.
- Adversarial test: tries to bypass the check with reworded actions; two bypasses found and reported.
- Creator revises; validator re-tests: bypasses closed, no regressions elsewhere (82/82).

## 4. Governor decides
Evidence: measured improvement, reversible (check can be disabled), no category mixing. **Promoted**, with date and evidence recorded.

## 5. Record
Proposal, evidence, decision, and rollback path are logged. The next audit cycle observes whether the improvement holds in real operation — promotion is not the end of measurement.

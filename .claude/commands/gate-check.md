Run a phase gate review to determine if the project is ready to move to the next phase.

Before starting, read:
- `context/product.md` (to identify current phase)
- `context/phase-gates.md` (gate definitions and criteria)
- `context/decisions.md` (what's been decided)
- `context/sourcing.md` (current supplier state)

Ask me:
1. Which gate are we checking? (If unclear from context, list the options: research→design, design→sourcing, sourcing→prototyping, 3d-print→factory, factory-sample→production-PO, ops→launch)
2. Have you already completed the agent reviews for this gate, or should I run them now?

Then for the gate:

**Step 1 — Hard gate audit**
Go through each hard gate criterion. For each one, ask me to confirm status (pass/fail/not yet assessed). A single hard gate failure = the gate does not pass. Do not proceed past this if any hard gate fails.

**Step 2 — Soft gate audit**
Go through each soft gate criterion. Note which are met, which are not. Soft gate failures do not block but each one increases risk — flag the risk explicitly.

**Step 3 — Agent reviews**
For each required agent at this gate, state what it will focus on, then invoke it.
- Tell the agent: "We are at the [gate name] gate. Review the relevant files and provide your verdict and confidence score."
- Collect each agent's verdict and any Critical issues they raise.
- If any agent raises a Critical issue: this is a gate hold until resolved.

**Step 4 — Confidence scoring**
Score each of the 5 gate criteria 1–5 based on evidence. Ask me for my confidence level where it depends on information you don't have. Calculate the total out of 25. Compare to the target for this gate.

**Step 5 — Gate report**

Output a structured report:

```
## Gate: [NAME] — [DATE]

### Hard gates
[✓ or ✗ for each — any ✗ = HOLD]

### Soft gates
[✓ or ~ or ✗ for each — ~ = not met but risk noted]

### Agent findings
[Agent name]: [PROCEED / PROCEED WITH CAUTION / HOLD] — [one-line finding]
[Repeat for each agent]

### Confidence score
[Criterion]: [score]/5 — [one-line rationale]
Total: [X]/25 (target: [Y]/25)

### Verdict
PASS — proceed to [next phase]
CONDITIONAL PASS — proceed but address: [list items]
HOLD — resolve before proceeding: [list blockers]

### Recommended next actions
1. [Specific action]
2. [Specific action]
```

After the report, ask: "Should I append this gate review to `context/decisions.md`?"
If yes, append: `[DATE] | Gate [name]: [PASS/CONDITIONAL/HOLD] (score [X]/25) | [One-line summary of key finding]`

# FABLE-PLAN.md — Review of the shelf-ready scaffold

_Reviewed: 2026-07-12 · Reviewer: Fable 5 · Prior work by Opus 4.5 / Sonnet (see plan.md)_

**Verdict:** The structure is strong — phase folders, gate system, critic agents, and state-injection hooks are the right architecture. But two hooks are partially broken, the agents and commands are missing the frontmatter that would actually target Opus/Sonnet, the gate scoring rubric is undefined, and the scaffold doesn't cover the front of your stated goal (idea discovery) or much of the back (day-2 ops). Items below are ordered by priority.

---

## P0 — Bugs (things that silently don't work today)

### 1. `decisions-reminder.sh` never fires
`.claude/settings.json` passes `"$TOOL_INPUT_PATH"` to the hook, but Claude Code does not set that env var — hooks receive a JSON payload on **stdin**. The script gets an empty arg and exits quietly every time.

**Fix** in `decisions-reminder.sh`:
```bash
FILE=$(jq -r '.tool_input.file_path // empty')
```
and in settings.json drop the argument: `"command": "bash .claude/hooks/decisions-reminder.sh"`.

### 2. PostToolUse matcher misses `Edit`
Matcher is `"Write"`, but appending to `print-log.md`, `test-log.md`, and `landed-cost-model.csv` almost always happens via **Edit**, not Write. Change matcher to `"Write|Edit"` (and read `.tool_input.file_path` — same field for both).

### 3. Parent-directory CLAUDE.md pollution
`/Users/chris/Projects/CLAUDE.md` is an unrelated iOS app (CallQueue) and is loaded into **every session** in this workspace — ~5k tokens of conflicting instructions (`/build`, `/swift6-check`, Swift concurrency rules) that compete with this scaffold's CLAUDE.md and degrade both Opus and Sonnet adherence. Move it to its own project folder (e.g. `~/Projects/CallQueue/CLAUDE.md`). This is the single cheapest quality win available.

### 4. Permission allowlist doesn't cover Edit
`settings.json` allows `Write(context/decisions.md)` etc., but appends use Edit → permission prompts anyway. Add matching `Edit(...)` rules for the same paths.

### 5. Stale-state blindness
The session-state hook is happily printing open actions due **2025-05-28** in July 2026 with no overdue flag. Add to `session-state.sh`: compare action dates to today and prefix `OVERDUE 13mo:` when past due. Also add a standing instruction to CLAUDE.md: *"When an open action in the state banner is complete or stale, update `context/sourcing.md` in the same turn."* Right now nothing closes the loop, which is why the banner rotted.

### 6. Housekeeping
- `test-product/` (init-script test output) is committed — delete and add to `.gitignore`.
- Docs use the legacy `/project:` command namespace; project commands now surface as `/rfq`, `/gate-check`, etc. Update CLAUDE.md, README, and phase-gates.md references.

---

## P1 — Opus/Sonnet targeting (the improvements you asked for)

The scaffold was written as if one model runs everything. Explicit model + tool routing in frontmatter is how you actually exploit the Opus/Sonnet split:

### 7. Add `model:` and `tools:` frontmatter to all six agents
Currently agents have only `name`/`description`, so every spawn inherits the session model with **all tools** — a critic agent can write files mid-gate-check.

```yaml
---
name: unit-econ-critic
description: ...
model: opus          # deep numeric reasoning, adversarial review
tools: Read, Grep, Glob
---
```

Recommended routing:
| Agent | Model | Why |
|---|---|---|
| `unit-econ-critic`, `dfm-reviewer`, `sourcing-skeptic`, `compliance-checker` | **opus** | Multi-constraint reasoning, numeric stress-testing, regulatory nuance — these gate cash commitments |
| `icp-challenger`, `launch-critic` | **sonnet** | Structured critique against a rubric; fast and cheap; escalate to opus only at the ops→launch gate |

All agents should be `tools: Read, Grep, Glob` (read-only). Critics that can't write are faster to approve and can't corrupt state.

### 8. Add frontmatter + `$ARGUMENTS` to all ten commands
Commands are bare markdown. Add:

```yaml
---
description: Run a phase gate review
argument-hint: [gate-name]
model: opus            # gate-check, landed-cost, score-supplier
---
```

- `model: opus` for judgment-heavy commands: `gate-check`, `score-supplier`, `landed-cost`, `spec-builder`.
- `model: sonnet` (or omit) for mechanical ones: `reorder-calc`, `qc-check`, `print-iterate`, `rfq`, `bom-estimate`.
- Use `$ARGUMENTS` so `/gate-check 3d-print→factory` skips the "which gate?" question, and `/score-supplier <pasted quote>` starts immediately. Fewer interactive round-trips matters most on Sonnet, which tends to ask serially.

### 9. Make gate-check spawn agents **in parallel**
`gate-check.md` Step 3 invokes agents one at a time. Add an explicit instruction: *"Spawn all required agents for this gate in a single message (parallel Task calls). Do not wait for one before starting the next."* Opus will parallelize when told explicitly; left implicit, both models run serially — a 3-agent gate takes 3× as long and burns context re-narrating between spawns.

### 10. Batch the interactive questions
gate-check Step 1 walks hard gates one confirmation at a time. Rewrite to: *"First assess every criterion yourself from the files. Then ask the user about ONLY the criteria the files cannot answer, in one batched question set."* This cuts a 10-turn interrogation to 1–2 turns and prevents Sonnet's tendency to accept a "yes" without checking evidence.

### 11. Normalize the agent verdict vocabulary
gate-check expects `PROCEED / PROCEED WITH CAUTION / HOLD`, but `sourcing-skeptic` outputs `PROCEED TO SAMPLE / DO NOT PROCEED`. Standardize every agent's output contract to exactly three verdicts + a `confidence: N/5` line. Sonnet especially needs the exact enum spelled out or it invents variants, which breaks the gate report aggregation.

### 12. Define the confidence-score rubric — it doesn't exist
gate-check says "score each of the 5 gate criteria 1–5… total out of 25," but nowhere are the five criteria defined; gates have varying numbers of hard/soft items. Both Opus and Sonnet will hallucinate a plausible-looking rubric, and scores won't be comparable across sessions. Add to `phase-gates.md` five fixed dimensions scored at every gate, e.g.:
1. Market/demand evidence · 2. Spec/design readiness · 3. Supplier/manufacturing confidence · 4. Unit economics · 5. Execution/compliance readiness

with a one-line anchor for what 1, 3, and 5 look like on each. Anchored rubrics are the highest-leverage fix for score drift between models.

### 13. Give each agent a token budget and evidence rule
Add to each agent file: *"Cite the file and line/section for every red flag. If a needed file is empty or missing, say NOT ASSESSABLE rather than inferring."* Opus is prone to confidently filling gaps in an empty workspace file; this instruction converts hallucinated findings into explicit gaps.

---

## P2 — Coverage gaps vs. your stated goal ("discovery → launch → day-2 ops")

### 14. There is no discovery phase
The scaffold starts at `01-research/` — it assumes you've already picked the product. Your goal explicitly includes doing discovery on business ideas. Add:
- `00-discovery/` — `idea-backlog.md` (one table: idea, category, est. price band, sourcing difficulty, why-now), `kill-criteria.md` (pre-committed disqualifiers: margin floor, MOQ ceiling, certification burden, seasonality)
- `/idea-screen` command — score a raw idea against kill criteria + rough margin math **before** any research effort; verdict: PURSUE / PARK / KILL
- New gate: `discovery → research` (hard gate: idea passes kill criteria and a back-of-envelope 67% margin is structurally possible)

This is the biggest structural gap. For a white-label/outsourced merch strategy, killing ideas cheaply is most of the game.

### 15. Day-2 operations are templates without a workflow
`07-launch/` has good templates but only one command (`reorder-calc`). Add:
- `/weekly-ops` command — reads `review-30-60-90.md`, `returns-log.md`, ad metrics you paste, and reorder trigger; outputs: sell-through vs. plan, CAC/ROAS vs. gate assumptions, returns pattern → spec/QC feedback, reorder countdown. Model: sonnet (it's mechanical aggregation).
- A feedback edge: returns-log entries above a threshold should explicitly reopen `04-prototyping/qc-checklist.md` and the spec — write that rule into CLAUDE.md so the loop is enforced, not implied.

### 16. Multi-product portfolio view
Your strategy is a *pipeline* of small products, but the scaffold is single-product. Cheap fix: have `bin/make-something.js` support a parent `portfolio/` layout with a `PORTFOLIO.md` index (product, phase, margin, next gate) so a session at the parent level can answer "what needs attention across all products?" Defer if you're running one product at a time.

---

## P3 — Polish

17. **`session-state.sh` parsing is brittle** — it greps for the literal strings `Current phase` and `Current actual margin`; a spec-builder rewrite of product.md silently kills the banner. Emit a fallback line (`state unreadable — read context/*.md directly`) when greps come back empty, so staleness is visible instead of silent.
18. **package.json** still has placeholder repo/author — required before `npx make-something` is shareable (already tracked in plan.md).
19. **CLAUDE.md length** — the workspace CLAUDE.md is good; keep it under ~200 lines as you add discovery/day-2 sections. Push detail into `context/phase-gates.md` and command files, which load only when used.
20. **Example data drift** — the Everflow/Topshine sample dates (2025-05) now read as 14 months stale, which makes the example confusing as a reference. Either refresh the fictional dates in the init templates or label them `(example — dates are illustrative)`.

---

## Suggested execution order

1. P0 items 1–5 (one short session — hook fixes, move stray CLAUDE.md, gitignore)
2. P1 items 7–8, 11–12 (frontmatter + verdict enum + rubric — mostly mechanical edits across 16 files)
3. P1 items 9–10, 13 (gate-check rewrite)
4. P2 item 14 (discovery phase — the real gap vs. your goal)
5. P2 item 15, then P3 as convenient

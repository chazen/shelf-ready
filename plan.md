# shelf-ready improvement plan

_Created: 2026-05-21_

This document tracks everything we're building to take this scaffold from "good structure" to a fully automated, agent-assisted product development workspace.

---

## Overview

Three layers of improvement:

1. **Automation** — hooks that reduce the "remind Claude what we're doing" tax each session
2. **Agents** — six expert personas that pressure-test assumptions and run phase-gate reviews
3. **Coverage** — new commands, the 3D printing prototyping track, and phase folders that complete the idea-to-shelf arc

---

## Items

### 1. Fix COGS mismatch in `context/product.md`
**Status:** `[x] done`

`product.md` says "Target COGS: $11.50" but `05-ops/landed-cost-model.csv` shows $16.78 actual. Claude reads `product.md` every session and will compare against the wrong target.

**Fix:** Update product.md to show both the original target and the current actual, with a note that the margin gap is a known open problem.

**Files:** `context/product.md`

---

### 2. Session-start hook (`UserPromptSubmit`)
**Status:** `[x] done`

A shell script that reads `context/sourcing.md` and injects a compact state brief into every prompt automatically. Eliminates the "let me remind you where we are" opener every session.

**Output injected looks like:**
```
=== Workspace state (2026-05-21) ===
Phase: sampling
Open actions: Receive v1 Everflow by 2025-05-28 · Follow up Topshine RFQ
```

**Files:**
- `.claude/hooks/session-state.sh` (new)
- `.claude/settings.json` (add hook entry)

---

### 3. Agent files — six expert personas
**Status:** `[x] done`

Each agent lives in `.claude/agents/` as a markdown file with: persona, what it reads before responding, what it's specifically looking for, and its red-flag list. Invokable explicitly or embedded in commands.

#### `dfm-reviewer` — Design for Manufacturability
Reads: `02-design/specs/product-spec.md`, `02-design/bom.csv`
Catches: tolerances that require tooling beyond your MOQ, material combinations with two-supplier risk, features that cause assembly failures at scale, print-to-factory translation issues (PETG ≠ PP).

#### `unit-econ-critic` — CFO Voice
Reads: `05-ops/landed-cost-model.csv`, `context/product.md`, `05-ops/supply-chain.md`
Catches: best-case-on-every-line assumptions, cash flow timing gaps, 3PL minimums that destroy margin at low volume, freight rate sensitivity.

#### `sourcing-skeptic` — Suspicious Procurement Officer
Reads: `03-sourcing/suppliers/`, `03-sourcing/audit-criteria.md`, `context/decisions.md`
Catches: undocumentable certification claims, suspiciously flexible pricing, templated responses, payment term drift, v1 sample quality that won't predict production.

#### `icp-challenger` — Customer Anthropologist
Reads: `01-research/icp.md`, `context/product.md`, `01-research/competitive/competitive-matrix.md`
Catches: demographic ranges posing as ICPs, missing buying trigger, unvalidated price tolerance, differentiation that reads internally but not on a product page.

#### `launch-critic` — Performance Marketer
Reads: `06-gtm/`, `context/product.md`, `05-ops/landed-cost-model.csv`
Catches: CAC assumptions without math, paid-before-social-proof sequencing, no retention plan, 3-email sequences that should be 12, launch-day plans that aren't 90-day plans.

#### `compliance-checker` — Regulatory Analyst
Reads: `02-design/specs/product-spec.md`, `context/product.md`, `03-sourcing/suppliers/`
Catches: missing import/sale certifications (Prop 65, LFGB, REACH, FDA food-contact), FTC claim requirements, Amazon restricted products, country-of-origin labeling, packaging legal requirements.

**Files:**
- `.claude/agents/dfm-reviewer.md` (new)
- `.claude/agents/unit-econ-critic.md` (new)
- `.claude/agents/sourcing-skeptic.md` (new)
- `.claude/agents/icp-challenger.md` (new)
- `.claude/agents/launch-critic.md` (new)
- `.claude/agents/compliance-checker.md` (new)

---

### 4. 3D printing prototyping track
**Status:** `[x] done`

Adds a parallel prototyping track for home 3D printing alongside the existing factory-sample track. Covers the full print → iterate → validate → transition-to-factory workflow.

**New folder:** `04-prototyping/3d-print/`

**New files:**
- `04-prototyping/3d-print/print-log.md` — running iteration log (settings + results + next change)
- `04-prototyping/3d-print/settings-template.md` — per-print settings record (printer, filament, layer height, infill, temp, supports)
- `04-prototyping/3d-print/to-factory-checklist.md` — what must be validated by print before going to factory; what print cannot validate; known gaps to hand off

**New command:** `.claude/commands/print-iterate.md`
Interactive: reads current spec, asks for print settings + dimensional measurements + functional observations, compares to spec, recommends "adjust model / adjust print settings / ready for factory", logs to `print-log.md`.

**Updated:** `.claude/commands/qc-check.md`
Detect whether iteration is a 3D print or factory sample at the start, generate the appropriate checklist. Print checklist focuses on dimensional accuracy, layer adhesion, mechanism function, ergonomics — explicitly excludes thermal performance, cosmetic finish, leak resistance (unless printing in PETG/ASA for functional testing).

**Updated:** `CLAUDE.md`
Document both prototyping tracks and when to use each.

---

### 5. Phase-gate command + gate checklists
**Status:** `[x] done`

`/project:gate-check` — the connective tissue between phases. Reads the current phase from `context/product.md`, spawns the relevant agents, produces a pass/fail/conditional report. Makes "are we ready to move on?" a structured decision instead of a vibe.

**Gate structure:**

```
research → design
  Required agents: icp-challenger, dfm-reviewer (spec preview)
  Hard gate: ICP has a specific buying trigger, not just a demographic
  Soft gate: Preliminary spec feasible at target MOQ/price

design → sourcing
  Required agents: dfm-reviewer (full spec), compliance-checker, unit-econ-critic
  Hard gate: Spec is complete enough to send to factory without ambiguity
  Soft gate: Preliminary margin ≥ target at assumed factory price

sourcing → prototyping
  Required agents: sourcing-skeptic, unit-econ-critic
  Hard gate: ≥1 supplier passes audit threshold, no disqualifying red flags
  Soft gate: Sample price implies production cost within margin tolerance

3d-print → factory sample  ← new gate for print track
  Required agents: dfm-reviewer
  Hard gates: Dimensions within spec tolerance · Mechanism/function validated
  Soft gates: Ergonomics signed off · Material translation risks documented
  Gate pass: Print has proven what it can prove; gaps are explicit, not unknown

factory sample → production PO
  Required agents: sourcing-skeptic, unit-econ-critic
  Hard gate: QC checklist pass (no open Critical items)
  Soft gate: Production pricing confirmed; margin ≥ target

ops → launch
  Required agents: unit-econ-critic (60%-scenario stress test), launch-critic
  Hard gate: Margin holds at 60% of projected sales volume
  Soft gate: Launch plan has week-by-week actions, not just a launch day
```

Each gate produces a structured report: criteria, pass/fail/conditional per item, agent findings summary, confidence score (1–5), and a clear "proceed / fix first / escalate" recommendation.

**Files:**
- `.claude/commands/gate-check.md` (new)
- `context/phase-gates.md` (new — defines the criteria Claude references)

---

### 6. `PostToolUse` decisions reminder hook
**Status:** `[x] done`

After writing to any of the "decision-triggering" files (`landed-cost-model.csv`, a supplier file, `test-log.md`, `print-log.md`), print a one-liner reminder to log the decision to `context/decisions.md` if a decision was made. Opt-in nudge, not blocking.

**Files:**
- `.claude/hooks/decisions-reminder.sh` (new)
- `.claude/settings.json` (add hook entry)

---

### 7. `07-launch/` folder
**Status:** `[x] done`

The current scaffold ends at GTM planning. Post-launch is a real phase with its own documents and feedback loops.

**Files:**
- `07-launch/review-30-60-90.md` — template for 30/60/90-day performance reviews (units, revenue, CAC, ROAS, return rate, reorder trigger)
- `07-launch/returns-log.md` — track return reasons (builds a dataset for spec/QC improvements)
- `07-launch/reorder-trigger.md` — pre-decided criteria for placing second PO (inventory level, sell-through rate, cash on hand)

---

### 8. `supplier-overview.md`
**Status:** `[x] done`

Single at-a-glance table of all suppliers and their current status. Replaces having to open individual supplier files to understand the landscape.

**Files:**
- `03-sourcing/supplier-overview.md` (new)
- Updated `context/sourcing.md` to link to it

---

### 9. `spec-builder` and `bom-estimate` commands
**Status:** `[x] done`

Two commands for the early design phase, before you have supplier quotes.

**`spec-builder`** — interactive Q&A that builds `02-design/specs/product-spec.md` from scratch. Asks about dimensions, materials, performance requirements, certifications needed, packaging. Calls `dfm-reviewer` at the end to flag spec issues before the first RFQ goes out.

**`bom-estimate`** — given the spec, estimates BOM unit cost using category benchmarks before real quotes exist. Flags if the estimated COGS makes the margin target structurally impossible at the target retail price.

**Files:**
- `.claude/commands/spec-builder.md` (new)
- `.claude/commands/bom-estimate.md` (new)

---

### 10. `reorder-calc` and `launch-prep` commands
**Status:** `[x] done`

Later-phase tools; build these after the earlier items are solid.

**`reorder-calc`** — given current inventory, lead time (production + freight), daily sales rate, and safety stock target, calculates reorder point, reorder quantity, and date of next PO.

**`launch-prep`** — synthesizes `06-gtm/` and `context/` into a 90-day launch brief with week-by-week action items. Invokes `launch-critic` automatically before outputting the plan.

**Files:**
- `.claude/commands/reorder-calc.md` (new)
- `.claude/commands/launch-prep.md` (new)

---

### 11. Init script sync (`bin/make-something.js`)
**Status:** `[x] done`

Keep the init script current with everything built above. Last item — always reflects the final state of the scaffold.

**Changes:**
- Add prototyping approach question: "Home 3D printer / Factory samples / Both" → scaffold the right subdirectory and commands
- Add `UserPromptSubmit` hook generation
- Add `07-launch/` generation
- Add `supplier-overview.md` generation
- Add agent files generation
- Add `gate-check` command generation
- Add `phase-gates.md` generation
- Fix: generate `settings.json` with the hook entries included

---

## Progress tracker

| # | Item | Status |
|---|------|--------|
| 1 | Fix COGS mismatch in product.md | `[x] done` |
| 2 | Session-start hook | `[x] done` |
| 3 | Agent files (6 personas) | `[x] done` |
| 4 | 3D print track + `print-iterate` command | `[x] done` |
| 5 | Gate-check command + phase-gates.md | `[x] done` |
| 6 | PostToolUse decisions reminder hook | `[x] done` |
| 7 | 07-launch/ folder | `[x] done` |
| 8 | supplier-overview.md | `[x] done` |
| 9 | spec-builder + bom-estimate commands | `[x] done` |
| 10 | reorder-calc + launch-prep commands | `[x] done` |
| 11 | Init script sync | `[x] done` |

---

## Session summary — 2026-05-21

**All 11 items completed in one session.** The scaffold is now substantially more capable than what came out of the zip.

### What the workspace looks like now

```
.claude/
  agents/       ← 6 expert personas (dfm-reviewer, unit-econ-critic, sourcing-skeptic,
                   icp-challenger, launch-critic, compliance-checker)
  commands/     ← 10 slash commands (4 original + gate-check, print-iterate,
                   spec-builder, bom-estimate, reorder-calc, launch-prep)
  hooks/        ← session-state.sh (auto-injects state each prompt)
                   decisions-reminder.sh (nudges after key file writes)
  settings.json ← permissions + hooks wired

context/
  phase-gates.md ← 6 gate definitions with hard/soft criteria, agents, confidence targets

04-prototyping/
  3d-print/     ← print-log.md, settings-template.md, to-factory-checklist.md
                   (hard gates + probability gates for print→factory transition)

07-launch/      ← review-30-60-90.md, returns-log.md, reorder-trigger.md

03-sourcing/
  supplier-overview.md  ← at-a-glance supplier status table
  audit-criteria.md     ← (was missing, now created)

bin/make-something.js   ← fully synced; now asks prototyping approach at init
                           and scaffolds print track, agents, hooks, 07-launch
```

### Hooks are live
The `UserPromptSubmit` hook is confirmed working — you can see it in the session-reminder at the top of this message (Phase: sampling, margin: 52%, open actions).

### Known remaining gaps / next sessions

| Item | Priority | Notes |
|------|----------|-------|
| `CLAUDE.md` update | Medium | Still describes the old 4-command scaffold; should document the agents, gate system, and both prototyping tracks |
| `03-sourcing/suppliers/supplier-template.md` | Low | Init script generates it; the example product repo doesn't have a blank template alongside `everflow-houseware.md` |
| `README.md` update | Medium | Reflects old file structure; needs 07-launch, agents, hooks, and gate system documented |
| npm publish prep | When ready | `package.json` has placeholder GitHub URL; needs real repo, author, and test before `npx make-something` is shareable |
| Test init script end-to-end | Before publishing | Run `node bin/make-something.js test-product` and verify all files generate correctly for each prototyping option |
| `context/product.md` open questions | Active | BPA-free cert path for carabiner lid, 3 vs 5 colourways decision still open — run `compliance-checker` on the lid material question |
| Margin gap (52% vs 67% target) | Active | Main lever is outbound shipping ($6.49). Needs `/project:landed-cost` + `unit-econ-critic` review with specific freight alternatives |

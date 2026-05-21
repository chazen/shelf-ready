# make-something — product workspace

> This file is read by Claude Code at the start of every session.
> Keep it current. It is Claude's memory of who you are and what you're building.

---

## What I'm building
**Product:** Nomad Carry Bottle (example — replace with your product)
**Description:** 20oz double-wall vacuum-insulated stainless bottle with integrated carabiner lid

- Target retail price: $34.99
- Target gross margin: 67% (current actual: 52% — see `05-ops/landed-cost-model.csv`)
- Primary channel: Shopify DTC
- Manufacturing preference: China (Yiwu / Ningbo)
- Workspace created: 2025-06-01

---

## Workspace structure

| Folder | Purpose |
|--------|---------|
| `context/` | Live product brief, sourcing state, decision log, phase gates — read these first |
| `01-research/` | Market sizing, competitive landscape, ICP |
| `02-design/` | Product spec, BOM, CAD references |
| `03-sourcing/` | Suppliers, RFQs, audit criteria, supplier overview |
| `04-prototyping/` | Factory sample logs, 3D print iterations, QC checklists |
| `05-ops/` | Landed cost model, MOQ logic, 3PL and supply chain |
| `06-gtm/` | Store setup, marketing plan, distribution strategy |
| `07-launch/` | Post-launch reviews, returns log, reorder triggers |
| `.claude/commands/` | Slash commands — interactive workflows that update files |
| `.claude/agents/` | Expert personas — invoke for critical reviews and gate checks |
| `.claude/hooks/` | Automation — session state injection, decisions reminders |
| `prompts/` | Prompt templates — paste and use |

---

## Standing instructions

1. **Read `context/decisions.md` before recommending anything that could reverse a prior decision.** If a conflict exists, flag it explicitly before proceeding.

2. **Context is automatically injected at the start of each session** via the `UserPromptSubmit` hook (current phase, margin, open actions). If it looks stale, read `context/product.md` and `context/sourcing.md` directly.

3. **When I paste a supplier quote or Alibaba listing:** extract MOQ, unit price, lead time, certifications, and payment terms. Run `/project:score-supplier` or append a scored summary to `03-sourcing/suppliers/` using `prompts/supplier-brief.md`. Update `03-sourcing/supplier-overview.md`.

4. **When I ask for cost modelling:** read `05-ops/landed-cost-model.csv` and `05-ops/supply-chain.md`. Run `/project:landed-cost`. Always show margin vs. the 67% target and the current 52% actual.

5. **When I make a decision:** append to `context/decisions.md`:
   `YYYY-MM-DD | [decision] | [rationale]`

6. **When I ask about phase readiness:** run `/project:gate-check`. Read `context/phase-gates.md` for gate definitions. Spawn the relevant agents automatically.

7. **Keep responses actionable and concise.** I'm a solo founder. Skip frameworks and get to the next move.

8. **Flag risks proactively** — supplier red flags, margin problems, compliance gaps — even if I didn't ask.

---

## Slash commands

### Sourcing & costing
| Command | What it does |
|---------|-------------|
| `/project:rfq` | Draft a supplier RFQ email from the current spec |
| `/project:score-supplier` | Score and compare supplier quotes (invokes `sourcing-skeptic`) |
| `/project:landed-cost` | Run a full landed cost + margin calculation |
| `/project:bom-estimate` | Estimate BOM unit cost before real quotes exist |

### Prototyping & QC
| Command | What it does |
|---------|-------------|
| `/project:spec-builder` | Build `product-spec.md` interactively (invokes `dfm-reviewer`) |
| `/project:print-iterate` | Log a 3D print iteration, compare to spec, recommend next action |
| `/project:qc-check` | Generate QC checklist — handles both print and factory sample types |

### Phase gates
| Command | What it does |
|---------|-------------|
| `/project:gate-check` | Run a phase gate review — spawns required agents, scores confidence, gives PASS/HOLD verdict |

### Launch & operations
| Command | What it does |
|---------|-------------|
| `/project:launch-prep` | Build a 90-day launch brief (invokes `launch-critic`) |
| `/project:reorder-calc` | Calculate reorder point and next PO timing from actual sell rate |

---

## Agents

Invoke any agent directly by name for a critical review. They are also spawned automatically by `gate-check` and some commands.

| Agent | When to use |
|-------|------------|
| `dfm-reviewer` | Validate spec and BOM for manufacturability before RFQ; review print design before factory |
| `unit-econ-critic` | Stress-test the landed cost model; review margin before production PO or launch |
| `sourcing-skeptic` | Evaluate supplier quotes, certifications, and red flags |
| `icp-challenger` | Challenge ICP definition and positioning before locking the design |
| `launch-critic` | Review GTM plan and CAC assumptions before first ad spend |
| `compliance-checker` | Identify certification and labelling requirements; review before RFQ and before production PO |

---

## Prototyping tracks

Two tracks are supported. Both write to `04-prototyping/` and both feed into `gate-check`.

**Home 3D print track** — fast iteration (hours, not weeks), validates dimensions, mechanisms, ergonomics. Use `/project:print-iterate` to log each iteration. When all hard gates in `04-prototyping/3d-print/to-factory-checklist.md` pass, run `gate-check` for the 3d-print→factory gate.

**Factory sample track** — validates what print cannot prove: thermal performance, leak resistance, finish quality, production tolerances, certification compliance. Use `/project:qc-check` (select type B/C/D). Log results in `04-prototyping/test-log.md`.

---

## Phase gate system

`context/phase-gates.md` defines criteria for every phase transition. Each gate has:
- **Hard gates** — must pass to proceed (any failure = hold)
- **Soft gates** — flag if not met, note the risk
- **Required agents** — spawned automatically by `gate-check`
- **Confidence score target** — out of 25 (higher for cash commitments)

Gates: research→design · design→sourcing · sourcing→prototyping · 3d-print→factory · factory-sample→production-PO · ops→launch

---

## Constraints

- Flag any supplier with fewer than 50 reviews or under 2 years on platform
- Landed cost model must always include: factory price, freight, duties, 3PL (receive + store + pick/pack + ship), payment processing, returns allowance, and net margin
- All spec measurements in metric unless specified otherwise
- Do not recommend proceeding with a manufacturer without checking for relevant certifications (ISO 9001, BSCI, FDA food-contact, LFGB/Prop 65 as applicable)
- Pricing recommendations must always show the effect on gross margin vs. the 67% target
- Before any gate-check, run the required agents listed in `context/phase-gates.md` for that gate

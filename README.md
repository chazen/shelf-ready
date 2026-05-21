# make-something

> A Claude Code workspace for solo founders building physical products — from idea to shelf.

---

## What this is

A structured project template that turns Claude Code into your embedded product advisor across every stage of bringing a physical product to market: research, design, sourcing, prototyping, supply chain, and go-to-market.

This isn't a framework to read. It's a workspace to work inside.

---

## Quick start

```bash
npx make-something my-product-name
```

You'll be asked 6 short questions:

1. What are you building?
2. Target retail price
3. Target gross margin %
4. Primary sales channel
5. Manufacturing preference
6. Prototyping approach: **home 3D printer / factory samples / both**

Claude will know your full context on every session from that point forward — including the current phase, open actions, and margin status, injected automatically at the start of each conversation.

---

## What gets created

```
my-product/
├── CLAUDE.md                          ← Claude reads this every session
├── context/
│   ├── product.md                     ← living product brief
│   ├── decisions.md                   ← append-only decision log
│   ├── sourcing.md                    ← current supplier state
│   └── phase-gates.md                 ← gate criteria for each phase transition
├── 01-research/
│   ├── market/market-sizing.md
│   ├── competitive/competitive-matrix.md
│   └── icp.md
├── 02-design/
│   ├── specs/product-spec.md
│   ├── bom.csv
│   └── cad-refs/
├── 03-sourcing/
│   ├── suppliers/                     ← one .md per supplier
│   ├── rfq-responses/
│   ├── audit-criteria.md
│   └── supplier-overview.md           ← at-a-glance status table
├── 04-prototyping/
│   ├── 3d-print/                      ← if home print track selected
│   │   ├── print-log.md
│   │   ├── settings-template.md
│   │   └── to-factory-checklist.md    ← hard + probability gates
│   ├── v1/, v2/, ...                  ← factory sample iterations
│   ├── test-log.md
│   └── qc-checklist.md
├── 05-ops/
│   ├── landed-cost-model.csv
│   └── supply-chain.md
├── 06-gtm/
│   ├── store.md
│   ├── marketing/channel-plan.md
│   └── distribution.md
├── 07-launch/
│   ├── review-30-60-90.md             ← post-launch performance reviews
│   ├── returns-log.md                 ← return reason tracking
│   └── reorder-trigger.md             ← pre-decided reorder criteria
├── .claude/
│   ├── commands/                      ← 10 slash commands
│   ├── agents/                        ← 6 expert personas
│   ├── hooks/                         ← session-state + decisions reminder
│   └── settings.json                  ← permissions + hooks wired
└── prompts/                           ← paste-and-use templates
```

All files ship pre-filled with a fictional example product — the **Nomad Carry Bottle** (20oz stainless insulated bottle with carabiner lid). Delete the example content and replace with your own, or use it as a reference for what each file should look like at each stage.

---

## Slash commands

Open Claude Code inside your project and use these at any time:

### Sourcing & costing
| Command | What it does |
|---------|-------------|
| `/project:rfq` | Draft a supplier RFQ email from your current spec |
| `/project:score-supplier` | Score and compare supplier quotes; invokes sourcing-skeptic agent |
| `/project:landed-cost` | Run a full landed cost + margin calculation |
| `/project:bom-estimate` | Estimate BOM unit cost from spec benchmarks before real quotes |

### Prototyping & QC
| Command | What it does |
|---------|-------------|
| `/project:spec-builder` | Build `product-spec.md` interactively; auto-invokes dfm-reviewer |
| `/project:print-iterate` | Log a 3D print iteration, compare to spec, get next-action recommendation |
| `/project:qc-check` | Generate a QC checklist — detects print vs. factory sample automatically |

### Phase gates
| Command | What it does |
|---------|-------------|
| `/project:gate-check` | Run a phase gate review; spawns required agents; gives PASS / CONDITIONAL / HOLD verdict |

### Launch & operations
| Command | What it does |
|---------|-------------|
| `/project:launch-prep` | Build a 90-day launch brief; auto-invokes launch-critic agent |
| `/project:reorder-calc` | Calculate reorder point and next PO date from actual sell rate |

---

## Expert agents

Six domain-expert personas live in `.claude/agents/`. They are spawned automatically during gate checks and some commands. You can also invoke any of them directly:

> "Run the dfm-reviewer on my current spec."

| Agent | What it reviews |
|-------|----------------|
| `dfm-reviewer` | Spec and BOM manufacturability; print→factory translation risks |
| `unit-econ-critic` | Landed cost model; margin assumptions; cash flow timing |
| `sourcing-skeptic` | Supplier quotes, certification claims, red flags |
| `icp-challenger` | Target customer definition, buying trigger, differentiation |
| `launch-critic` | GTM plan, CAC assumptions, launch sequencing |
| `compliance-checker` | Certification requirements, import labelling, FTC claims |

---

## The phase gate system

Every phase transition has a defined gate with hard criteria (must pass), soft criteria (flag if not met), required agent reviews, and a confidence score target out of 25.

Gates: `research → design` · `design → sourcing` · `sourcing → prototyping` · `3d-print → factory` · `factory sample → production PO` · `ops → launch`

Run `/project:gate-check` at any transition. The command walks through every criterion, spawns the relevant agents, and produces a structured PASS / CONDITIONAL / HOLD report.

---

## The two prototyping tracks

**Home 3D print** — hours per iteration, not weeks. Validates dimensions, mechanisms, and ergonomics cheaply. Use `/project:print-iterate` to log each iteration. The `to-factory-checklist.md` file has explicit hard gates (dimensional tolerance, mechanism function, user testing) and probability gates (confidence score 1–5 per criterion) that tell you when print has proven what it can prove and it's time to go to factory.

**Factory samples** — validates what print cannot: thermal performance, surface finish, leak resistance, production tolerances, certification compliance. Use `/project:qc-check` for sample reviews and pre-shipment inspections.

Both tracks feed into the gate system. You can use both on the same product.

---

## How `context/decisions.md` works

Every time you make a product decision, append a one-line entry:

```
2025-06-01 | Chose ocean LCL over air freight for first shipment | $3.80/unit saving outweighs 3-week delay
```

Claude reads this before every response. It will not recommend reversing a logged decision without explicitly flagging the conflict. The log is append-only by design.

---

## The first thing to do

```bash
cd my-product
claude
```

The session-state hook will immediately show you the current phase, margin, and open actions. Then:

> "Run gate-check on the current phase and tell me what we need to do to move forward."

---

## Design principles

**One folder per phase.** A solo founder works the current phase — everything for that phase is in one place.

**`context/` is the source of truth.** Three files Claude reads every session. The hook injects them automatically. Keep them current.

**Decisions are permanent.** Append-only log. Prevents relitigating settled questions and creates a paper trail.

**Agents are critics, not cheerleaders.** Each agent is designed to find the problem you missed. The dfm-reviewer will tell you your tolerance is unmanufacturable at your price point. The unit-econ-critic will find the assumption where every line item is optimistic simultaneously. Listen to them before committing cash.

**Gates protect cash.** The confidence score system exists because it's easy to talk yourself into the next phase. A score below the target means you have known unknowns — document them before moving on, not after.

---

## Contributing

Issues and PRs welcome. Category-specific extensions would make this significantly more useful:

- **Electronics** — PCB sourcing, FCC/CE certification, factory testing protocols
- **Apparel** — size grading, fabric sourcing, cut & sew vs. CMT, returns rates
- **Food/consumables** — FDA registration, co-packer sourcing, shelf life testing, nutrition labelling
- **Outdoor/sporting goods** — load ratings, EN/UIAA certification, field testing protocols

Open a PR if you build one.

---

## License

MIT

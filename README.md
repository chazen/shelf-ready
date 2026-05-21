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

You'll be asked 5 short questions (product description, price, margin, channel, manufacturing preference). Claude will know your context on every session from that point forward.

---

## What gets created

```
my-product/
├── CLAUDE.md                        ← Claude reads this every session
├── context/
│   ├── product.md                   ← living product brief
│   ├── decisions.md                 ← chronological decision log (Claude's memory)
│   └── sourcing.md                  ← current supplier state
├── 01-research/
│   ├── market/market-sizing.md
│   ├── competitive/competitive-matrix.md
│   └── icp.md
├── 02-design/
│   ├── specs/product-spec.md
│   └── bom.csv
├── 03-sourcing/
│   ├── suppliers/                   ← one .md per supplier
│   ├── rfq-responses/               ← raw quotes
│   └── audit-criteria.md
├── 04-prototyping/
│   ├── v1/, v2/, ...
│   ├── test-log.md
│   └── qc-checklist.md
├── 05-ops/
│   ├── landed-cost-model.csv
│   └── supply-chain.md
├── 06-gtm/
│   ├── store.md
│   ├── marketing/channel-plan.md
│   └── distribution.md
├── .claude/commands/                ← slash commands
│   ├── rfq.md
│   ├── score-supplier.md
│   ├── landed-cost.md
│   └── qc-check.md
└── prompts/                         ← paste-and-use templates
    ├── rfq-template.md
    ├── supplier-brief.md
    ├── bom-template.md
    ├── gtm-brief.md
    ├── market-sizing.md
    ├── competitor-research.md
    └── qa-inspection.md
```

All files ship pre-filled with a fictional example product — the **Nomad Carry Bottle** (20oz stainless insulated bottle with carabiner lid). Delete the example content and replace with your own, or use it as a reference for what good looks like at each stage.

---

## Slash commands

Open Claude Code inside your project folder and use these at any time:

| Command | What it does |
|---------|-------------|
| `/project:rfq` | Draft a supplier RFQ email from your spec |
| `/project:score-supplier` | Score and compare supplier quotes |
| `/project:landed-cost` | Run a full landed cost + margin calculation |
| `/project:qc-check` | Generate a QC checklist for a prototype or production run |

---

## How `context/decisions.md` works

Every time you make a product decision — choose a supplier, change a spec, lock a price, select a 3PL — append a one-line entry:

```
2025-06-01 | Chose ocean LCL over air freight for first shipment | $3.80/unit saving outweighs 3-week delay at current timeline
```

Claude reads this at the start of every session. It will not recommend reversing a logged decision without explicitly flagging the conflict.

---

## The first thing to do

After running `npx make-something my-product`:

```bash
cd my-product
claude
```

Then say:

> "Read my context files and tell me what you know about this product. What phase am I in and what should I do next?"

Claude will read `CLAUDE.md`, `context/product.md`, `context/decisions.md`, and `context/sourcing.md` and give you a grounded first response.

---

## Design principles

**One folder per phase, not per function.** A solo founder doesn't context-switch like a team. You work the current phase and need everything for that phase in one place.

**`context/` is the source of truth.** Claude reads these three files every session. Keep them current — they're the difference between Claude giving you useful answers and generic ones.

**Decisions are permanent.** The log is append-only. This prevents Claude from relitigating settled questions and gives you a paper trail when things go wrong.

**Prompts are for pasting, commands are for interacting.** Files in `prompts/` are templates to copy and fill. Files in `.claude/commands/` are interactive workflows that ask questions and update your project files.

---

## Contributing

Issues and PRs welcome. Category-specific extensions (electronics, apparel, food/consumables, outdoor gear) would make this significantly more useful — open a PR if you build one.

## License

MIT

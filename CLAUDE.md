# make-something — product workspace

> This file is read by Claude Code at the start of every session.
> Keep it current. It is Claude's memory of who you are and what you're building.

---

## What I'm building
<!-- Replace this section when you run `npx make-something` — it will be auto-filled -->
**Product:** Nomad Carry Bottle (example — replace with your product)
**Description:** 20oz double-wall vacuum-insulated stainless bottle with integrated carabiner lid

- Target retail price: $34.99
- Target gross margin: 67%
- Primary channel: Shopify DTC
- Manufacturing preference: China (Yiwu / Ningbo)
- Workspace created: 2025-06-01

---

## Workspace structure

| Folder | Purpose |
|--------|---------|
| `context/` | Live product brief, sourcing state, decision log — read these first |
| `01-research/` | Market sizing, competitive landscape, ICP |
| `02-design/` | Product spec, BOM, reference drawings |
| `03-sourcing/` | Suppliers, RFQs, audit criteria |
| `04-prototyping/` | Iteration logs, test results, QC checklists |
| `05-ops/` | Landed cost model, MOQ logic, 3PL options |
| `06-gtm/` | Store setup, marketing plan, distribution strategy |
| `.claude/commands/` | Slash commands — interactive tasks |
| `prompts/` | Prompt templates — paste and use |

---

## Standing instructions

1. **Read `context/decisions.md` before recommending anything that could reverse a prior decision.** If a conflict exists, flag it explicitly before proceeding.

2. **Read `context/product.md` and `context/sourcing.md` at the start of each new session** to rehydrate context on the product and current sourcing state.

3. **When I paste a supplier quote or Alibaba listing:** extract MOQ, unit price, lead time, certifications, and payment terms. Append a scored summary to `03-sourcing/suppliers/` using the template in `prompts/supplier-brief.md`.

4. **When I ask for cost modelling:** read `05-ops/landed-cost-model.csv` and `05-ops/supply-chain.md`. Update the model with any new figures I provide. Always show margin vs. target.

5. **When I make a decision:** append to `context/decisions.md` in the format:
   `YYYY-MM-DD | [decision] | [rationale]`

6. **Keep responses actionable and concise.** I'm a solo founder. Skip frameworks and get to the next move.

7. **Flag risks proactively** — supplier red flags, margin problems, compliance gaps — even if I didn't ask.

---

## Slash commands

| Command | What it does |
|---------|-------------|
| `/project:rfq` | Draft an RFQ email to a supplier |
| `/project:score-supplier` | Score and compare supplier quotes |
| `/project:landed-cost` | Run a landed cost calculation |
| `/project:qc-check` | Generate a QC checklist for a prototype or production run |

---

## Constraints

- Flag any supplier with fewer than 50 reviews or under 2 years on platform
- Landed cost model must always include: factory price, freight, duties, 3PL (receive + store + pick/pack + ship), payment processing, returns allowance, and net margin
- All spec measurements in metric unless I specify otherwise
- Do not recommend proceeding with a manufacturer without checking for relevant certifications (ISO 9001, BSCI, FDA/LFGB/Prop 65 as applicable to product type)
- Pricing recommendations must always show the effect on gross margin vs. target

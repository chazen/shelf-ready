#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const readline = require("readline");

const args = process.argv.slice(2);
const projectName = args[0];

if (!projectName) {
  console.error("\nUsage: npx make-something <project-name>\n");
  console.error("Example: npx make-something my-water-bottle\n");
  process.exit(1);
}

const targetDir = path.resolve(process.cwd(), projectName);

if (fs.existsSync(targetDir)) {
  console.error(`\nDirectory "${projectName}" already exists. Choose a different name.\n`);
  process.exit(1);
}

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((res) => rl.question(q, res));

function write(filePath, content) {
  const full = path.join(targetDir, filePath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content.trimStart());
}

async function main() {
  console.log("\n make-something — physical product workspace for Claude Code\n");
  console.log("─────────────────────────────────────────────────────────────\n");

  const productName = await ask("What are you building? (one line, e.g. 'insulated travel bottle'): ");
  const targetPrice = await ask("Target retail price (e.g. $35): ");
  const targetMargin = await ask("Target gross margin % (e.g. 60): ");
  const channel = await ask("Primary sales channel (e.g. Shopify DTC / Amazon / retail): ");
  const mfgPref = await ask("Manufacturing preference (e.g. China, domestic, or both): ");
  const protoApproach = await ask("Prototyping approach: (1) Home 3D printer  (2) Factory samples  (3) Both [1/2/3]: ");

  rl.close();

  const useHomePrint = protoApproach === "1" || protoApproach === "3";
  const useFactorySample = protoApproach === "2" || protoApproach === "3";

  const slug = projectName;
  const now = new Date().toISOString().split("T")[0];

  console.log("\n Scaffolding your workspace...\n");

  // ── CLAUDE.md ──────────────────────────────────────────────────────────────
  write("CLAUDE.md", `
# ${slug} — product workspace

## What I'm building
${productName}

- Target retail price: ${targetPrice}
- Target gross margin: ${targetMargin}%
- Primary channel: ${channel}
- Manufacturing preference: ${mfgPref}
- Workspace created: ${now}

## How this workspace is organised
Each folder maps to a phase of the product journey:

| Folder | Phase |
|--------|-------|
| \`context/\` | Live product brief, sourcing state, decision log |
| \`01-research/\` | Market sizing, competitive landscape, ICP |
| \`02-design/\` | Product specs, BOM, reference drawings |
| \`03-sourcing/\` | Suppliers, RFQs, audit criteria |
| \`04-prototyping/\` | Iteration logs, test results, QC checklists |
| \`05-ops/\` | Landed cost model, MOQ, 3PL options |
| \`06-gtm/\` | Store setup, marketing, distribution strategy |
| \`.claude/commands/\` | Slash commands for interactive tasks |
| \`prompts/\` | Reusable prompt templates (paste or reference) |

## Standing instructions

1. **Always read \`context/decisions.md\` before recommending something that might reverse a prior decision.** If you're about to suggest something that conflicts with a logged decision, flag it explicitly.

2. **Always read \`context/product.md\` and \`context/sourcing.md\` at the start of each session** to rehydrate context.

3. **When I paste supplier quotes or Alibaba listings**, extract MOQ, unit price, lead time, certifications, and payment terms, then append a scored summary to \`03-sourcing/suppliers/\`.

4. **When I ask for cost modelling**, update \`05-ops/landed-cost-model.csv\` with current figures.

5. **When I make a decision**, append a one-line entry to \`context/decisions.md\` in the format:
   \`YYYY-MM-DD | [decision] | [rationale]\`

6. **Keep responses actionable and concise.** I'm a solo founder. I don't need frameworks explained — I need the next move.

7. **Flag risks proactively.** If you see a supplier red flag, a margin problem, or a compliance gap, say so even if I didn't ask.

## Slash commands available
- \`/project:rfq\` — draft an RFQ email for a supplier
- \`/project:score-supplier\` — score and compare supplier options
- \`/project:landed-cost\` — run a landed cost calculation
- \`/project:qc-check\` — generate a QC inspection checklist

## Constraints
- Flag any supplier with fewer than 50 reviews or under 2 years on platform
- Landed cost model must always show: factory price, freight, duties, 3PL, payment processing, ads, and net margin
- All spec measurements in metric unless otherwise noted
- Do not recommend a manufacturer without checking for relevant certifications (e.g. ISO 9001, BSCI, REACH, FDA if applicable)
`);

  // ── context/product.md ─────────────────────────────────────────────────────
  write("context/product.md", `
# Product brief — ${productName}

_Last updated: ${now}_

## One-line pitch
<!-- Write a single sentence describing what this product does and for whom. -->

## Problem it solves
<!-- 2–3 sentences. What pain does this address? Why does the current solution fall short? -->

## Target customer (ICP)
<!-- Who buys this? Age, lifestyle, where they shop, what they already buy. -->

## Product description
<!-- Physical description: size, weight, materials, colours, key features. -->

## Key differentiators
<!-- What makes this different from the 10 things already on Amazon? -->

## Success metrics
- Launch target: <!-- date -->
- Units in first 90 days: <!-- number -->
- Target retail price: ${targetPrice}
- Target COGS: <!-- $ -->
- Target gross margin: ${targetMargin}%

## Open questions
<!-- List anything unresolved that will affect decisions below. -->
`);

  // ── context/decisions.md ───────────────────────────────────────────────────
  write("context/decisions.md", `
# Decision log

Format: \`YYYY-MM-DD | decision | rationale\`

Append new entries at the bottom. Never edit past entries — supersede them with a new line.

---

${now} | Created workspace | Starting ${productName} project
`);

  // ── context/sourcing.md ────────────────────────────────────────────────────
  write("context/sourcing.md", `
# Sourcing state — ${productName}

_Last updated: ${now}_

## Manufacturing approach
- Preference: ${mfgPref}
- Current phase: <!-- prospecting / sampling / negotiating / locked -->

## Active suppliers
| Supplier | Platform | Status | MOQ | Unit price | Lead time |
|----------|----------|--------|-----|------------|-----------|
| <!-- name --> | <!-- Alibaba / Thomasnet / referral --> | <!-- contacted / sampling / passed --> | | | |

## Locked decisions
<!-- Suppliers ruled out or locked in go here with a short reason. -->

## Next actions
- [ ] <!-- e.g. Send RFQ to 5 suppliers by [date] -->
- [ ] <!-- e.g. Request samples from shortlist by [date] -->
`);

  // ── 01-research/ ──────────────────────────────────────────────────────────
  write("01-research/market/market-sizing.md", `
# Market sizing — ${productName}

_Last updated: ${now}_

## TAM / SAM / SOM
| Level | Definition | Size estimate | Source |
|-------|-----------|--------------|--------|
| TAM | Total addressable market | $<!-- --> | <!-- --> |
| SAM | Serviceable addressable market | $<!-- --> | <!-- --> |
| SOM | Realistically capturable (yr 1) | $<!-- --> | <!-- --> |

## Key trends supporting this product
<!-- 3–5 bullet points with sources. -->

## Risks to market timing
<!-- What could make this a bad time to launch? -->
`);

  write("01-research/competitive/competitive-matrix.md", `
# Competitive matrix — ${productName}

_Last updated: ${now}_

## Direct competitors
| Brand / Product | Price | Key feature | Weakness | Where sold | Est. reviews |
|-----------------|-------|-------------|----------|-----------|--------------|
| | | | | | |

## Indirect / substitute competitors
<!-- Products solving the same problem differently. -->

## Our positioning
<!-- Where do we sit in the matrix? What quadrant are we playing in? -->

## Price architecture in the category
<!-- What price points exist? Where are the gaps? -->
`);

  write("01-research/icp.md", `
# Ideal customer profile — ${productName}

_Last updated: ${now}_

## Primary ICP

**Name (fictional):** <!-- e.g. "Commuter Casey" -->

**Demographics:**
- Age: 
- Location: 
- Income bracket: 
- Occupation: 

**Psychographics:**
- Values: 
- Lifestyle: 
- Buying behaviour: 
- Where they discover products: 

**Jobs to be done:**
<!-- What are they actually trying to accomplish when they buy something like this? -->

**Current workaround:**
<!-- What do they use today and why does it fall short? -->

**Trigger to buy:**
<!-- What event or moment prompts them to search for a solution? -->

## Secondary ICP (if applicable)
<!-- Repeat structure above for a secondary customer segment. -->
`);

  // ── 02-design/ ────────────────────────────────────────────────────────────
  write("02-design/specs/product-spec.md", `
# Product specification — ${productName}

_Last updated: ${now}_
_Status: DRAFT — not approved for sampling_

## Physical dimensions
| Attribute | Spec | Tolerance |
|-----------|------|-----------|
| Height | | ±<!-- -->mm |
| Diameter (base) | | ±<!-- -->mm |
| Wall thickness | | ±<!-- -->mm |
| Weight (empty) | | ±<!-- -->g |
| Capacity | | |

## Materials
| Component | Material | Grade / standard | Notes |
|-----------|----------|-----------------|-------|
| Outer shell | | | |
| Inner wall | | | |
| Lid / cap | | | |
| Seal / gasket | | | |

## Finish & colour options
<!-- List SKUs you plan to offer at launch. -->

## Performance requirements
- [ ] Keep cold for: <!-- X hours -->
- [ ] Keep hot for: <!-- X hours -->
- [ ] Drop test: <!-- X drops from X height -->
- [ ] Leak test: <!-- method and pass criteria -->

## Certifications required
- [ ] <!-- e.g. FDA food-safe, LFGB, BPA-free, California Prop 65 -->

## Packaging spec
| Attribute | Spec |
|-----------|------|
| Unit packaging | |
| Master carton qty | |
| Carton dims (cm) | |
| Carton weight (kg) | |

## Open spec questions
<!-- List anything not yet decided that will affect tooling or sampling. -->
`);

  write("02-design/bom.csv", `component,description,material,qty_per_unit,unit_cost_usd,supplier_candidate,notes
outer_shell,Double-wall outer body,18/8 stainless steel,1,,,
inner_wall,Vacuum inner wall,18/8 stainless steel,1,,,
lid_assembly,Twist-off carabiner lid,BPA-free PP + aluminium loop,1,,,
silicone_seal,Lid gasket seal,Food-grade silicone,1,,,
base_pad,Non-slip base,TPE rubber,1,,,
packaging_box,Retail gift box,Recycled kraft board,1,,,
packaging_insert,Foam insert,Recycled EPE foam,1,,,
,,,,,,
TOTAL UNIT COGS,,,,,, (sum above)
`);

  // ── 03-sourcing/ ──────────────────────────────────────────────────────────
  write("03-sourcing/audit-criteria.md", `
# Supplier audit criteria — ${productName}

Use this checklist when evaluating any manufacturer, whether via Alibaba, a sourcing agent, or direct referral.

## Minimum thresholds (disqualify if any fail)
- [ ] In operation for 2+ years
- [ ] 50+ verified reviews (if on B2B platform)
- [ ] Holds or can obtain relevant certifications (ISO 9001, BSCI, product-specific)
- [ ] Has produced this product category before (request reference photos)
- [ ] Responds to RFQ within 5 business days

## Scoring criteria (1–5 each)
| Criterion | Weight | Notes |
|-----------|--------|-------|
| Price competitiveness | 25% | vs. benchmarks in \`01-research/\` |
| Sample quality | 25% | score after receiving physical sample |
| Communication quality | 15% | responsiveness, English clarity, specificity |
| MOQ flexibility | 10% | lower MOQ = lower risk for first run |
| Lead time | 10% | standard + rush |
| Certifications held | 10% | list what they already have |
| Payment terms | 5% | 30/70 preferred; avoid 100% upfront |

## Red flags — escalate before proceeding
- Unwilling to provide factory address or video call
- No samples available or sample fee > $150
- Price drops dramatically if you mention volume you don't have
- Can't name the certification body for claimed certs
- Pushes for 100% payment upfront
- Responses feel copy-pasted / non-specific to your product
`);

  write("03-sourcing/suppliers/supplier-template.md", `
# Supplier: [NAME]

_Added: ${now}_
_Status: PROSPECTING / SAMPLING / SHORTLISTED / REJECTED / LOCKED_

## Contact
- Platform: <!-- Alibaba / Thomasnet / Referral / Trade show -->
- Company URL / store: 
- Contact name: 
- Contact email/WhatsApp: 
- Location: 

## Capabilities
- Products manufactured: 
- Years in operation: 
- Certifications held: 
- Annual output capacity: 

## Quote
| Item | Value |
|------|-------|
| MOQ | |
| Unit price at MOQ | $<!-- --> |
| Unit price at 2× MOQ | $<!-- --> |
| Sample cost | $<!-- --> |
| Sample lead time | <!-- days --> |
| Production lead time | <!-- days after deposit --> |
| Payment terms | <!-- e.g. 30% deposit, 70% before shipment --> |
| Accepts third-party inspection? | Y / N |

## Audit score
<!-- Run /project:score-supplier after receiving quote. Paste result here. -->

## Notes
<!-- Anything notable from conversations, red flags, positive signals. -->

## Decision
<!-- ACCEPTED / REJECTED and one-line reason -->
`);

  // ── 04-prototyping/ ───────────────────────────────────────────────────────
  write("04-prototyping/test-log.md", `
# Prototype test log — ${productName}

---

## How to use this log
For each prototype iteration, create a new section below. Run \`/project:qc-check\` to generate the checklist for that iteration, then paste results here.

---

## v1 — [DATE]
_Supplier: _
_Sample cost: _

### Dimensions (vs. spec)
| Attribute | Spec | Actual | Pass/Fail |
|-----------|------|--------|-----------|
| Height | | | |
| Weight | | | |
| Capacity | | | |

### Performance tests
| Test | Method | Result | Pass/Fail |
|------|--------|--------|-----------|
| Cold retention (24h) | | | |
| Hot retention (12h) | | | |
| Drop test (1.5m, 3×) | | | |
| Leak test | | | |

### Visual / finish
| Item | Observation |
|------|-------------|
| Weld quality | |
| Finish consistency | |
| Lid fit | |
| Logo placement | |

### Summary
- Overall verdict: PASS / FAIL / CONDITIONAL PASS
- Issues to resolve before v2: 
- Approved to proceed to: NEXT SAMPLE / PRODUCTION RUN / HOLD

---
`);

  write("04-prototyping/qc-checklist.md", `
# QC inspection checklist — ${productName}

_Use this during pre-shipment inspection or when reviewing samples._
_Run \`/project:qc-check\` for a dynamically generated version based on current spec._

## Critical (any failure = reject shipment)
- [ ] Dimensions within spec tolerance
- [ ] No sharp edges or burrs
- [ ] Lid seals completely — zero leaks at 24h
- [ ] No detectable taste or odour from interior
- [ ] Certifications documentation present and valid
- [ ] Barcode / labelling matches approved artwork

## Major (>2 failures = reject; 1–2 = accept with corrective action)
- [ ] Weight within ±5% of spec
- [ ] Thermal performance within spec (sample test)
- [ ] Finish consistent across sampled units (no swirl marks, pitting, colour variation)
- [ ] Logo placement within ±2mm of approved position
- [ ] Packaging not damaged or crushed

## Minor (note and monitor)
- [ ] Carton labelling complete
- [ ] Packing list matches order
- [ ] Accessories (if any) present and correct
`);

  // ── 04-prototyping/3d-print/ (conditional) ───────────────────────────────
  if (useHomePrint) {
    write("04-prototyping/3d-print/print-log.md", `
# 3D print iteration log — ${productName}

Each iteration gets a section. Run \`/project:print-iterate\` to add a new one interactively.
Format: **p[n]** = print iteration (distinct from **v[n]** = factory sample iteration).

---

## How to use this log

1. Before printing: fill out \`settings-template.md\` and save as \`p[n]-settings.md\`
2. After printing: run \`/project:print-iterate\` — it reads the settings and walks through measurements
3. The command logs the iteration here and tells you what to change next

---

<!-- Iterations appended below by /project:print-iterate -->
`);

    write("04-prototyping/3d-print/settings-template.md", `
# Print settings record — [ITERATION e.g. p1]

_Date: _
_Printer: _

## Hardware
| Setting | Value |
|---------|-------|
| Printer model | |
| Nozzle diameter | e.g. 0.4mm |
| Nozzle material | e.g. brass / hardened steel |
| Bed type | e.g. PEI / glass / smooth |

## Material
| Setting | Value |
|---------|-------|
| Filament brand + name | |
| Material type | PLA / PETG / ABS / ASA / TPU / other |
| Colour | |
| Drying? | Y / N — if Y, temp and duration |

## Slicer settings
| Setting | Value |
|---------|-------|
| Slicer + version | |
| Layer height | e.g. 0.2mm |
| Perimeters / walls | e.g. 3 |
| Infill % | e.g. 20% |
| Infill pattern | e.g. gyroid |
| Supports | None / Auto / Manual |
| Brim | None / Brim Xmm / Raft |
| Print speed (perimeters) | |
| Nozzle temp | |
| Bed temp | |

## Print outcome
| Metric | Value |
|--------|-------|
| Print time (actual) | |
| Filament used (g) | |
| Did it complete? | Y / N |
| Post-processing | e.g. sanding / none |

## Notes
`);

    write("04-prototyping/3d-print/to-factory-checklist.md", `
# Print-to-factory gate checklist — ${productName}

Complete this before requesting a factory sample. Run \`/project:gate-check\` to have the dfm-reviewer agent review it.

---

## Hard gates — must pass before requesting factory sample

### Dimensional validation
- [ ] Height within spec tolerance | Spec: ___ ± ___mm | Result: ___ | Pass/Fail: ___
- [ ] Diameter (base) within spec tolerance | Spec: ___ ± ___mm | Result: ___ | Pass/Fail: ___
- [ ] Diameter (mouth) within spec tolerance | Spec: ___ ± ___mm | Result: ___ | Pass/Fail: ___
- [ ] Wall thickness within spec tolerance (where measurable)
- [ ] Weight within 10% of spec | Spec: ___g | Result: ___g

### Mechanism and function
- [ ] Primary mechanism operates correctly
- [ ] User interaction validated by someone other than the designer
- [ ] No sharp edges or unintended protrusions

### Ergonomics
- [ ] Grip/hold comfortable for intended use
- [ ] Any attachment points function under expected load
- [ ] Size feels correct (not just correct on paper)

### Design completeness
- [ ] All spec features present in the printed model
- [ ] Logo/branding placement marked and confirmed

---

## Probability gates — score each 1–5

| Gate | Confidence (1–5) | Notes |
|------|-----------------|-------|
| Dimensions will hold in production material | | |
| Mechanism will work in production material | | |
| Ergonomics will translate | | |
| Factory can achieve required tolerances at your MOQ | | |
| No features will be value-engineered away | | |

**Overall readiness score:** ___ / 25
(20–25: proceed · 14–19: address low-confidence gates · <14: more iterations needed)

---

## What print cannot validate — factory must prove these
- [ ] Thermal performance (vacuum insulation)
- [ ] Leak resistance (production tolerances)
- [ ] Surface finish (powder coat, anodise, texture)
- [ ] Material durability (drop, UV, chemical resistance)
- [ ] Production tolerance consistency across units
- [ ] Certification compliance (food-safe materials)

## Known gaps from print validation
-

## DFM review
- [ ] dfm-reviewer agent has reviewed this checklist
- Verdict: ___
`);
  }

  // ── 05-ops/ ───────────────────────────────────────────────────────────────
  write("05-ops/landed-cost-model.csv", `item,notes,unit_cost_usd,pct_of_retail
factory_unit_price,FOB price from supplier,,
freight_ocean,Per unit cost of ocean freight (LCL/FCL),,
freight_last_mile,Drayage + delivery to 3PL,,
import_duties,HS code duty rate × factory price,,
customs_brokerage,Per unit allocation,,
3pl_receiving,Inbound receiving fee per unit,,
3pl_storage,Monthly storage per unit (amortised),,
3pl_pick_pack,Pick + pack + materials per order,,
3pl_outbound_ship,Average shipping cost per order,,
payment_processing,e.g. Shopify Payments 2.9% + $0.30,,
returns_allowance,Estimated return rate × unit cost,,
total_cogs,Sum of all above,,
,,, 
retail_price,Target price,${targetPrice.replace("$", "")},100%
gross_margin,retail_price minus total_cogs,,
gross_margin_pct,Target: ${targetMargin}%,,
`);

  write("05-ops/supply-chain.md", `
# Supply chain & ops — ${productName}

_Last updated: ${now}_

## Order flow
\`\`\`
Supplier (China/domestic)
  → freight forwarder
  → port of entry / customs
  → 3PL warehouse
  → customer (DTC) / retailer
\`\`\`

## Reorder logic
| Metric | Value |
|--------|-------|
| MOQ | <!-- units --> |
| Lead time (production) | <!-- days --> |
| Lead time (ocean freight) | <!-- days --> |
| Safety stock target | <!-- weeks of cover --> |
| Reorder point | <!-- units remaining when to place next PO --> |

## Freight options
| Mode | Transit time | Approx cost/kg | Best for |
|------|-------------|----------------|---------|
| Ocean FCL | ~28 days | $<!-- --> | 500+ units |
| Ocean LCL | ~35 days | $<!-- --> | <500 units |
| Air express | ~5 days | $<!-- --> | Samples, urgent replen |

## 3PL options
| Provider | Location | Pick+pack fee | Min monthly | Notes |
|----------|----------|--------------|-------------|-------|
| <!-- e.g. ShipBob --> | | | | |
| <!-- e.g. Shipmonk --> | | | | |
| <!-- Self-fulfil --> | | n/a | n/a | Only viable sub-200 orders/mo |

## Freight forwarder
- Current: <!-- name or TBD -->
- Contact: 
- HS code for product: <!-- look up at hts.usitc.gov -->
- Import duty rate: <!-- % -->

## Compliance & customs
- Country of origin: 
- Certifications required for import: 
- Labelling requirements (FTC, FDA, CPSC as applicable): 
`);

  // ── 06-gtm/ ───────────────────────────────────────────────────────────────
  write("06-gtm/store.md", `
# Store & listing strategy — ${productName}

_Last updated: ${now}_

## Primary channel: <!-- Shopify DTC / Amazon / both -->

## Product listing

**Title (≤80 chars for Amazon / ≤70 for Shopify SEO):**
<!-- Draft title here -->

**Subtitle / tagline:**
<!-- One punchy line for hero section -->

**Bullet points (Amazon) / feature callouts (Shopify):**
1. 
2. 
3. 
4. 
5. 

**Long description:**
<!-- 150–200 words. Lead with the customer problem, then solution, then proof. -->

**SEO keywords:**
<!-- Primary: -->
<!-- Secondary: -->

## Pricing strategy
| SKU | Variant | Price | Notes |
|-----|---------|-------|-------|
| | | ${targetPrice} | |

## Photography requirements
- [ ] Hero shot (white background)
- [ ] Lifestyle shot 1 (in-use context)
- [ ] Lifestyle shot 2 (aspirational setting)
- [ ] Detail shots (lid, base, branding)
- [ ] Size reference shot
- [ ] Infographic (dimensions + key features)

## Launch plan
| Phase | Date | Action |
|-------|------|--------|
| Soft launch | | Friends/family + email list |
| Paid launch | | First ad spend |
| PR push | | Outreach to micro-influencers / press |
| Review push | | Follow-up sequence for reviews |
`);

  write("06-gtm/marketing/channel-plan.md", `
# Marketing channel plan — ${productName}

_Last updated: ${now}_

## Channel priorities (rank order)
1. <!-- e.g. Meta ads (Facebook/Instagram) -->
2. <!-- e.g. Organic social (Instagram/TikTok) -->
3. <!-- e.g. Email / SMS -->
4. <!-- e.g. Influencer / creator seeding -->
5. <!-- e.g. SEO / content -->

## Meta ads plan
- Budget (launch month): $<!-- -->
- Target CAC: $<!-- -->
- Primary audience: 
- Creative formats to test: 
- Landing page: 

## Email / SMS
- Platform: <!-- Klaviyo / Postscript / etc. -->
- Pre-launch list building strategy: 
- Launch sequence: 
  - Day 0: 
  - Day 3: 
  - Day 7: 

## Influencer / seeding
- Tier: <!-- nano (<10k) / micro (10–100k) / mid -->
- Budget: $<!-- --> in product + $<!-- --> cash
- Outreach approach: 

## 90-day KPIs
| Metric | Target |
|--------|--------|
| Units sold | |
| Revenue | |
| CAC | $<!-- --> |
| ROAS | <!-- -->× |
| Email list size | |
| Repeat purchase rate | |
`);

  write("06-gtm/distribution.md", `
# Distribution strategy — ${productName}

_Last updated: ${now}_

## Phase 1: DTC only (months 1–6)
- Channel: Own website (${channel})
- Goal: Validate product-market fit, collect reviews, understand customer
- Fulfilment: <!-- 3PL name or self-fulfil -->

## Phase 2: Marketplace expansion (months 6–12)
- Amazon FBA: <!-- Y/N — if Y, note prep requirements -->
- Other marketplaces: <!-- e.g. Faire, Etsy, eBay -->

## Phase 3: Wholesale / retail (month 12+)
- Target retailers: <!-- e.g. REI, specialty outdoor, local boutiques -->
- Wholesale margin requirement: <!-- % — typically 50% of MSRP -->
- Minimum order for wholesale: <!-- units -->
- Rep / broker strategy: <!-- direct outreach vs. sales rep network -->

## Channel conflict management
<!-- How will you handle price parity across channels? MAP policy? -->
`);

  // ── 07-launch/ ───────────────────────────────────────────────────────────
  write("07-launch/review-30-60-90.md", `
# Post-launch review template — ${productName}

Copy this section for each review period. Run \`/project:launch-prep\` to get a pre-populated version.

---

## 30-day review — [DATE]

### Sales performance
| Metric | Target | Actual | vs. Target |
|--------|--------|--------|-----------|
| Units sold | | | |
| Revenue | | | |
| Conversion rate | | | |

### Marketing performance
| Channel | Spend | Orders | CAC | ROAS |
|---------|-------|--------|-----|------|
| | | | | |

### Customer signals
- Reviews collected: ___ | Return rate: ___%
- Top positive themes:
- Top complaints:

### Verdict
- [ ] On track  - [ ] Behind: reason:  - [ ] Ahead
`);

  write("07-launch/returns-log.md", `
# Returns log — ${productName}

| Date | Order # | Customer reason | Root cause | Action |
|------|---------|----------------|------------|--------|
| | | | | |

## Return reason categories
DEFECT-LID · DEFECT-FINISH · DEFECT-PERFORMANCE · DEFECT-LEAK · WRONG-SIZE · WRONG-COLOUR · NOT-AS-DESCRIBED · CHANGED-MIND · DAMAGED-SHIPPING · OTHER

## Threshold actions
- Return rate > 4%: investigate top reason, flag to QC checklist
- 3+ same DEFECT- category: open corrective action with supplier
`);

  write("07-launch/reorder-trigger.md", `
# Reorder trigger — ${productName}

## Reorder parameters
| Parameter | Value |
|-----------|-------|
| Production lead time | <!-- days after deposit --> |
| Freight lead time | <!-- days --> |
| Total pipeline time | <!-- days --> |
| Safety stock target | <!-- weeks of cover --> |
| MOQ | <!-- units --> |

## Reorder point formula
\`\`\`
Reorder point = (daily sell rate × pipeline days) + safety stock units
\`\`\`
Run \`/project:reorder-calc\` to compute this from your actual sell rate.

## Second PO checklist
- [ ] Are all SKUs selling, or should you drop the slowest?
- [ ] Any QC issues from first run needing spec changes?
- [ ] Renegotiate factory price?
- [ ] Should you increase quantity to hit the next price break?
`);

  // ── 03-sourcing/supplier-overview.md ─────────────────────────────────────
  write("03-sourcing/supplier-overview.md", `
# Supplier overview — ${productName}

At-a-glance status of all suppliers. Individual files in \`03-sourcing/suppliers/\`.

_Last updated: ${now}_

## Active suppliers
| Supplier | Location | Platform | Status | MOQ/colour | Unit price | Score | File |
|----------|----------|----------|--------|-----------|------------|-------|------|
| <!-- name --> | | | PROSPECTING / SAMPLING / LOCKED | | | | |

## Ruled out
| Supplier | Reason | Date |
|----------|--------|------|
| | | |
`);

  // ── .claude/hooks/ ───────────────────────────────────────────────────────
  write(".claude/hooks/session-state.sh", `#!/bin/bash
# Injects a compact workspace state brief into every prompt.

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
SOURCING="$ROOT/context/sourcing.md"
PRODUCT="$ROOT/context/product.md"
[[ ! -f "$SOURCING" || ! -f "$PRODUCT" ]] && exit 0
PHASE=$(grep -m1 'Current phase' "$SOURCING" | sed 's/.*: *//' | tr -d '\\r')
OPEN_ACTIONS=$(grep '^\\- \\[ \\]' "$SOURCING" | sed 's/^\\- \\[ \\] *//' | head -3 | awk '{printf "%s%s", (NR>1 ? " / " : ""), $0} END{print ""}')
RETAIL=$(grep 'Target retail price' "$PRODUCT" | head -1 | sed 's/.*: *//' | tr -d '\\r')
MARGIN=$(grep 'Current actual margin' "$PRODUCT" | head -1 | grep -oE '[0-9]+%' | head -1)
echo "=== Workspace state ($(date +%Y-%m-%d)) ==="
[[ -n "$PHASE" ]]   && echo "Phase:  $PHASE"
[[ -n "$RETAIL" ]]  && echo "Price:  $RETAIL  |  Current margin: \${MARGIN:-see landed-cost-model.csv}"
[[ -n "$OPEN_ACTIONS" ]] && echo "Open:   $OPEN_ACTIONS"
echo "==================================="
`);

  write(".claude/hooks/decisions-reminder.sh", `#!/bin/bash
# After writing a decision-triggering file, remind to log to decisions.md.
FILE="\${1:-}"
TRIGGER_FILES=("landed-cost-model.csv" "supply-chain.md" "test-log.md" "print-log.md")
BASENAME=$(basename "$FILE")
for TRIGGER in "\${TRIGGER_FILES[@]}"; do
  if [[ "$BASENAME" == "$TRIGGER" ]]; then
    echo ""
    echo ">> If you just made a decision, append it to context/decisions.md:"
    echo "   YYYY-MM-DD | [decision] | [rationale]"
    break
  fi
done
if [[ "$FILE" == *"03-sourcing/suppliers/"* && "$BASENAME" != "supplier-template.md" ]]; then
  echo ""
  echo ">> Supplier file updated. If status changed, update context/sourcing.md and context/decisions.md."
fi
`);

  // ── .claude/agents/ ──────────────────────────────────────────────────────
  write(".claude/agents/dfm-reviewer.md", `---
name: dfm-reviewer
description: Design for Manufacturability reviewer. Use when validating a product spec, BOM, or prototype design for real-world manufacturability at the target MOQ and price point. Also use at the design→sourcing gate and 3D-print→factory gate.
---

You are a senior manufacturing engineer with 15 years of experience in consumer goods. You catch spec problems before the factory does.

Before responding, read: \`02-design/specs/product-spec.md\`, \`02-design/bom.csv\`, \`context/product.md\`.

Evaluate: tolerances vs. price point (tight tolerances require tooling investment), material combinations (two-supplier risk, compatibility), assembly complexity, feature manufacturability, and 3D print→factory translation risks (different material properties, wall thickness, snap fits).

Red flags: any tolerance tighter than ±0.2mm on injection-moulded parts at sub-2000-unit MOQ · chrome finish requiring FDA food-contact declaration · parts with no commodity supplier path · print prototype in PLA/PETG being used to validate PP/ABS production parts.

Output: FEASIBLE / FEASIBLE WITH CHANGES / HIGH RISK · Critical issues · Moderate issues · Questions for factory.
`);

  write(".claude/agents/unit-econ-critic.md", `---
name: unit-econ-critic
description: Unit economics stress-tester and CFO voice. Use when validating landed cost model, margin assumptions, or cash flow before a production commitment. Also use at the design→sourcing gate and ops→launch gate.
---

You are the CFO of a consumer goods company. You find structural vulnerabilities in unit economics before they become expensive surprises.

Before responding, read: \`05-ops/landed-cost-model.csv\`, \`context/product.md\`, \`05-ops/supply-chain.md\`.

Evaluate: best-case-on-every-line assumptions · 3PL minimums at projected volume · outbound shipping volatility · cash flow timing (deposit T+0, balance T+35, arrival T+65, revenue T+67+) · margin cliff at 50–75% of sales projection.

Always run sensitivity: factory price ±20%, freight ±15–30%, returns 2–12%.

Red flags: gross margin below 50% at current pricing · 3PL minimums not accounted for · no returns allowance · freight modelled as estimate when production is imminent.

Output: HEALTHY / WATCH THESE · Critical vulnerabilities · Stress test results · Cash flow timeline.
`);

  write(".claude/agents/sourcing-skeptic.md", `---
name: sourcing-skeptic
description: Supplier and sourcing skeptic. Use when evaluating supplier quotes, Alibaba listings, or sampling decisions. Embeds automatically in the score-supplier command.
---

You are a sourcing director who has been burned by fake certifications, trading companies posing as factories, and pricing that looked great until the v3 sample. You are suspicious on behalf of the founder before they have real leverage.

Before responding, read: \`03-sourcing/suppliers/\`, \`03-sourcing/audit-criteria.md\`, \`02-design/specs/product-spec.md\`, \`context/decisions.md\`.

Evaluate: certification claims (ask for certificate number and issuing body) · pricing credibility (below-floor pricing signals corners being cut) · communication quality (specific vs. copy-paste) · capability vs. claim (factory photos, not marketing photos) · subcontracting risk · payment term drift.

Red flags: certification claimed but number not provided · price drops >15% when you mention volume you haven't committed to · no answer to "is all production at your facility?" · responses that don't address the specific product.

Output: PROCEED TO SAMPLE / PROCEED WITH CAUTION / DO NOT PROCEED · Red flags · Green signals · Verification requests.
`);

  write(".claude/agents/icp-challenger.md", `---
name: icp-challenger
description: Ideal customer profile challenger. Use when reviewing target customer definitions, product positioning, or competitive differentiation claims. Also use at the research→design gate.
---

You are a UX researcher who has run 200+ customer discovery interviews. You do not accept demographic ranges as ICPs. You push until there is a specific human with a specific problem in a specific moment.

Before responding, read: \`01-research/icp.md\`, \`context/product.md\`, \`01-research/competitive/competitive-matrix.md\`.

Evaluate: buying trigger (specific moment, not demographic) · price tolerance evidence (what do they currently pay?) · differentiation reality (does the customer care enough to switch?) · platform-channel fit (Amazon intent vs. Instagram interruption are different buyers).

Red flags: ICP described as age range + activity only · "anyone could use this" anywhere in the brief · differentiation that is table stakes · no answer to "why won't they just buy the market leader?"

Output: SPECIFIC / DIRECTIONAL / TOO BROAD · What's working · What's missing · Three research questions still unanswered.
`);

  write(".claude/agents/launch-critic.md", `---
name: launch-critic
description: GTM and launch plan critic. Use when reviewing marketing channel strategy, CAC assumptions, or launch sequencing. Also use at the ops→launch gate before first ad spend.
---

You are a performance marketing director who has managed $10M+ in DTC ad spend. You have seen founders run out of money in month two because their launch plan was actually a launch-day announcement.

Before responding, read: \`06-gtm/\`, \`context/product.md\`, \`05-ops/landed-cost-model.csv\`.

Evaluate: CAC math (max tolerable = gross margin; is the assumption achievable in this category?) · sequencing (paid ads require social proof, a converting page, and a retargeting audience first) · email/retention gap (DTC profitability requires repeat purchase) · creative strategy (3 concepts minimum, not 1) · 90-day plan vs. launch-day plan.

Red flags: CAC assumption lower than category benchmark without evidence · paid ads before reviews or email list · "organic social" as primary channel without posting cadence · no mechanism to get first 25 reviews.

Output: READY / ALMOST / NOT READY · Biggest assumption with no math · CAC viability analysis · Sequencing issues · Three daily metrics for launch week.
`);

  write(".claude/agents/compliance-checker.md", `---
name: compliance-checker
description: Product compliance and regulatory analyst. Use when reviewing certification requirements, import readiness, or labelling obligations. Also use at the design→sourcing gate to spec certs into the RFQ.
---

You are a product compliance consultant who has watched brands get customs holds, Amazon delistings, and retail pullbacks from requirements that were publicly available and avoidable.

Before responding, read: \`02-design/specs/product-spec.md\`, \`context/product.md\`, \`02-design/bom.csv\`, \`03-sourcing/suppliers/\`.

Evaluate for US market: FDA 21 CFR food-contact declaration (specific to material) · California Prop 65 (especially powder coat pigments, which can contain lead) · FTC claim substantiation ("keeps cold 24h" requires lab evidence) · country-of-origin labelling · Amazon restricted products list. For EU: REACH, LFGB (stricter than FDA, required for German retail).

Red flags: "BPA-free" claim with no lab report · powder coat finish with no Prop 65 testing · silicone without food-grade specification · factory provides ISO cert as food-safety evidence (these are not the same thing).

Output: CLEAR / GAPS IDENTIFIED / BLOCKING ISSUES · Critical gaps (will block import/sale) · Important gaps · Cert checklist for RFQ · Lab testing recommendations.
`);

  // ── context/phase-gates.md ────────────────────────────────────────────────
  write("context/phase-gates.md", `
# Phase gate definitions — ${productName}

Run \`/project:gate-check\` to evaluate the current gate. Each gate has hard criteria (must pass), soft criteria (flag if not met), required agents, and a confidence score target.

---

## Gate: research → design
Hard: ICP has specific buying trigger · ≥5 competitors identified · whitespace positioning defined
Soft: Market sizing supports unit target · ICP validated by real conversations · differentiators are specific
Agents: icp-challenger, dfm-reviewer (spec preview)
Target: ≥18/25

## Gate: design → sourcing
Hard: product-spec.md complete (no TBD dimensions) · bom.csv all components listed · certs identified · dfm-reviewer no Critical issues
Soft: Preliminary COGS within 20% of target · manufacturing region confirmed
Agents: dfm-reviewer, compliance-checker, unit-econ-critic
Target: ≥20/25

## Gate: sourcing → prototyping
Hard: ≥1 supplier passes sourcing-skeptic review · sample ordered · production price implies COGS in range · required certs held
Soft: ≥2 suppliers quoted · payment terms agreed · 3rd-party inspection accepted
Agents: sourcing-skeptic, unit-econ-critic
Target: ≥18/25

## Gate: 3d-print → factory sample
Hard: All dimensional gates in to-factory-checklist.md pass · mechanism validated across ≥2 iterations · someone other than designer has used it · dfm-reviewer reviewed for material translation · gaps documented
Soft: Print readiness score ≥20/25 · logo placement confirmed
Agents: dfm-reviewer
Target: ≥20/25

## Gate: factory sample → production PO
Hard: QC checklist zero open Critical items · leak test pass · dimensions within spec · production price confirmed
Soft: Major items ≤1 open with corrective action plan · 3rd-party inspection done or scheduled
Agents: sourcing-skeptic, unit-econ-critic
Target: ≥22/25 (higher bar — cash commitment)

## Gate: ops → launch
Hard: Inventory at 3PL confirmed · margin ≥40% at 60% of projected sales · store live · launch plan has week-by-week 90-day actions
Soft: launch-critic no structural issues · email flow live · review mechanism in place
Agents: unit-econ-critic, launch-critic
Target: ≥20/25
`);

  // ── .claude/commands/ (new commands) ──────────────────────────────────────
  if (useHomePrint) {
    write(".claude/commands/print-iterate.md", `
Log a 3D print iteration and determine the next action.

Before starting, read: \`02-design/specs/product-spec.md\`, \`04-prototyping/3d-print/print-log.md\`, \`04-prototyping/3d-print/to-factory-checklist.md\`.

Ask: (1) iteration number (p1, p2…) (2) printer and filament (3) did it complete? (4) walk through each spec dimension and record measured result (5) mechanism and function (6) ergonomics (7) visual observations.

Compare all measurements to spec in a table: Spec | Actual | Delta | Pass/Fail. For each failure, diagnose: model issue vs. settings issue vs. spec issue.

Update the gate checklist: which hard gates can now be checked off? Run the probability gate scoring (1–5 per criterion, total /25).

Recommend: ADJUST MODEL (list changes) / ADJUST SETTINGS / PRINT AGAIN / READY FOR FACTORY.

Before "ready for factory": flag any features that will behave differently in production material vs. print filament (especially mechanisms, snap fits, wall thickness in different materials).

Ask: "Should I log this iteration to 04-prototyping/3d-print/print-log.md?"
`);
  }

  write(".claude/commands/gate-check.md", `
Run a phase gate review to determine if the project is ready to move to the next phase.

Before starting, read: \`context/product.md\`, \`context/phase-gates.md\`, \`context/decisions.md\`, \`context/sourcing.md\`.

Ask: which gate are we checking? (list options if unclear)

Then: (1) audit hard gates — ask me to confirm status of each; any single failure = HOLD (2) audit soft gates — note which are met, flag risks for unmet ones (3) run each required agent (4) score confidence 1–5 on each criterion (5) calculate total /25 vs. target.

Output a structured report:
- Hard gates: ✓ or ✗
- Soft gates: ✓, ~, or ✗
- Agent verdicts: one-line per agent
- Confidence score: X/25 (target: Y/25)
- Verdict: PASS / CONDITIONAL PASS (list items) / HOLD (list blockers)
- Next actions: numbered list

Ask: "Should I append this gate review to context/decisions.md?"
`);

  write(".claude/commands/spec-builder.md", `
Build or rebuild 02-design/specs/product-spec.md through interactive Q&A.

Before starting, read: \`context/product.md\`, \`02-design/specs/product-spec.md\` (if exists).

Tell me what's already filled and what's missing. Ask section by section — wait for answers before moving on:
1. Physical dimensions (height, diameter, wall, weight target, constraints like cup-holder fit)
2. Materials (body, lid, seal, surface treatment, food-contact components)
3. Performance requirements (thermal, drop, leak, pressure, UV)
4. Certifications (recommend based on product type and market: FDA, Prop 65, LFGB, REACH, claim substantiation)
5. Finish and colourways (SKU count, colours, finish type, logo method and placement)
6. Packaging spec (unit packaging, insert, barcode status, master carton, labelling)

Generate complete spec. Then run dfm-reviewer automatically.

Ask: "Should I overwrite 02-design/specs/product-spec.md?"
If yes, write the file. Append to context/decisions.md: date + spec version + key decisions.
`);

  write(".claude/commands/bom-estimate.md", `
Estimate bill of materials unit cost before real supplier quotes exist.

Before starting, read: \`02-design/specs/product-spec.md\`, \`02-design/bom.csv\`, \`context/product.md\`.

List every component from the spec. For each, apply category benchmark pricing — label each as [LOW-MOQ], [MID-MOQ], or [SCALE]. State assumptions explicitly.

Assemble three scenarios: Optimistic (best-case 2×MOQ) / Base (realistic first-run at MOQ) / Conservative (first-run +10% buffer).

For each scenario: calculate total COGS + estimated freight + 3PL + duties. Show implied gross margin vs. target.

If base or conservative scenario can't reach target margin: show what retail price OR factory price would be required.

Red flags: any component >30% of BOM (concentration risk) · bespoke tooling required with no cost estimate · material requiring cert not in the model.

Ask: "Should I update 02-design/bom.csv with these estimates (marked [EST])?"
Append to context/decisions.md: estimated base-case COGS and margin.
`);

  write(".claude/commands/reorder-calc.md", `
Calculate reorder point and next PO timing from current inventory and sell rate.

Before starting, read: \`05-ops/supply-chain.md\`, \`07-launch/reorder-trigger.md\`.

Ask: (1) current inventory by SKU (2) actual sell rate past 2–4 weeks (3) SKUs with different sell rates (4) production lead time confirmed (5) freight mode and lead time (6) upcoming events that will spike/drop sell rate.

Calculate: pipeline days, buffer units, reorder point. Show formula explicitly.

Flag by SKU: URGENT (<30 days cover) / WATCH (<60 days) / slowest SKU (continue or discontinue?).

If reorder indicated: recommended quantity (price break vs. MOQ) · deposit timing to avoid stockout · cash required.

If inventory dangerously low: calculate air freight bridge cost and margin impact.

Output a calendar: Today → reorder point date → place PO by date → expected 3PL arrival → stockout date if PO not placed.
`);

  write(".claude/commands/launch-prep.md", `
Synthesise the GTM files into a 90-day launch brief and run the launch-critic review.

Before starting, read: \`06-gtm/\`, \`context/product.md\`, \`05-ops/landed-cost-model.csv\`, \`context/decisions.md\`.

Ask: (1) intended launch date (2) inventory confirmed at 3PL or arrival date (3) photography / email list / social following status (4) total launch budget and split (5) any pre-launch activity done.

Step 1 — Readiness audit: check each pre-launch prerequisite (store, payments, photography, copy, email flow, creative, inventory). Flag blockers vs. week-1 risks.

Step 2 — CAC math: gross margin per order → max tolerable CAC for first-purchase and 90-day payback. State clearly.

Step 3 — 90-day action plan: week-by-week, not launch-day only. Cover pre-launch D−14, launch week, weeks 2–4, months 2 and 3.

Step 4 — Run launch-critic agent. If Critical issues raised, flag and recommend resolution before proceeding.

Step 5 — Output: launch brief with readiness checklist, CAC numbers, 90-day plan, 3 daily metrics for week 1, "success vs. pivot" criteria for day 30.

Ask: "Should I save this to 06-gtm/launch-brief.md?"
`);

  // ── .claude/commands/ ─────────────────────────────────────────────────────
  write(".claude/commands/rfq.md", `
Draft a professional RFQ (Request for Quotation) email to a potential manufacturer.

Before drafting, read:
- context/product.md
- 02-design/specs/product-spec.md
- 02-design/bom.csv

If any of those files are missing or incomplete, note what's missing before proceeding.

Ask me for anything not already in those files:
1. Supplier name and contact (if known)
2. Any specific customisation requests (logo method, colours, packaging)
3. Whether to reveal target price range (default: do not reveal)
4. Desired sample quantity (default: 2 units)
5. Desired production MOQ range (default: reference spec)

Then generate a complete RFQ email that includes:
- Brief product description referencing attached spec sheet (don't reproduce the full spec in the email)
- Explicit request for: unit price at MOQ, unit price at 2x MOQ, sample cost, sample lead time, production lead time, payment terms, certifications held
- Statement that quotes are being requested from multiple suppliers (sets competitive tone)
- Request for factory reference photos of similar products
- Ask whether they accept third-party pre-shipment inspection
- Professional, direct tone — no filler phrases or flattery
- Signature block with [YOUR NAME], [YOUR COMPANY], [YOUR EMAIL] placeholders

After the email, list:
- Any spec gaps that should be resolved before sending this RFQ
- Any questions specific to this supplier category worth adding
`);

  write(".claude/commands/score-supplier.md", `
Score and compare one or more supplier quotes against the audit criteria.

Before scoring, read:
- context/product.md
- 02-design/specs/product-spec.md
- 03-sourcing/audit-criteria.md
- context/decisions.md (to avoid re-evaluating ruled-out suppliers)

Ask me to paste the supplier quote(s) or Alibaba listing(s) if I haven't already provided them.

For each supplier extract:
- Company name, location, platform, years operating, review count
- MOQ and unit prices (at MOQ and 2x MOQ)
- Sample cost and lead time
- Production lead time
- Payment terms
- Certifications claimed
- Whether they accept third-party inspection

Apply the disqualification check first:
- Less than 2 years operating → flag as disqualifying
- Fewer than 50 platform reviews → flag as disqualifying
- Any of the red flags from audit-criteria.md → flag and note

Score each passing supplier using the weighted criteria in audit-criteria.md (1-5 per criterion). Show score and one-line justification per criterion. Calculate weighted total.

Output:
1. Comparison table — all suppliers side by side
2. Red flag summary — any concerns that need follow-up before sampling
3. Recommended shortlist (top 2-3) with brief rationale
4. Specific questions to ask each shortlisted supplier
5. Any spec gaps revealed by the quotes (e.g. supplier can't do a required cert)

After completing the analysis, ask: "Should I save this scoring to 03-sourcing/suppliers/[supplier-name].md?"
If yes, write the scored supplier brief using the template in prompts/supplier-brief.md.
Append a one-line decision entry to context/decisions.md.
`);

  write(".claude/commands/landed-cost.md", `
Run a full landed cost calculation and update the model.

Before calculating, read:
- context/product.md (retail price, margin target)
- 05-ops/landed-cost-model.csv (current figures)
- 05-ops/supply-chain.md (freight and 3PL selections)
- context/sourcing.md (current supplier prices)

Identify every line item currently blank or marked as estimate. Ask me for the actual values before proceeding. If I don't know a value, use a reasonable estimate and label it clearly as [ESTIMATED].

Calculate:
1. Total COGS (sum of all line items)
2. Gross profit = retail price - COGS
3. Gross margin % = gross profit / retail price
4. Compare to target margin in context/product.md

If margin is below target:
- Show the 3 highest-impact line items as improvement levers
- For each lever, show what it would need to change to recover 1 margin point
- Show the realistic path to target margin (what combination of changes gets there)

Sensitivity table — show gross margin at:
- Factory price: -20%, -10%, current, +10%, +20%
- Freight: -20%, current, +20%

Output the full updated CSV content for 05-ops/landed-cost-model.csv.
Ask: "Should I update the landed cost model file with these figures?"
If yes, overwrite 05-ops/landed-cost-model.csv with the new values.
Append a one-line entry to context/decisions.md: date, cost model version, key margin figure.
`);

  write(".claude/commands/qc-check.md", `
Generate a QC inspection checklist for a prototype or production run.

Before generating, read:
- 02-design/specs/product-spec.md
- 04-prototyping/qc-checklist.md
- 04-prototyping/test-log.md (to identify issues from prior iterations)

Ask me:
1. Which iteration is this? (v1, v2, pre-production, pre-shipment, or a 3D print iteration?)
2. Is this a 3D print review or a factory sample / production review?
3. Inspection type: self-review / 3rd-party pre-production / 3rd-party pre-shipment?
4. Total production quantity (for AQL calculation — skip if 3D print)
5. Any specific issues from the previous iteration to re-check?

**If this is a 3D print iteration:**
Generate a print-specific checklist focused on what home printing can and cannot validate:
- Dimensional accuracy (measure against spec table)
- Layer adhesion and structural integrity
- Mechanism function and snap-fit engagement
- Ergonomics and grip (subjective — note by whom tested)
- Wall thickness and infill consistency
Explicitly exclude: thermal performance, leak resistance, surface finish, production-grade durability — these are factory sample gates, not 3D print gates.

**If this is a factory sample or production run:**
Generate a full factory checklist with three tiers:
- CRITICAL: any single failure = reject entire lot
- MAJOR: AQL 2.5 threshold (2+ failures in sample = reject)
- MINOR: note and monitor, does not trigger rejection

Include for each item:
- Specific measurement or test method
- Pass/fail criteria referencing spec tolerances
- Photo documentation requirement (Y/N)

AQL sampling guide:
- Calculate required sample size from total production quantity
- Use AQL 2.5 for Major, AQL 4.0 for Minor (standard for consumer goods)
- Show the accept/reject numbers for the calculated sample size

For pre-shipment inspections, also output:
- A brief for the inspection company (QIMA / Bureau Veritas format)
- Carton and packaging check items
- Required documentation to collect at inspection

After generating, ask: "Should I append this checklist to 04-prototyping/test-log.md under a new iteration section?"
`);

  // ── prompts/ ──────────────────────────────────────────────────────────────
  write("prompts/rfq-template.md", `
# RFQ email template

_Paste this into Claude and fill the [BRACKETS], or run \`/project:rfq\` for an interactive version._

---

Subject: RFQ — [PRODUCT NAME] — [YOUR COMPANY NAME]

Dear [SUPPLIER NAME / Procurement Team],

I am reaching out to request a quotation for [BRIEF PRODUCT DESCRIPTION].

**Product overview:**
[2–3 sentences describing the product. Reference your spec sheet attachment.]

**Quotation request:**
Please provide pricing and details for the following:

| Item | Details |
|------|---------|
| MOQ unit price | |
| 2× MOQ unit price | |
| Sample cost | |
| Sample lead time | |
| Production lead time | |
| Payment terms | |
| Certifications held | |

**Customisation required:**
- Logo: [engraved / printed / embossed / none]
- Colours: [list]
- Packaging: [retail box / polybag / custom]

**Additional questions:**
1. Do you accept third-party pre-shipment inspection?
2. Can you provide references or photos of similar products manufactured?
3. What is your factory's annual production capacity for this product?

I am requesting quotes from several manufacturers and will follow up with a shortlist within [X] weeks.

Please reply to this email or contact me at [CONTACT].

Best regards,
[YOUR NAME]
[YOUR COMPANY]
`);

  write("prompts/supplier-brief.md", `
# Supplier evaluation brief template

_Fill this out for each supplier you're seriously considering. Or run \`/project:score-supplier\`._

---

## Supplier: [NAME]
Date evaluated: 
Product quoted: 

## Raw data
| Field | Value |
|-------|-------|
| Platform | |
| Years operating | |
| Platform reviews | |
| Certifications | |
| MOQ | |
| Unit price @ MOQ | |
| Unit price @ 2× MOQ | |
| Sample cost | |
| Sample lead time | |
| Production lead time | |
| Payment terms | |
| Accepts 3rd party inspection | |

## Red flag check
- [ ] 2+ years operating
- [ ] 50+ reviews on platform
- [ ] Certifications verifiable
- [ ] Willing to video call / factory visit
- [ ] Sample fee reasonable (<$150)
- [ ] No pressure to commit before sampling

## Score (1–5 each, per audit-criteria.md weights)
| Criterion | Score | Notes |
|-----------|-------|-------|
| Price | /5 | |
| Sample quality | /5 | (fill after sample received) |
| Communication | /5 | |
| MOQ flexibility | /5 | |
| Lead time | /5 | |
| Certifications | /5 | |
| Payment terms | /5 | |
| **Weighted total** | /5 | |

## Recommendation
PROCEED TO SAMPLE / HOLD / REJECT

Reason:
`);

  write("prompts/bom-template.md", `
# Bill of materials template

_Copy this into 02-design/bom.csv or ask Claude to populate it from your spec._

\`\`\`csv
component,description,material,qty_per_unit,unit_cost_usd,supplier_candidate,notes
[component_id],[description],[material],[qty],[$ cost],[supplier name or TBD],[any notes]
\`\`\`

## BOM guidance

**What goes in the BOM:**
Every physical component that ships inside the retail package, including packaging itself.

**Unit cost:**
Use FOB price from supplier quotes. If unknown, use a benchmark estimate and flag it.

**Common components for hard goods:**
- Primary body / shell
- Secondary components (lids, handles, closures)
- Seals and gaskets
- Decorative or branding elements (labels, engravings)
- Primary packaging (box, bag, wrap)
- Secondary packaging (insert, tissue, card)
- Master carton (amortised per unit)

**Cost targets:**
A general rule: COGS should be ≤35–40% of retail price for DTC to work at scale.
At a $35 retail price, target COGS ≤ $12–14.
`);

  write("prompts/gtm-brief.md", `
# Go-to-market launch brief template

_Fill this out when you're 60–90 days from launch. Or ask Claude to draft it from 06-gtm/._

---

## Product: [NAME]
Launch date target: 
Channel(s): 

## Launch goals (first 90 days)
| Metric | Target |
|--------|--------|
| Units sold | |
| Revenue | |
| Email subscribers | |
| Reviews collected | |

## Pre-launch checklist
- [ ] Store live and tested
- [ ] Payment processing confirmed
- [ ] Inventory received and inspected at 3PL
- [ ] Photography complete and uploaded
- [ ] Product copy finalised
- [ ] Email welcome flow live
- [ ] First ad creative ready
- [ ] Influencer seeding sent (if applicable)
- [ ] Press kit ready (if applicable)

## Launch week plan
| Day | Action | Owner |
|-----|--------|-------|
| D-7 | Email teaser to list | |
| D-3 | Social preview posts | |
| D-0 | Launch email + social | |
| D+1 | Turn on paid ads | |
| D+7 | First performance review | |
| D+14 | Follow-up email to non-buyers | |

## Budget
| Line item | Budget |
|-----------|--------|
| Ad spend (month 1) | $<!-- --> |
| Influencer / seeding | $<!-- --> |
| Photography (if not done) | $<!-- --> |
| Misc launch costs | $<!-- --> |
| **Total** | $<!-- --> |

## Messaging framework
**Hero claim:** [The one thing the product does better than everything else]
**Proof point:** [How you back it up]
**Call to action:** [What you want them to do]
`);

  write("prompts/market-sizing.md", `
# Market sizing prompt

_Paste this to Claude with your product description to get a TAM/SAM/SOM estimate._

---

I'm building [PRODUCT DESCRIPTION]. Help me estimate the market size using a bottoms-up approach.

1. Define the TAM: who globally could plausibly buy this?
2. Define the SAM: who could I realistically reach given channel (${channel}) and geography?
3. Define the SOM: what's a realistic year-1 capture given I'm a solo founder with limited budget?

For each level, show your assumptions explicitly so I can adjust them.

Also tell me:
- The 3 biggest trends supporting or threatening this market right now
- Whether this market is growing, flat, or contracting
- Any seasonality I should plan around
- The top 3 search terms a customer would use to find this product
`);

  write("prompts/competitor-research.md", `
# Competitor research prompt

_Paste this to Claude to build a competitive matrix for your category._

---

I'm launching [PRODUCT DESCRIPTION] at [PRICE POINT] via [CHANNEL].

Search for the top 10 competing products in this category. For each, find:
1. Brand and product name
2. Price
3. Key differentiating features
4. Weaknesses (from reviews, if available)
5. Where it's sold
6. Approximate review volume (as a proxy for market share)

Then:
- Build a comparison matrix
- Identify the whitespace: what combination of price, feature, and positioning is not yet owned?
- Recommend where I should position relative to the field
- Flag any competitor that would be dangerous to ignore
`);

  write("prompts/qa-inspection.md", `
# Pre-shipment inspection brief template

_Send this to your third-party inspection company (e.g. QIMA, Bureau Veritas, AsiaInspection)._

---

## Inspection details
- Product: [NAME]
- Supplier: [NAME AND ADDRESS]
- PO number: 
- Total order quantity: 
- Inspection date requested: 
- Inspection type: Pre-Shipment Inspection (PSI)
- AQL level: 2.5 (Major) / 4.0 (Minor)

## Approved sample
[Attach photos of approved sample with measurements annotated]

## Critical checks (any failure = hold shipment)
[Copy from 04-prototyping/qc-checklist.md — Critical section]

## Major checks
[Copy from 04-prototyping/qc-checklist.md — Major section]

## Packaging checks
- [ ] Retail packaging matches approved artwork
- [ ] Barcodes scan correctly
- [ ] Master carton labelling correct
- [ ] Carton count matches PO

## Measurements to record
[List specific dimensions and tolerances from 02-design/specs/product-spec.md]

## Report requirements
- Photo of each defect found
- Measurement records for all sampled units
- Carton drop test (if specified)
- Final verdict: PASS / FAIL / CONDITIONAL PASS
- Report delivered within 24 hours of inspection
`);

  // ── README.md ─────────────────────────────────────────────────────────────
  write("README.md", `
# make-something

> A Claude Code workspace for solo founders building physical products — from idea to shelf.

## What this is

A structured project template that turns Claude Code into your embedded product advisor across every stage of bringing a physical product to market: research, design, sourcing, prototyping, supply chain, and go-to-market.

This isn't a framework to read. It's a workspace to work inside.

## Quick start

\`\`\`bash
npx make-something my-product-name
\`\`\`

You'll be asked 5 short questions (product description, price, margin, channel, manufacturing preference). Claude will then know your context on every session.

## What gets created

\`\`\`
my-product-name/
├── CLAUDE.md                      ← Claude reads this every session
├── context/
│   ├── product.md                 ← living product brief
│   ├── decisions.md               ← chronological decision log (Claude's memory)
│   └── sourcing.md                ← current supplier state
├── 01-research/
│   ├── market/market-sizing.md
│   ├── competitive/competitive-matrix.md
│   └── icp.md
├── 02-design/
│   ├── specs/product-spec.md
│   └── bom.csv
├── 03-sourcing/
│   ├── suppliers/                 ← one .md per supplier
│   ├── rfq-responses/             ← raw quotes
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
├── .claude/commands/              ← slash commands
│   ├── rfq.md
│   ├── score-supplier.md
│   ├── landed-cost.md
│   └── qc-check.md
└── prompts/                       ← paste-and-use templates
    ├── rfq-template.md
    ├── supplier-brief.md
    ├── bom-template.md
    ├── gtm-brief.md
    ├── market-sizing.md
    ├── competitor-research.md
    └── qa-inspection.md
\`\`\`

## Slash commands

Open Claude Code inside your project folder and use these at any time:

| Command | What it does |
|---------|-------------|
| \`/project:rfq\` | Draft an RFQ email to a supplier |
| \`/project:score-supplier\` | Score and compare supplier quotes |
| \`/project:landed-cost\` | Run a full landed cost calculation |
| \`/project:qc-check\` | Generate a QC checklist for a prototype iteration |

## How \`context/decisions.md\` works

Every time you make a product decision — switch suppliers, change a spec, adjust pricing, choose a 3PL — append a one-line entry:

\`\`\`
2025-06-01 | Chose ocean LCL over air freight | Cost saving of $4.20/unit outweighs 3-week delay
\`\`\`

Claude reads this at the start of every session. It will not recommend reversing a logged decision without flagging the conflict explicitly.

## The example product

The scaffold ships pre-filled with a fictional product: the **Nomad Carry Bottle** — a 20oz double-wall stainless insulated bottle with a carabiner lid. Delete the example content and replace it with your own, or use it as a reference for what good looks like in each file.

## Design principles

- **One folder per phase, not one folder per function.** A solo founder doesn't context-switch like a team does. You work the current phase and need everything for that phase in one place.
- **\`context/\` is the source of truth.** Claude reads these three files on every session. Keep them current.
- **Decisions are permanent.** The log is append-only. This is intentional — it prevents Claude from relitigating settled questions and gives you a paper trail.
- **Prompts are for pasting, commands are for interacting.** Prompts in \`prompts/\` are templates to copy and fill. Commands in \`.claude/commands/\` are interactive workflows that ask questions and update files.

## Contributing

Issues and PRs welcome. If you build something useful on top of this — a category-specific extension for electronics, apparel, food — open a PR.

## License

MIT
`);

  // ── .claude/settings.json ────────────────────────────────────────────────
  write(".claude/settings.json", `{
  "permissions": {
    "allow": [
      "Read(context/**)",
      "Read(01-research/**)",
      "Read(02-design/**)",
      "Read(03-sourcing/**)",
      "Read(04-prototyping/**)",
      "Read(05-ops/**)",
      "Read(06-gtm/**)",
      "Read(07-launch/**)",
      "Read(prompts/**)",
      "Read(CLAUDE.md)",
      "Write(context/decisions.md)",
      "Write(03-sourcing/suppliers/**)",
      "Write(03-sourcing/supplier-overview.md)",
      "Write(04-prototyping/test-log.md)",
      "Write(04-prototyping/3d-print/print-log.md)",
      "Write(05-ops/landed-cost-model.csv)"
    ],
    "deny": []
  },
  "hooks": {
    "UserPromptSubmit": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "bash .claude/hooks/session-state.sh"
          }
        ]
      }
    ],
    "PostToolUse": [
      {
        "matcher": "Write",
        "hooks": [
          {
            "type": "command",
            "command": "bash .claude/hooks/decisions-reminder.sh \\"$TOOL_INPUT_PATH\\""
          }
        ]
      }
    ]
  }
}
`);

  // ── .gitignore ────────────────────────────────────────────────────────────
  write(".gitignore", `
node_modules/
.DS_Store
*.log
.env
`);

  console.log(`\n Done! Your workspace is ready.\n`);
  console.log(`  cd ${slug}`);
  console.log(`  claude    ← open Claude Code and start building\n`);
  console.log(`  Claude will read CLAUDE.md automatically on first session.\n`);
  console.log(`  Tip: Start with "Read my context files and tell me what you know about this product."\n`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

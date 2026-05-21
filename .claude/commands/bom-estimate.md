Estimate a bill of materials unit cost before real supplier quotes exist.

Before starting, read:
- `02-design/specs/product-spec.md`
- `02-design/bom.csv` (if it exists — note what's filled vs. blank)
- `context/product.md` (retail price and target COGS)

The goal is a directional cost estimate that tells you whether the margin target is structurally possible before you spend weeks on RFQs.

**Step 1 — Component inventory**
List every component in the product from the spec and BOM. For anything not in the BOM, ask me to confirm the component list. Group by: primary structure, secondary components, seals/gaskets, hardware, packaging.

**Step 2 — Benchmark unit cost by component**
For each component, apply category benchmark pricing. Be explicit about assumptions:
- Stainless steel double-wall vacuum bottle body (18/8, ~600ml): $2.00–3.50 depending on finish and gauge
- Injection-moulded PP lid: $0.30–0.80 depending on complexity
- Silicone gasket (simple O-ring profile): $0.05–0.15
- Aluminium carabiner loop (functional-grade, not rated climbing): $0.25–0.60
- Powder coat finish (5 colours): adds $0.20–0.50/unit at MOQ 500
- Retail box (kraft, custom print): $0.40–0.80
- TPE base pad: $0.05–0.15

Label each benchmark as [LOW-MOQ], [MID-MOQ], or [SCALE] to show how the BOM changes with volume.

**Step 3 — Assemble three scenarios**

| Scenario | Description | Unit cost target |
|----------|-------------|-----------------|
| Optimistic | Best-case pricing at 2× MOQ, minimal packaging | $X |
| Base | Realistic first-run pricing at MOQ, standard packaging | $X |
| Conservative | First-run pricing with 10% buffer for unknowns | $X |

**Step 4 — Margin check**
For each scenario:
- Calculate COGS (BOM unit cost + freight estimate + 3PL estimate + duties)
- Calculate implied gross margin at target retail price
- Compare to target margin in `context/product.md`

If the base or conservative scenario can't reach target margin:
- Show what retail price would be required to hit target margin
- Show what factory unit price would be required at current retail price
- Flag this as a structural problem to resolve before committing to the spec

**Step 5 — Red flags**
Flag any component where:
- The benchmark cost is more than 30% of the total BOM — high concentration risk
- There is no commodity supplier (bespoke tooling required) — this will affect sampling cost and timeline
- The material requires a certification that adds cost or lead time not in the model

Ask: "Should I update 02-design/bom.csv with these estimates?"
If yes, write estimated costs to the BOM, clearly marked as [EST] in the notes column.
Append a one-line entry to `context/decisions.md` with the base-case estimated COGS and margin.

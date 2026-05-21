# Phase gate definitions

Each gate is a structured decision point before moving to the next phase. Running `/project:gate-check` reads the current phase, loads the relevant gate, and spawns the required agents.

---

## Gate: research → design

**Hard gates** (must pass to proceed)
- [ ] ICP has a specific buying trigger, not just a demographic range
- [ ] At least 5 direct competitors identified and priced
- [ ] Whitespace positioning identified — what combination of price, feature, and channel is not yet owned

**Soft gates** (flag if not met, but may proceed)
- [ ] Market sizing supports the unit volume target in `context/product.md`
- [ ] ICP has been validated by at least 3 real conversations (not assumed)
- [ ] Product differentiators are specific and defensible, not table stakes

**Required agents:** `icp-challenger`, `dfm-reviewer` (spec preview only — flag structural feasibility concerns before design starts)

**Confidence score target:** ≥ 18/25 to proceed

---

## Gate: design → sourcing

**Hard gates** (must pass to proceed)
- [ ] `02-design/specs/product-spec.md` is complete — no dimensions, materials, or tolerances marked TBD
- [ ] `02-design/bom.csv` has all components listed (unit costs may be estimates)
- [ ] Required certifications identified (run `compliance-checker` to confirm)
- [ ] `dfm-reviewer` has reviewed the spec — no Critical issues outstanding

**Soft gates**
- [ ] Preliminary COGS estimate within 20% of target COGS (from `unit-econ-critic` review)
- [ ] Manufacturing region and approach confirmed
- [ ] BOM has no components with no known supplier path

**Required agents:** `dfm-reviewer`, `compliance-checker`, `unit-econ-critic`

**Confidence score target:** ≥ 20/25 to proceed

---

## Gate: sourcing → prototyping

**Hard gates** (must pass to proceed)
- [ ] At least one supplier passes `sourcing-skeptic` review with no disqualifying red flags
- [ ] Sample ordered and confirmed (or print track begins — see 3D print gate)
- [ ] Production price quote implies COGS within range of margin target (within 25%)
- [ ] Supplier holds or can obtain all required certifications

**Soft gates**
- [ ] At least 2 suppliers quoted (competitive tension)
- [ ] Payment terms agreed and documented in supplier file
- [ ] Third-party inspection accepted by shortlisted supplier

**Required agents:** `sourcing-skeptic`, `unit-econ-critic`

**Confidence score target:** ≥ 18/25 to proceed

---

## Gate: 3D print → factory sample  *(print track only)*

**Hard gates** (must pass to proceed)
- [ ] All dimensional hard gates in `04-prototyping/3d-print/to-factory-checklist.md` pass
- [ ] Primary mechanism functions correctly across ≥ 2 print iterations
- [ ] Someone other than the designer has used the print without instructions
- [ ] `dfm-reviewer` has reviewed the print design for production material translation risks
- [ ] Known print-to-factory gaps are explicitly documented in `to-factory-checklist.md`

**Soft gates**
- [ ] Print readiness score ≥ 20/25 (from to-factory-checklist.md probability gates)
- [ ] Logo and branding placement confirmed and marked
- [ ] No Critical dfm-reviewer issues outstanding

**Required agents:** `dfm-reviewer`

**Confidence score target:** ≥ 20/25 (from to-factory-checklist.md)

---

## Gate: factory sample → production PO

**Hard gates** (must pass to proceed)
- [ ] QC checklist — zero open Critical items
- [ ] Lid/closure leak test: pass at ≥ 24h inverted (for relevant product types)
- [ ] All dimensions within spec tolerance on the sampled unit(s)
- [ ] Production unit price confirmed (not sample price) — within margin target

**Soft gates**
- [ ] Major QC items: ≤ 1 open item with documented corrective action plan
- [ ] Third-party pre-production inspection scheduled or completed
- [ ] All required certifications documented and in hand

**Required agents:** `sourcing-skeptic` (supplier readiness review), `unit-econ-critic` (confirm production pricing vs. margin)

**Confidence score target:** ≥ 22/25 to proceed (higher bar — this is the cash commitment)

---

## Gate: ops → launch

**Hard gates** (must pass to proceed)
- [ ] Inventory received at 3PL and confirmed (or inbound confirmed with tracking)
- [ ] `unit-econ-critic` stress test: margin ≥ 40% at 60% of projected sales volume
- [ ] Store live, payment processing confirmed, checkout tested
- [ ] Photography complete and uploaded
- [ ] Launch plan has week-by-week actions for 90 days, not just launch day

**Soft gates**
- [ ] `launch-critic` review: no structural CAC or sequencing problems
- [ ] Email welcome flow live
- [ ] Review acquisition mechanism in place (insert card, follow-up sequence)
- [ ] Returns process documented

**Required agents:** `unit-econ-critic`, `launch-critic`

**Confidence score target:** ≥ 20/25 to proceed

---

## Confidence scoring guide

Each gate asks agents to score confidence 1–5 on each criterion:
- **5**: Validated with evidence (data, test result, confirmed quote)
- **4**: High confidence, reasonable assumption
- **3**: Moderate confidence, some uncertainty
- **2**: Low confidence, known gap
- **1**: Unknown or significant concern

Gates have 5 criteria = max 25 points. Targets vary by gate (higher for cash commitments).

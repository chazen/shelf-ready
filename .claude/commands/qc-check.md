Generate a QC inspection checklist for a prototype or production run.

Before generating, read:
- 02-design/specs/product-spec.md
- 04-prototyping/qc-checklist.md
- 04-prototyping/test-log.md (to identify issues from prior factory iterations)
- 04-prototyping/3d-print/print-log.md (if it exists — to identify known issues from print track)

Ask me:
1. **What type of inspection is this?**
   - (A) 3D print review — self-inspection of a home print iteration
   - (B) Factory sample review — evaluating a sample received from a manufacturer
   - (C) Pre-production inspection — 3rd party at factory before production starts
   - (D) Pre-shipment inspection — 3rd party at factory before goods are shipped
2. Which iteration? (p1/p2/etc. for print, v1/v2/etc. for factory)
3. Any known issues from the previous iteration to specifically re-check?
4. (For C and D only) Total production quantity — needed for AQL calculation

**If type A (3D print review):**
Generate a print-focused checklist. Focus on:
- CRITICAL: Dimensional accuracy (all spec dimensions within tolerance), mechanism function, no sharp edges
- MAJOR: Layer adhesion visible at stress points, print artefacts that indicate model/settings issues, ergonomics assessment
- MINOR: Surface finish notes (not a pass/fail — print surface ≠ production surface), cosmetic observations

Explicitly exclude from print checklist: leak resistance (unless printing PETG/ASA for functional testing), thermal performance, surface finish quality, certification compliance — note that these are "factory sample gates, not print gates."

**If type B/C/D (factory sample or production inspection):**
Generate a full factory checklist with three tiers:
- CRITICAL: any single failure = reject entire lot
- MAJOR: AQL 2.5 threshold (2+ failures in sample = reject)
- MINOR: note and monitor, does not trigger rejection

Include for each item:
- Specific measurement or test method
- Pass/fail criteria referencing spec tolerances
- Photo documentation requirement (Y/N)

AQL sampling guide (for C and D):
- Calculate required sample size from total production quantity
- Use AQL 2.5 for Major, AQL 4.0 for Minor (standard for consumer goods)
- Show the accept/reject numbers for the calculated sample size

For pre-shipment inspections (D), also output:
- A brief for the inspection company (QIMA / Bureau Veritas format)
- Carton and packaging check items
- Required documentation to collect at inspection

After generating, ask: "Should I append this checklist to the relevant log file?"
- For type A: append to 04-prototyping/3d-print/print-log.md
- For types B/C/D: append to 04-prototyping/test-log.md under the correct iteration section

Generate a tailored checklist with three tiers:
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

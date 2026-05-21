# Pre-shipment inspection brief template

Send this to your third-party inspection company (QIMA, Bureau Veritas, AsiaInspection, etc.).

---

## Inspection request

**Product:** [NAME]
**Supplier / factory:** [NAME AND FULL ADDRESS]
**PO number:** [PO-XXXX]
**Total order quantity:** [X units]
**Inspection date requested:** [DATE — book 5-7 days before shipment]
**Inspection type:** Pre-Shipment Inspection (PSI)
**AQL level:** 2.5 (Major defects) / 4.0 (Minor defects)
**Sampling size:** [Calculate from AQL table — or request `/project:qc-check` to calculate]

## Approved sample reference
[Attach photos of approved sample with measurements annotated]
[Reference: 04-prototyping/test-log.md v[X] — PASSED]

## Critical checks (any single failure = hold shipment, notify immediately)
[Copy CRITICAL section from 04-prototyping/qc-checklist.md]

## Major checks (AQL 2.5 threshold)
[Copy MAJOR section from 04-prototyping/qc-checklist.md]

## Measurements to record (per unit inspected)
[List specific dimensions and tolerances from 02-design/specs/product-spec.md]

## Packaging checks
- [ ] Retail packaging matches approved artwork (attach artwork file)
- [ ] Barcodes scan correctly — test each SKU
- [ ] Master carton labelling matches PO
- [ ] Carton count per pallet matches packing list
- [ ] No carton damage

## Required report content
- Total units inspected, AQL result, pass/fail verdict
- Photo of each defect found (close-up + context)
- Measurement log for all inspected units
- Carton drop test result (if requested)
- Overall verdict: PASS / FAIL / CONDITIONAL PASS (with conditions specified)
- Report delivered within 24 hours of inspection completion

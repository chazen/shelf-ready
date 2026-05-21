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

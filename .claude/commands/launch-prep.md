Synthesise the GTM files into a 90-day launch brief and run the launch-critic review.

Before starting, read:
- `06-gtm/store.md`
- `06-gtm/marketing/channel-plan.md`
- `06-gtm/distribution.md`
- `context/product.md` (retail price, ICP, unit targets)
- `05-ops/landed-cost-model.csv` (to calculate max tolerable CAC)
- `context/decisions.md` (locked channel and pricing decisions)

Ask me:
1. What is the intended launch date?
2. Is inventory confirmed at 3PL, or is there a confirmed arrival date?
3. Do you have: (a) photography complete, (b) email list started, (c) any social following?
4. What's the launch budget (total, and split between ads / influencer / other)?
5. Any pre-launch activity already done (waitlist, beta testers, press)?

Then:

**Step 1 — Readiness audit**
Check whether each pre-launch prerequisite is done. Output a checklist:
- Store live and tested
- Payment processing confirmed
- Photography complete and uploaded
- Product copy final
- Email welcome flow live
- First creative assets ready (not just planned)
- Inventory at 3PL (or confirmed arrival date)
- Review acquisition mechanism in place

Flag any incomplete item as a blocker if it affects launch day, or a risk if it can be resolved in week 1.

**Step 2 — CAC math**
Calculate max tolerable CAC from the landed cost model:
- Gross margin per order = retail price − total COGS
- Max CAC for first-purchase profitability = gross margin per order
- Max CAC for 90-day payback = gross margin × (repeat purchase rate assumption)

State these clearly so the ad budget is grounded in unit economics, not intuition.

**Step 3 — 90-day action plan**
Generate a week-by-week plan (not a launch-day plan). Cover:
- Pre-launch (D−14 to D−1): final checks, soft launch to email list
- Launch week (D0 to D+7): announcements, first paid ads, influencer activation
- Weeks 2–4: performance review cadence, creative refresh trigger
- Month 2 (days 30–60): email sequence completions, review push, scaling decision
- Month 3 (days 60–90): LTV assessment, reorder check, expansion decision

**Step 4 — Run launch-critic agent**
Invoke the launch-critic agent on the plan. Collect its verdict and any Critical issues.

If the launch-critic raises a Critical issue, flag it clearly and recommend resolution before proceeding.

**Step 5 — Output**
Produce a clean launch brief:
1. Launch date and inventory status
2. Pre-launch checklist (pass/fail)
3. Max tolerable CAC and budget allocation
4. Week-by-week 90-day action plan
5. Three metrics to watch daily in week 1
6. What "success by day 30" looks like vs. "pivot by day 30"

Ask: "Should I save this launch brief to 06-gtm/launch-brief.md?"

# Reorder trigger — Nomad Carry Bottle

Decide this before launch. The worst time to make the reorder decision is when inventory hits zero and you're watching orders cancel.

## Reorder parameters

| Parameter | Value | Notes |
|-----------|-------|-------|
| Production lead time | 35 days | Everflow, after deposit |
| Ocean freight (LCL) | 28 days | Ningbo → LA |
| Total pipeline time | ~65 days | From PO to 3PL shelf |
| Safety stock target | 8 weeks of cover | At current sell rate |
| MOQ per colour | 500 units | Everflow minimum |

## Reorder point formula

```
Reorder point = (daily sell rate × pipeline days) + safety stock units

At 75 units/week (launch projection):
Daily rate = 75/7 = ~11 units/day
Pipeline units = 11 × 65 = 715 units
Safety stock = 11 × 56 (8 weeks) = 616 units
Reorder point = 715 + 616 = ~1,330 units remaining
```

**Reorder point: when total inventory drops below 1,330 units (at 75 units/week sell rate)**

Recalculate this every 30-day review using actual sell rate, not projection.

## Reorder triggers

| Signal | Action |
|--------|--------|
| Inventory < reorder point | Begin reorder process — don't wait |
| Sell rate > 120 units/week for 2+ weeks | Recalculate reorder point, consider larger PO |
| Any colour < 100 units | Flag for urgent reorder, may need air freight |
| Inventory < 200 units total | Emergency reorder — air freight may be necessary |

## Second PO considerations

Before placing the second PO, check:
- [ ] Are all 5 colours selling, or should you drop the slowest?
- [ ] Any QC issues from first run that need spec changes?
- [ ] Is the current factory price still valid, or renegotiate?
- [ ] Should you increase quantity to hit the 1,000-unit price break ($3.85 vs $4.20)?
- [ ] Are Amazon FBA requirements known? (Changes packaging spec)

## Cash flow for second PO

At 2,500 units (500 × 5 colours) at $4.20:
- 30% deposit: $3,150 due at PO
- 70% balance: $7,350 due before shipment (~day 35)
- Total factory cost: $10,500

Ensure cash is available before reorder point is hit, not after.

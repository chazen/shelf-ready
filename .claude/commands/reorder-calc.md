Calculate the reorder point and next PO timing based on current inventory and sales velocity.

Before starting, read:
- `05-ops/supply-chain.md` (lead times, MOQ, freight options)
- `07-launch/reorder-trigger.md` (pre-set trigger parameters, if it exists)
- `context/product.md` (channel, pricing)

Ask me:
1. Current inventory on hand (total units, and by SKU/colour if relevant)
2. Current sell rate — units per week (actual, not projected — use last 2–4 weeks if available)
3. Any SKUs with significantly different sell rates? (fastest and slowest colour)
4. Confirmed production lead time from current supplier (days after deposit)
5. Confirmed freight lead time for the mode you'll use (ocean vs. air)
6. Any upcoming events that will spike or drop sell rate? (sale, press feature, holiday)

Then calculate:

**Reorder point**
```
Pipeline days = production lead time + freight lead time
Buffer units = daily sell rate × (pipeline days + safety stock days)
Reorder point = buffer units
```
Show this calculation explicitly with the numbers I provided.

**Current position**
- Are we above or below the reorder point right now?
- If below: how many days until stockout at current sell rate?
- If above: how many days until we hit the reorder point?

**SKU-level risk**
For each colour/SKU, flag:
- Any SKU with < 30 days of cover: URGENT
- Any SKU with < 60 days of cover: WATCH
- Slowest-selling SKU: consider whether to reorder or discontinue

**Second PO recommendation**
If a reorder is indicated or imminent:
- Recommended quantity (hit the next price break? hold at MOQ?)
- Timing: when to place the deposit to avoid stockout
- Cash required: deposit amount at T+0, balance at T+35

**Air freight contingency**
If current inventory is dangerously low (< 45 days cover) and ocean freight won't arrive in time:
- Calculate cost of air freight for the minimum quantity needed to bridge
- Show cost per unit via air vs. ocean
- Show margin impact of air freight on those bridging units

Show a clear calendar:
```
Today (T+0): current inventory = X units, sell rate = Y/week
Reorder point: Z units (hit on ~[DATE])
Recommend placing PO by: [DATE]
Expected arrival at 3PL: [DATE]
Stockout risk if PO not placed by [DATE]: [DATE]
```

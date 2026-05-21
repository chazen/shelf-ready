# Bill of materials template

Copy into 02-design/bom.csv or ask Claude to populate from your spec sheet.

```
component,description,material,qty_per_unit,unit_cost_usd,supplier_candidate,notes
[id],[description],[material],[qty],[$ cost],[supplier or TBD],[notes]
```

## What to include

Every physical component shipped inside the retail package — including packaging itself.

**Hard goods checklist:**
- Primary body / shell / housing
- Secondary components (lids, handles, closures, hinges)
- Seals, gaskets, O-rings
- Branding elements (label, engraving — amortise tooling cost per unit)
- Primary packaging (retail box, bag, wrap)
- Protective inserts (foam, tissue, card)
- Accessories (if included in box)
- Master carton (amortise per unit: carton cost / units per carton)

## Cost benchmarks for DTC to work

| Retail price | Max COGS for 60% gross margin |
|-------------|-------------------------------|
| $19.99 | $8.00 |
| $29.99 | $12.00 |
| $34.99 | $14.00 |
| $49.99 | $20.00 |
| $74.99 | $30.00 |

Note: "COGS" here means fully landed cost (factory + freight + duties + 3PL), not just factory price.
Factory price is typically 25-40% of retail for a healthy DTC margin.

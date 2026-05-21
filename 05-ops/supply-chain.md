# Supply chain & ops — Nomad Carry Bottle

_Last updated: 2025-05-25_

## Order flow

```
Zhejiang Everflow (Yiwu, China)
  -> Freight forwarder (Flexport or similar)
  -> Ningbo port -> LCL ocean -> LA/Long Beach port
  -> Customs (HS 7323.93, 2% duty)
  -> ShipBob Los Angeles 3PL
  -> Customer (Shopify DTC)
```

## Reorder logic

| Metric | Value |
|--------|-------|
| MOQ | 500 units/colour (2,500 total for 5 colours) |
| Production lead time | 35 days after deposit |
| Ocean freight (LCL) | ~28 days Ningbo to LA |
| Total pipeline time | ~65 days from PO to 3PL shelf |
| Safety stock target | 8 weeks of cover |
| Reorder point | When inventory drops below 600 units (approx 8 wks at 75 units/wk) |

## Freight options

| Mode | Transit time | Approx cost/kg | Best for |
|------|-------------|----------------|---------|
| Ocean LCL | ~28 days | $3.50-4.50/kg | First run (2500 units, ~600kg) |
| Ocean FCL (20ft) | ~25 days | $2.00-2.80/kg | Scale (8,000+ units) |
| Air express | ~5 days | $7.00-9.00/kg | Samples, urgent replen only |

## 3PL options

| Provider | Location | Pick+pack | Min monthly | Notes |
|----------|----------|-----------|-------------|-------|
| ShipBob LA | Los Angeles | $2.25/order | $250 | Best for West Coast bias; integrates with Shopify |
| Shipmonk FL | Fort Lauderdale | $2.50/order | $500 | Better for East Coast distribution |
| Self-fulfil | Garage/basement | Cost of materials | n/a | Only viable below 50 orders/month |

**Current selection:** ShipBob LA — Shopify integration is seamless, pricing transparent, handles our expected volume.

## Freight forwarder
- Current: Flexport (using self-service portal for LCL)
- HS code: 7323.93 (stainless steel household articles)
- Import duty rate: 2.0%
- Note: Some stainless insulated bottles may qualify for 0% under HTSUS Chapter 98 exclusions — verify with broker before filing.

## Margin improvement options
Current landed margin is 52% vs 67% target. Primary levers:

1. **Shipping cost** ($6.49/unit) — largest single lever. Options:
   - Offer free shipping only on orders over $50 (bundle offer)
   - Switch to cubic rate USPS vs. weight rate for light orders
   - Negotiate ShipBob rate at >200 orders/month
   
2. **Factory price** ($4.20/unit) — will drop to $3.85 at 1000/colour. Need to hit that volume.

3. **3PL pick+pack** ($2.25/unit) — fixed until volume increases. ShipBob rates improve above 500 shipments/month.

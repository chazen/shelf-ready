Run a full landed cost calculation and update the model.

Before calculating, read:
- context/product.md (retail price, margin target)
- 05-ops/landed-cost-model.csv (current figures)
- 05-ops/supply-chain.md (freight and 3PL selections)
- context/sourcing.md (current supplier prices)

Identify every line item currently blank or marked as estimate. Ask me for the actual values before proceeding. If I don't know a value, use a reasonable estimate and label it clearly as [ESTIMATED].

Calculate:
1. Total COGS (sum of all line items)
2. Gross profit = retail price - COGS
3. Gross margin % = gross profit / retail price
4. Compare to target margin in context/product.md

If margin is below target:
- Show the 3 highest-impact line items as improvement levers
- For each lever, show what it would need to change to recover 1 margin point
- Show the realistic path to target margin (what combination of changes gets there)

Sensitivity table — show gross margin at:
- Factory price: -20%, -10%, current, +10%, +20%
- Freight: -20%, current, +20%

Output the full updated CSV content for 05-ops/landed-cost-model.csv.
Ask: "Should I update the landed cost model file with these figures?"
If yes, overwrite 05-ops/landed-cost-model.csv with the new values.
Append a one-line entry to context/decisions.md: date, cost model version, key margin figure.

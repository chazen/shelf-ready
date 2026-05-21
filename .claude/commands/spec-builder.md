Build or rebuild 02-design/specs/product-spec.md through interactive Q&A.

Before starting, read:
- `context/product.md` (product description and ICP — use to pre-fill obvious answers)
- `02-design/specs/product-spec.md` (if it exists — determine what's already filled vs. TBD)

Tell me upfront what's already in the spec and what's missing. Then ask only for what's missing.

Work through the spec section by section. For each section, ask targeted questions and wait for my answers before moving to the next. Don't ask all questions at once.

**Section 1 — Physical dimensions**
Ask:
- Overall dimensions (height, diameter at base, diameter at top/opening)
- Any minimum or maximum size constraints (fits in a cup holder? fits in a bag pocket?)
- Wall thickness (or ask me to specify a weight target and work backward)
- Weight target (empty)

**Section 2 — Materials**
Ask:
- Primary body material (and grade/standard if relevant, e.g. 18/8 vs 304 stainless)
- Lid/closure material
- Seal/gasket material
- Any surface treatment (powder coat, anodise, paint, bare)
- Any food-contact components? (triggers compliance requirements)

**Section 3 — Performance requirements**
Ask:
- Thermal performance targets (keep cold X hours, keep hot X hours) — if applicable
- Drop test requirement (height, surface, number of drops)
- Leak test standard (method and pass criteria)
- Any UV resistance requirement?
- Any pressure rating? (relevant for carbonated beverages, airtight containers)

**Section 4 — Certifications required**
Based on the product type and target market, recommend the relevant certs and ask me to confirm:
- US: FDA food-contact, Prop 65 (if food/beverage contact)
- EU/UK: LFGB, REACH (if selling internationally)
- Claims substantiation: any "keeps cold/hot for X hours" or "BPA-free" claims require lab evidence
- Retailer/marketplace: Amazon, Target, Whole Foods etc. each have their own cert lists

**Section 5 — Finish and colourways**
Ask:
- Number of SKUs at launch
- Colour options and names
- Finish type per colour (matte, gloss, texture)
- Logo placement (position, size, method: engraved, screen printed, embossed)

**Section 6 — Packaging spec**
Ask:
- Unit packaging type (retail box, kraft box, polybag, sleeve)
- Insert requirements (foam, card, tissue)
- Barcode: UPC/EAN — do you have one? (note: required for Amazon and most retail)
- Master carton quantity
- Any specific carton labelling requirements?

After collecting all answers, generate the complete `02-design/specs/product-spec.md` content.

Then run the `dfm-reviewer` agent automatically and ask: "Should I also flag this spec to the dfm-reviewer before you send your first RFQ?"

Ask: "Should I overwrite 02-design/specs/product-spec.md with this spec?"
If yes, write the file.
Append a one-line entry to `context/decisions.md`: date, spec version, key spec decisions.

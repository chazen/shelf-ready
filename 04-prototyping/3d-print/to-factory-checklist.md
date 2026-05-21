# Print-to-factory gate checklist

_Complete this before requesting a factory sample. Run `/project:gate-check` to have the dfm-reviewer agent review it._

The purpose of home printing is to validate what you can validate cheaply and quickly. The purpose of a factory sample is to validate what only the real material and process can prove. This checklist makes the distinction explicit so you hand off a brief — not a guess.

---

## Hard gates — must pass before requesting factory sample

### Dimensional validation
- [ ] **Height within spec tolerance** — measured with calipers on ≥2 prints
  - Spec: ___ mm ± ___ mm | Best print result: ___ mm | Pass/Fail: ___
- [ ] **Diameter (base) within spec tolerance**
  - Spec: ___ mm ± ___ mm | Best print result: ___ mm | Pass/Fail: ___
- [ ] **Diameter (mouth/opening) within spec tolerance**
  - Spec: ___ mm ± ___ mm | Best print result: ___ mm | Pass/Fail: ___
- [ ] **Wall thickness within spec tolerance** (where measurable)
  - Spec: ___ mm ± ___ mm | Best print result: ___ mm | Pass/Fail: ___
- [ ] **Weight within 10% of spec** (mass ≠ final but gross outliers flag design issues)
  - Spec: ___ g | Print result: ___ g | Pass/Fail: ___

### Mechanism and function
- [ ] **Primary mechanism operates correctly** (lid threads, closures, hinges, snap fits)
  - Describe the mechanism: ___
  - Pass criteria: ___
  - Result: Pass / Fail / Conditional
- [ ] **User interaction validated** — someone other than the designer has used it without instructions
  - Tester (anonymous description): ___
  - Observations: ___
- [ ] **No sharp edges or protrusions** that weren't on the spec

### Ergonomics
- [ ] **Grip / hold is comfortable** for intended use case
- [ ] **Any attachment point** (clip, loop, handle) functions under expected hand load
- [ ] **Size feels right in hand** — not just correct on paper

### Design completeness
- [ ] **All features present** — nothing on the spec is missing from the print model
- [ ] **Logo / branding placement marked** (physical tape or engraved) and confirmed at correct position
- [ ] **Colour blocking and finish zones** documented for factory (even if print can't replicate finish)

---

## Probability gates — score each 1–5 before proceeding

Rate your confidence (1 = low, 5 = high) that the factory sample will match or exceed the print result:

| Gate | Confidence (1–5) | Notes |
|------|-----------------|-------|
| Dimensions will hold in production material | | |
| Mechanism will work in production material | | |
| Ergonomics will translate (different material weight/feel) | | |
| Factory can achieve required tolerances at your MOQ | | |
| No features will be value-engineered away during quoting | | |

**Overall readiness score:** ___ / 25

- 20–25: Proceed to factory sample
- 14–19: Address lowest-confidence gates first; consider another print iteration
- Below 14: More print iterations needed — identify the specific unknowns

---

## What print cannot validate — factory sample must prove these

Document these explicitly so the factory sample brief focuses on them:

- [ ] **Thermal performance** — vacuum insulation, heat/cold retention (can't be replicated in print)
- [ ] **Leak resistance** — production lid thread, seal, and gasket tolerances (print threads are rarely production-accurate)
- [ ] **Surface finish** — powder coat, texture, anodising (print surface ≠ production surface)
- [ ] **Material durability** — drop performance, UV resistance, chemical resistance of production materials
- [ ] **Production tolerance consistency** — one print can hit spec; can the factory hit it on unit 500?
- [ ] **Certification compliance** — food-safe materials can only be verified on production materials
- [ ] **Weight (final)** — production material density differs from filament

---

## Known gaps from print validation
<!-- List anything that didn't fully validate in print iterations and needs factory attention -->
- 
- 

## Factory sample brief — what to communicate
<!-- The specific things the factory MUST get right, ranked by priority -->
1. 
2. 
3. 

## DFM review
- [ ] `dfm-reviewer` agent has reviewed this checklist and the current spec
- Verdict: ___ 
- Critical issues to resolve before sending to factory: ___

---

_Last updated: _
_Print iterations completed before this gate: _

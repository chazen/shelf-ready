Log a 3D print iteration and determine the next action.

Before starting, read:
- `02-design/specs/product-spec.md` (the target dimensions and requirements)
- `04-prototyping/3d-print/print-log.md` (prior iterations — what changed and why)
- `04-prototyping/3d-print/to-factory-checklist.md` (which gates are still open)

Ask me:
1. What iteration is this? (p1, p2, etc.)
2. What printer and filament did you use? (or: "paste your settings" — I'll read a settings-template.md if you've filled one out)
3. Did the print complete successfully? Any failures or pauses?
4. Walk through measurements vs. spec:
   - For each dimension in the spec, ask for the measured result
   - Flag anything outside tolerance immediately
5. Mechanism and function:
   - Does the primary mechanism (lid, closure, hinge, etc.) work correctly?
   - Have you had someone else use it without instructions? What happened?
6. Ergonomics:
   - Grip/hold comfortable?
   - Any surprise in the feel vs. expectation?
7. Visual/finish:
   - Any print artefacts that suggest a model or settings problem?
   - Anything that looks different from the spec intent?

Then:
- Compare all measurements to spec. Show a table: Spec | Actual | Delta | Pass/Fail
- For each failure: diagnose whether it's a **model issue** (change the CAD) or a **settings issue** (change slicing/material) or a **spec issue** (reconsider the tolerance)
- Update the gate checklist: which hard gates can now be checked off? Which are still open?
- Run the probability gate scoring: ask me to rate confidence 1–5 on each gate and calculate the readiness score
- Give a clear recommendation:
  - **ADJUST MODEL**: specific changes to make before next print — list them
  - **ADJUST SETTINGS**: specific slicer/material changes to try
  - **PRINT AGAIN**: iteration is close, minor tweaks, worth another pass
  - **READY FOR FACTORY**: all hard gates pass and readiness score ≥ 20/25 — proceed to to-factory-checklist.md review

Material translation note: before recommending "ready for factory," flag any features that will behave differently in the production material vs. the print filament. Specifically check lid mechanisms, snap fits, and living hinges — these are the most common print-to-production failures.

After the analysis, ask: "Should I log this iteration to 04-prototyping/3d-print/print-log.md?"
If yes, append a structured entry:

```
## p[n] — [DATE]
**Settings:** [printer] | [filament] | [layer height] | [infill]
**Print result:** Complete / Failed at [point]

### Measurements vs. spec
[table]

### Gate status
[which gates passed, which remain open]

### Recommendation
[ADJUST MODEL / ADJUST SETTINGS / PRINT AGAIN / READY FOR FACTORY]

### Changes for next iteration
[specific list]
```

# Agency Atlas — research and engineering log

2026-12-22 · branch `research/agency-atlas`

## 01 — Evidence boundary

Audited README, deepresearch.md, protocol, raw metadata, bibliography, and report builder. The legacy pipeline currently contains a synthetic wiring example; its generated manuscript is not an empirical synthesis. Broken citation markers in the original notes cannot establish provenance. Keep the old pipeline intact and build an explicitly separate evidence layer until real study-level extraction is complete.

Seeded a machine-readable evidence ledger with seven source records and quantitative extracts from three publications. Each record has a locator, population/design, and limitation. The numeric extracts are published summary statistics, not patient-level observations. No pooled inference is attempted. The initial search is targeted, not systematic.

Important correction: Matuskey et al. distinguish apparent NET occupancy from tracer-corrected occupancy. At 1,400 ng/mL the apparent fit is ~58.5%, but the authors' biological estimate is ~91.4%. DAT and SERT maxima were assumed 100%. Record both NET models (all regions and excluding thalamus) and reported SEs. Do not present SE parameter sweeps as prediction intervals or infer actual neurotransmitter concentrations.

The adult centanafadine SR article reports slightly inconsistent AISRS contrasts in abstract and main text. Preserve both values where they differ; chart the main Results estimates with corresponding CIs. Historical trial arms are not prescribing recommendations. Four contrasts share two placebo groups; they are not four independent trials.

Weber's meta-analysis reports 75 articles, 165 observations, 156 after exclusions. Its R² values describe fit, not clinical response or causal variance. The raw point-level extraction remains undone.

## Research direction

Represent attention, task persistence, switching, incentive valuation, effort and engagement as separate observables. Do not infer a person's transmitter baseline from symptoms. Distinguish source measurements, mathematical reconstructions and synthetic hypotheses.

Next: interactive PET reconstruction and evidence plots; a seeded, falsifiable toy model of action selection; tests; review and research backlog.

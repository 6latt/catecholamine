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

## 02 — Model kernel

Implemented two deliberately disconnected mathematical modules: reconstruction of the PET concentration–occupancy fits, and a seeded stochastic policy in a synthetic environment.

The latter uses Q_i = gain * benefit_i - cost * effort_i + inertia * I(previous active choice), with an explicit idle outside option, independent environmental benchmark and temperature-scaled softmax. The benchmark's opportunity changes every 24 steps. An active choice can persist after it ceases to be optimal. Model outputs are alignment, idle fraction, maladaptive repeats, switches and regret relative to the synthetic benchmark. None is a clinical outcome or transmitter measure. The outside option fixes the earlier softmax-only model's inability to represent non-engagement.

Sweep uses common random seeds across a gain/inertia grid, averages independent simulated trajectories and conditions on effort sensitivity and temperature. All inputs and units are arbitrary except the separate published PET reconstruction.

Local Node 22 verification: eight unit/invariant tests passed (reference occupancy, RNG, softmax, schedule, reproducibility, limiting regimes, path dependence and grid). No dependencies.

## 03 — Visual atlas

Built a dependency-free responsive HTML instrument. The four visual modules use the JSON evidence ledger and the tested JS kernel. Source cards cite their primary publication and display study limitations. The phase map has a distinct evidence class from PET and trial results; no drug-to-policy mapping exists.

Design: dark neutral research instrument, large editorial title, restrained chart colors, responsive layout, explicit chart axes. The model state is in memory only; no tracking, remote analytics or personal inputs.

Browser verification: direct HTTP navigation was blocked by the execution environment, so used Chromium with a local in-memory DOM, injected unchanged model and application logic and a shortened source-card fixture containing the same chart numbers. Verified 1440px desktop and 390px mobile, no horizontal overflow or page errors, occupancy values, both NET regions, 425 heatmap cells, preset controls, metric selection and heatmap cell selection. Inspected full-page screenshots. Refined forest-plot numerical precision, heatmap axis positions, and CSV export to snapshot the configuration before generating data. Repeated the DOM tests successfully. Live hosted navigation and download behavior remain unverified. The local core and test file Git blob hashes were checked against remote files.

## 04 — Research backlog

1. Extract Weber et al. Tables 1–2 with dual verification; retain effect direction, variance, nested study identifiers and exclusions. Reproduce the published fit and sensitivity analyses; don't infer data from the reported R².
2. Audit the original notes claim by claim. Restore DOI/PMID citations and fix oversimplifications: transmitter amount vs region/receptor, wanting vs liking, and ADHD diagnosis vs unmeasured baseline chemistry.
3. Build independent experimental tasks for reward sensitivity, reversal learning, effort valuation and voluntary switching. Fit synthetic parameters to simulated observations first; quantify identifiability and parameter recovery before touching clinical data.
4. Test structural alternatives to the persistence model: explicit switching cost, changing opportunity costs, reinforcement learning, and hysteresis. Compare predictive performance on held-out synthetic sequences.
5. Expand the evidence ledger with preregistered searches and extraction logs; identify patient-reported outcomes separately from investigator-rated symptom scores.
6. Add uncertainty propagation to PET only if covariance or suitable original data is available; parameter SE sweeps alone are not confidence or prediction intervals.
7. Integrate verified data into the legacy pipeline only after preventing synthetic examples from being counted as empirical evidence.

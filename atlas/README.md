# Agency Atlas

A visual research instrument separating published evidence, reconstructed mathematical models, and synthetic action selection.

## Run locally

From the repository root:

```sh
python -m http.server 8000 --directory atlas
```

Open http://localhost:8000/ in a modern browser. No build, dependencies, accounts or external data requests are required. Source links open external publications only when selected.

```sh
node --test atlas/model.test.mjs
```

Node 22 was used for verification.

## Instruments

- Human PET: corrected versus apparent NET occupancy; DAT and SERT; alternative regional NET fit. Concentration is not dose.
- Adult phase III forest plot: four published AISRS contrasts and 95% confidence intervals from two studies; no pooling.
- Inverted-U evidence: sample flow and explained variance, not an individualized curve.
- Synthetic agency experiment: seeded 96-step trajectories, independent benchmark, action switching, idle, regret and maladaptive persistence.
- Policy phase map: 25 × 17 cells, eight shared random seeds per cell, four output metrics; select any cell to set policy parameters.
- CSV export: synthetic trajectories with all parameter settings and seed.
- Evidence ledger: seven source records, each with a locator and limitation.

## Boundaries

The PET model and the action-selection simulation are mathematically and conceptually separate. No mapping from a medication or transporter occupancy to the artificial policy parameters is provided. Published historical trial arms are not prescribing advice. No individual health records or diagnostic features are included. The corpus is targeted, not systematic.

See [research log](../research/AGENCY_ATLAS_LOG.md) for decisions, tests, and next experiments.

# SignalIQ — Customer Intelligence & Product Strategy

[Live workspace](https://shrishtijoshi04.github.io/SignalIQ/) | [Product case study](docs/CASE_STUDY.md) | [PRD and strategy](docs/PRODUCT.md) | [Architecture](docs/ARCHITECTURE.md)

SignalIQ is an independent, local-first product management prototype that turns customer feedback into evidence-backed product decisions.

[Customer journey map](https://github.com/shrishtijoshi04/shrishtijoshi04/blob/main/journeys/signaliq.md)

## Product preview

[![SignalIQ dashboard](signaliq-dashboard.png)](https://shrishtijoshi04.github.io/SignalIQ/)

*Application dashboard with synthetic demonstration data. Click the screenshot to launch the live workspace.*

## V3
- Responsive workspace with interactive sentiment and pain-point charts.
- Monthly negative-feedback trends and segment comparisons.
- 36 distinct synthetic records spanning three months, three customer segments and three channels.
- Deterministic recommendations with supporting feedback excerpts.
- Editable RICE estimates retained per segment during the session.
- Editable Now/Next/Later roadmap with global topic overrides.
- CSV backlog export and downloadable plain-text executive brief.

## Run
Open index.html in a modern browser. No dependencies, API key or server required. Import CSV with feedback required; segment, date (YYYY-MM-DD) and channel optional. Undated rows are grouped separately. Reset demo or importing a new dataset clears session edits.

## Tests
Run `node tests/engine.test.js`. 21 assertions passed in a JavaScript execution harness using the published engine and test source; app syntax passed. V3 browser and hosted deployment verification pending.

## Limitations
No LLM, semantic clustering, backend, persistence or customer validation. Rule-based recommendations are hypotheses, not automated decisions. Synthetic data is not evidence of market traction. RICE reach defaults to mentions, not distinct customers.

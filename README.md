# SignalIQ | Product Intelligence Workspace

[Launch the V2 demo](https://shrishtijoshi04.github.io/SignalIQ/) · [Product strategy and PRD](docs/PRODUCT.md) · [Architecture and QA](docs/ARCHITECTURE.md)

SignalIQ converts customer feedback into evidence-backed product priorities. Built as an independent product management portfolio project.

## V2 capabilities
- Responsive SaaS workspace with sidebar navigation
- Interactive sentiment and pain-point charts linked to feedback evidence
- Segment-scoped analytics, editable RICE ranking and suggested Now/Next/Later roadmap
- Executive insights derived from current data
- CSV import (feedback required, segment optional), search, filters and ranked backlog export

## Run locally
Open index.html in a modern browser. No dependencies or API key required. The demo contains 60 synthetic signals generated from 15 example phrases across three segments. Segment changes reset scoring assumptions.

## Testing
Run `node tests/engine.test.js` with Node.js. Ten assertions passed using the published engine and test source in a JavaScript execution harness. Application JavaScript syntax checked. Browser interaction and V2 hosted deployment remain to be verified.

## Limitations
Rule-based classification and deterministic insights, not LLM or RAG. Roadmap is a ranking suggestion, not a commitment. No real customer validation, backend or persistence.

# Architecture and validation
## System design
```mermaid
flowchart LR
 A[CSV or synthetic feedback] --> B[Browser parser and validation]
 B --> C[Keyword topic and sentiment rules]
 C --> D[In-memory feedback records]
 D --> E[Topic aggregation]
 E --> F[Editable RICE ranking]
 D --> G[Evidence table]
 F --> H[CSV export]
```
Static HTML, CSS and vanilla JavaScript. No backend, dependencies, credentials or persistence. Data resets on reload. Feedback text rendered via textContent to avoid HTML injection.
## Data model
Feedback: text, topic, sentiment. Opportunity: topic, mention count, reach, impact, confidence, effort. RICE = reach × impact × confidence / effort. Default reach is mentions, not distinct customers; confidence 0.8 and impact 2 are illustrative assumptions, not validated estimates.
## Tradeoffs
Rules are deterministic and cheap but miss nuance, negation and multiple topics. First matching topic wins. Future semantic pipeline: consent and redaction, embeddings, retrieval, structured LLM output, evidence references, human approval. No such model is implemented today.
## QA plan (manual, not yet executed)
| Case | Expected |
|---|---|
| Load sample | 15 feedback rows; 7 topics |
| CSV with quoted comma | One feedback row preserved |
| Missing feedback header | Error message |
| Empty dataset | Error message |
| File >2 MB | Rejected |
| Edit effort to zero | Prior valid effort retained |
| Reach 10, impact 2, confidence .8, effort 2 | Score 8 |
| Filter Reporting | Only reporting rows |
| Export | Download CSV with ranked opportunities |
| HTML in feedback | Displayed as text |
## Deployment
Open index.html locally or enable GitHub Pages from main / root in repository Settings. Hosted deployment not yet verified.
## Security and production gaps
No authentication, persistence, tenant isolation, audit logging or automated test suite. Do not use sensitive real customer data in a public demo. Before production add schema validation, privacy review, automated tests, monitoring and secure server-side integrations.

## V2 architecture and test results
engine.js isolates classification, CSV parsing, aggregation, scoring and roadmap assignment. app.js renders DOM and handles events. Optional segment column defaults to Unspecified. Demo expands 15 phrases into 60 synthetic signals. Ten assertions passed against published engine and test source in a JS harness; app.js syntax passed. Browser end-to-end tests pending. Run node tests/engine.test.js locally. V2 manual checks: segment scope, chart drilldown, combined filters, score edits update roadmap, export and mobile layout. V1 sample expectations above apply only to V1 or sample.csv.

## V3 architecture and QA
The engine adds analyze, recommendations, csvSafe and planWithOverrides. Session estimates are keyed by segment and topic; roadmap overrides are global by topic. New imports/reset clear both. No persistence or network requests for analysis. Date grouping checks YYYY-MM-DD shape and month, not calendar-day validity. CSV export escapes quotes and formula-leading values. Executive brief is plain text. 21 assertions passed in a JavaScript harness, and app syntax passed. V3 browser checks pending: responsive layout, segment switching retains estimates, roadmap move/reset, chart drilldown, import with dates, both downloads, keyboard navigation. V2 live rendering was confirmed by a user screenshot; V3 live deployment not yet verified. Earlier sections describe historical releases.

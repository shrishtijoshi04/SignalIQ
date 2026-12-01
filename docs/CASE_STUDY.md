# SignalIQ | Product management case study

**Role:** Independent product portfolio owner. **Release:** V3 prototype. **Evidence:** Working source code, V2 deployment screenshot, V3 engine regression results. No real customer interviews or commercial outcomes claimed.

## Executive narrative
Product teams can collect more feedback than they can reliably translate into roadmap decisions. SignalIQ explores a lightweight workflow that preserves evidence from raw customer statements through opportunity ranking and executive communication.

## Customer and problem
Initial ICP hypothesis: B2B SaaS teams with 10–100 employees. Primary persona: PM responsible for discovery and backlog. Secondary persona: customer success lead who needs feedback visibility. Job to be done: when reviewing incoming feedback, identify recurring friction, assess priorities and communicate a defensible plan without manually reconciling spreadsheets.

## Strategy and alternatives
Spreadsheets offer flexibility but require manual reconciliation. Dedicated feedback platforms and general LLM tools are alternative categories. SignalIQ tests low setup friction, local processing and transparent scoring as positioning hypotheses, not verified competitive superiority.

## Product decisions
V1 established CSV ingestion, topic grouping and RICE. V2 introduced segment analytics, charts and a rank-based roadmap. V3 adds dated and channel-tagged synthetic records, monthly trends, evidence-backed recommendations, session-scoped estimates, editable roadmap and executive brief. Chose 36 distinct examples over 60 repetitive examples to improve demo diversity. Deferred hosted LLM integration to avoid exposing credentials and introducing unvalidated cost/privacy risks.

## Demonstration
1. Open live workspace and inspect negative feedback by month.
2. Select Enterprise and drill into a pain point.
3. Review evidence and adjust reach, impact, confidence and effort.
4. Move a topic to a different roadmap horizon.
5. Export the backlog and executive brief.
6. Import a separate CSV to demonstrate repeatability.

## Measurement plan
Proposed targets: first ranked backlog within five minutes; 80% topic agreement with independently labeled examples; 30% less task time than spreadsheet baseline; three of five pilot teams return weekly. These are hypotheses, not results. Conduct ten interviews and five timed usability sessions; compare baseline and prototype with the same tasks.

## Commercial model
Test free local evaluation and paid shared workspaces/integrations. Hypothetical pricing $49/team/month starter and $149/team/month integrations. Validate willingness to pay before committing.

## Technical trade-offs
Static browser architecture minimizes setup and avoids server-side feedback transmission. Deterministic rules are inspectable but miss nuance, multiple topics and negation. Roadmap overrides are global by topic; estimates are scoped to segment and reset on reload. Monthly analysis uses supplied dates; no forecast or causal inference.

## Delivery evidence
V3 engine: 21 passing assertions in a JavaScript harness; application syntax passed. Hosted V3 and browser end-to-end checks remain pending. No claimed production usage or revenue.

## Next investment gate
Validate workflow utility and classification quality first. Then evaluate opt-in semantic classification against the baseline, with redaction, secure backend, structured outputs, evidence links and human review. Only after adoption evidence invest in integrations and shared workspaces.

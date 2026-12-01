# Product strategy and requirements
## Executive summary
SignalIQ helps small B2B SaaS product teams consolidate feedback and rank opportunities with traceable evidence. Initial buyer hypothesis: Head of Product at a 10–100 employee SaaS business. Primary user: PM managing a backlog. Secondary user: customer success lead.
## Discovery
Hypothesis: manual tagging and spreadsheet reconciliation delay roadmap decisions. Validate with 10 interviews, observe 5 backlog reviews and compare time to produce a ranked list. No interviews have yet been conducted.
## Positioning
Alternatives include spreadsheets, product feedback platforms such as Productboard and Canny, and general-purpose LLMs. Proposed differentiation: transparent scoring, local-first evaluation and low setup friction. This is a positioning hypothesis, not verified competitor research.
## PRD
Goal: turn a feedback CSV into a reviewable opportunity backlog in one session.
Non-goals: live CRM integrations, multi-tenancy, authentication, production-grade AI, automatic roadmap decisions.
| ID | Requirement | Acceptance criterion |
|---|---|---|
| FR1 | Import feedback | CSV with feedback header loads nonempty rows; invalid header rejected |
| FR2 | Classify | Every row receives one topic and sentiment |
| FR3 | Group | Mention counts match classified rows |
| FR4 | Prioritize | Editable reach, impact, confidence and effort update ranked RICE score |
| FR5 | Evidence | Topic filter shows corresponding feedback |
| FR6 | Export | CSV contains topic, mentions, inputs and score |
| NFR1 | Privacy | No feedback transmitted to a server |
| NFR2 | Bounds | Reject files over 2 MB or 5000 rows |
## Metrics and experiments
Proposed pilot targets, not achieved results: first ranked backlog within 5 minutes; 80% topic agreement against human labels; 30% less time than manual workflow; 3 of 5 pilot teams return weekly. Measure with timed tasks and labeled evaluation sets. Compare keyword baseline against LLM classification before investing.
## Commercial strategy
Recruit five design partners via PM communities and founder outreach. Offer free local prototype; test willingness to pay for integrations, shared workspaces and evidence audit trails. Hypothetical pricing: $49/team/month starter, $149/team/month integrations tier. Validate before launch.
## Roadmap
V1: local feedback and RICE. V1.1: multi-label classification, deduplication, accessibility and evaluation. V4: opt-in LLM structured output, retrieval with citations, redaction and human review. V5: CRM connectors, RBAC, tenant isolation, billing. Gate each phase on pilot evidence and security review.
## Risks
Keyword bias, repeated mentions mistaken for unique reach, subjective scoring, sensitive feedback and weak adoption. Mitigate with human review, explicit reach assumptions, local processing and pilot research.

## V2 workspace release
Requirements: segment filter scopes all metrics and backlog; chart clicks filter evidence; editable RICE updates roadmap and executive insights; search combines with topic and sentiment; export includes horizon. Now = top two, Next = next two, Later = remainder. Segment changes reset estimates. V2 is a local-first usability upgrade; semantic AI is deferred.

## V3 release requirements
- Optional date and channel CSV fields; undated feedback remains visible.
- Monthly and segment negative/total counts reconcile to scoped evidence.
- Recommendations include negative feedback excerpts and suggested discovery actions.
- Roadmap selectors override rank-based horizons; reset restores ranking.
- RICE estimates survive segment switches within the session.
- Executive brief includes scoped counts, recommendations, evidence and roadmap.
- 36 distinct synthetic records replace repeated V2 examples.

# Rubric 5: Practice design (Phase 6 and the system design drills)

Used by `/review design <file>`. Input is the design notes or transcript of a time-boxed practice design, with the time box and the time used.

## Criteria

| # | Criterion | Not yet | Solid | Interview-ready |
| --- | --- | --- | --- | --- |
| 1 | Clarifying questions came first, and the answers changed the design | No questions, or questions after drawing started | Questions came first; their answers did not visibly shape the design | Questions came first, and at least one answer visibly changed scope or a choice |
| 2 | Requirements are split into functional and quality requirements, with rough numbers | No split, or no numbers | Split is there; numbers are missing for one side | Both lists are there, with rough numbers (users, requests, data size, latency) that are used later |
| 3 | The design starts simple and is extended, instead of starting complex | Starts with a complex or distributed design | Starts simple; the extensions are not tied to a requirement | Starts with the simplest working design and extends it step by step, each step justified by a requirement or number |
| 4 | Data flow is explicit: where state lives, what is cached, what happens on failure | Where state lives is unclear | State and caching are clear; failure behaviour is missing | State, caching and failure behaviour are explicit for the main path |
| 5 | Each major choice names an alternative and the reason against it | Choices without alternatives | Most choices name an alternative; reasons are thin | Every major choice names an alternative and a reason tied to a requirement |
| 6 | The frontend-specific parts are covered where relevant: rendering, loading and error states, accessibility, performance | Frontend parts are missing where they matter | Two or three of the four are covered | All four are covered where they apply, with a concrete decision for each |
| 7 | Bottlenecks and failure modes are named without being asked | Not named | One is named, without a mitigation | The first bottleneck and the main failure modes are named with a mitigation, unprompted |
| 8 | Time was managed: the design was complete, even if shallow in places, at the end of the time box | Incomplete at the end of the time box | Complete, but one part took a disproportionate share of the time | Complete at the end of the time box, with time spent in proportion to what matters |

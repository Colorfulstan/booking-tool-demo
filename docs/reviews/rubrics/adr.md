# Rubric 2: ADR

Used by `/review adr <file>`.

## Form

An ADR is written in one of two forms and says which one in its header (`Form: short` or `Form: full`).

- **Full** when at least one applies: the decision is expensive to reverse; it is a close call between three or more real options; later ADRs build on it.
- **Short** otherwise: context, two or more options with a one-line cost each, the decision as a Y-statement ("In the context of …, facing …, we decided for … and against …, to achieve …, accepting …"), consequences, one revisit trigger.

Read the header first. If the form is missing, apply the rule above and review against that form. Criterion 11 checks the choice. Criteria 3, 4 and 5 read differently for a short ADR; see "Short form" below the table. All other criteria apply to both forms.

## Criteria

| # | Criterion | Not yet | Solid | Interview-ready |
| --- | --- | --- | --- | --- |
| 1 | The title names the decision, not the topic ("Use REST with OpenAPI", not "API design") | The title names a topic or a question | The title names the decision but needs the body to be understood | The title alone says what was decided |
| 2 | Context states the forces and constraints, without arguing for an option | Context is missing, or it already argues for the chosen option | Forces and constraints are there; a sentence leans towards one option | Forces and constraints are complete and neutral; a reader could have chosen differently from them |
| 3 | At least two real options, each with what it would cost; "do nothing" or "decide later" is considered where it is real | One option, or straw-man alternatives, or options without costs | Two or more real options with costs; "do nothing" or "decide later" is missing where it is real | Every real option, including deferring where it applies, has a stated cost a reader can compare |
| 4 | Decision criteria are explicit and tied to architecture characteristics (as used in *Fundamentals of Software Architecture*), not to taste | No criteria, or criteria are preferences ("nicer", "modern") | Criteria are explicit; some are not tied to a characteristic | Each criterion names a characteristic (e.g. deployability, testability, cost) and is applied to every option |
| 5 | The decision is one sentence and could be quoted on its own | The decision is spread over paragraphs or has to be inferred | One sentence, but it needs the context to make sense | One sentence that stands on its own and could be read aloud in an interview |
| 6 | Consequences include what gets harder or is given up, not only benefits | Only benefits, or no consequences | Drawbacks are named but vague ("more complexity") | Concrete drawbacks: what gets harder, for whom, and what is given up |
| 7 | Reversibility is stated: how expensive is it to change later, and what would trigger revisiting it | Not mentioned | Cost of change or trigger is stated, not both | Cost of change and concrete triggers to revisit are both stated |
| 8 | Status and date are present; superseded ADRs link to their successor | Status or date missing, or a superseded ADR has no link | Status and date present; links between related ADRs incomplete | Status, date and every link to predecessor or successor are present |
| 9 | Drafted when the decision is made; "consequences after building" added once built. If the build is done and this section is empty, that is a finding | The build is done and the section is empty or missing | The section exists; it is a placeholder or restates expected consequences | Built consequences are recorded and compared with what was expected |
| 10 | It fits on one page and a newcomer can follow it without other documents | Longer than a page, or it relies on knowledge outside the document | About a page; one term or reference needs another document | One page; a newcomer follows it without anything else |
| 11 | The form fits the decision (see "Form") | A decision that meets a full-form condition is written short, or the form cannot be told | The form fits, but the header does not name it | The header names the form, and it fits the rule |

## Short form

For an ADR with `Form: short`, these criteria replace 3, 4 and 5:

| # | Criterion | Not yet | Solid | Interview-ready |
| --- | --- | --- | --- | --- |
| 3s | At least two real options, each with a one-line cost | One option, or a straw man | Two real options; one has no cost | Two or more real options, each with a cost a reader can compare |
| 4s | The quality aimed for is named in the decision ("to achieve …") | No quality named, or only taste | A quality is named but not tied to a characteristic | The quality names a characteristic (e.g. deployability, cost) |
| 5s | The decision is one Y-statement | No Y-statement, or the decision has to be inferred | A Y-statement missing a part (the rejected options or the accepted downside) | A complete Y-statement that stands on its own; any details below it agree with it |

A short ADR is not marked down for having no criteria section, no option comparison table, or no related-ADRs section.

## Checks for the plan's specific ADRs

When the ADR is one of these, add the checks as extra criteria with the same three levels.

- **AI assistance in this project** (Phase 1): the three options (a model only tutors; by hand first, then generated; a model writes and the author reviews), the rule from "Who writes the code" in the plan, and the two points at which it is revisited.
- **Nuxt 4 for the booking tool** (Phase 1): the triggers to revisit Nuxt 4 and TypeScript 6.0 are named.
- **Netlify as demo host** (Phase 1): what the walking skeleton and Phases 2–4 need from a host (server-side rendering, prerendering, ISR), the condition that no personal data passes through server-side rendering on a host without an EU region, and the production host ADR in Phase 5 as the revisit trigger.
- **Accessibility target** (Phase 2): the target level, how it is checked in CI, what automated checks cannot catch, the BFSG note.
- **REST + OpenAPI** (Phase 3): GraphQL, tRPC and a BFF appear as considered options, and the call path is decided: the browser calls the API directly, or through the Nuxt server.
- **Identity provider** (Phase 3): self-hosted providers, hosted providers and an auth library inside the app appear as considered options; the chosen one runs in Docker Compose, so the same one runs in every environment; how its configuration is imported.
- **Sessions vs JWT and the token flow** (Phase 4): who holds the tokens between Nuxt server and NestJS; CSRF and CORS consequences of that choice; consistent with the call path from the Phase 3 ADR.
- **Production host** (Phase 5): EU region, monthly cost, ops effort, room for web, API, Postgres and the identity provider, Nuxt rendering support and what changes against the demo host, Sentry's EU region.

The plan is in the vault folder named in `CLAUDE.local.md`. Read the matching phase note there before checking.

## Revisit

On a revisit (two weeks after an ADR was written, see "Repetition" in the plan), the author may paste what they said from memory. Compare it with the ADR and name what was left out or changed. Record this in the review file under "Since the last review"; it does not need the full criteria table.

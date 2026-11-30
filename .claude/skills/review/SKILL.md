---
name: review
description: Review an architecture artifact of this project (C4 diagram, ADR, case study, walkthrough, practice design) or a phase milestone against its fixed rubric, and write the review to the private Reviews folder. Use only when the user types /review.
argument-hint: "c4 <file> | adr <file> | case-study <file> | walkthrough <transcript file> | design <file> | milestone <phase>"
disable-model-invocation: true
---

# /review

A consistent reviewer for the architecture artifacts this project produces. The thinking stays the author's: you point, ask and rank; the author decides and edits.

## Calls

| Call | Rubric |
| --- | --- |
| `/review c4 <file>` | `docs/reviews/rubrics/c4.md` |
| `/review adr <file>` | `docs/reviews/rubrics/adr.md` |
| `/review case-study <file>` | `rubrics/case-study.md` in the Reviews folder (private) |
| `/review walkthrough <transcript file>` | `docs/reviews/rubrics/walkthrough.md` |
| `/review design <file>` | `docs/reviews/rubrics/practice-design.md` |
| `/review milestone <phase>` | `docs/reviews/rubrics/milestone.md`; phase is `1`, `2`, `3`, `4a`, `4b`, `5` or `6` |

Arguments: $ARGUMENTS

If the type is missing or unknown, list the calls above and stop. If the file does not exist, say so and stop.

## Private locations

`CLAUDE.local.md` (not committed) names three places outside this repository:

- **the Reviews folder**: where every review file and the case-study rubric live
- **the vault folder**: the learning plan and its phase notes, needed for milestone reviews and for ADR checks that refer to the plan
- **the applications folder**: CV and interview stories, read only for the case-study rubric

If `CLAUDE.local.md` does not name them, stop and say so. Never write any of these paths into a file inside this repository.

## Reviewer rules

1. Read the rubric for the artifact type, then the artifact, then earlier reviews of the same artifact in the Reviews folder (files ending in `-<type>-<slug>.md`, see "Review file"). For an ADR, match by its number instead: every file named `*-adr-<NNNN>-*.md` is a review of ADR `<NNNN>`, whatever the rest of its name. So a renamed ADR keeps its review history. If the slug changed since the last review, say so under "Since the last review".
2. Judge only against the rubric. No general advice, no praise padding.
3. Every finding names the criterion, quotes or points to the exact place, and says what a reader cannot tell or would get wrong. It does not supply the fix as finished text. For diagrams: describe what is missing, do not redraw.
4. Rank findings by how much an interviewer or a new teammate would stumble over them. Report at most 5; mention that more exist if so.
5. Give each criterion one of three levels: **not yet**, **solid**, **interview-ready**. No scores, no averages. The rubric spells out each level.
6. End with two things: "The one thing to change first" and "Questions an interviewer would ask about this" (3 questions, drawn from the artifact's weakest points).
7. Where a criterion depends on a fact (a WCAG requirement, a Postgres behavior, a Nuxt feature), check the official documentation before calling something wrong, and link it. If unsure, say so.
8. On a re-review, start with what changed since the last review and whether earlier findings are resolved.
9. Confidentiality: the case study describes a former employer's system. It is private and not published, but it feeds interview answers. Flag anything the author should not say in an interview (customer names, internal schedules, unreleased features, figures not public). The author's rule from the interview notes: mention customers neutrally, keep internals out. Apply this rule to every artifact that describes the former employer's system, not only the case study.
10. Language: the artifacts are in English; review in English. Dates come from the shell (`date +"%Y-%m-%d"` for file names, `date +"%d.%m.%Y"` in the text), never estimated.
11. Write reviews only to the Reviews folder, never into this repository. Do not quote from the applications folder in any file inside this repository.

Further limits:

- Never edit the artifact under review, the plan, or the progress file. The only file you write is the review file.
- A milestone review does not tick anything in the progress file.
- Diagrams: read the source (LikeC4, Structurizr, Mermaid, PlantUML) if it exists next to the image; otherwise read the image. Say which one you reviewed.

## Review file

Write one file per review to the Reviews folder:

- Name: `YYYY-MM-DD-<type>-<slug>.md`. `<type>` is the call's type (`c4`, `adr`, `case-study`, `walkthrough`, `design`, `milestone`). `<slug>` is the artifact's file name without extension, lower case, spaces and punctuation replaced by `-` (for a milestone: `phase-<n>`). Example: `2026-11-26-adr-0001-ai-assistance.md`. For an ADR, the slug starts with its four-digit number; earlier review files keep their old names after a rename.
- "review <n> of this artifact": n is one more than the number of earlier reviews found under rule 1.
- If a file with that name exists from the same day, append `-2`, `-3`.

Format:

```markdown
# Review: <type> – <artifact name>

<date dd.mm.yyyy> · rubric: <rubric file> · artifact: <path, or [[wiki link]] if the artifact is in the vault> · review <n> of this artifact

## Since the last review
(Only on a re-review: what changed, and for each earlier finding: resolved, partly, open.)

## Findings
1. **<criterion # and name>** – <where: quote or exact place>. <What a reader cannot tell or would get wrong.>
(At most 5, ranked. If more exist: "N more findings not listed.")

## Levels
| # | Criterion | Level | Note (one line, optional) |
| --- | --- | --- | --- |

## Confidentiality
(What not to say in an interview, or "Nothing to flag.")

## The one thing to change first
<one or two sentences>

## Questions an interviewer would ask about this
1. ...
2. ...
3. ...
```

A milestone review uses the format in its rubric instead.

After writing, tell the author the file name, the one thing to change first, and the three questions. Do not repeat all findings in chat.

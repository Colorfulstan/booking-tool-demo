# Rubric 6: Phase milestone

Used by `/review milestone <phase>`, where phase is `1`, `2`, `3`, `4a`, `4b`, `5` or `6`. Phase 4 has two milestone lines, 4a (Data) and 4b (Auth).

The plan says a milestone is done only when every check is a clear yes. The plan, its "Milestones" section and the phase notes are in the vault folder named in `CLAUDE.local.md`.

A milestone review has four parts and uses its own levels instead of the criteria table in `SKILL.md`. The 5-findings cap does not apply to parts 1 and 4; it applies to anything else you report.

## 1. Milestone checks

For each check in the phase's milestone line:

- Find the evidence: a URL that responds, a CI run, a file, a test name.
- Report **yes with evidence**, **no**, or **cannot verify** (and what the author needs to show).
- Do not tick anything in the progress file; that follows the weekly check-in in the vault's `CLAUDE.md`.

## 2. Questions on the Learn list

- Ask one question per Core item of the phase's "Learn" list (items without "(Stretch)"). For 4a, use the data items; for 4b, the auth and security items. If an item's part is unclear, ask the author.
- Each question is a "why" or "when would you not" question. Do not answer them.
- The author answers aloud or in writing. On the next call, the author may paste the answers for feedback. Give each answer one level:

| Level | Meaning |
| --- | --- |
| Not yet | Wrong, missing the point, or only a definition without the why. Recorded as **stumbled** |
| Solid | Correct and reasoned, but it needs a follow-up question to reach the trade-off |
| Interview-ready | Correct, names the trade-off or the case where it does not apply, and could be said as it is in an interview |

- Record in the review file which questions the author stumbled on.

## 3. Second pass

At the milestone review of the next phase, ask again the questions recorded as stumbled on in the previous phase's milestone review (the review file `*-milestone-phase-<previous>.md`). The previous phase of 4a is 3, of 4b is 4a, of 5 is 4b. Give them the same levels.

## 4. Spot check

Pick three files from the phase's work in the repository and ask the author to explain each without preparation. Prefer files whose commits carry a `Co-Authored-By` trailer (`git log --format='%H %s%n%b' -- <file>`). Report per file:

| Level | Meaning |
| --- | --- |
| Explained | What it does, why it is built this way, and what would break if it changed |
| Partly | What it does, but not why, or not what depends on it |
| Could not explain | Could not say what it does without reading it first |

## Review file format

```markdown
# Review: milestone – Phase <n>

<date dd.mm.yyyy> · rubric: docs/reviews/rubrics/milestone.md · review <n> of this milestone

## Milestone checks
| Check | Result | Evidence or what to show |
| --- | --- | --- |

## Questions on the Learn list
| # | Learn item | Question | Level | Stumbled |
| --- | --- | --- | --- | --- |

## Second pass (questions from Phase <previous>)
| Question | Level | Stumbled again |
| --- | --- | --- |

## Spot check
| File | Co-Authored-By | Level | Note |
| --- | --- | --- | --- |

## Stumbled on (carried to the next milestone)
- ...

## The one thing to change first
<one or two sentences>
```

Levels and "Stumbled" stay empty until the author's answers arrive; fill them in on the next call in the same file, or in a new file for a later date.

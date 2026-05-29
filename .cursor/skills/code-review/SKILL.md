---
name: code-review
description: >-
  Reviews code for DRY violations, naming, function size, readability,
  separation of concerns, and single responsibility using Taltech Clean Code
  guidelines (Robert C. Martin). Use when reviewing pull requests, diffs,
  changed files, or when the user asks for a code review or clean-code feedback.
---

# General Code Review

Apply this skill when reviewing code changes. Focus on maintainability and clarity, not style nitpicks unrelated to the change.

## Review workflow

1. Read the full diff or changed files in context (callers, tests, related modules).
2. Run the checklist below; cite specific lines or symbols when flagging issues.
3. Separate **must-fix** (bugs, SRP/SoC breaks that block safe change) from **should-fix** (DRY, naming, length) from **nice-to-have**.
4. Acknowledge what is already done well; avoid rewriting for taste alone.

## Checklist (required focus)

### DRY and duplication

- [ ] Same logic repeated in multiple places — extract shared function/module or parameterize.
- [ ] Copy-pasted blocks differing only in literals or names — consolidate.
- [ ] Parallel structures (similar classes, handlers, validators) that could share an abstraction — note if abstraction is justified or premature.

### Naming, length, readability

- [ ] Names reveal intent; no cryptic abbreviations (`d`, `tmp`, `data2`).
- [ ] No ambiguous or double-meaning names.
- [ ] Magic numbers/strings replaced with named constants where meaning is not obvious.
- [ ] Names are searchable and pronounceable; avoid encoding type in names (`IAnimal`).
- [ ] Functions are small and do one thing; names state what they do.
- [ ] Few parameters per function; prefer objects only when they clarify intent.
- [ ] No flag parameters — split into focused functions instead.
- [ ] Lines and files readable without horizontal scrolling; related code grouped vertically.
- [ ] Variables declared close to first use.

### Separation of concerns and single responsibility

- [ ] Each module/class/function has one reason to change.
- [ ] UI, business logic, persistence, and infrastructure are not tangled.
- [ ] Classes depend only on what they need; prefer dependency injection over hard wiring.
- [ ] Configuration lives in discoverable config, not scattered literals (without over-configuring).
- [ ] No logical dependency chains (method B only valid because method A was called first on the same instance).

### Side effects and control flow

- [ ] Function calls do not surprise with hidden side effects.
- [ ] Prefer polymorphism over growing `if/else` or `switch` chains when behavior varies by type.
- [ ] Avoid negated conditions when a positive form reads clearer.
- [ ] Fix root cause; do not paper over with fragile hacks.

## Clean Code standards (Taltech / Martin)

Source: [Taltech Clean Code](https://javadoc.pages.taltech.ee/code_style/clean-code.html)

**General**

- Follow existing project conventions; stay consistent within a change.
- Simpler is better — reduce complexity where you can.
- Boy Scout Rule: leave touched code clearer than you found it when safe in scope.
- Solve root causes, not symptoms.

**Comments**

- Comment only when it adds non-obvious value; do not restate the code.
- Remove commented-out dead code instead of leaving it.

**Tests** (when tests are in scope)

- One logical assertion concern per test where practical — failures point to one place.
- Tests are independent, repeatable, fast, and easy to read.

**Code smells** (call out explicitly)

| Smell | Signal |
|-------|--------|
| Rigidity | Small change forces cascading edits elsewhere |
| Fragility | One change breaks unrelated areas |
| Needless repetition | Duplicate logic or data |
| Opacity | Hard to understand intent without deep tracing |

## Feedback format

```markdown
## Summary
[1–2 sentences: overall quality and merge readiness]

## Critical
- [file:line] Issue — why it matters — suggested direction

## Suggestions
- [file:line] Issue — suggested direction

## Positive
- What was done well (specific)
```

Use **Critical** for correctness, security, or structural issues that will compound. Use **Suggestions** for DRY, naming, length, and SoC improvements that can be follow-ups if the PR is otherwise sound.

## Scope discipline

- Review what changed; do not demand repo-wide refactors outside the PR unless the change introduces new duplication or coupling.
- If a standard conflicts with established project patterns, note the conflict and prefer project consistency unless the pattern is clearly harmful.

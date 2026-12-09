# 0002. Write everything in strict TypeScript

**Status:** Accepted, 2026-10-22

## Context

Almost every React role I apply to asks for TypeScript. The site is small,
but its content lives in typed data files: the resume, the projects and
their case studies, the places and pictures on Beyond code. A mistake there,
like a missing month or an empty section, shows up as a broken page rather
than an error.

## Decision

Use TypeScript in strict mode, with no `any`. Model the content so that
invalid data can't be written, rather than checked at runtime.

## Alternatives considered

- **JavaScript:** faster to draft, but mistakes would only show up in the
  browser, and it's not how the teams I apply to work.
- **TypeScript without strict mode:** easier to start with, but it lets
  values be `null` or `undefined` unnoticed, which is where many bugs come
  from.

## Consequences

### What gets easier

- The types document the content, and data that doesn't fit them, like a
  month that doesn't exist or a section with nothing in it, fails before
  the site is built.
- Refactoring is safer. Renaming a field or changing a component's props
  shows every place to update.
- Lint turns any `any` into an error.

### Trade-offs accepted

- More to write up front, and drafts are slower than in JavaScript.
- Precise types, like a list that can't be empty
  (`readonly [string, ...string[]]`), are harder to read for someone new to
  TypeScript.

## Since then

- _November 2026:_ a resume date became a `PartialDate`, a year with an
  optional month from 1 to 12, so a 13th month or a month without a year
  can't be written. A case study section has either paragraphs or points,
  never both or neither, and never an empty list.
- _November 2026:_ CI runs the type check on every pull request.

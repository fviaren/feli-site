# 0008. Write commit messages as plain, imperative sentences

**Status:** Accepted, 2026-11-07

## Context

The history of this repository is part of what a reviewer reads. It shows
how the site was built, one small step at a time. Each message should say
what the commit does, in words anyone can follow, and the history should
read the same way from start to end.

## Decision

Write each subject as a short instruction, as if completing "If applied,
this commit will…", of about 50 characters, starting with a capital letter
and with no period at the end. Add a body only when the reason for the change
isn't clear from the change itself, and explain what and why, not how.

These rules come from a widely used guide,
[How to Write a Git Commit Message](https://cbea.ms/git-commit/).

## Alternatives considered

- **Conventional Commits, like `feat: add header`:** machine-readable, and
  useful for generating changelogs and version numbers. But this site has
  no releases or changelog, and the prefixes make the history harder to
  read for a person.
- **No convention:** less to think about, but messages drift into vague
  ones like "fixes" or "wip", and the history stops telling the story.

## Consequences

### What gets easier

- The history reads like a list of steps: "Add header component", "Keep
  the menu on one row on 360px phones".
- A subject that has to fit in 50 characters keeps each commit to one
  change.

### Trade-offs accepted

- Tools can't read the type of change from a prefix, so there's no
  automatic changelog.
- Some changes are hard to describe in 50 characters, and the subject has
  to be shortened by hand.

## Since then

- _December 2026:_ every commit on `main` after this decision follows it,
  apart from the merge commits GitHub writes when a pull request is merged
  ("Merge pull request #19 from …"). The one earlier exception, "docs: add
  project conventions", came before it.

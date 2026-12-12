# 0009. Use pirate ipsum for placeholder text

**Status:** Accepted, 2026-11-19

## Context

Pages were built before their final text was written. Whatever placeholder
text a page had stays in the commit history, which will be public once the
repository is. I didn't want early drafts of what I'd say about myself to
be read there, or in previews, before they were ready.

I also wanted building the site to be fun. It's a personal site, and it
should feel like me even while it's unfinished.

## Decision

Fill longer placeholder text, like intros and paragraphs, with pirate
ipsum, a playful variant of lorem ipsum. Very short, specific labels, like
a job title or a skill, can stay descriptive.

## Alternatives considered

- **Lorem ipsum:** the standard, but blocks of Latin give no sense of how
  real sentences will read, and they're dull to work with for weeks.
- **Descriptive placeholders, like "Two sentences about my background":**
  they explain what goes where, but they give the plan away, and can be
  mistaken for final instructions.
- **Writing the real text first:** the most realistic, but it would have
  held up the layout and design while the words were still changing.

## Consequences

### What gets easier

- Layouts are tested with sentences of realistic length and rhythm.
- Nothing about the final content shows before it's ready.
- Working on the site stays light-hearted.

### Trade-offs accepted

- Pirate text can pass for real copy at a glance, so a page could go live
  with some left in. A search for leftovers has to happen before launch.

## Since then

- _December 2026:_ real text has replaced the placeholders on every page,
  apart from the "What's next" section of this site's case study. What's
  left are that section, the pictures for the interest cards and their alt
  texts, which wait for my illustrations, and a search for leftovers before
  launch.
- _December 2026:_ my ink drawings replaced the placeholder pictures on
  the interest cards, with real alt texts in place of the pirate ones
  ([#22](https://github.com/fviaren/feli-site/pull/22)).
- _December 2026:_ the case study's "What's next" section got its real
  text ([#28](https://github.com/fviaren/feli-site/pull/28)). A search of
  the code, content and docs before launch found no pirate text or other
  placeholders left, apart from this record.

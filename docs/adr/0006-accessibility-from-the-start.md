# 0006. Build in accessibility from the start

**Status:** Accepted, 2026-10-22

## Context

The site should work for everyone who visits it, including people who use a
keyboard, a screen reader, zoom or high contrast. Accessibility is also part
of my work as a frontend engineer, so the site should show how I approach
it.

Fixing accessibility at the end is harder than building it in. A component
built on the wrong element, like a `div` used as a button, has to be rebuilt
rather than patched.

## Decision

Make the site accessible from the first component. Use semantic HTML and
native elements first, and ARIA only where HTML has nothing that fits.
Every interactive part has to work with a keyboard.

## Alternatives considered

- **An accessibility pass before launch:** less work while building, but
  problems found late cost more to fix, and some would shape components
  already built.
- **A component library with accessibility built in, like Radix:** solid
  and tested, but a dependency for the few interactive parts the site has,
  where native elements like `<dialog>` already do most of the work.

## Consequences

### What gets easier

- Each component is built once, on the right element, with keyboard and
  screen reader support from the start.
- Native elements bring behaviour for free, like a dialog keeping focus
  inside and closing on Escape.
- Accessibility can be checked as the site grows, instead of audited once.

### Trade-offs accepted

- Each interactive part takes longer, since it has to work with a keyboard
  and make sense to a screen reader.
- Checking it properly means testing by hand too, which is slow.

## Since then

- _November 2026:_ automated accessibility tests with axe and Playwright
  run on every pull request, on every page, in light and dark mode, against
  WCAG 2.2 level AA. Tools find only part of the problems, so they're paired
  with testing by hand.
- _December 2026:_ a review with NVDA, VoiceOver, high contrast, zoom,
  reduced motion, print and a width sweep found and fixed several problems
  ([#11](https://github.com/fviaren/feli-site/pull/11) to
  [#19](https://github.com/fviaren/feli-site/pull/19)). What was tested,
  what was found and what's still open is in
  [docs/accessibility.md](../accessibility.md).

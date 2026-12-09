# 0010. Make the layout fluid, with no width breakpoints

**Status:** Accepted, 2026-11-17

## Context

The site is read on phones, tablets, laptops and wide screens, and at every
width in between, including a browser zoomed in. A layout built around a
few fixed breakpoints, like 768 and 1024 pixels, looks right at those
widths and can look cramped or stretched just before or after them.

The site is mostly a single column of text with some images, so it doesn't
need different layouts for different devices.

## Decision

Let sizes adjust continuously with the width of the window instead of
switching at breakpoints. Type sizes and spacing use `clamp()`, growing
between a minimum and a maximum, and the content stays in one column with
a maximum width.

## Alternatives considered

- **Fixed breakpoints, like 640, 768 and 1024 pixels:** familiar and easy
  to reason about, one layout per range. But each range has to be designed
  and checked, and the widths between them are easy to miss.
- **A responsive framework's grid:** ready-made breakpoints and columns,
  but a dependency, and more structure than a single column needs.

## Consequences

### What gets easier

- There's no width where the layout suddenly jumps.
- Fewer rules to maintain. Sizes live in the design tokens (see
  [0003](0003-css-modules-and-tokens.md)), not in media queries spread
  across components.
- Zooming in behaves like a narrower screen, which also helps people who
  zoom to read.

### Trade-offs accepted

- A `clamp()` formula is harder to read than "18px from 640px", so each one
  needs a comment saying what it does.
- Every width has to be checked, not only a few, since problems can appear
  anywhere along the way.

## Since then

- _December 2026:_ the carousels needed more room than the text column, so
  they got one container query that widens them once there's space. It's
  the only width-based rule on the site.
- _December 2026:_ a script checked every page at every width from 320 to
  1920 pixels and found nothing cut off or scrolling sideways. Body text now
  grows from 16 to 18 pixels between 420 and 640 pixels wide, keeping lines
  at about 75 characters. Narrowing the paragraphs instead was tried first,
  and looked too short next to full-width headings and cards
  ([#19](https://github.com/fviaren/feli-site/pull/19)).

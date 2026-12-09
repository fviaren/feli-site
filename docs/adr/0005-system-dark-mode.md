# 0005. Follow the system's light or dark mode, with no toggle

**Status:** Accepted, 2026-10-22

## Context

Many people set their device to dark mode, some because bright screens tire
their eyes or bother them in the evening. The site should respect that from
the first visit, and the site has to look right in both themes.

## Decision

Follow the operating system's setting with the `prefers-color-scheme` media
query, and offer no switch on the site. Each theme has its own colour
tokens.

## Alternatives considered

- **Light only:** the least work, but it ignores a setting many people
  choose on purpose.
- **A toggle on the site, saved in the browser:** lets visitors pick a theme
  different from their system's. But the server can't know the saved choice,
  so the page would show the wrong theme for a moment before switching, or
  need a script that runs before the page appears to prevent it. It's also
  another control to build, label and test.

## Consequences

### What gets easier

- It works with no JavaScript and no flash of the wrong theme, since the
  browser knows the setting before it draws the page.
- Components never check the theme. Dark mode only redefines the colour
  tokens (see [0003](0003-css-modules-and-tokens.md)).
- `color-scheme: light dark` lets the browser match its own parts, like
  scrollbars and form controls, to the theme.

### Trade-offs accepted

- Visitors who want a different theme from their system's can't change it
  here.
- Every colour needs a dark version, and each theme has to be checked on
  its own, contrast included.

## Since then

- _November 2026:_ the accessibility tests run in both themes, so contrast
  is checked in each.
- _November 2026:_ with the palette taken from one of my paintings, its gold
  looked too bright on the dark background, so dark mode got a softer gold.
- _November 2026:_ printing always uses black on white, whatever the theme,
  so a printed resume doesn't come out dark.

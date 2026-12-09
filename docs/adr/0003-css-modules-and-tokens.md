# 0003. Style with CSS Modules and design tokens

**Status:** Accepted, 2026-10-22

## Context

The site needs its own look, with light and dark themes, fluid type and
spacing, and print styles for the resume. Most of the pages are Server
Components, so whatever handles styles shouldn't need JavaScript in the
browser.

I also wanted the styling in plain CSS, which anyone working on the site,
me included, can read, review and change without first learning a
framework's own conventions.

## Decision

Give every component its own CSS Module, and keep the shared values (colours
for both themes, spacing, type sizes, radii and the content width) as CSS
custom properties in one file, `src/app/globals.css`.

## Alternatives considered

- **Tailwind:** fast to build with and widely used, but the markup fills up
  with classes, and the styles become harder to read and review.
- **CSS-in-JS, like styled-components:** styles are built in the browser at
  runtime, which costs performance and works poorly with Server Components.
- **Plain global CSS:** no tooling at all, but class names would clash as the
  site grows, and nothing would tie a style to its component.

## Consequences

### What gets easier

- Class names are scoped to their component, so a `.title` in one file never
  affects another. Next.js supports CSS Modules with no extra library.
- Dark mode changes only the colour tokens. Components use
  `var(--color-text)` and never need to know which theme is on.
- One change to a token, like the body text size, applies across the site.
- It's plain CSS, so modern features like `clamp()`, container queries and
  `:has()` work as they are.

### Trade-offs accepted

- No ready-made utilities. Layouts like a flex row are written out each
  time.
- One extra file per component.
- Consistency depends on using the tokens. Nothing stops a hard-coded
  colour.

## Since then

- _December 2026:_ the site has 34 CSS Modules. The only hard-coded colours
  are the image viewer's white controls on its dark backdrop, which stay
  the same in both themes on purpose.
- _December 2026:_ making body text 18px on wider screens was a change to
  two tokens, and every page followed
  ([#19](https://github.com/fviaren/feli-site/pull/19)).

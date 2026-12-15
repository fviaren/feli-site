# 0011. Put the language in the address, with English at the plain addresses

**Status:** Accepted, 2026-12-15

## Context

The site is getting a Spanish version, in Argentine Spanish, alongside the
English one. Each page needs its own address, so it can be shared, indexed
and linked to in either language, and its own `lang` attribute on `<html>`,
so screen readers pronounce it correctly and browsers offer the right
translation.

English addresses like `/about` are already shared and indexed, and should
keep working as they are.

## Decision

- Every page lives under a `[lang]` segment, `app/[lang]/`, whose layout is
  the root layout and sets `<html lang>` from the address.
- English is served at the plain addresses through a rewrite in
  `next.config.ts`, from `/:path*` to `/en/:path*`. `/en/about` itself is a
  404, so each page has one English address. Spanish will be under `/es`.
- The language is never picked automatically. Both versions link to each
  other, and each page lists the other with `hreflang`.
- Only the languages and projects that exist are built, with
  `dynamicParams = false`. Any other address is a 404.
- The 404 page is `app/global-not-found.tsx`, behind Next.js's experimental
  `globalNotFound` flag. With the root layout inside `[lang]`, Next.js has
  no layout to put a 404 page in. Without it, a 404 is an empty shell that
  only JavaScript fills in. This is the case the Next.js docs give this file
  for.

## Alternatives considered

- **English under `/en` too, with redirects from the old addresses:**
  symmetric, but every shared link would go through a redirect, and the
  addresses would get longer for the main audience.
- **A separate `app/es/` folder next to the English pages:** no rewrite,
  but the root layout stays outside both, so `<html lang>` can't change.
  Spanish pages would say they're English, which fails WCAG 3.1.1.
- **Picking the language from the browser's settings:** convenient for
  some, but the same address would show different pages to different
  people, and pages could no longer be fully static. A link to choose the
  language works for everyone.
- **A 404 page filled in by JavaScript:** no experimental flag, but a step
  back for anyone without JavaScript, when every other page works without
  it.
- **An i18n library, like next-intl:** useful for plurals, dates and many
  languages. For two languages and typed content, it would be a dependency
  for little.

## Consequences

### What gets easier

- Every page, in either language, is static HTML with the right `lang`.
- Old English links keep working without redirects.
- Adding a language is adding it to `LOCALES` and writing its content.

### Trade-offs accepted

- The rewrite is a step to know about. A page's file is under `[lang]`,
  but its English address doesn't say so.
- `global-not-found` is experimental and could change in a Next.js
  release. Next.js is pinned and upgraded on purpose (ADR 0007), and the
  404 tests run without JavaScript, so a change shows up at upgrade time.
- There's one 404 page for both languages, since it's served before the
  address is matched to a language.
- Files at the app root, like `opengraph-image.tsx`, now sit above the
  root layout. The layout's `openGraph` replaces theirs, so the preview
  image is listed in the shared metadata by hand.

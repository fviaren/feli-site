# 0004. Host the site on Vercel

**Status:** Accepted, 2026-11-07

## Context

The site needs hosting that serves Next.js well, deploys on its own when
changes are merged, and costs nothing at this size. I review every change
before it's merged, so I also wanted to see each pull request running as a
real site, not only as code.

## Decision

Host on Vercel, connected to the GitHub repository. Merges to `main` deploy
the live site, and every pull request gets its own preview address.

## Alternatives considered

- **GitHub Pages:** free and next to the code, but it only serves static
  files, so server features like image optimisation wouldn't work, and
  there are no previews per pull request.
- **Netlify or Cloudflare Pages:** both host Next.js and have previews, but
  through adapters maintained apart from Next.js, so new features can take
  longer to arrive.

## Consequences

### What gets easier

- Vercel builds Next.js, so it works with no configuration. The repository
  has no deployment files at all.
- Each pull request has a preview link, where I review the change before
  merging it.
- The free plan covers a personal site.

### Trade-offs accepted

- The site depends on one company. Moving would mean setting up the build
  and previews again elsewhere, though the code itself needs no changes for
  a standard Next.js host.
- Some features, like image optimisation, are counted against the free
  plan's limits. A personal site stays well within them.
- The live address is a `vercel.app` one until the site gets its own
  domain.

## Since then

- _December 2026:_ the site has its own domain, www.felicitasviarenghi.com.
  The address without `www` redirects to it, and Vercel handles both.

# 0001. Build the site with Next.js and the App Router

**Status:** Accepted, 2026-10-22

## Context

This site supports my applications for frontend and full stack roles. React
is my main skill, and the site is itself an example of my work, so it should
be built the way I'd build a product at work.

It's mostly content: a few pages, project case studies and a resume. A few
parts are interactive, like the image carousels and the dialogs. Later it
may grow full stack features or a second language.

## Decision

Use Next.js with the App Router, written in React. Pages are Server
Components by default, and only the interactive parts run in the browser.

## Alternatives considered

- **React with Vite:** simpler, but routing, metadata and image handling
  would all be extra libraries or my own code, and every page would be
  rendered in the browser.
- **Astro:** a great fit for a content site, and one I'd like to try in a
  future project. Here, though, it isn't what React teams hire for, and the
  interactive parts would be React islands anyway.
- **SvelteKit:** a framework I'd enjoy learning, but switching framework to
  show range would weaken the main point of the site. Range belongs in the
  projects, where trying something new can be the point, as it could be
  with Astro.

## Consequences

### What gets easier

- Next.js is the most common React framework in the job listings I apply
  to, so the site shows the stack those teams use.
- Server Components keep most of the site out of the browser. Pages can be
  built into static HTML ahead of time, and only the interactive parts need
  to run in the browser.
- Routing, page metadata and responsive images come built in. A project's
  page is generated from its data, and a new project needs no new route.
- Route handlers and server actions leave room for full stack features
  later, without a second project.

### Trade-offs accepted

- More machinery than a site this size needs.
- Next.js changes quickly, and its security advisories need attention.
- Server and client components are a model to keep in mind. Something like
  a carousel has to be marked as a client component, and passes only plain
  data across that line.

## Since then

- _November 2026:_ after two security advisories, Next.js is pinned to an
  exact version and upgraded on purpose (see
  [0007](0007-pin-nextjs.md)).
- _December 2026:_ every page is built into static HTML ahead of time, and
  7 of the 38 components run in the browser.

# Felicitas's website

My personal website, with my projects, my resume and some of my life beyond
code. The code and its history are part of what it shows.

Live at [www.felicitasviarenghi.com](https://www.felicitasviarenghi.com).

## Stack

- **Framework:** Next.js with the App Router, React and TypeScript in strict
  mode
- **Styling:** CSS Modules, with design tokens as CSS custom properties
- **Testing:** Vitest for unit tests, Playwright for end-to-end tests in
  Chromium, Firefox and WebKit, and axe for accessibility checks
- **Tooling:** ESLint, Prettier and GitHub Actions, which run every check on
  each pull request
- **Hosting:** Vercel, with a preview for every pull request

## Running it

It needs Node.js 24, the version CI uses.

```bash
npm ci          # install exactly what package-lock.json lists
npm run dev     # development server at http://localhost:3000
npm run build   # production build
npm run start   # serve the production build
```

Checks, the same ones CI runs:

```bash
npm run format:check  # Prettier
npm run lint          # ESLint
npm run typecheck     # TypeScript
npm test              # unit tests
npm run test:e2e      # end-to-end tests, on a fresh production build
```

The end-to-end tests build the site and serve it on port 3100, so they can
run while the development server is open. The first time, install the
browsers with `npx playwright install`.

### The resume PDF

The PDF is saved from the print version of the resume
(`/resume/print`), so it has the same words as the site:

```bash
npm run export:resume
```

It builds the site, checks that every column fits on its page, and saves
the PDF to `public/` for each released language. If anything is too long,
it says where and saves nothing.

For a copy with an email address, to send directly, create `.env.resume`,
which git ignores:

```bash
RESUME_EMAIL=name@example.com
# Optional; the default is ../feli-site-private
RESUME_PRIVATE_DIR=../feli-site-private
```

That copy is saved outside the repository, and never in `public/`.

## How it's organised

- `src/app/[lang]/` holds the pages, one folder per route, under the
  language they're in. English is served at the plain addresses, like
  `/about` ([ADR 0011](docs/adr/0011-language-in-the-address.md)). The
  pages a visitor browses are in the `(site)` route group, which adds the
  header and footer.
- `src/components/` holds the components, each with its own CSS Module.
- `src/content/` holds all the site's text and data, typed, so pages only
  arrange it.
- `src/assets/fonts/` holds the two fonts for the link preview image, with
  their Open Font License files.
- `e2e/` holds the end-to-end tests.

## Decisions and documentation

- [Architecture decision records](docs/adr/) explain the main choices, what
  else was considered and what each one costs.
- [Accessibility](docs/accessibility.md) covers how the site is tested, what
  testing found and what's still open.

## Keeping it up to date

- Dependencies are updated on purpose, on their own branch, once a release
  has been out for about a week. Security alerts are checked as they come.
- Next.js is pinned to an exact version and upgraded deliberately, together
  with its ESLint config ([ADR 0007](docs/adr/0007-pin-nextjs.md)).
- Every change runs the full test suite and gets a preview deployment,
  which I check in the browser before merging.
- After a change to the resume's text, I run `npm run export:resume` and
  commit the new PDF with it, so the download matches the page.

## How it was built

I built this site with Claude Code, an AI coding assistant. I made the
decisions, directed the design and reviewed every change. The assistant
wrote the code. The conventions it follows are in [AGENTS.md](AGENTS.md).

## Rights

© 2026 Felicitas. All rights reserved.

The code is public so it can be read and reviewed. It isn't licensed for
reuse. The photos, illustrations, paintings and text are my own work.

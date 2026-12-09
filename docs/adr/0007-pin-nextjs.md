# 0007. Pin Next.js to an exact version and upgrade it on purpose

**Status:** Accepted, 2026-11-17

## Context

Two moderate security advisories affected the Next.js version the site was
created with, 16.4.2 (GHSA-mfr8-8qww-v76h and GHSA-vc7v-qv4w-wrv8). The fix
was an upgrade. That raised a broader question of how Next.js should be
updated from now on.

Next.js changes quickly, and a new version can change how the site builds
or behaves. Its lint config, `eslint-config-next`, is released alongside it
and expects the same version.

## Decision

Upgrade to 16.4.6, which fixes both. From then on, keep `next` and
`eslint-config-next` at an exact version, the same for both, and upgrade
them together on purpose, each time in its own change with the release
notes read.

## Alternatives considered

- **A caret range, like `^16.4.6`:** picks up fixes with less effort, but
  any refresh of the lockfile, like adding another package, can bring a new
  minor version nobody chose to test, and the two packages can drift
  apart.
- **Automated update pull requests, like Dependabot or Renovate:** they
  open a pull request for every release. Useful on a team, but noise for a
  site this size, where I can check advisories myself.

## Consequences

### What gets easier

- `package.json` alone says which Next.js version the site runs, and it
  only changes when an upgrade is chosen. A change in behaviour comes from
  a change in the repository, not from a new release.
- An upgrade is one small pull request that's easy to review and to undo.

### Trade-offs accepted

- Upgrades don't happen by themselves. Security advisories have to be
  watched, with `npm audit`, and acted on.
- Staying on an exact version means missing small fixes until the next
  upgrade.

## Since then

- _December 2026:_ the same approach applies to other tools. Prettier is
  pinned to an exact version too, and new releases get about a week before
  they're installed, since a fresh release is where a compromised package
  would show up first.
